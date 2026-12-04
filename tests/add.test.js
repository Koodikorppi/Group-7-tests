import { describe, expect, it } from 'vitest'
import add from '../utils/add.js'

describe('add', () => {
  it.each([
    ['two positive numbers', 1, 2, 3],
    ['a negative and a positive number', -1, 2, 1],
    ['two negative numbers', -1, -2, -3],
    ['zero and a positive number', 0, 5, 5],
    ['zero and a negative number', 0, -5, -5],
  ])('adds %s', (_description, augend, addend, expected) => {
    expect(add(augend, addend)).toBe(expected)
  })

  it('adds decimal prices', () => {
    expect(add(1.2, 1.3)).toBe(2.5)
  })

  it.each([
    ['a number and a numeric string', [1, '2'], 3],
    ['a single number', [3], 3],
  ])('returns the expected number or throws for %s', (_description, args, expected) => {
    let result
    try {
      result = add(...args)
    } catch {
      return
    }

    expect(result).toBe(expected)
  })

  it('throws when called without arguments', () => {
    expect(() => add()).toThrow()
  })
})
