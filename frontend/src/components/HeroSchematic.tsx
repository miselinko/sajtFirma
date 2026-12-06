import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

// Signal path from sensor to screen: the range of systems the team has built.
// Pure SVG + CSS animation. The button pauses every decorative loop on the page (html[data-motion]);
// with prefers-reduced-motion the loops start paused and the visitor can choose to play them.

const traces = [
  { id: 'cam-ecu', d: 'M204 108H262V176', dur: 2.6, delay: 0 },
  { id: 'ecu-bus', d: 'M236 290H128V352', dur: 2.2, delay: 0.9 },
  { id: 'ecu-api', d: 'M388 214H458V160', dur: 2.4, delay: 0.4 },
  { id: 'api-app', d: 'M484 160V300', dur: 2.0, delay: 1.3 },
  { id: 'ecu-app', d: 'M352 328V444H420', dur: 2.8, delay: 1.8 },
] as const

const pinOffsets = [20, 44, 68, 92, 116, 132] as const

function squareWave(x0: number, periods: number, high: number, low: number, period: number) {
  let d = `M${x0} ${low}`
  for (let i = 0; i < periods; i++) {
    const x = x0 + i * period
    d += `H${x + period * 0.25}V${high}H${x + period * 0.6}V${low}H${x + period}`
  }
  return d
}

const busHigh = squareWave(8, 7, 392, 418, 40)
const busLow = squareWave(8, 7, 446, 424, 40)

export function HeroSchematic() {
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true)

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : 'running'
  }, [paused])

  return (
    <figure className="schematic" data-paused={paused}>
      <svg viewBox="0 0 600 560" role="img" aria-labelledby="schematic-title schematic-desc" className="schematic-svg">
        <title id="schematic-title">From sensor to screen</title>
        <desc id="schematic-desc">
          A technical schematic: a camera feeds an embedded control unit, which drives a CAN bus, sends events to a cloud API
          and updates a mobile application. Small signal packets travel along the connections.
        </desc>
        <defs>
          <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" className="fig-dot" /></pattern>
          <clipPath id="scope-clip"><rect x="48" y="364" width="160" height="108" /></clipPath>
          <clipPath id="cam-clip"><rect x="48" y="68" width="144" height="80" /></clipPath>
        </defs>
        <rect width="600" height="560" fill="url(#dot-grid)" />

        {/* Traces and travelling packets */}
        <g className="fig-trace">{traces.map(t => <path key={t.id} d={t.d} />)}</g>
        <g className="fig-packets">
          {traces.map(t => (
            <path key={t.id} d={t.d} pathLength={100} className="fig-packet"
              style={{ '--dur': t.dur + 's', '--delay': t.delay + 's' } as CSSProperties} />
          ))}
        </g>
        <g className="fig-joints">
          {[[204, 108], [262, 176], [236, 290], [128, 352], [388, 214], [458, 160], [484, 160], [484, 300], [352, 328], [420, 444]].map(([x, y]) => (
            <rect key={x + '-' + y} x={x - 3} y={y - 3} width="6" height="6" />
          ))}
        </g>

        {/* 01 Sensor: a tracked target inside a camera frame */}
        <text x="36" y="46" className="fig-label">01 · SENSOR INPUT</text>
        <rect x="36" y="56" width="168" height="104" className="fig-node" />
        <rect x="48" y="68" width="144" height="80" className="fig-screen-light" />
        <g clipPath="url(#cam-clip)">
          <path d="M48 128H192M48 108H192M96 68V148M144 68V148" className="fig-hairline" />
          <g className="cv-target">
            <circle cx="84" cy="98" r="6" className="fig-ink" />
            <path d="M76 132v-18a8 8 0 0 1 16 0v18z" className="fig-ink" />
            <rect x="70" y="86" width="28" height="50" className="cv-box" />
            <text x="70" y="82" className="fig-tiny fig-signal-text">PERSON</text>
          </g>
        </g>
        <path d="M52 72h8M52 72v8M188 72h-8M188 72v8M52 144h8M52 144v-8M188 144h-8M188 144v-8" className="fig-corner" />

        {/* ECU: chip with pins and a pulsing core */}
        <text x="236" y="152" className="fig-label">ECU · C / C++ · RTOS</text>
        <g className="fig-pins">
          {pinOffsets.map(o => (
            <path key={o} d={`M${236 + o} 176v-10M${236 + o} 328v10M236 ${176 + o}h-10M388 ${176 + o}h10`} />
          ))}
        </g>
        <rect x="236" y="176" width="152" height="152" className="fig-node fig-node-strong" />
        <rect x="262" y="202" width="100" height="100" className="fig-die" />
        <path d="M262 226h100M262 278h100M286 202v100M338 202v100" className="fig-hairline" />
        <rect x="298" y="238" width="28" height="28" className="ecu-core" />
        <circle cx="250" cy="190" r="3.5" className="fig-led" />

        {/* 02 Bus: oscilloscope trace of a differential signal */}
        <text x="36" y="342" className="fig-label">02 · CAN-FD BUS</text>
        <rect x="36" y="352" width="184" height="132" className="fig-node" />
        <rect x="48" y="364" width="160" height="108" className="fig-scope" />
        <g clipPath="url(#scope-clip)">
          <path d="M48 391H208M48 418H208M48 445H208M88 364V472M128 364V472M168 364V472" className="fig-scope-grid" />
          <g className="scope-wave">
            <path d={busHigh} transform="translate(40 0)" className="fig-wave" />
            <path d={busLow} transform="translate(40 0)" className="fig-wave fig-wave-dim" />
          </g>
        </g>

        {/* 03 Cloud API: a request log */}
        <text x="404" y="46" className="fig-label">03 · CLOUD · API</text>
        <rect x="404" y="56" width="160" height="104" className="fig-node" />
        <g className="api-log">
          <text x="416" y="84" className="fig-mono">POST /events</text><text x="552" y="84" textAnchor="end" className="fig-mono fig-ok">201</text>
          <text x="416" y="106" className="fig-mono">GET&#160;&#160;/frames</text><text x="552" y="106" textAnchor="end" className="fig-mono fig-ok">200</text>
          <text x="416" y="128" className="fig-mono">GET&#160;&#160;/alerts</text><text x="552" y="128" textAnchor="end" className="fig-mono fig-ok">200</text>
        </g>
        <path d="M416 142h124" className="fig-hairline" />
        <rect x="416" y="146" width="8" height="8" className="api-cursor" />

        {/* 04 App: phone with a live chart */}
        <text x="420" y="290" className="fig-label">04 · WEB / MOBILE</text>
        <rect x="420" y="300" width="132" height="216" rx="16" className="fig-node fig-node-strong" />
        <rect x="430" y="322" width="112" height="172" rx="4" className="fig-screen-light" />
        <path d="M470 311h32" className="fig-ink-line" />
        <path d="M440 336h40M440 346h24" className="fig-ink-line" />
        <path d="M438 420 456 404l14 8 16-24 14 10 16-22 18 12" className="app-chart" pathLength={1} />
        <path d="M438 430h96" className="fig-hairline" />
        <path d="M440 446h70M440 460h52M440 474h62" className="fig-soft-line" />

        <text x="36" y="540" className="fig-label">FIG. 01 — FROM SENSOR TO SCREEN</text>
        <text x="564" y="540" textAnchor="end" className="fig-label">SCHEMATIC · NOT TO SCALE</text>
      </svg>
      <button className="motion-toggle" type="button" onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Play animations' : 'Pause animations'} aria-pressed={paused}>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">{paused ? <path d="M5 3l8 5-8 5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}</svg>
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
    </figure>
  )
}
