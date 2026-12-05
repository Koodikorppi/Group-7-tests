import { describe, expect, it } from 'vitest'
import get from '../utils/get.js'

describe('get', () => {
  const nested = { a: [{ b: { c: 3 } }] }

  describe('reading values', () => {
    it('reads a nested value using a string path', () => {
      expect(get(nested, 'a[0].b.c')).toBe(3)
    })

    it('reads a nested value using an array path', () => {
      expect(get(nested, ['a', '0', 'b', 'c'])).toBe(3)
    })

    it('reads a top-level property', () => {
      expect(get({ name: 'Honey' }, 'name')).toBe('Honey')
    })

    it('reads an array element within a nested path', () => {
      const object = { products: [{ name: 'Apples' }] }

      expect(get(object, 'products[0].name')).toBe('Apples')
    })
  })

  describe('default values', () => {
    it.each([
      ['a missing property', { name: 'Honey' }, 'price', 0, 0],
      [
        'a missing nested path',
        { product: {} },
        'product.details.category',
        'Uncategorized',
        'Uncategorized',
      ],
      ['a null object', null, 'name', 'Unknown', 'Unknown'],
      ['an undefined object', undefined, 'name', 'Unknown', 'Unknown'],
    ])('returns the default for %s', (_description, object, path, defaultValue, expected) => {
      expect(get(object, path, defaultValue)).toBe(expected)
    })

    it('returns undefined when the property is missing and no default is supplied', () => {
      expect(get({}, 'price')).toBeUndefined()
    })
  })

  describe('values that must not be replaced by the default', () => {
    it.each([
      ['null', { contents: null }, 'contents', 'Not specified', null],
      ['false', { available: false }, 'available', true, false],
      ['0', { price: 0 }, 'price', 10, 0],
    ])('returns %s instead of the default', (_description, object, path, defaultValue, expected) => {
      expect(get(object, path, defaultValue)).toBe(expected)
    })
  })
})