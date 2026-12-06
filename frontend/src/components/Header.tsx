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
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setMenuOpen(false)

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
      </div>
    </header>
  )
}
