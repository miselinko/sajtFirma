import { team } from '../team'
import { Arrow } from './icons'

export function Team() {
  return (
    <section id="team" className="section section-tint">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">Team</p>
          <h2>The people<br />you will work with.</h2>
          <p className="section-lead">We have worked together on large automotive programs, so you get a team that already knows how to work together.</p>
        </header>
        <ul className="team">
          {team.map(member => (
            <li key={member.name} className="member" data-reveal>
              <span className="member-initials" aria-hidden="true">{member.initials}</span>
              <div className="member-head">
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                {member.contact && <p className="member-badge">First contact</p>}
              </div>
              <p className={'member-summary' + (member.summary ? '' : ' is-pending')}>{member.summary ?? 'Profile in preparation.'}</p>
              <div className="member-meta">
                <ul className="tags">{member.focus.map(item => <li key={item}>{item}</li>)}</ul>
                <a className="text-link" href={member.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <Arrow diagonal /><span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
