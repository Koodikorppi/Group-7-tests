import { describe, expect, it } from 'vitest'
import upperFirst from '../utils/upperFirst.js'

describe('upperFirst', () => {
  it('uppercases only the first character', () => {
    expect(upperFirst('aPPle')).toBe('APPle')
  })

  it('leaves an uppercase first character unchanged', () => {
    expect(upperFirst('FRED')).toBe('FRED')
  })

  it('returns an empty string for empty input', () => {
    expect(upperFirst('')).toBe('')
  })

  it('uppercases an accented first character', () => {
    expect(upperFirst('éclair')).toBe('Éclair')
  })

  it('handles a leading emoji', () => {
    expect(upperFirst('🍎apple')).toBe('🍎apple')
  })
})