// Small animated technical drawings, one per practice area. Decorative only.
// Loops run only while the service is on screen (.in-view) and stop with the global motion toggle.

export type GlyphKind = 'lane' | 'chip' | 'vmodel' | 'vision' | 'stack'

function Lane() {
  return (
    <>
      <path d="M34 4v92M126 4v92" className="g-line" />
      <path d="M80 -20v140" className="g-lane-dash" />
      <g className="g-car">
        <path d="M103 30q-6 30 0 62" className="g-path" pathLength={1} />
        <rect x="93" y="46" width="20" height="32" rx="3" className="g-solid" />
        <path d="M96 52h14M96 72h14" className="g-paper-line" />
      </g>
      <text x="40" y="92" className="g-text">LKA · ACTIVE</text>
    </>
  )
}

function Chip() {
  return (
    <>
      <path d="M8 34h44M8 50h44M8 66h44M108 34h44M108 50h44M108 66h44" className="g-line" />
      <path d="M8 34h44M108 66h44M8 66h44" className="g-packet" pathLength={100} />
      <rect x="52" y="18" width="56" height="64" className="g-box" />
      <rect x="68" y="38" width="24" height="24" className="g-core" />
      <path d="M60 18v-8M70 18v-8M80 18v-8M90 18v-8M100 18v-8M60 82v8M70 82v8M80 82v8M90 82v8M100 82v8" className="g-line" />
    </>
  )
}

function VModel() {
  return (
    <>
      <path d="M14 14 70 82h20l56-68" className="g-line" />
      <path d="M14 14H146M42 48h76" className="g-dash" />
      {[[14, 14], [42, 48], [80, 82], [118, 48], [146, 14]].map(([x, y], i) => (
        <rect key={i} x={x - 5} y={y - 5} width="10" height="10" className="g-node" style={{ animationDelay: i * 0.45 + 's' }} />
      ))}
      <text x="80" y="40" textAnchor="middle" className="g-text">TRACE</text>
    </>
  )
}

function Vision() {
  return (
    <>
      <rect x="8" y="8" width="144" height="84" className="g-box" />
      <path d="M8 64h144M56 8v84M104 8v84" className="g-hair" />
      <g className="g-target">
        <circle cx="46" cy="38" r="6" className="g-solid" />
        <path d="M38 74V54a8 8 0 0 1 16 0v20z" className="g-solid" />
        <rect x="31" y="24" width="30" height="56" className="g-bbox" />
        <text x="31" y="20" className="g-text g-text-signal">PERSON</text>
      </g>
    </>
  )
}

function Stack() {
  return (
    <>
      <rect x="8" y="12" width="92" height="76" className="g-box" />
      <path d="M8 24h92" className="g-line" />
      <rect x="20" y="62" width="10" height="16" className="g-bar" />
      <rect x="36" y="50" width="10" height="28" className="g-bar" style={{ animationDelay: '.2s' }} />
      <rect x="52" y="40" width="10" height="38" className="g-bar" style={{ animationDelay: '.4s' }} />
      <rect x="68" y="56" width="10" height="22" className="g-bar" style={{ animationDelay: '.6s' }} />
      <rect x="120" y="16" width="32" height="68" rx="6" className="g-box" />
      <path d="M100 50h20" className="g-line" />
      <path d="M100 50h20" className="g-packet" pathLength={100} />
      <path d="M128 30h16M128 38h10" className="g-line" />
    </>
  )
}

const glyphs = { lane: Lane, chip: Chip, vmodel: VModel, vision: Vision, stack: Stack }

export function ServiceGlyph({ kind }: { kind: GlyphKind }) {
  const Glyph = glyphs[kind]
  return (
    <svg className={'glyph glyph-' + kind} viewBox="0 0 160 100" aria-hidden="true" focusable="false">
      <Glyph />
    </svg>
  )
}
