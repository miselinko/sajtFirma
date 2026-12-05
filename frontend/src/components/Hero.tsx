import { brand } from '../brand'
import { EngineeringDrawing } from './EngineeringDrawing'
import { Arrow } from './icons'

const proofPoints = ['ADAS in series production', 'AUTOSAR Classic', 'Automotive SPICE', 'Embedded firmware', 'Computer vision']

export function Hero() {
  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="dot" /> INDEPENDENT ENGINEERING TEAM <span className="slash">/</span> {brand.location.toUpperCase()}</p>
        <h1>Automotive discipline.<br /><em>Any domain.</em></h1>
        <p className="hero-intro">
          Six engineers and a client lead from Belgrade. We have built ADAS functions running in series-production vehicles,
          AUTOSAR components, embedded firmware and computer-vision systems, and we bring the same rigour to backend, web and mobile products.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="button primary">Discuss your project <Arrow diagonal /></a>
          <a href="#services" className="text-link">See what we do <Arrow /></a>
        </div>
      </div>
      <EngineeringDrawing />
      <ul className="hero-foot" aria-label="Experience highlights">
        {proofPoints.map(point => <li key={point}>{point}</li>)}
      </ul>
    </section>
  )
}
