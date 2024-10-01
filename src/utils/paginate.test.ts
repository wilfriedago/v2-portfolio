import { describe, it } from 'vitest'

import type { PaginateOptions } from './paginate'
import { paginate } from './paginate'

describe('paginate', () => {
  const items = Array.from({ length: 100 }, (_, i) => i + 1) // [1, 2, ..., 100]

  it('should return the correct paginate metadata', ({ expect }) => {
    const options: PaginateOptions = { page: 1, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.totalItems).toBe(100)
    expect(result.totalPages).toBe(10)
    expect(result.hasNextPage).toBe(true)
    expect(result.hasPreviousPage).toBe(false)
  })

  it('should return the correct items for the first page', ({ expect }) => {
    const options: PaginateOptions = { page: 1, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('should return the correct items for the last page', ({ expect }) => {
    const options: PaginateOptions = { page: 10, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.items).toEqual([91, 92, 93, 94, 95, 96, 97, 98, 99, 100])
  })

  it('should handle pages out of range by returning the last page', ({ expect }) => {
    const options: PaginateOptions = { page: 20, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.page).toBe(10)
    expect(result.items).toEqual([91, 92, 93, 94, 95, 96, 97, 98, 99, 100])
  })

  it('should handle pages less than 1 by returning the first page', ({ expect }) => {
    const options: PaginateOptions = { page: -1, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.page).toBe(1)
    expect(result.items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('should return the correct items for a middle page', ({ expect }) => {
    const options: PaginateOptions = { page: 5, itemsPerPage: 10 }
    const result = paginate({ items, ...options })

    expect(result.items).toEqual([41, 42, 43, 44, 45, 46, 47, 48, 49, 50])
  })

  it('should return the correct metadata when itemsPerPage is greater than total items', ({ expect }) => {
    const options: PaginateOptions = { page: 1, itemsPerPage: 200 }
    const result = paginate({ items, ...options })

    expect(result.totalPages).toBe(1)
    expect(result.hasNextPage).toBe(false)
    expect(result.hasPreviousPage).toBe(false)
    expect(result.items).toEqual(items)
  })
})
