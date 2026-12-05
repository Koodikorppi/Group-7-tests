import { describe, expect, it, vi } from 'vitest'
import map from '../utils/map.js'

describe('map', () => {
  it.each([
    ['transforms each value', [4, 8], (n) => n * 2, [8, 16]],
    ['preserves input order', [3, 1, 2], (n) => n, [3, 1, 2]],
  ])('%s', (_description, array, iteratee, expected) => {
    expect(map(array, iteratee)).toEqual(expected)
  })

  it('passes each index to the iteratee', () => {
    const result = map(['a', 'b'], (value, index) => index)

    expect(result).toEqual([0, 1])
  })

  it('passes the original array to the iteratee', () => {
    const input = [5, 6]
    const iteratee = vi.fn((value, index, array) => array[index])

    const result = map(input, iteratee)

    expect(result).toEqual([5, 6])
    iteratee.mock.calls.forEach((args) => {
      expect(args[2]).toBe(input)
    })
  })

  it.each([
    ['an empty array', []],
    ['null', null],
    ['undefined', undefined],
  ])('returns an empty array without calling the iteratee for %s', (_description, input) => {
    const iteratee = vi.fn((n) => n)

    expect(map(input, iteratee)).toEqual([])
    expect(iteratee).not.toHaveBeenCalled()
  })

  it('returns a new array instead of the original', () => {
    const input = [1, 2]

    const result = map(input, (n) => n)

    expect(result).toEqual([1, 2])
    expect(result).not.toBe(input)
  })

  it('calls the iteratee once per element', () => {
    const iteratee = vi.fn((n) => n)

    map([2, 4, 6], iteratee)

    expect(iteratee).toHaveBeenCalledTimes(3)
  })

  it('propagates errors thrown by the iteratee', () => {
    const error = new Error('iteratee failed')
    const iteratee = () => {
      throw error
    }

    expect(() => map([1], iteratee)).toThrow(error)
  })
})