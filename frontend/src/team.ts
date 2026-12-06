// Team profiles. Everything here comes from the members' own CVs or was confirmed by the team.
// A member without a summary is shown as "Profile in preparation"; never fill gaps with guesses.
// Names, links and descriptions are published only with each member's approval.

export type TeamMember = {
  name: string
  initials: string
  role: string
  /** Engineers are counted in the hero; business roles are not. */
  kind: 'engineer' | 'business'
  summary?: string
  focus: readonly string[]
  linkedin: string
  /** First point of contact for new clients. */
  contact?: boolean
}

export const team: readonly TeamMember[] = [
  {
    name: 'Nevena Zdravković',
    initials: 'NZ',
    role: 'Client relations & partnerships',
    kind: 'business',
    summary: 'Your first point of contact. Handles inquiries, introductions and the organisational side of every collaboration.',
    focus: ['Partnerships', 'People & HR'],
    linkedin: 'https://www.linkedin.com/in/nevena-zdravkovic/',
    contact: true,
  },
  {
    name: 'Miloš Milićević',
    initials: 'MM',
    role: 'Software engineer · Team lead',
    kind: 'engineer',
    summary: '7+ years of automotive software: ADAS functions running in series-production vehicles and AUTOSAR Classic components. Has led a team of eight engineers across parallel projects. Also builds full-stack web and mobile products.',
    focus: ['ADAS', 'AUTOSAR Classic', 'C / C++', 'Python', 'Django · React'],
    linkedin: 'https://www.linkedin.com/in/milos-milicevic-1266a0255/',
  },
  {
    name: 'Dejan Misović, PhD',
    initials: 'DM',
    role: 'Senior embedded & systems engineer',
    kind: 'engineer',
    summary: 'PhD in signals and systems. Nearly two decades of hardware, firmware and monitoring systems for the power and transport sectors, followed by AUTOSAR software for automotive ECUs.',
    focus: ['Embedded C / C++', 'STM32 · TI', 'FreeRTOS', 'PCB design', 'AUTOSAR'],
    linkedin: 'https://www.linkedin.com/in/dejan-misovi%C4%87-a9766416/',
  },
  {
    name: 'Miloš Ćoćić',
    initials: 'MĆ',
    role: 'Control & machine learning engineer',
    kind: 'engineer',
    summary: '4+ years on ADAS lateral guidance: situation assessment and state logic behind lane, travel and emergency assist, including an ML-based hands-on detection classifier. Builds production computer-vision pipelines.',
    focus: ['Simulink', 'ADAS', 'Computer vision', 'MLOps', 'AWS'],
    linkedin: 'https://www.linkedin.com/in/milo%C5%A1-%C4%87o%C4%87i%C4%87-b1b545212/',
  },
  {
    name: 'Jovan Rumenić',
    initials: 'JR',
    role: 'Software engineer · Real-time C++',
    kind: 'engineer',
    summary: '5+ years of real-time C++ and Python on an in-vehicle time synchronization platform deployed across millions of vehicles. CI/CD, internal tooling and release management.',
    focus: ['C++', 'Concurrency', 'Python', 'CI/CD', 'CUDA'],
    linkedin: 'https://www.linkedin.com/in/jovan-rumeni%C4%87-3683b61b8/',
  },
  {
    name: 'Nevena Todorović',
    initials: 'NT',
    role: 'Requirements & validation engineer',
    kind: 'engineer',
    focus: ['Requirements', 'Validation', 'Test automation', 'C / C++', 'ASPICE'],
    linkedin: 'https://www.linkedin.com/in/nevena-todorovi%C4%87-8039aa102/',
  },
  {
    name: 'Stevan Milićević',
    initials: 'SM',
    role: 'Automotive software engineer',
    kind: 'engineer',
    focus: ['Automotive software'],
    linkedin: 'https://www.linkedin.com/in/stevan-milicevic-454b12257/',
  },
]

const numberWords = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const engineers = team.filter(member => member.kind === 'engineer').length

/** "six", derived from the list above so copy never drifts from the Team section. */
export const engineerCount = numberWords[engineers] ?? String(engineers)
