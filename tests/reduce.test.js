import { describe, expect, it, vi } from 'vitest'
import reduce from '../utils/reduce.js'

const sum = (acc, value) => acc + value

describe('reduce', () => {
  describe('accumulator handling', () => {
    it('sums an array with an initial accumulator', () => {
      expect(reduce([1, 2, 3], sum, 0)).toBe(6)
    })

    it('uses the first element as the accumulator when none is supplied', () => {
      expect(reduce([2, 3, 4], sum)).toBe(9)
    })

    it('returns the only element without calling the iteratee for a one-item array and no accumulator', () => {
      const iteratee = vi.fn(sum)

      expect(reduce([7], iteratee)).toBe(7)
      expect(iteratee).not.toHaveBeenCalled()
    })

    it('returns the explicit accumulator unchanged for an empty array', () => {
      const iteratee = vi.fn(sum)

      expect(reduce([], iteratee, 10)).toBe(10)
      expect(iteratee).not.toHaveBeenCalled()
    })

    it('returns undefined for an empty array with no accumulator', () => {
      expect(reduce([], sum)).toBeUndefined()
    })

    it('treats an explicit undefined accumulator as supplied', () => {
      const result = reduce([1, 2], (acc, value) => String(acc) + value, undefined)

      expect(result).toBe('undefined12')
    })
  })

  describe('collection types', () => {
    it('builds an object from an array', () => {
      const result = reduce(
        ['apple', 'pear'],
        (acc, value, index) => {
          acc[index] = value
          return acc
        },
        {},
      )

      expect(result).toEqual({ 0: 'apple', 1: 'pear' })
    })

    it('reduces an object collection', () => {
      expect(reduce({ a: 2, b: 3 }, sum, 0)).toBe(5)
    })
  })

  describe('iteratee invocation', () => {
    it('passes accumulator, value, index and collection to the iteratee', () => {
      const input = [4, 5]
      const iteratee = vi.fn(sum)

      reduce(input, iteratee, 0)

      expect(iteratee).toHaveBeenNthCalledWith(1, 0, 4, 0, input)
      expect(iteratee).toHaveBeenNthCalledWith(2, 4, 5, 1, input)
    })

    it('calls the iteratee once per array element', () => {
      const iteratee = vi.fn(sum)

      reduce([1, 2, 3], iteratee, 0)

      expect(iteratee).toHaveBeenCalledTimes(3)
    })

    it('propagates errors thrown by the iteratee', () => {
      const error = new Error('iteratee failed')
      const iteratee = () => {
        throw error
      }

      expect(() => reduce([1], iteratee, 0)).toThrow(error)
    })
  })

  describe('input integrity', () => {
    it('does not mutate the input array', () => {
      const input = [1, 2, 3]

      expect(reduce(input, sum, 0)).toBe(6)
      expect(input).toEqual([1, 2, 3])
    })
  })
})