import { industries, services } from '../content'
import { ServiceGlyph } from './ServiceGlyph'

export function Services() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">Services</p>
          <h2>Five practice areas.<br />One production standard.</h2>
          <p className="section-lead">Each area is backed by hands-on production experience within the team, not by a line on a slide.</p>
        </header>
        <div className="services">
          {services.map(service => (
            <article key={service.number} className="service" aria-labelledby={'service-' + service.number} data-reveal>
              <div className="service-aside">
                <span className="service-number">{service.number}</span>
                <ServiceGlyph kind={service.glyph} />
              </div>
              <div className="service-head">
                <p className="service-label">{service.label}</p>
                <h3 id={'service-' + service.number}>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-body">
                <ul className="ticks">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
                <p className="evidence"><span>Done before</span>{service.evidence}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="industries" data-reveal>
          <p className="kicker">Industries we have worked in</p>
          <ul>{industries.map(industry => <li key={industry}>{industry}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
