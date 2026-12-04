import { describe, expect, it } from 'vitest'
import isEmpty from '../utils/isEmpty.js'


describe('isEmpty', () => {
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
