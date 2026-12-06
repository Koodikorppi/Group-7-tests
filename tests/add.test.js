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

describe('add - AI-assisted cases for cart totals', () => {
  it('uses the first product price when the cart total starts at zero', () => {
    expect(add(0, 3.75)).toBe(3.75)
  })

  it('adds another product price and carries the cents into the next whole unit', () => {
    expect(add(3.75, 2.5)).toBe(6.25)
  })

  it('adds the price of one unit when the customer increases its quantity', () => {
    const cartTotal = 6.25
    const additionalUnitPrice = 2.5

    expect(add(cartTotal, additionalUnitPrice)).toBe(8.75)
  })

  it('subtracts the price of one unit when the customer reduces its quantity', () => {
    const cartTotal = 8.75
    const removedUnitPrice = 2.5

    expect(add(cartTotal, -removedUnitPrice)).toBe(6.25)
  })

  it('returns a zero balance after the last item is removed', () => {
    expect(add(3.75, -3.75)).toBe(0)
  })

  it('preserves the sum of small prices within floating-point precision', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 10)
  })
})
