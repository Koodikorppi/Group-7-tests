import { describe, expect, it } from 'vitest'
import filter from '../utils/filter.js'

describe('filter', () => {
  const apple = { name: 'Apple', category: 'Fruit', price: 2, contents: 'Apple' }
  const peach = { name: 'Peach', category: 'Fruit', price: 5 }
  const carrot = { name: 'Carrot', category: 'Vegetables', price: 1 }
  const pear = { name: 'Pear', category: 'Fruit', price: 3 }
  const products = [apple, peach, carrot, pear]

  it('keeps products that match both the category and inclusive price limit', () => {
    const results = filter(products, product => product.category === 'Fruit' && product.price <= 3)

    expect(results).toEqual([apple, pear])
  })

  it('includes products with missing optional contents in a category search', () => {
    expect(filter(products, product => product.category === 'Fruit')).toEqual([
      apple,
      peach,
      pear,
    ])
  })

  it('returns an empty result when no products match the price limit', () => {
    expect(filter(products, product => product.price < 1)).toEqual([])
  })

  it('returns an empty result when the search found no products to filter', () => {
    expect(filter([], product => product.category === 'Fruit')).toEqual([])
  })

  it('keeps all products when all of them match the price limit', () => {
    const results = filter(products, product => product.price <= 5)

    expect(results).toEqual(products)
  })
})
