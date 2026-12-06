import { useEffect } from 'react'
import { brand } from './brand'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Logo } from './components/Logo'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { Starters } from './components/Starters'
import { Team } from './components/Team'
import { TrackRecord } from './components/TrackRecord'

/** Fades sections in as they enter the viewport. Without JS or IntersectionObserver everything stays visible. */
function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const root = document.documentElement
    root.classList.add('js-reveal')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => { observer.disconnect(); root.classList.remove('js-reveal') }
  }, [])
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p className="footer-note">
            {brand.name} is the working name of an independent group of engineers in {brand.location}.
            We are preparing to establish a legal entity; contracts are signed through the appropriate entity before work begins.
          </p>
        </div>
        <nav aria-label="Footer">
          <a href="#services">Services</a>
          <a href="#start">Ways to start</a>
          <a href="#track-record">Track record</a>
          <a href="#team">Team</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="footer-contact">
          <a href={'mailto:' + brand.email}>{brand.email}</a>
          <span>{brand.location} · CET / CEST</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Starters />
        <TrackRecord />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
