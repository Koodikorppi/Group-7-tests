import { describe, expect, it } from 'vitest'
import words from '../utils/words.js'

describe('words', () => {
  describe('default pattern', () => {
    it.each([
      ['words separated by punctuation', 'fred, barney, & pebbles', ['fred', 'barney', 'pebbles']],
      ['an empty string', '', []],
      ['input containing no words', '!?.,', []],
      ['camel-case words', 'fooBar', ['foo', 'Bar']],
      ['an acronym followed by words', 'XMLHttpRequest', ['XML', 'Http', 'Request']],
      ['accented words', 'déjà vu', ['déjà', 'vu']],
    ])('splits %s', (_description, string, expected) => {
      expect(words(string)).toEqual(expected)
    })
  })

  describe('custom pattern', () => {
    it('uses a custom regular-expression pattern', () => {
      expect(words('fred, barney, & pebbles', /[^, ]+/g)).toEqual([
        'fred',
        'barney',
        '&',
        'pebbles',
      ])
    })

    it('uses a string pattern', () => {
      expect(Array.from(words('bar', 'a'))).toEqual(['a'])
    })

    it('returns an empty array when the custom pattern has no matches', () => {
      expect(words('apples', /z/g)).toEqual([])
    })
  })

  describe('omitted string argument', () => {
    it('returns an empty array when called without arguments', () => {
      expect(words()).toEqual([])
    })
  })

  describe('adversarial cases', () => {
    it.each([
      ['letters and digits', 'abc123def', ['abc', '123', 'def']],
      ['snake_case', 'snake_case_name', ['snake', 'case', 'name']],
      ['kebab-case', 'kebab-case-name', ['kebab', 'case', 'name']],
      ['an apostrophe', "don't stop", ["don't", 'stop']],
      ['digits after an acronym', 'XMLHttpRequest2', ['XML', 'Http', 'Request', '2']],
      ['all caps', 'FOO BAR', ['FOO', 'BAR']],
      ['mixed caps', 'fooBAR', ['foo', 'BAR']],
      ['Cyrillic', 'привет мир', ['привет', 'мир']],
      ['emoji', 'hi 😀 there', ['hi', '😀', 'there']],
      ['null input', null, []],
      ['a number input', 12345, ['12345']],
    ])('handles %s', (_description, input, expected) => {
      expect(words(input)).toEqual(expected)
    })

    it('handles a very long string', () => {
      const input = 'ab '.repeat(100000)

      expect(words(input)).toEqual(Array(100000).fill('ab'))
    })

    it('does not throw for a non-regex, non-string pattern', () => {
      expect(() => words('abc', 42)).not.toThrow()
    })
  })
})