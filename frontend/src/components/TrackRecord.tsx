import { brand } from '../brand'
import { trackRecord } from '../content'

export function TrackRecord() {
  return (
    <section id="track-record" className="section">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">Track record</p>
          <h2>Work we have<br />already shipped.</h2>
          <p className="section-lead">
            Selected work our members delivered as employees or independent engineers, before {brand.name}.
            It was not done under the {brand.name} name, and client names are withheld.
          </p>
        </header>
        <ol className="record">
          {trackRecord.map((item, index) => (
            <li key={item.title} data-reveal style={{ transitionDelay: (index % 3) * 80 + 'ms' }}>
              <p className="record-meta"><span>{String(index + 1).padStart(2, '0')}</span>{item.domain}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
