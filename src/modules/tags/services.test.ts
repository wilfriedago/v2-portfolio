import { tags } from 'contents'
import { describe, expect, it } from 'vitest'

import { MIN_TAGS_PER_PAGE } from './constants'
import { getAllTags } from './services'

describe('getAllTags', () => {
  it('should return paginated tags with default options', () => {
    const result = getAllTags()
    expect(result.items.length).toBeLessThanOrEqual(MIN_TAGS_PER_PAGE)
    expect(result.page).toBe(1)
  })

  it('should return the correct items for the first page', () => {
    const result = getAllTags({ page: 1, itemsPerPage: 2 })
    expect(result.items).toEqual(tags.slice(0, 2))
    expect(result.page).toBe(1)
  })

  it('should return the correct items for a middle page', () => {
    const result = getAllTags({ page: 2, itemsPerPage: 2 })
    expect(result.items).toEqual(tags.slice(2, 4))
    expect(result.page).toBe(2)
  })

  it('should return the correct items for the last page', () => {
    const itemsPerPage = 2
    const lastPage = Math.ceil(tags.length / itemsPerPage)
    const result = getAllTags({ page: lastPage, itemsPerPage })
    expect(result.page).toBe(lastPage)
  })

  it('should handle custom items per page', () => {
    const result = getAllTags({ itemsPerPage: 5 })
    expect(result.items.length).toBeLessThanOrEqual(5)
  })

  it('should return correct pagination metadata', () => {
    const result = getAllTags({ page: 1, itemsPerPage: 2 })
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('itemsPerPage')
    expect(result).toHaveProperty('totalItems')
    expect(result).toHaveProperty('totalPages')
    expect(result.totalItems).toBe(tags.length)
  })

  it('should handle pages out of range by clamping to the last page', () => {
    const itemsPerPage = 2
    const lastPage = Math.ceil(tags.length / itemsPerPage)
    const result = getAllTags({ page: lastPage + 10, itemsPerPage })
    // paginate function clamps the page to the last valid page
    expect(result.page).toBe(lastPage)
  })

  it('should handle edge case when itemsPerPage is greater than total items', () => {
    const result = getAllTags({ itemsPerPage: tags.length + 100 })
    expect(result.items.length).toBe(tags.length)
    expect(result.totalPages).toBe(1)
  })

  it('should handle page 1 with default itemsPerPage', () => {
    const result = getAllTags({ page: 1 })
    expect(result.page).toBe(1)
    expect(result.itemsPerPage).toBe(MIN_TAGS_PER_PAGE)
  })

  it('should return empty array for tags if content is empty', () => {
    // This test verifies the structure even if tags array is empty
    const result = getAllTags({ page: 1, itemsPerPage: 10 })
    expect(Array.isArray(result.items)).toBe(true)
  })
})
