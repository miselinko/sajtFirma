import { brand } from '../brand'
import { HeroSchematic } from '../components/HeroSchematic'
import { Logo } from '../components/Logo'
import { services } from '../content'

/** The 1200×630 link preview, built from the same logo, type and drawing as the site. */
export function OgCard() {
  return (
    <div className="og">
      <div className="og-copy">
        <Logo />
        <h1 className="hero-title">
          <span className="hero-line"><span>Built for production.</span></span>
          <span className="hero-line hero-line-muted"><span>Not just the demo.</span></span>
        </h1>
        <p className="og-meta">Independent engineering group · {brand.location}</p>
        <ul className="og-services">{services.map(service => <li key={service.number}>{service.label}</li>)}</ul>
      </div>
      <HeroSchematic />
    </div>
  )
}
