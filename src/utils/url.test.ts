import { describe, expect, it } from 'vitest'

import { METADATA } from '@/constants'

import { getURL } from './url' // Adjust the import to match your actual file path

const { baseUrl } = METADATA

describe('getURL', () => {
  it('should handle an empty path correctly', () => {
    const path = ''
    const result = getURL(path)

    expect(result).toBe(baseUrl.href)
  })

  it('should correctly append the pathname to the base URL', () => {
    const path = '/home'
    const result = getURL(path)
    expect(result).toBe(`${baseUrl.origin}/home`)
  })

  it('should return the correct URL when no searchParams are provided', () => {
    const path = '/about'
    const result = getURL(path)

    expect(result).toBe(`${baseUrl.origin}/about`)
  })

  it('should return the correct URL when searchParams are provided', () => {
    const path = '/search'
    const searchParams = { q: 'test', page: '1' }
    const result = getURL(path, searchParams)

    expect(result).toBe(`${baseUrl.origin}/search?page=1&q=test`)
  })

  it('should reorganize the searchParams correctly', () => {
    const path = '/search'
    const searchParams = { c: '2', b: 'test', a: '1' }
    const result = getURL(path, searchParams)

    expect(result).toBe(`${baseUrl.origin}/search?a=1&b=test&c=2`)
  })

  it('should use the provided baseUrl when specified', () => {
    const path = '/contact'
    const baseUrl = 'https://example.com'
    const result = getURL(path, undefined, baseUrl)

    expect(result).toBe('https://example.com/contact')
  })

  it('should return the correct URL with path, searchParams and baseUrl', () => {
    const path = '/products'
    const searchParams = { category: 'electronics', sort: 'price_asc' }
    const baseUrl = 'https://example.com'

    const result = getURL(path, searchParams, baseUrl)

    expect(result).toBe('https://example.com/products?category=electronics&sort=price_asc')
  })
})
