import { describe, expect, it } from 'vitest'
import isEmpty from '../utils/isEmpty.js'


describe('isEmpty - Planned cases', () => {
  it.each([
    ['null', null, true],
    ['undefined', undefined, true],
    ['a number', 5, true],
    ['a populated array', [1, 2, 3], false],
    ['an empty array', [], true],
    ['a populated object', { a: 1 }, false],
    ['an empty object', {}, true],
    ['a nonempty string', 'abc', false],
    ['an empty string', '', true],
    ['a populated map', new Map([['apple', 10]]), false],
    ['an empty map', new Map(), true],
    ['a populated set', new Set([1, 2, 3]), false],
    ['an empty set', new Set(), true],
  ])('checks %s', (_description, value, expected) => {
    expect(isEmpty(value)).toBe(expected)
  })
})

describe('isEmpty - AI-assisted cases for search, checkout, and product entry', () => {
  it.each([
    ['no matching products', [], true],
    ['a match with no optional category or contents', [{ name: 'Apple', price: 2 }], false],
  ])('checks search results with %s', (_description, results, expected) => {
    expect(isEmpty(results)).toBe(expected)
  })

  it.each([
    ['no line items', [], true],
    ['one line item', [{ productId: 'apple', quantity: 1 }], false],
  ])('checks a checkout cart with %s', (_description, lineItems, expected) => {
    expect(isEmpty(lineItems)).toBe(expected)
  })

  it.each([
    ['a blank product name', '', true],
    ['a missing price', undefined, true],
    ['a missing producer', null, true],
    ['a blank optional category', '', true],
    ['a supplied product name', 'Apple', false],
  ])('checks product entry with %s', (_description, value, expected) => {
    expect(isEmpty(value)).toBe(expected)
  })
})
