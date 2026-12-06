import { faq } from '../content'

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="shell faq-layout">
        <header className="section-head section-head-stacked" data-reveal>
          <p className="kicker">FAQ</p>
          <h2>Straight answers.</h2>
          <p className="section-lead">The questions partners ask us first, answered the way we would answer them on a call.</p>
        </header>
        <div className="faq" data-reveal>
          {faq.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary><span>{item.question}</span><i aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
