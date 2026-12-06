import { brand } from '../brand'
import { proofs } from '../content'
import { engineerCount } from '../team'
import { HeroSchematic } from './HeroSchematic'
import { Arrow } from './icons'

export const heroIntro = `An independent group of ${engineerCount} engineers from ${brand.location}.`

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Open to first projects · {brand.city}, CET</p>
          <h1 className="hero-title">
            <span className="hero-line"><span>Built for production.</span></span>
            <span className="hero-line hero-line-muted"><span>Not just the demo.</span></span>
          </h1>
          <p className="hero-intro">
            {heroIntro} We have shipped ADAS software in series-production vehicles, real-time C++, embedded firmware and
            production computer vision, and we bring the same care to backend, web and mobile work.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="button">Start a conversation <Arrow diagonal /></a>
            <a href="#start" className="text-link">See ways to start <Arrow /></a>
          </div>
        </div>
        <HeroSchematic />
      </div>
      <div className="shell">
        <ul className="proofs" aria-label="Experience the team brings">
          {proofs.map((proof, index) => (
            <li key={proof.title} style={{ animationDelay: 700 + index * 90 + 'ms' }}><strong>{proof.title}</strong><span>{proof.detail}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
