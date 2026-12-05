import { useEffect, useRef, useState } from 'react'
import { brand } from '../brand'
import { Arrow, Mark } from './icons'

export const navigation = [
  ['Services', '#services'],
  ['Track record', '#track-record'],
  ['Team', '#team'],
  ['How we work', '#approach'],
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#top" className="brand" aria-label={brand.name + ' home'} onClick={close}>
          <Mark />
          <span>{brand.name}<small>{brand.tagline}</small></span>
        </a>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>
        <nav id="site-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={close}>Contact us <Arrow diagonal /></a>
        </nav>
      </div>
    </header>
  )
}
