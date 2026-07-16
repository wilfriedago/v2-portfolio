import type { AlternateLinkDescriptor } from 'next/dist/lib/metadata/types/alternative-urls-types'

import { getLocale, getTranslations } from 'next-intl/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getMetadata } from './metadata'

// Mock external dependencies used in metadata.ts
vi.mock('next-intl/server', () => ({
  getLocale: vi.fn(),
  getTranslations: vi.fn()
}))

vi.mock('./url', () => ({
  getURL: (path: string) => `https://example.com${path}`
}))

vi.mock('~/configs/i18n', () => ({
  SUPPORTED_LOCALES: ['en', 'fr', 'de']
}))

vi.mock('~/constants', () => ({
  METADATA: {
    author: { name: 'John Doe', email: 'john@example.com', handle: '@johndoe' },
    blog: { title: 'My Blog' },
    siteName: 'My Portfolio',
    baseUrl: new URL('https://example.com')
  },
  PAGES: { ABOUT: '/about' },
  ROUTES: {
    RSS_FEED: '/rss.xml',
    ATOM_FEED: '/atom.xml',
    JSON_FEED: '/feed.json'
  }
}))

// Import after setting up mocks

describe('getMetadata', () => {
  const dummyTranslations = (key: string) => {
    const translations: Record<string, string> = {
      'browse-in-english': 'Browse in English',
      'browse-in-french': 'Browse in French',
      'browse-in-german': 'Browse in German'
    }
    return translations[key] ?? key
  }

  beforeEach(() => {
    vi.resetAllMocks()
    ;(getLocale as ReturnType<typeof vi.fn>).mockResolvedValue('en')
    ;(getTranslations as ReturnType<typeof vi.fn>).mockResolvedValue(dummyTranslations)
  })

  it('returns default metadata with openGraph and twitter metadata based on input (website type)', async () => {
    const input = {
      type: 'website' as const,
      pathname: '/page',
      title: 'Test Title',
      description: 'Test Description',
      keywords: ['test', 'portfolio'],
      imageUrl: 'https://example.com/image.png'
    }

    const result = await getMetadata(input)

    // Check default metadata structure
    expect(result.title).toBe(input.title)
    expect(result.description).toBe(input.description)
    expect(result.applicationName).toBe('My Portfolio')
    expect(result.metadataBase).toEqual(new URL('https://example.com'))

    // Check alternates - canonical and languages
    expect(result.alternates?.canonical).toBe(input.pathname)
    expect((result.alternates?.languages?.en as AlternateLinkDescriptor[])?.at(0)?.title).toBe('Browse in English')
    expect((result.alternates?.languages?.fr as AlternateLinkDescriptor[])?.at(0)?.title).toBe('Browse in French')
    expect((result.alternates?.languages?.de as AlternateLinkDescriptor[])?.at(0)?.title).toBe('Browse in German')

    // Check openGraph metadata
    expect(result.openGraph).toMatchObject({
      url: input.pathname,
      title: input.title,
      images: [{
        url: input.imageUrl,
        alt: input.description,
        secureUrl: input.imageUrl,
        height: 630,
        width: 1200,
        type: 'image/png'
      }],
      locale: 'en',
      siteName: 'My Portfolio',
      emails: ['john@example.com'],
      alternateLocale: ['en', 'fr', 'de']
    })

    // Check twitter metadata
    expect(result.twitter).toMatchObject({
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
      images: [{
        url: input.imageUrl,
        alt: input.description,
        secureUrl: input.imageUrl,
        height: 630,
        width: 1200,
        type: 'image/png'
      }],
      site: '@johndoe',
      creator: '@johndoe',
      creatorId: '@johndoe'
    })
  })

  it('returns metadata with empty images when imageUrl is not provided', async () => {
    const input = {
      type: 'website' as const,
      pathname: '/page',
      title: 'Test Title',
      description: 'Test Description',
      keywords: ['test', 'portfolio']
      // imageUrl is not provided
    }

    const result = await getMetadata(input)

    // No images should be included in openGraph and twitter metadata
    expect(result.openGraph).toMatchObject({ images: [] })
    expect(result.twitter).toMatchObject({ images: [] })
  })
})
