import { describe, expect, it } from 'vitest'
import toNumber from '../utils/toNumber.js'

describe('toNumber', () => {
  it.each([
    ['a search price limit containing whitespace', ' 12.50 ', 12.5],
    ['an updated cart quantity', '3', 3],
    ['a zero cart quantity', '0', 0],
    ['a negative cart quantity', '-2', -2],
    ['an imported price', '4.99', 4.99],
    ['an imported price with more than two decimal places', '4.999', 4.999],
    ['a negative imported price', '-4.99', -4.99],
    ['a price already stored as a number', 12.5, 12.5],
    ['a quantity already stored as zero', 0, 0],
    ['an empty imported price field', '', 0],
    ['a whitespace-only imported price field', '   ', 0],
    ['an imported price explicitly set to null', null, 0],
  ])('converts %s', (_description, input, expected) => {
    expect(toNumber(input)).toBe(expected)
  })

  it.each([
    ['a quantity with a unit suffix', '3 items'],
    ['a malformed imported price', '4.9.9'],
    ['a missing imported price', undefined],
  ])('returns NaN for %s', (_description, input) => {
    expect(toNumber(input)).toBeNaN()
  })
})
