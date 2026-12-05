import { expect, test } from 'vitest'
import { brand } from './brand'

test('brand has a name and tagline', () => {
  expect(brand.name.trim()).not.toBe('')
  expect(brand.tagline.trim()).not.toBe('')
})
