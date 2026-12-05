import { team } from '../team'
import { Arrow } from './icons'

export function Team() {
  return (
    <section id="team" className="section shell">
      <div className="section-kicker"><span>03</span> / TEAM</div>
      <div className="section-heading">
        <h2>The people<br />you will work with.</h2>
        <p>We have worked together on large automotive programs, so you get a team that already knows how to work together.</p>
      </div>
      <ul className="team">
        {team.map(member => (
          <li key={member.name} className="member">
            <span className="member-initials" aria-hidden="true">{member.initials}</span>
            <div className="member-head">
              <h3>{member.name}</h3>
              <p className="member-role">{member.role}{member.contact && <span className="member-badge">First contact</span>}</p>
            </div>
            <p className="member-summary">{member.summary ?? 'Profile details in preparation.'}</p>
            <div className="member-meta">
              <ul className="tags">{member.focus.map(item => <li key={item}>{item}</li>)}</ul>
              <a className="text-link" href={member.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <Arrow diagonal /><span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
