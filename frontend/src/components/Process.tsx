import { engagements, steps } from '../content'

const nodes = [
  { x: 100, y: 60, label: 'REQUIREMENTS', lx: 100, ly: 36, anchor: 'start' },
  { x: 260, y: 180, label: 'ARCHITECTURE', lx: 236, ly: 186, anchor: 'end' },
  { x: 500, y: 300, label: 'IMPLEMENTATION', lx: 500, ly: 334, anchor: 'middle' },
  { x: 740, y: 180, label: 'INTEGRATION TEST', lx: 764, ly: 186, anchor: 'start' },
  { x: 900, y: 60, label: 'VALIDATION', lx: 900, ly: 36, anchor: 'end' },
] as const

function VModel() {
  return (
    <svg className="vmodel" viewBox="0 0 1000 350" aria-hidden="true" focusable="false">
      <path d="M100 60H900M260 180H740" className="v-trace" />
      <text x="500" y="52" textAnchor="middle" className="v-note">VALIDATES</text>
      <text x="500" y="172" textAnchor="middle" className="v-note">VERIFIES</text>
      <path d="M100 60 420 300H580L900 60" className="v-arm" pathLength={1} />
      <path d="M100 60 420 300H580L900 60" className="v-packet" pathLength={100} />
      {nodes.map((node, index) => (
        <g key={node.label} className="v-node" style={{ transitionDelay: 300 + index * 220 + 'ms' }}>
          <rect x={node.x - 9} y={node.y - 9} width="18" height="18" />
          <text x={node.lx} y={node.ly} textAnchor={node.anchor} className="v-label">{node.label}</text>
        </g>
      ))}
    </svg>
  )
}

export function Process() {
  return (
    <section id="approach" className="section">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">How we work</p>
          <h2>Good engineering<br />is visible engineering.</h2>
          <p className="section-lead">
            We worked in the V-model on regulated automotive programs, and we keep its discipline on every project:
            requirements you can trace and results you can verify, at a pace that suits the work.
          </p>
        </header>
        <div className="vmodel-wrap" data-reveal><VModel /></div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal style={{ transitionDelay: index * 80 + 'ms' }}>
              <p className="step-meta"><span>0{index + 1}</span>{step.stage}</p>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="engagements" data-reveal>
          <h3 className="kicker">Collaboration models</h3>
          <dl>
            {engagements.map(item => (
              <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
