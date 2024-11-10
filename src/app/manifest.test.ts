import { describe, expect, it, vi } from 'vitest'

import { METADATA } from '@/constants'

import manifest from './manifest'

vi.mock('@/features/categories/services', () => ({
  getAllCategories: () => ({ items: [
    { name: 'Category1' },
    { name: 'Category2' }
  ] })
}))

describe('manifest', () => {
  it('should return the correct manifest object', () => {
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

  it('should handle missing locale in METADATA', () => {
    const originalLocale = METADATA.locale
    METADATA.locale = ''

    const result = manifest()

    expect(result.lang).toBe('')

    METADATA.locale = originalLocale
  })
})
