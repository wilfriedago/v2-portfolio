import { describe, it } from 'vitest'

import { METADATA } from '@/constants'

import { getURL } from './url' // Adjust the import to match your actual file path

describe('getURL', () => {
  it('should return the correct URL when no searchParams are provided', ({ expect }) => {
    const path = '/about'
    const result = getURL(path)

    expect(result).toBe(`${METADATA.url}/about`)
  })

  it('should return the correct URL when searchParams are provided', ({ expect }) => {
    const path = '/search'
    const searchParams = { q: 'test', page: '1' }
    const result = getURL(path, searchParams)

    expect(result).toBe(`${METADATA.url}/search?q=test&page=1`)
  })

  it('should use the provided baseUrl when specified', ({ expect }) => {
    const path = '/contact'
    const baseUrl = 'https://example.com'
    const result = getURL(path, undefined, baseUrl)

    expect(result).toBe('https://example.com/contact')
  })

  it('should return the correct URL with path, searchParams and baseUrl', ({ expect }) => {
    const path = '/products'
    const searchParams = { category: 'electronics', sort: 'price_asc' }
    const baseUrl = 'https://example.com'

    const result = getURL(path, searchParams, baseUrl)

    expect(result).toBe('https://example.com/products?category=electronics&sort=price_asc')
  })

  it('should handle an empty path correctly', ({ expect }) => {
    const path = ''
    const result = getURL(path)

    expect(result).toBe(`${METADATA.url}/`)
  })
})
