import { useState } from 'react'
import type { FormEvent } from 'react'
import { brand } from './brand'
import { buildBrief, capabilities, engagements, interests, steps } from './content'

const navigation = [
  ['Expertise', '#expertise'], ['Approach', '#approach'], ['About', '#about'],
] as const

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="arrow-icon"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M3 12h17m-7-7 7 7-7 7'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/></svg>
}

function Mark() {
  return <svg aria-hidden="true" viewBox="0 0 44 44" fill="none" className="brand-mark"><path d="M3 35 19 5h6l16 30H31L22 17 13 35H3Z" fill="currentColor"/><path d="M17 35h10l-5-9-5 9Z" fill="currentColor"/></svg>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <div className="shell header-inner">
      <a href="#top" className="brand" aria-label={brand.name + ' home'} onClick={() => setMenuOpen(false)}><Mark/><span>{brand.name}<small>ENGINEERING STUDIO</small></span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
      <nav id="site-nav" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Work with us <Arrow diagonal/></a>
      </nav>
    </div>
  </header>
}

function EngineeringDrawing() {
  const [paused, setPaused] = useState(false)
  return <figure className="drawing drawing-motion" data-paused={paused}>
    <div className="drawing-label"><span>FIG. 01 / SYSTEM ANATOMY</span><span>NOT TO SCALE</span></div>
    <svg viewBox="0 0 560 410" role="img" aria-labelledby="drawing-title drawing-description" className="drawing-svg">
      <title id="drawing-title">Exploded view of an abstract engineering system</title>
      <desc id="drawing-description">Three isometric layers represent software, logic and hardware connected by a common vertical axis.</desc>
      <defs>
        <pattern id="drawing-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#b8bcb5" strokeWidth=".5" opacity=".35"/></pattern>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v7" stroke="#466b58" opacity=".3"/></pattern>
      </defs>
      <rect x="0" y="0" width="560" height="410" fill="url(#drawing-grid)"/>
      <g fill="none" stroke="#88978b" strokeWidth="1" strokeDasharray="4 5"><path d="M280 30v353M120 118v194M440 118v194M280 198v176"/><path d="M69 358h423M69 52h423"/></g>
      <g aria-hidden="true" fill="none" strokeLinecap="round">
        <path className="drawing-signal" d="M280 351V44" stroke="#739653" strokeWidth="2.5" strokeDasharray="7 300"/>
        <path className="drawing-signal drawing-signal-secondary" d="M120 280V108M440 280V108" stroke="#507c51" strokeWidth="1.5" strokeDasharray="4 168"/>
      </g>
      <g stroke="#233f34" strokeWidth="1.1" strokeLinejoin="round">
        <g className="drawing-layer drawing-layer-base"><path d="m120 280 160-78 160 78-160 78z" fill="#b5c8ad"/><path d="m120 280 160 78v15l-160-78z" fill="#6f9377"/><path d="m280 358 160-78v15l-160 78z" fill="#4c7056"/><path d="m120 280 160-78 160 78-160 78z" fill="url(#hatch)"/><path d="m171 280 109-53 109 53-109 53z" fill="#d9e0cc"/><path d="m220 280 60-29 60 29-60 29z" fill="#adc1a5"/></g>
        <g className="drawing-layer drawing-layer-logic"><path d="m120 194 160-78 160 78-160 78z" fill="#f0eee4"/><path d="m120 194 160 78v10l-160-78z" fill="#bdc4b4"/><path d="m280 272 160-78v10l-160 78z" fill="#96aa91"/><path d="m195 194 85-41 85 41-85 41z" fill="#d9e1d0"/><path d="m249 194 31-15 31 15-31 15z" fill="#1f4736"/><g fill="none"><path d="m249 194-37 0-22-11m121 11h37l22 11m-90-26v-25m0 55v25m-42-40-23 11m107-11 23-11"/><path d="m158 194 24-12m196 24 24-12m-122 57 24-12m-48-90 24-12"/></g><g fill="#1f4736"><circle cx="190" cy="183" r="3"/><circle cx="370" cy="205" r="3"/><circle cx="280" cy="154" r="3"/><circle cx="280" cy="234" r="3"/></g></g>
        <g className="drawing-layer drawing-layer-top"><path d="m120 108 160-78 160 78-160 78z" fill="#faf8ef"/><path d="m120 108 160 78v8l-160-78z" fill="#c8cfc2"/><path d="m280 186 160-78v8l-160 78z" fill="#a9b8a6"/><path d="m178 108 102-50 102 50-102 50z" fill="none"/><path d="m202 108 78-38 78 38-78 38z" fill="#234b3a"/><path className="drawing-core" d="m244 108 36-18 36 18-36 18z" fill="#d5e6ba"/><g fill="none" stroke="#d5e6ba"><path d="m225 108 55-27 55 27-55 27z"/><path d="m254 108 26-13 26 13-26 13z"/></g></g>
      </g>
      <g fontFamily="monospace" fontSize="10" fill="#294537" stroke="#587060" strokeWidth=".8">
        <g className="drawing-layer drawing-layer-top"><path d="M440 108h49l15-16" fill="none"/><text x="480" y="83" stroke="none">SOFTWARE</text></g>
        <g className="drawing-layer drawing-layer-logic"><path d="M440 194h49l15-16" fill="none"/><text x="480" y="169" stroke="none">LOGIC</text></g>
        <g className="drawing-layer drawing-layer-base"><path d="M440 280h49l15-16" fill="none"/><text x="480" y="255" stroke="none">SYSTEM</text></g>
        <g stroke="none"><text x="21" y="45">A–01</text><text x="21" y="395">X / Y / Z</text></g>
      </g>
      <g stroke="#294537" fill="none"><path d="M20 57v-10h10M530 395h10v-10M20 385v10h10M530 47h10v10"/></g>
    </svg>
    <figcaption>
      <span><i/> Interconnected by design.</span>
      <button className="drawing-motion-toggle" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play illustration animation' : 'Pause illustration animation'}>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">{paused ? <path d="M5 3l8 5-8 5z"/> : <path d="M4 3h3v10H4zM9 3h3v10H9z"/>}</svg>
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
      <span className="drawing-static-index">01—03</span>
    </figcaption>
  </figure>
}

function Hero() {
  return <section className="hero shell" id="top">
    <div className="hero-copy">
      <p className="eyebrow"><span className="dot"/> INDEPENDENT ENGINEERING TEAM <span className="slash">/</span> BELGRADE, RS</p>
      <h1>Built for<br/>the <em>complex.</em></h1>
      <p className="hero-intro">From embedded systems to digital products. We bring software engineering, verification and applied intelligence together for teams building what matters.</p>
      <div className="hero-actions"><a href="#contact" className="button primary">Discuss your project <Arrow diagonal/></a><a href="#expertise" className="text-link">Explore our expertise <Arrow/></a></div>
    </div>
    <EngineeringDrawing/>
    <div className="hero-foot"><span>01 / ENGINEERING WITHOUT THE NOISE</span><span>EMBEDDED · QUALITY · INTELLIGENCE · DIGITAL</span></div>
  </section>
}

function Expertise() {
  const [active, setActive] = useState<string>('01')
  return <section id="expertise" className="section shell">
    <div className="section-kicker"><span>01</span> / CAPABILITIES</div>
    <div className="section-heading"><h2>Different disciplines.<br/>One engineering mindset.</h2><p>From the first requirement to the final release, we focus on the parts of software that need careful engineering.</p></div>
    <div className="capabilities">
      {capabilities.map(item => {
        const open = item.number === active
        return <article key={item.number} className={'capability ' + (open ? 'capability-open' : '')}>
          <h3><button aria-expanded={open} aria-controls={'cap-' + item.number} onClick={() => setActive(open ? '' : item.number)}><span className="cap-number">{item.number}</span><span className="cap-title">{item.title}<small>{item.label}</small></span><span className="cap-toggle" aria-hidden="true">{open ? '−' : '+'}</span></button></h3>
          <div id={'cap-' + item.number} hidden={!open} className="cap-body"><p>{item.description}</p><ul>{item.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul></div>
        </article>
      })}
    </div>
  </section>
}

function Approach() {
  return <section id="approach" className="approach">
    <div className="shell section">
      <div className="section-kicker"><span>02</span> / HOW WE WORK</div>
      <div className="section-heading"><h2>Good engineering<br/>is visible engineering.</h2><p>Clear scope, shared technical context and evidence of progress. No black boxes, no unnecessary layers.</p></div>
      <ol className="steps">{steps.map((step, index) => <li key={step.title}><span className="step-index">0{index+1} <span aria-hidden="true">—</span></span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
      <div className="engagement-header"><span className="section-kicker">COLLABORATION MODELS</span><h3>Fit the work to your team.</h3></div>
      <div className="engagements">{engagements.map((item, index) => <article key={item.title}><span className="engagement-index">0{index+1} /</span><h4>{item.title}</h4><p>{item.description}</p></article>)}</div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="section shell about">
    <div className="section-kicker"><span>03</span> / THE TEAM</div>
    <div className="about-layout"><div><h2>Engineers first.<br/>Partners by choice.</h2><p className="about-lead">An independent team based in Serbia, bringing together experience in automotive software, embedded systems, quality engineering, computer vision and application development.</p><p>We are building a practice around direct communication, technical ownership and long-term collaboration. We work across disciplines without losing sight of the details.</p></div><aside className="field-note"><div className="section-kicker">FIELD NOTE / 001</div><div className="coordinate-art" aria-hidden="true"><span>+</span><span>44°49′ N</span><span>20°27′ E</span><span>+</span></div><h3>Based in Belgrade.<br/>Open to working beyond it.</h3><p>European time zone · Remote collaboration · International partnerships</p></aside></div>
  </section>
}

function Contact() {
  const [brief, setBrief] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBrief(buildBrief(String(data.get('name') || ''), String(data.get('company') || ''), String(data.get('interest') || ''), String(data.get('details') || '')))
    setCopyStatus('')
  }
  async function copy() {
    try { await navigator.clipboard.writeText(brief); setCopyStatus('Copied to clipboard.') }
    catch { setCopyStatus('Copy the text manually from the field below.') }
  }
  return <section id="contact" className="contact">
    <div className="shell section contact-layout"><div><div className="section-kicker"><span>04</span> / CONTACT</div><h2>Let's get<br/>to work.</h2><p>Tell us what you're building, where you need support and what a good outcome looks like.</p><div className="contact-note"><span className="dot"/> Project inquiry builder<span>Preview site — email delivery is not connected yet. Your details stay in this browser session.</span></div></div>
    <form onSubmit={prepare} className="brief-form"><div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={120}/></label><label>Company<input name="company" autoComplete="organization" required maxLength={120}/></label></div><label>Area of interest<select name="interest" required defaultValue=""><option value="" disabled>Select an area</option>{interests.map(interest => <option key={interest}>{interest}</option>)}</select></label><label>What are you working on?<textarea name="details" required rows={4} maxLength={3000} placeholder="Project, scope, timeline or technical challenge…"/></label><button className="button primary" type="submit">Prepare project brief <Arrow diagonal/></button>{brief && <div className="brief-result"><label>Your project brief<textarea value={brief} readOnly rows={7}/></label><button type="button" className="button secondary" onClick={copy}>Copy brief</button><p role="status">{copyStatus}</p></div>}</form></div>
  </section>
}

export function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><Expertise/><Approach/><About/><Contact/></main><footer className="site-footer"><div className="shell footer-inner"><a href="#top" className="brand"><Mark/><span>{brand.name}<small>SOFTWARE & ENGINEERING</small></span></a><span>Independent engineering team · {brand.location}</span><a href="#top" className="text-link">Back to top ↑</a></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} {brand.name}</span><span>Working brand · Website preview</span></div></footer></>
}
