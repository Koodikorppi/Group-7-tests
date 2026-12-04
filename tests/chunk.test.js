import { describe, expect, it } from 'vitest'
import chunk from '../utils/chunk.js'

describe('chunk', () => {
  const productIds = ['apple', 'pear', 'plum', 'peach', 'apricot']

  it('paginates matching products in order with a partial final page', () => {
    expect(chunk(productIds, 2)).toEqual([
      ['apple', 'pear'],
      ['plum', 'peach'],
      ['apricot'],
    ])
  })

  it('produces no pages when no products match', () => {
    expect(chunk([], 2)).toEqual([])
  })

  it('splits import rows into evenly sized batches', () => {
    const rows = [
      { name: 'Apple', price: '1.50' },
      { name: 'Pear', price: '2.00' },
      { name: 'Plum', price: '3.25' },
      { name: 'Peach', price: '2.75' },
    ]

    expect(chunk(rows, 2)).toEqual([[rows[0], rows[1]], [rows[2], rows[3]]])
  })

  it.each([5, 10])('uses one page when the page size is %i', (size) => {
    expect(chunk(productIds, size)).toEqual([productIds])
  })
})
