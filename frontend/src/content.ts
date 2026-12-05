export const capabilities = [
  { number: '01', label: 'Systems', title: 'Embedded & real-time software', description: 'Software close to the hardware, where timing, interfaces and reliability matter.', deliverables: ['C / C++ and embedded Linux', 'Real-time and concurrent systems', 'Automotive software & integration'] },
  { number: '02', label: 'Assurance', title: 'Verification & validation', description: 'Make complex software easier to trust, change and release.', deliverables: ['Test automation and SIL / MIL', 'Requirements and traceability', 'Static analysis and CI pipelines'] },
  { number: '03', label: 'Intelligence', title: 'AI & computer vision', description: 'Turn data and perception into practical engineering solutions.', deliverables: ['Computer vision and image processing', 'Machine learning integration', 'Data pipelines and prototyping'] },
  { number: '04', label: 'Products', title: 'Web & application engineering', description: 'Build useful digital products with a maintainable technical foundation.', deliverables: ['Python APIs and backend services', 'React web and mobile interfaces', 'Databases, integration and deployment'] },
] as const

export const engagements = [
  { title: 'Dedicated team', description: 'A stable engineering team working alongside yours, with a shared roadmap and regular delivery.' },
  { title: 'Defined work package', description: 'A bounded scope, clear acceptance criteria and ownership from implementation through verification.' },
  { title: 'Specialist support', description: 'Targeted engineering capacity where your existing team needs particular skills or extra bandwidth.' },
] as const

export const steps = [
  { title: 'Understand', description: 'Align on the problem, constraints, interfaces and what success looks like.' },
  { title: 'Define', description: 'Agree on scope, responsibilities, deliverables and the evidence needed for acceptance.' },
  { title: 'Deliver', description: 'Work in small, reviewable increments with transparent technical decisions.' },
  { title: 'Verify', description: 'Test against the agreed criteria and leave the next engineer a clear handover.' },
] as const

export const interests = ['Embedded & real-time software', 'Verification & validation', 'AI & computer vision', 'Web & application engineering', 'Other / not sure'] as const

export function buildBrief(name: string, company: string, interest: string, details: string) {
  return ['Project inquiry', '', 'Name: ' + name.trim(), 'Company: ' + company.trim(), 'Area: ' + interest, '', 'Project details:', details.trim()].join('\n')
}
