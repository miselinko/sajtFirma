import { expect, test } from 'vitest'
import { brand } from './brand'

test('brand has a name, tagline and a valid contact email', () => {
  expect(brand.name.trim()).not.toBe('')
  expect(brand.tagline.trim()).not.toBe('')
  expect(brand.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/)
})

test('link previews point at a 1200×630 image on the public site', async () => {
  const { readFileSync } = await import('node:fs')
  expect(brand.url).toMatch(/^https:\/\/[^/]+$/)
  const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  expect(indexHtml).toContain('property="og:image" content="%BRAND_URL%/og.png"')
  const png = readFileSync(new URL('../public/og.png', import.meta.url))
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})
