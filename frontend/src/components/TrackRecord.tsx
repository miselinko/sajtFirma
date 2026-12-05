import { brand } from '../brand'
import { trackRecord } from '../content'

export function TrackRecord() {
  return (
    <section id="track-record" className="section shell">
      <div className="section-kicker"><span>02</span> / TRACK RECORD</div>
      <div className="section-heading">
        <h2>Work we have<br />already shipped.</h2>
        <p>
          Selected work our members delivered as employees or independent engineers, before {brand.name}.
          It was not done under the {brand.name} name, and client names are withheld.
        </p>
      </div>
      <ol className="record">
        {trackRecord.map((item, index) => (
          <li key={item.title}>
            <span className="record-index">{String(index + 1).padStart(2, '0')} / {item.domain}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
