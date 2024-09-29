import type { Metadata } from 'next'

import { PAGES, ROUTES, SITE_METADATA } from '@/constants'

import { getURL } from './url'

export type BaseMetadata = {
  url: string
  title: Exclude<Metadata['title'], null | undefined>
  description?: string
  imageUrl?: string
  keywords?: string[]
}

export type WebsiteMetadata = BaseMetadata & {
  type: 'website'
}

export type ProfileMetadata = BaseMetadata & {
  type: 'profile'
  firstName?: string
  lastName?: string
  username?: string
  gender?: string
}

export type ArticleMetadata = BaseMetadata & {
  type: 'article'
  publishedTime?: string
  modifiedTime?: string
  expirationTime?: string
  authors?: string[]
  section?: string
  category?: string
  tags?: string[]
}

export function getMetadata({ url, title, description, keywords, imageUrl, ...rest }: WebsiteMetadata | ArticleMetadata | ProfileMetadata) {
  const defaultMetadata: Omit<Metadata, 'openGraph' | 'twitter'> = {
    title,
    description,
    applicationName: SITE_METADATA.title,
    alternates: {
      canonical: url,
      languages: { en: url },
      types: { 'application/rss+xml': ROUTES.FEED }
    },
    appleWebApp: {
      capable: true,
      title: SITE_METADATA.title,
      statusBarStyle: 'black-translucent'
    },
    authors: {
      name: SITE_METADATA.author.name,
      url: getURL(PAGES.ABOUT)
    },
    generator: 'Next.js',
    creator: SITE_METADATA.author.name,
    publisher: SITE_METADATA.author.name,
    formatDetection: { telephone: false },
    keywords,
    other: {
      'google': 'notranslate',
      'mobile-web-app-capable': 'yes',
      'msapplication-config': '/browserconfig.xml'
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
    locale: SITE_METADATA.locale,
    siteName: SITE_METADATA.title,
    emails: [SITE_METADATA.author.email]
  }

  const twitterMetadata: Metadata['twitter'] = {
    card: 'summary_large_image',
    title,
    description,
    images,
    site: SITE_METADATA.author.handle,
    creator: SITE_METADATA.author.handle,
    creatorId: SITE_METADATA.author.handle
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...rest }, twitter: twitterMetadata }
}
