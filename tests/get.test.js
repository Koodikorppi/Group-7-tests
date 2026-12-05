import { describe, expect, it } from 'vitest'
import get from '../utils/get.js'

describe('get', () => {
  const object = { a: [{ b: { c: 3 } }], x: { y: 'z' }, n: null, f: false, zero: 0, empty: '' }

  describe('path resolution', () => {
    it.each([
      ['a dot-notation string path', 'x.y', 'z'],
      ['a string path with array index', 'a[0].b.c', 3],
      ['a string path with dot index', 'a.0.b.c', 3],
      ['an array path', ['a', '0', 'b', 'c'], 3],
      ['an array path with numeric index', ['a', 0, 'b', 'c'], 3],
      ['a single-key path', 'zero', 0],
      ['a path resolving to an object', 'x', { y: 'z' }],
    ])('resolves %s', (_description, path, expected) => {
      expect(get(object, path)).toEqual(expected)
    })

    it('resolves keys that contain dots when given as a direct key', () => {
      expect(get({ 'a.b': 1 }, 'a.b')).toBe(1)
    })

    it('resolves keys with dots using an array path', () => {
      expect(get({ 'a.b': 1 }, ['a.b'])).toBe(1)
    })

    it('resolves bracket notation with quoted keys', () => {
      expect(get({ a: { 'b-c': 5 } }, 'a["b-c"]')).toBe(5)
    })

    it('resolves nested arrays', () => {
      expect(get({ a: [[1, 2], [3, 4]] }, 'a[1][0]')).toBe(3)
    })
  })

  describe('default values', () => {
    it.each([
      ['a missing top-level key', 'missing'],
      ['a missing nested key', 'a.b.c'],
      ['an out-of-range array index', 'a[5].b'],
      ['an empty array path', []],
    ])('returns the default for %s', (_description, path) => {
      expect(get(object, path, 'default')).toBe('default')
    })

    it('returns undefined when no default is given and path is missing', () => {
      expect(get(object, 'missing')).toBeUndefined()
    })

    it.each([
      ['null', 'n', null],
      ['false', 'f', false],
      ['0', 'zero', 0],
      ['an empty string', 'empty', ''],
    ])('does not use the default when the value is %s', (_description, path, expected) => {
      expect(get(object, path, 'default')).toBe(expected)
    })

    it('uses the default when the value is explicitly undefined', () => {
      expect(get({ a: undefined }, 'a', 'default')).toBe('default')
    })
  })

  describe('invalid or edge-case objects', () => {
    it.each([
      ['null', null],
      ['undefined', undefined],
    ])('returns the default when object is %s', (_description, input) => {
      expect(get(input, 'a.b', 'default')).toBe('default')
    })

    it('returns undefined for a null object without a default', () => {
      expect(get(null, 'a')).toBeUndefined()
    })

    it('returns the default when traversing through null', () => {
      expect(get({ a: null }, 'a.b', 'default')).toBe('default')
    })

    it('can read properties from primitives such as strings', () => {
      expect(get('abc', 'length')).toBe(3)
      expect(get('abc', '1')).toBe('b')
    })

    it('can read from arrays directly', () => {
      expect(get([10, 20, 30], '[1]')).toBe(20)
    })

    it('does not throw for a missing path argument', () => {
      expect(() => get({ a: 1 })).not.toThrow()
    })
  })

  describe('inherited and special properties', () => {
    it('resolves inherited properties', () => {
      const child = Object.create({ inherited: 'yes' })
      expect(get(child, 'inherited')).toBe('yes')
    })

    it('resolves symbol keys via an array path', () => {
      const sym = Symbol('key')
      expect(get({ [sym]: 'value' }, [sym])).toBe('value')
    })

    it('resolves function properties', () => {
      const fn = () => {}
      fn.prop = 42
      expect(get(fn, 'prop')).toBe(42)
    })
  })

  it('does not mutate the source object', () => {
    const source = { a: { b: 1 } }
    const snapshot = JSON.parse(JSON.stringify(source))
    get(source, 'a.b')
    get(source, 'a.c', 'default')
    expect(source).toEqual(snapshot)
  })
})