import { useEffect, useRef, useState } from 'react'
import { brand } from '../brand'
import { Arrow } from './icons'
import { Logo } from './Logo'

export const navigation = [
  ['Services', '#services'],
  ['Ways to start', '#start'],
  ['Track record', '#track-record'],
  ['How we work', '#approach'],
  ['Team', '#team'],
  ['FAQ', '#faq'],
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [dark, setDark] = useState(() => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark')
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setMenuOpen(false)

  // Light is the default; the choice is remembered (index.html applies it before first paint).
  function toggleTheme() {
    const next = !dark
    setDark(next)
    if (next) document.documentElement.dataset.theme = 'dark'
    else delete document.documentElement.dataset.theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#111311' : '#f1efe9')
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* private mode: the choice lasts for this visit */ }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section in the middle of the viewport. All sections are watched, so moving into
  // one that is not in the menu (hero, contact) clears the highlight.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive('#' + entry.target.id)
    }, { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    // The open menu covers the screen; keep the page behind it from scrolling.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '') + (menuOpen ? ' menu-is-open' : '')}>
      <div className="shell header-inner">
        <a href="#top" className="header-logo" aria-label={brand.name + ' home'} onClick={close}><Logo /></a>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-icon" aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="site-nav" className="nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={close} aria-current={active === href ? 'true' : undefined}>{label}</a>
          ))}
          <a className="button button-small" href="#contact" onClick={close}>Contact us <Arrow diagonal /></a>
          <p className="nav-meta"><a href={'mailto:' + brand.email}>{brand.email}</a><span>{brand.location} · CET / CEST</span></p>
        </nav>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            {dark
              ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" /></>
              : <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" />}
          </svg>
        </button>
      </div>
    </header>
  )
}
