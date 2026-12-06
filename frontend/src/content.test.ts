import { expect, test } from 'vitest'
import { team } from './team'
import { MAX_MAILTO_LENGTH, buildBrief, buildMailto, engagements, faq, industries, interests, mailtoForBrief, proofs, services, starters, trackRecord } from './content'

test('services have unique numbers, items and evidence', () => {
  expect(new Set(services.map(item => item.number)).size).toBe(services.length)
  for (const service of services) {
    expect(service.items.length).toBeGreaterThan(0)
    expect(service.evidence.trim()).not.toBe('')
  }
})

test('every service and first step can be picked in the contact form', () => {
  for (const service of services) expect(interests).toContain(service.title)
  for (const starter of starters) expect(interests).toContain(starter.title)
  expect(new Set(interests).size).toBe(interests.length)
})

test('copy stays honest about the legal status', () => {
  const copy = JSON.stringify({ services, starters, engagements, trackRecord, proofs, answers: faq.map(item => item.answer) })
  expect(copy).not.toMatch(/our clients|certified|registered company|award-winning|trusted by/i)
  expect(faq[0].answer).toMatch(/^Not yet\./)
})

test('content lists are filled', () => {
  expect(engagements.length).toBeGreaterThanOrEqual(3)
  expect(industries.length).toBeGreaterThan(0)
  expect(trackRecord.every(item => item.tags.length > 0)).toBe(true)
})

test('brief preserves details, trims fields and does not claim to send', () => {
  expect(buildBrief(' Ana ', ' ACME ', 'Other / not sure', ' A project\nwith details ')).toBe('Project inquiry\n\nName: Ana\nCompany: ACME\nArea: Other / not sure\n\nProject details:\nA project\nwith details')
})

test('mailto link encodes subject and body', () => {
  const href = buildMailto('contact@example.com', 'Inquiry: A&B', 'Line 1\nLine 2 ?')
  expect(href).toBe('mailto:contact@example.com?subject=Inquiry%3A%20A%26B&body=Line%201%0ALine%202%20%3F')
})

test('short briefs go into the email in full', () => {
  const result = mailtoForBrief('contact@example.com', 'Inquiry', buildBrief('Ana', 'ACME', 'Other / not sure', 'Short text'))
  expect(result.truncated).toBe(false)
  expect(decodeURIComponent(result.href)).toContain('Short text')
})

test('long briefs keep the contact lines and stay under the mailto limit', () => {
  const details = 'čćšđž '.repeat(250)
  const result = mailtoForBrief('contact@example.com', 'Inquiry', buildBrief('Ana', 'ACME', 'Other / not sure', details))
  expect(result.truncated).toBe(true)
  expect(result.href.length).toBeLessThanOrEqual(MAX_MAILTO_LENGTH)
  expect(decodeURIComponent(result.href)).toContain('Company: ACME')
  expect(decodeURIComponent(result.href)).toContain('paste it here')
})

test('the FAQ names the current first point of contact', () => {
  const contact = team.find(member => member.contact)
  expect(faq.some(item => contact && item.answer.includes(contact.name))).toBe(true)
})

test('very long names still produce a mailto link under the limit', () => {
  const emoji = '🚗'.repeat(60)
  const brief = buildBrief(emoji, emoji, 'Other / not sure', 'x'.repeat(1500))
  const result = mailtoForBrief('contact@example.com', 'Project inquiry: ' + emoji, brief)
  expect(result.truncated).toBe(true)
  expect(result.href.length).toBeLessThanOrEqual(MAX_MAILTO_LENGTH)
  expect(decodeURIComponent(result.href)).toContain('paste it here')
})

test('the email body does not claim the clipboard copy succeeded', () => {
  const result = mailtoForBrief('contact@example.com', 'Inquiry', buildBrief('Ana', 'ACME', 'Other / not sure', 'y'.repeat(2000)))
  expect(decodeURIComponent(result.href)).not.toMatch(/was copied/i)
})
