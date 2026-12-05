import { industries, services } from '../content'

export function Services() {
  return (
    <section id="services" className="section shell">
      <div className="section-kicker"><span>01</span> / SERVICES</div>
      <div className="section-heading">
        <h2>Five practice areas.<br />One engineering standard.</h2>
        <p>Each area is backed by hands-on production experience within the team, not by a line on a slide.</p>
      </div>
      <div className="services">
        {services.map(service => (
          <article key={service.number} className="service" aria-labelledby={'service-' + service.number}>
            <span className="cap-number">{service.number}</span>
            <div className="service-head">
              <h3 id={'service-' + service.number}>{service.title}</h3>
              <small>{service.label}</small>
              <p>{service.description}</p>
            </div>
            <div className="service-body">
              <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
              <p className="service-evidence"><span>Done before</span>{service.evidence}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="industries">
        <span className="section-kicker">INDUSTRIES WE HAVE WORKED IN</span>
        <ul>{industries.map(industry => <li key={industry}>{industry}</li>)}</ul>
      </div>
    </section>
  )
}
