import { brand } from './brand'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Mark } from './components/icons'
import { Services } from './components/Services'
import { Team } from './components/Team'
import { TrackRecord } from './components/TrackRecord'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a href="#top" className="brand"><Mark /><span>{brand.name}<small>{brand.tagline}</small></span></a>
        <span>Independent engineering team · {brand.location} · <a href={'mailto:' + brand.email}>{brand.email}</a></span>
        <a href="#top" className="text-link">Back to top ↑</a>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>{brand.name} is the working name of an independent engineering team</span>
      </div>
    </footer>
  )
}

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <TrackRecord />
        <Team />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
