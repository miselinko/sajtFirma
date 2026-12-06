import { brand } from '../brand'

/** The mark: an "A" whose crossbar is a digital pulse, a signal crossing the structure. */
export function Mark({ className = 'mark' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={className}>
      <path d="M7 42 24 6l17 36" stroke="currentColor" strokeWidth="5" strokeLinejoin="miter" />
      <path className="mark-pulse" d="M11 31h7v-6h12v6h7" stroke="var(--signal)" strokeWidth="3.5" pathLength={1} />
    </svg>
  )
}

export function Logo({ descriptor = brand.descriptor }: { descriptor?: string }) {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-text">
        <span className="logo-name">{brand.name}</span>
        <span className="logo-descriptor">{descriptor}</span>
      </span>
    </span>
  )
}
