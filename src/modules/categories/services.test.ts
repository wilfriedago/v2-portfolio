import { categories } from 'contents'
import { describe, expect, it } from 'vitest'

import { MIN_CATEGORIES_PER_PAGE } from './constants'
import { getAllCategories } from './services'

describe('getAllCategories', () => {
  it('should return paginated categories with default options', () => {
    const result = getAllCategories()
    expect(result.items.length).toBeLessThanOrEqual(MIN_CATEGORIES_PER_PAGE)
    expect(result.page).toBe(1)
  })

  it('should throw an error if page number is invalid', () => {
    expect(() => getAllCategories({ page: -1 })).toThrow('Page number must be a positive integer')
    expect(() => getAllCategories({ page: 0 })).toThrow('Page number must be a positive integer')
  })

  it('should throw an error if items per page is invalid', () => {
    expect(() => getAllCategories({ itemsPerPage: 0 })).toThrow('Items per page must be a positive integer')
    expect(() => getAllCategories({ itemsPerPage: -5 })).toThrow('Items per page must be a positive integer')
  })

  it('should return the correct items for the first page', () => {
    const result = getAllCategories({ page: 1, itemsPerPage: 2 })
    expect(result.items).toEqual(categories.slice(0, 2))
    expect(result.page).toBe(1)
  })

  it('should return the correct items for a middle page', () => {
    if (categories.length >= 4) {
      const result = getAllCategories({ page: 2, itemsPerPage: 2 })
      expect(result.items).toEqual(categories.slice(2, 4))
      expect(result.page).toBe(2)
    } else {
      // Skip if not enough categories
      const result = getAllCategories({ page: 1, itemsPerPage: 1 })
      expect(result.page).toBe(1)
    }
  })

  it('should return the correct items for the last page', () => {
    const itemsPerPage = 2
    const lastPage = Math.ceil(categories.length / itemsPerPage)
    const result = getAllCategories({ page: lastPage, itemsPerPage })
    expect(result.page).toBe(lastPage)
  })

  it('should handle custom items per page', () => {
    const result = getAllCategories({ itemsPerPage: 5 })
    expect(result.items.length).toBeLessThanOrEqual(5)
  })

  it('should return correct pagination metadata', () => {
    const result = getAllCategories({ page: 1, itemsPerPage: 2 })
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('itemsPerPage')
    expect(result).toHaveProperty('totalItems')
    expect(result).toHaveProperty('totalPages')
    expect(result.totalItems).toBe(categories.length)
  })

  it('should handle pages out of range by clamping to the last page', () => {
    const itemsPerPage = 2
    const lastPage = Math.ceil(categories.length / itemsPerPage)
    const result = getAllCategories({ page: lastPage + 10, itemsPerPage })
    // paginate function clamps the page to the last valid page
    expect(result.page).toBe(lastPage)
  })

  it('should handle edge case when itemsPerPage is greater than total items', () => {
    const result = getAllCategories({ itemsPerPage: categories.length + 100 })
    expect(result.items.length).toBe(categories.length)
    expect(result.totalPages).toBe(1)
  })
})
