import { expect, test } from 'vitest'
import { brand } from './brand'

test('brand has a name, tagline and a valid contact email', () => {
  expect(brand.name.trim()).not.toBe('')
  expect(brand.tagline.trim()).not.toBe('')
  expect(brand.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/)
})
