import type { Metadata } from 'next'

import { METADATA, PAGES, ROUTES } from '@/constants'
import { getURL } from '@/utils/url'

export interface BaseMetadata {
  path: string
  title: Exclude<Metadata['title'], null | undefined>
  description?: string
  imageUrl?: string
  keywords?: string[]
}

export interface WebsiteMetadata extends BaseMetadata {
  type: 'website'
}

export interface ProfileMetadata extends BaseMetadata {
  type: 'profile'
  firstName?: string
  lastName?: string
  username?: string
  gender?: string
}

export interface ArticleMetadata extends BaseMetadata {
  type: 'article'
  publishedTime?: string
  modifiedTime?: string
  expirationTime?: string
  authors?: string[]
  section?: string
  category?: string
  tags?: string[]
}

export const getMetadata = ({ path, title, description, keywords, imageUrl, ...rest }: WebsiteMetadata | ArticleMetadata | ProfileMetadata) => {
  const url = getURL(path)

  const defaultMetadata: Omit<Metadata, 'openGraph' | 'twitter'> = {
    title,
    description,
    applicationName: METADATA.title,
    alternates: {
      canonical: url,
      languages: { en: [{ title: '', url }] },
      types: {
        'application/rss+xml': [
          { title: 'Blog RSS Feed', url: ROUTES.RSS_FEED }
        ],
        'application/atom+xml': [
          { title: 'Blog Atom Feed', url: ROUTES.ATOM_FEED }
        ],
        'application/json': [
          { title: 'Blog JSON Feed', url: ROUTES.JSON_FEED }
        ]
      }
    },
    appleWebApp: {
      capable: true,
      title: METADATA.title,
      statusBarStyle: 'black-translucent'
    },
    authors: {
      name: METADATA.author.name,
      url: PAGES.ABOUT
    },
    generator: 'Next.js',
    creator: METADATA.author.name,
    publisher: METADATA.author.name,
    formatDetection: { telephone: false },
    keywords,
    other: {
      'google': 'notranslate',
      'mobile-web-app-capable': 'yes'
    },
    referrer: 'strict-origin-when-cross-origin',
    manifest: '/manifest.webmanifest',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  }

  const images = imageUrl ? [{ url: imageUrl, alt: description, secureUrl: imageUrl, height: 630, width: 1200, type: 'image/png' }] : []

  const openGraphMetadata: Metadata['openGraph'] = {
    url,
    title,
    description,
    images,
    locale: METADATA.locale,
    siteName: METADATA.title,
    emails: [METADATA.author.email]
  }

  const twitterMetadata: Metadata['twitter'] = {
    card: 'summary_large_image',
    title,
    description,
    images,
    site: METADATA.author.handle,
    creator: METADATA.author.handle,
    creatorId: METADATA.author.handle
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...rest }, twitter: twitterMetadata }
}
