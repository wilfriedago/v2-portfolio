import { describe, it } from 'vitest'

import { categories } from 'contents'

import { MIN_CATEGORIES_PER_PAGE } from './constants'
import { getAllCategories } from './services'

describe('getAllCategories', () => {
  it('should paginate categories with default values', ({ expect }) => {
    const result = getAllCategories()

    expect(result.page).toBe(1)
    expect(result.itemsPerPage).toBe(MIN_CATEGORIES_PER_PAGE)
    expect(result.totalItems).toBe(categories.length)
    expect(result.items).toEqual(categories.slice(0, MIN_CATEGORIES_PER_PAGE))
  })

  it('should throw an error if page is not a positive integer', ({ expect }) => {
    expect(() => getAllCategories({ page: 0 })).toThrow('Page number must be a positive integer')
    expect(() => getAllCategories({ page: -1 })).toThrow('Page number must be a positive integer')
    expect(() => getAllCategories({ page: 1.5 })).toThrow('Page number must be a positive integer')
  })

  it('should throw an error if itemsPerPage is not a positive integer', ({ expect }) => {
    expect(() => getAllCategories({ itemsPerPage: 0 })).toThrow('Items per page must be a positive integer')
    expect(() => getAllCategories({ itemsPerPage: -1 })).toThrow('Items per page must be a positive integer')
    expect(() => getAllCategories({ itemsPerPage: 2.5 })).toThrow('Items per page must be a positive integer')
  })

  it('should correctly paginate based on page and itemsPerPage', ({ expect, skip }) => {
    // TODO: Fix this test
    skip()

    const itemsPerPage = 3
    const page = 2
    const result = getAllCategories({ itemsPerPage, page })

    expect(result.page).toBe(page)
    expect(result.itemsPerPage).toBe(itemsPerPage)
    expect(result.totalItems).toBe(categories.length)
    expect(result.items).toEqual(categories.slice((page - 1) * itemsPerPage, page * itemsPerPage))
  })

  it('should return an empty array if page exceeds total pages', ({ expect, skip }) => {
    // TODO: Fix this test
    skip()

    const itemsPerPage = 10
    const page = Math.ceil(categories.length / itemsPerPage) + 1
    const result = getAllCategories({ itemsPerPage, page })

    expect(result.page).toBe(page)
    expect(result.itemsPerPage).toBe(itemsPerPage)
    expect(result.items).toEqual([])
  })

  it('should handle the case where itemsPerPage is greater than the total number of categories', ({ expect }) => {
    const itemsPerPage = categories.length + 1
    const result = getAllCategories({ itemsPerPage })

    expect(result.page).toBe(1)
    expect(result.itemsPerPage).toBe(itemsPerPage)
    expect(result.items).toEqual(categories)
  })
})
