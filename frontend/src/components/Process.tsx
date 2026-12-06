import { engagements, steps } from '../content'

type Anchor = 'start' | 'middle' | 'end'
type Layout = {
  className: string
  viewBox: string
  arm: string
  validates: { line: string, x: number, y: number }
  verifies: { line: string, x: number, y: number }
  nodes: readonly { x: number, y: number, lx: number, ly: number, anchor: Anchor }[]
}

const labels = ['REQUIREMENTS', 'ARCHITECTURE', 'IMPLEMENTATION', 'INTEGRATION TEST', 'VALIDATION'] as const

// Wide layout for desktop and a compact one for phones, so labels stay readable on both.
const layouts: readonly Layout[] = [
  {
    className: 'vmodel vmodel-wide',
    viewBox: '0 0 1000 350',
    arm: 'M100 60 420 300H580L900 60',
    validates: { line: 'M100 60H900', x: 500, y: 52 },
    verifies: { line: 'M260 180H740', x: 500, y: 172 },
    nodes: [
      { x: 100, y: 60, lx: 100, ly: 36, anchor: 'start' },
      { x: 260, y: 180, lx: 236, ly: 186, anchor: 'end' },
      { x: 500, y: 300, lx: 500, ly: 334, anchor: 'middle' },
      { x: 740, y: 180, lx: 764, ly: 186, anchor: 'start' },
      { x: 900, y: 60, lx: 900, ly: 36, anchor: 'end' },
    ],
  },
  {
    className: 'vmodel vmodel-compact',
    viewBox: '0 0 400 290',
    arm: 'M110 50 180 230H220L290 50',
    validates: { line: 'M110 50H290', x: 200, y: 42 },
    verifies: { line: 'M145 140H255', x: 200, y: 132 },
    nodes: [
      { x: 110, y: 50, lx: 96, ly: 55, anchor: 'end' },
      { x: 145, y: 140, lx: 131, ly: 145, anchor: 'end' },
      { x: 200, y: 230, lx: 200, ly: 266, anchor: 'middle' },
      { x: 255, y: 140, lx: 269, ly: 145, anchor: 'start' },
      { x: 290, y: 50, lx: 304, ly: 55, anchor: 'start' },
    ],
  },
]

function VModel() {
  return (
    <>
      {layouts.map(layout => (
        <svg key={layout.className} className={layout.className} viewBox={layout.viewBox} aria-hidden="true" focusable="false">
          <path d={layout.validates.line + layout.verifies.line} className="v-trace" />
          <text x={layout.validates.x} y={layout.validates.y} textAnchor="middle" className="v-note">VALIDATES</text>
          <text x={layout.verifies.x} y={layout.verifies.y} textAnchor="middle" className="v-note">VERIFIES</text>
          <path d={layout.arm} className="v-arm" pathLength={1} />
          <path d={layout.arm} className="v-packet" pathLength={100} />
          {layout.nodes.map((node, index) => (
            <g key={labels[index]} className="v-node" style={{ transitionDelay: 300 + index * 220 + 'ms' }}>
              <rect x={node.x - 9} y={node.y - 9} width="18" height="18" />
              <text x={node.lx} y={node.ly} textAnchor={node.anchor} className="v-label">{labels[index]}</text>
            </g>
          ))}
        </svg>
      ))}
    </>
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
