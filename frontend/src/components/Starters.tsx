import { starters } from '../content'
import { Arrow } from './icons'

export function Starters() {
  return (
    <section id="start" className="section section-dark">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">Ways to start</p>
          <h2>Start small.<br />Decide on evidence.</h2>
          <p className="section-lead">A first engagement with a clear scope and a result you can judge, before anyone commits to more.</p>
        </header>
        <ol className="starters">
          {starters.map((starter, index) => (
            <li key={starter.title} className="starter" data-reveal style={{ transitionDelay: index * 80 + 'ms' }}>
              <span className="starter-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{starter.title}</h3>
              <p>{starter.what}</p>
              <p className="starter-for"><span>For</span>{starter.forWhom}</p>
            </li>
          ))}
        </ol>
        <a href="#contact" className="text-link text-link-light" data-reveal>Ask about a first step <Arrow /></a>
      </div>
    </section>
  )
}
