import { describe, expect, it, vi } from 'vitest'

import { METADATA } from '@/constants'
import { getAllCategories } from '@/features/categories/services'

import manifest from './manifest'

vi.mock('@/features/categories/services', () => ({
  getAllCategories: vi.fn()
}))

describe('manifest', () => {
  it('should return the correct manifest object', () => {
    const mockCategories = [
      { name: 'Category1' },
      { name: 'Category2' }
    ]

    getAllCategories.mockReturnValue({ items: mockCategories })

    const result = manifest()

    expect(result).toEqual({
      dir: 'ltr',
      display: 'standalone',
      lang: METADATA.locale.split('_')[0],
      orientation: 'portrait',
      name: METADATA.title,
      short_name: METADATA.title,
      description: METADATA.description,
      categories: ['Category1', 'Category2'],
      background_color: '#fff',
      theme_color: '#fff'
    })
  })

  it('should handle empty categories', () => {
    getAllCategories.mockReturnValue({ items: [] })

    const result = manifest()

    expect(result.categories).toEqual([])
  })

  it('should handle missing locale in METADATA', () => {
    const originalLocale = METADATA.locale
    METADATA.locale = ''

    getAllCategories.mockReturnValue({ items: [] })

    const result = manifest()

    expect(result.lang).toBe('')

    METADATA.locale = originalLocale
  })
})
