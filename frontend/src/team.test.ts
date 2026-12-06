import { expect, test } from 'vitest'
import { team } from './team'

test('team members are unique and link to LinkedIn over https', () => {
  expect(new Set(team.map(member => member.name)).size).toBe(team.length)
  expect(new Set(team.map(member => member.initials)).size).toBe(team.length)
  for (const member of team) expect(member.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//)
})

test('there is a first point of contact', () => {
  expect(team.some(member => member.contact)).toBe(true)
})

test('summaries are either missing or real text', () => {
  for (const member of team) if (member.summary !== undefined) expect(member.summary.trim().length).toBeGreaterThan(20)
})

test('names are plain names, without titles or degrees', () => {
  for (const member of team) expect(member.name).not.toMatch(/,|PhD|Dr\.|MSc|BSc/)
})
