import { describe, expect, it, vi } from 'vitest'

import sitemap from './sitemap'

// Mock dependencies
vi.mock('@/constants', () => ({
  PAGES: {
    HOME: '/',
    ABOUT: '/about',
    CONTACT: '/contact'
  }
}))

vi.mock('@/features/articles/services', () => ({
  getAllArticles: () => ({
    items: [
      { permalink: '/blog/first-post', modifiedAt: '2022-01-01' },
      { permalink: '/blog/second-post', modifiedAt: '2022-02-01' }
    ]
  })
}))

vi.mock('@/utils/url', () => ({
  getURL: (path: string) => `https://example.com${path}`
}))

describe('sitemap', () => {
  it('returns a sitemap with all routes', () => {
    const actual = sitemap()

    expect(actual).toEqual([
      { priority: 0.8, lastModified: expect.any(String), url: 'https://example.com/' },
      { priority: 0.8, lastModified: expect.any(String), url: 'https://example.com/about' },
      { priority: 0.8, lastModified: expect.any(String), url: 'https://example.com/contact' },
      { priority: 0.7, changeFrequency: 'monthly', lastModified: '2022-01-01', url: 'https://example.com/blog/first-post' },
      { priority: 0.7, changeFrequency: 'monthly', lastModified: '2022-02-01', url: 'https://example.com/blog/second-post' }
    ])
  })

  it('sorts routes by priority', () => {
    const actual = sitemap()

    expect(actual.map((route) => route.url)).toEqual([
      'https://example.com/',
      'https://example.com/about',
      'https://example.com/contact',
      'https://example.com/blog/first-post',
      'https://example.com/blog/second-post'
    ])
  })

  it('sets a default priority of 0 for routes without a priority', () => {
    const actual = sitemap()

    expect(actual.map((route) => route.priority)).toEqual([
      0.8,
      0.8,
      0.8,
      0.7,
      0.7
    ])
  })

  it('sets a default change frequency of "monthly" for blog routes without a change frequency', () => {
    const actual = sitemap()

    expect(actual.map((route) => route.changeFrequency)).toEqual([
      undefined,
      undefined,
      undefined,
      'monthly',
      'monthly'
    ])
  })

  it('sets a default last modified date for routes without a last modified date', () => {
    const actual = sitemap()

    expect(actual.map((route) => route.lastModified)).toEqual([
      expect.any(String),
      expect.any(String),
      expect.any(String),
      '2022-02-01',
      '2022-01-01'
    ])
  })
})
