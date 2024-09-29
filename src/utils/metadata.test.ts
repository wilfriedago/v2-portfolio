import { describe, expect, it } from 'vitest'

import { SITE_METADATA } from '@/constants'

import type { ArticleMetadata, ProfileMetadata, WebsiteMetadata } from './metadata'
import { getMetadata } from './metadata'

describe('getMetadata', () => {
  const commonMetadata = {
    url: 'https://example.com',
    title: 'Example Title',
    description: 'Example Description',
    keywords: ['example', 'test'],
    imageUrl: 'https://example.com/image.png'
  }

  it('should generate metadata for a website', () => {
    const websiteMetadata: WebsiteMetadata = {
      ...commonMetadata,
      type: 'website'
    }

    const result = getMetadata(websiteMetadata)

    expect(result.title).toBe(websiteMetadata.title)
    expect(result.description).toBe(websiteMetadata.description)
    expect(result.applicationName).toBe(SITE_METADATA.title)
    expect(result.alternates?.canonical).toBe(websiteMetadata.url)
    expect(result.generator).toBe('Next.js')
    expect(result.keywords).toEqual(websiteMetadata.keywords)
    expect(result.openGraph.url).toBe(websiteMetadata.url)
    expect(result.openGraph.title).toBe(websiteMetadata.title)
    expect(result.openGraph.images[0].url).toBe(websiteMetadata.imageUrl)
    expect(result.twitter.card).toBe('summary_large_image')
    expect(result.twitter.title).toBe(websiteMetadata.title)
  })

  it('should generate metadata for a profile', () => {
    const profileMetadata: ProfileMetadata = {
      ...commonMetadata,
      type: 'profile',
      firstName: 'John',
      lastName: 'Doe',
      username: 'johndoe'
    }

    const result = getMetadata(profileMetadata)

    expect(result.title).toBe(profileMetadata.title)
    expect(result.description).toBe(profileMetadata.description)
    expect(result.openGraph.url).toBe(profileMetadata.url)
    expect(result.openGraph.title).toBe(profileMetadata.title)
    expect(result.openGraph.images[0].url).toBe(profileMetadata.imageUrl)
    expect(result.twitter.card).toBe('summary_large_image')
    expect(result.twitter.title).toBe(profileMetadata.title)
  })

  it('should generate metadata for an article', () => {
    const articleMetadata: ArticleMetadata = {
      ...commonMetadata,
      type: 'article',
      publishedTime: '2023-01-01T00:00:00Z',
      modifiedTime: '2023-01-02T00:00:00Z',
      authors: ['Author One', 'Author Two'],
      section: 'Tech',
      category: 'Programming',
      tags: ['JavaScript', 'TypeScript']
    }

    const result = getMetadata(articleMetadata)

    expect(result.title).toBe(articleMetadata.title)
    expect(result.description).toBe(articleMetadata.description)
    expect(result.openGraph.url).toBe(articleMetadata.url)
    expect(result.openGraph.title).toBe(articleMetadata.title)
    expect(result.openGraph?.images[0].url).toBe(articleMetadata.imageUrl)
    expect(result.twitter.card).toBe('summary_large_image')
    expect(result.twitter.title).toBe(articleMetadata.title)
  })
})
