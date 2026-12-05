import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App'
import { brand } from './brand'
import { navigation } from './components/Header'
import { teamIntro } from './components/Hero'
import { team } from './team'

const html = renderToString(<App />)

test('every navigation target exists on the page', () => {
  for (const [, href] of navigation) expect(html).toContain('id="' + href.slice(1) + '"')
  expect(html).toContain('id="contact"')
})

test('contact email and every team member are rendered', () => {
  expect(html).toContain(brand.email)
  for (const member of team) expect(html).toContain(member.name)
})

test('external links open safely', () => {
  const blankLinks = html.match(/<a [^>]*target="_blank"[^>]*>/g) ?? []
  expect(blankLinks.length).toBeGreaterThan(0)
  for (const link of blankLinks) expect(link).toContain('rel="noopener noreferrer"')
})

test('no leftover preview wording', () => {
  expect(html).not.toMatch(/preview site|not connected/i)
})

test('hero team count matches the team list', () => {
  expect(teamIntro).toBe('Six engineers and a client lead from Belgrade.')
  expect(html).toContain(teamIntro)
})
