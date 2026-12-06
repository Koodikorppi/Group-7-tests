import { describe, expect, it } from 'vitest'
import add from '../utils/add.js'

describe('add - Planned cases', () => {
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

describe('add - AI-assisted cases', () => {
  it('returns zero when a refund cancels the full price', () => {
    expect(add(19.95, -19.95)).toBe(0)
  })

  it('adds fractional prices within floating-point precision', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 10)
  })

  it('reaches the largest safe integer when adding one to its predecessor', () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER)
  })

  it('propagates NaN from an invalid numeric price', () => {
    expect(add(10, NaN)).toBeNaN()
  })
})
