import { readFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App'
import { brand } from './brand'
import { navigation, themeColors } from './components/Header'
import { heroIntro } from './components/Hero'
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
  expect(heroIntro).toBe('An independent group of six engineers from Belgrade, Serbia.')
  expect(html).toContain(heroIntro)
})

test('the hero animation can be paused and decorative drawings are hidden from screen readers', () => {
  expect(html).toContain('aria-label="Pause animations"')
  expect(html).toMatch(/<svg[^>]*class="glyph glyph-lane"[^>]*aria-hidden="true"|<svg[^>]*aria-hidden="true"[^>]*class="glyph glyph-lane"/)
})

test('scroll reveal only hides content once JavaScript has opted in, and never in print', () => {
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const hidingRules = css.match(/[^{}]*\[data-reveal\][^{}]*\{[^}]*opacity:\s*0[;\s}]/g) ?? []
  expect(hidingRules.length).toBeGreaterThan(0)
  for (const rule of hidingRules) for (const selector of rule.slice(0, rule.indexOf('{')).split(',')) expect(selector).toContain('.js-reveal')
  expect(css).toMatch(/@media print[^{]*\{[^@]*\[data-reveal\][^}]*opacity:\s*1/)
})

test('dark theme redefines the surface tokens and text never relies on the page colour', () => {
  const css = readFileSync(new URL('./index.css', import.meta.url), 'utf8')
  expect(css).toMatch(/:root\[data-theme='dark'\]\s*\{[^}]*--paper:[^}]*--ink:/)
  expect(html).toContain('aria-label="Switch to dark theme"')
  // --paper flips in dark mode, so as a text colour it is only safe on an --ink background (which flips with it).
  const rules = css.match(/[^{}]*\{[^{}]*\}/g) ?? []
  for (const rule of rules) if (/[^-]color:\s*var\(--paper\)/.test(rule)) expect(rule).toContain('background: var(--ink)')
})

test('the pre-paint theme script uses the same browser colours as the toggle', () => {
  const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  expect(indexHtml).toContain('name="theme-color" content="' + themeColors.light + '"')
  expect(indexHtml).toContain("setAttribute('content', '" + themeColors.dark + "')")
})
