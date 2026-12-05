export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="arrow-icon"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M3 12h17m-7-7 7 7-7 7'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/></svg>
}

export function Mark() {
  return <svg aria-hidden="true" viewBox="0 0 44 44" fill="none" className="brand-mark"><path d="M3 35 19 5h6l16 30H31L22 17 13 35H3Z" fill="currentColor"/><path d="M17 35h10l-5-9-5 9Z" fill="currentColor"/></svg>
}
