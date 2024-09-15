import type { Metadata } from 'next'
import type { TemplateString } from 'next/dist/lib/metadata/types/metadata-types'
import type { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types'
import type { Twitter } from 'next/dist/lib/metadata/types/twitter-types'

import { PAGES, ROUTES, SITE_METADATA } from '@/shared/constants'

import { getURL } from './url'

type BaseMetadata = {
  url: string
  title: string | TemplateString
  description?: string
  ogImageUrl?: string
  keywords?: string[]
}

type WebsiteMetadata = BaseMetadata & {
  type?: 'website'
}

type ArticleMetadata = BaseMetadata & {
  type: 'article'
  publishedTime?: string
  modifiedTime?: string
  expirationTime?: string
  authors?: string[]
  section?: string
  category?: string
  tags?: string[]
}

export function getMetadata({
  type = 'website',
  description,
  keywords,
  title,
  url,
  ogImageUrl,
  ...restOpenGraphMetadata
}: WebsiteMetadata | ArticleMetadata): Metadata {
  const defaultMetadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'en-US': url,
        'en-GB': url,
        'en': url
      },
      types: { 'application/rss+xml': ROUTES.FEED }
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: SITE_METADATA.title
    },
    applicationName: SITE_METADATA.title,
    authors: {
      name: SITE_METADATA.author.name,
      url: getURL(PAGES.ABOUT)
    },
    creator: SITE_METADATA.author.name,
    formatDetection: { telephone: false },
    generator: 'Next.js',
    keywords,
    other: {
      'google': 'notranslate',
      'mobile-web-app-capable': 'yes',
      'msapplication-config': '/browserconfig.xml'
    },
    publisher: SITE_METADATA.author.name,
    referrer: 'origin',
    manifest: '/manifest.webmanifest',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  }

  const openGraphMetadata: OpenGraph = {
    description,
    alternateLocale: SITE_METADATA.locale,
    countryName: SITE_METADATA.author.country,
    determiner: 'the',
    ttl: 604_800,
    images: ogImageUrl ? [{ url: ogImageUrl, alt: description, secureUrl: ogImageUrl, height: 630, width: 1200, type: 'image/png' }] : [],
    emails: [SITE_METADATA.author.email],
    locale: SITE_METADATA.locale,
    siteName: SITE_METADATA.title,
    title,
    type,
    url
  }

  const twitterMetadata: Twitter = {
    card: 'summary_large_image',
    title,
    images: ogImageUrl ? [{ url: ogImageUrl, alt: description, secureUrl: ogImageUrl, height: 630, width: 1200, type: 'image/png' }] : [],
    creator: SITE_METADATA.author.handle,
    site: SITE_METADATA.author.handle,
    creatorId: SITE_METADATA.author.handle,
    description
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...restOpenGraphMetadata }, twitter: twitterMetadata }
}
