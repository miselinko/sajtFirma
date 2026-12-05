import { useState } from 'react'

export function EngineeringDrawing() {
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
