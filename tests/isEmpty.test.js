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

describe('isEmpty - AI-assisted cases', () => {
  it('ignores inherited enumerable properties', () => {
    const product = Object.create({ category: 'Fruit' })

    expect(isEmpty(product)).toBe(true)
  })

  it('ignores non-enumerable own properties', () => {
    const product = Object.defineProperty({}, 'id', { value: 'apple' })

    expect(isEmpty(product)).toBe(true)
  })

  it('counts an enumerable own property even when its value is undefined', () => {
    expect(isEmpty({ price: undefined })).toBe(false)
  })

  it('treats a sparse array with positive length as nonempty', () => {
    expect(isEmpty(new Array(2))).toBe(false)
  })

  it.each([
    ['an empty typed array', new Uint8Array(0), true],
    ['a typed array containing zero', new Uint8Array([0]), false],
  ])('checks %s by length', (_description, value, expected) => {
    expect(isEmpty(value)).toBe(expected)
  })
})
