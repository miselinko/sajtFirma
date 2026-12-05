import { expect, test } from 'vitest'
import { buildBrief, capabilities, engagements, interests } from './content'

test('capability IDs are unique and descriptions are present', () => {
  expect(new Set(capabilities.map(item => item.number)).size).toBe(capabilities.length)
  expect(capabilities.every(item => item.deliverables.length > 0)).toBe(true)
})
test('engagements and areas cover the site content', () => {
  expect(engagements).toHaveLength(3)
  expect(capabilities.every(item => interests.some(interest => interest === item.title))).toBe(true)
})
test('brief preserves details, trims fields and does not claim to send', () => {
  expect(buildBrief(' Ana ', ' ACME ', 'Other / not sure', ' A project\nwith details ')).toBe('Project inquiry\n\nName: Ana\nCompany: ACME\nArea: Other / not sure\n\nProject details:\nA project\nwith details')
})
