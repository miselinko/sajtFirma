import { engagements, practicalities, steps } from '../content'

export function Approach() {
  return (
    <section id="approach" className="approach">
      <div className="shell section">
        <div className="section-kicker"><span>04</span> / HOW WE WORK</div>
        <div className="section-heading">
          <h2>Good engineering<br />is visible engineering.</h2>
          <p>Clear scope, shared technical context and evidence of progress. The same way we worked on regulated automotive programs.</p>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-index">0{index + 1} <span aria-hidden="true">—</span></span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="engagement-header">
          <span className="section-kicker">COLLABORATION MODELS</span>
          <h3>Fit the work to your team.</h3>
        </div>
        <div className="engagements">
          {engagements.map((item, index) => (
            <article key={item.title}>
              <span className="engagement-index">0{index + 1} /</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <dl className="practicalities">
          {practicalities.map(item => (
            <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
