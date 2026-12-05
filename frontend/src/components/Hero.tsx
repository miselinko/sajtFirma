import { brand } from '../brand'
import { team } from '../team'
import { EngineeringDrawing } from './EngineeringDrawing'
import { Arrow } from './icons'

// Derived from team.ts so the headline count can never drift from the Team section.
const numberWords = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
const word = (count: number) => numberWords[count] ?? String(count)
const engineers = team.filter(member => !member.contact).length
const leads = team.length - engineers
const leadText = leads === 0 ? '' : leads === 1 ? ' and a client lead' : ' and ' + word(leads).toLowerCase() + ' client leads'
const city = brand.location.split(',')[0]

export const teamIntro = word(engineers) + ' engineers' + leadText + ' from ' + city + '.'

const proofPoints = ['ADAS in series production', 'AUTOSAR Classic', 'Automotive SPICE', 'Embedded firmware', 'Computer vision']

export function Hero() {
  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="dot" /> INDEPENDENT ENGINEERING TEAM <span className="slash">/</span> {brand.location.toUpperCase()}</p>
        <h1>Automotive discipline.<br /><em>Any domain.</em></h1>
        <p className="hero-intro">
          {teamIntro} We have built ADAS functions running in series-production vehicles,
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
