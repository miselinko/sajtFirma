import { team } from './team'

// Site copy. Every claim here must be traceable to a team member's verified experience.

export const services = [
  {
    number: '01',
    glyph: 'lane',
    label: 'Automotive',
    title: 'Automotive & ADAS software',
    description: 'Function and platform software for vehicle ECUs, developed in Automotive SPICE environments with full requirements traceability.',
    items: [
      'ADAS function development, model-based in MATLAB / Simulink',
      'AUTOSAR Classic SWCs, RTE integration and BSW configuration',
      'Test frameworks for AUTOSAR Adaptive components',
      'CAN / CAN-FD, ARXML and trace analysis (CANoe, BLF / ASC)',
      'Root-cause analysis of field-reported issues',
    ],
    evidence: 'ADAS functions shipping in series-production vehicles on three hardware platforms.',
  },
  {
    number: '02',
    glyph: 'chip',
    label: 'Embedded',
    title: 'Embedded systems & real-time C++',
    description: 'Software close to the hardware, and the hardware itself when the project needs it.',
    items: [
      'C / C++ firmware for STM32, TI ARM and DSP, MSP430 and PIC',
      'FreeRTOS, bare-metal and interrupt-driven designs',
      'Real-time, multithreaded C++ on Linux',
      'Measurement hardware and PCB design',
      'Data acquisition, monitoring and SCADA software',
    ],
    evidence: 'Measurement and monitoring devices for power utilities, from schematic to firmware to control room.',
  },
  {
    number: '03',
    glyph: 'vmodel',
    label: 'Assurance',
    title: 'Test automation, verification & validation',
    description: 'Requirements you can trace, tests you can trust and releases you can repeat.',
    items: [
      'Requirements engineering and traceability (DOORS, codebeamer)',
      'Unit and integration testing with GoogleTest, GoogleMock and pytest',
      'MiL / SiL, smoke and black-box testing',
      'CI/CD pipelines with Jenkins, GitHub Actions, Docker and CMake',
      'Release management and customer release notes',
    ],
    evidence: 'A smoke-test component used daily by 10+ teams; sanitizer-based CI that surfaced 10+ hidden race conditions.',
  },
  {
    number: '04',
    glyph: 'vision',
    label: 'Intelligence',
    title: 'Applied AI & computer vision',
    description: 'Machine learning that runs in production, not only in a notebook.',
    items: [
      'Object detection and tracking with YOLO and OpenCV',
      'Dataset preparation, augmentation and model evaluation',
      'ML inside safety-relevant decision logic',
      'MLOps: experiment tracking, drift monitoring, AWS deployment',
      'GPU computing with CUDA',
    ],
    evidence: 'A person-detection pipeline in production for site safety; an ML classifier integrated into a production ADAS function.',
  },
  {
    number: '05',
    glyph: 'stack',
    label: 'Products',
    title: 'Web, mobile & backend development',
    description: 'Complete digital products on a maintainable foundation, from the API to the app store.',
    items: [
      'Backend APIs with Django REST Framework, FastAPI and Flask',
      'Web applications in React and TypeScript',
      'Mobile apps with React Native and Expo',
      'PostgreSQL, MySQL, authentication and security',
      'Docker and cloud deployment',
    ],
    evidence: 'A marketplace platform with REST backend, web app and Android app, designed and shipped end to end.',
  },
] as const

export const industries = ['Automotive', 'Energy & power utilities', 'Industrial measurement', 'Traffic & transportation', 'Workplace safety'] as const

// Work delivered by team members before AVELCORIS. Client names are withheld on purpose.
export const trackRecord = [
  {
    domain: 'Automotive · ADAS',
    title: 'Highway assist functions for a European car manufacturer',
    description: 'Lane-change assist and lane-departure warning shipping in series-production vehicles on three hardware platforms, plus the state logic behind lane, travel and emergency assist. A 50+ engineer program run under Automotive SPICE.',
    tags: ['Simulink', 'C', 'ASPICE', 'Hybrid ML / rule-based logic'],
  },
  {
    domain: 'Automotive · Real-time',
    title: 'In-vehicle time synchronization platform',
    description: 'Real-time C++ for a platform now deployed across millions of vehicles: thread pools and message passing, sanitizer-based CI, Python ARXML tooling and 10+ customer releases.',
    tags: ['C++', 'Concurrency', 'GoogleTest', 'Jenkins'],
  },
  {
    domain: 'Automotive · Test infrastructure',
    title: 'Smoke-test component for an AUTOSAR Classic stack',
    description: 'Architecture and C implementation of a reusable software component that let 10+ teams verify their own components, with unit and integration tests and per-team integration support.',
    tags: ['AUTOSAR Classic', 'ARXML', 'C', 'GoogleTest'],
  },
  {
    domain: 'Computer vision',
    title: 'Person detection and tracking for site safety',
    description: 'An end-to-end pipeline running in production for an external client: fine-tuned YOLOv8 detection, video tracking, optical-flow filtering and projection onto a 2D site map.',
    tags: ['YOLOv8', 'OpenCV', 'Python', 'AWS'],
  },
  {
    domain: 'Embedded · Energy',
    title: 'Measurement and monitoring equipment for power utilities',
    description: 'Hardware, firmware and acquisition software for transformer thermal monitoring, current-transformer calibration and generator stator testing. Related research published in IEEE Transactions on Intelligent Transportation Systems and at CIGRE and CIRED.',
    tags: ['STM32', 'FreeRTOS', 'Altium', 'C#'],
  },
  {
    domain: 'Web & mobile',
    title: 'Marketplace platform: API, web and Android app',
    description: 'An independent product built end to end: Django REST backend, React and TypeScript web app, React Native app with real-time GPS tracking and an LLM-based booking assistant.',
    tags: ['Django', 'React', 'React Native', 'PostgreSQL'],
  },
] as const

// Small first steps, so both sides get evidence before a larger commitment.
export const starters = [
  {
    title: 'Automation & reliability sprint',
    what: 'Regression automation, flaky tests, build and release pipelines, Python and C++ tooling.',
    forWhom: 'Teams whose testing or releases have become the bottleneck.',
  },
  {
    title: 'Full-stack delivery pod',
    what: 'A small team that owns a backend, web or mobile module, an API or an integration end to end.',
    forWhom: 'Agencies and product teams with more work than capacity.',
  },
  {
    title: 'Vision & ML integration pilot',
    what: 'A bounded pilot on your own data and business problem: detection, tracking or model integration.',
    forWhom: 'Industrial integrators and product companies working with video.',
  },
  {
    title: 'Code & architecture review',
    what: 'A paid review of an existing codebase with findings, risks and a realistic plan for the next phase.',
    forWhom: 'Anyone about to scale, rescue or hand over a system.',
  },
] as const

export const engagements = [
  { title: 'Work package', description: 'A complete project or a bounded part of one, with acceptance criteria agreed up front and ownership through verification.' },
  { title: 'Team extension', description: 'Individual engineers joining your team where you need particular skills or more capacity.' },
  { title: 'Dedicated team', description: 'A stable team working alongside yours on a shared roadmap with regular delivery.' },
  { title: 'Subcontracting', description: 'For agencies and engineering firms: we deliver a defined part of your client project under your process.' },
] as const

// The V-model the team worked in on automotive programs, used for every engagement.
export const steps = [
  { title: 'Understand', stage: 'Requirements', description: 'Align on the problem, constraints, interfaces and what success looks like.' },
  { title: 'Define', stage: 'Architecture', description: 'Agree on scope, responsibilities, deliverables and the evidence needed for acceptance.' },
  { title: 'Deliver', stage: 'Implementation', description: 'Work in small, reviewable increments with transparent technical decisions.' },
  { title: 'Verify', stage: 'Integration & validation', description: 'Test against the agreed criteria and leave the next engineer a clear handover.' },
] as const

export const proofs = [
  { title: 'Series production', detail: 'ADAS functions shipping in production vehicles' },
  { title: 'Millions of vehicles', detail: 'Real-time C++ running across a vehicle fleet' },
  { title: 'Nearly 20 years', detail: 'Embedded hardware, firmware and measurement systems' },
  { title: 'Production CV', detail: 'Detection and tracking pipeline running in production' },
  { title: 'PhD · IEEE', detail: 'Doctorate in signals and systems, IEEE Transactions paper' },
] as const

const contactPerson = team.find(member => member.contact)?.name ?? 'Our client lead'

export const faq = [
  {
    question: 'Are you a registered company?',
    answer: 'Not yet. We are an independent group of engineers who have worked together for years on large automotive programs. We set up the appropriate legal entity and contract before any commercial engagement starts.',
  },
  {
    question: 'How do we start?',
    answer: 'Usually with a small, clearly scoped first step: a review, a pilot or a single work package. It gives both sides real evidence before a larger commitment.',
  },
  {
    question: 'Do you work with agencies and engineering firms?',
    answer: 'Yes. We can deliver a defined part of your client project as a subcontractor, following your process and quality requirements.',
  },
  {
    question: 'Where are you based and how do you work?',
    answer: 'Belgrade, Serbia, on CET / CEST with full overlap with European working hours. We work remotely and use English for all communication and documentation.',
  },
  {
    question: 'Who will we talk to?',
    answer: `${contactPerson} handles the first contact and organisation. An engineer with the relevant background joins every technical conversation.`,
  },
  {
    question: 'Can you sign an NDA and share engineer profiles?',
    answer: 'Yes. We are happy to sign an NDA before technical details are shared, and detailed profiles of the engineers relevant to your project are available on request.',
  },
] as const

export const interests = [...services.map(service => service.title), ...starters.map(starter => starter.title), 'Team extension or dedicated team', 'Other / not sure'] as const

export function buildBrief(name: string, company: string, interest: string, details: string) {
  return ['Project inquiry', '', 'Name: ' + name.trim(), 'Company: ' + company.trim(), 'Area: ' + interest, '', 'Project details:', details.trim()].join('\n')
}

export function buildMailto(email: string, subject: string, body: string) {
  return 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}

// Some email apps cut or ignore mailto links longer than ~2000 characters.
export const MAX_MAILTO_LENGTH = 1800
const PASTE_HINT = '(The description is too long for an email link. Please paste it here: it is shown on the website, ready to copy.)'

/**
 * Full brief in the email when it fits; otherwise the contact lines plus a request to paste the text,
 * and if even that is too long (very long names), a fixed short subject and body.
 * The caller keeps the full brief on the page for copying.
 */
export function mailtoForBrief(email: string, subject: string, brief: string) {
  const full = buildMailto(email, subject, brief)
  if (full.length <= MAX_MAILTO_LENGTH) return { href: full, truncated: false }
  const header = brief.slice(0, brief.indexOf('Project details:') + 'Project details:'.length)
  const shortened = buildMailto(email, subject, header + '\n' + PASTE_HINT)
  if (shortened.length <= MAX_MAILTO_LENGTH) return { href: shortened, truncated: true }
  return { href: buildMailto(email, 'Project inquiry', 'Project inquiry\n\n' + PASTE_HINT), truncated: true }
}
