import type { Metadata } from 'next'

import { METADATA, PAGES, ROUTES } from '@/constants'
import { getURL } from '@/utils/url'

export type BaseMetadata = {
  path: string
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

const { author, blog } = METADATA

export const getMetadata = ({ path, title, description, keywords, imageUrl, ...rest }: WebsiteMetadata | ArticleMetadata | ProfileMetadata) => {
  const url = getURL(path)

  const images = imageUrl ? [{ url: imageUrl, alt: description, secureUrl: imageUrl, height: 630, width: 1200, type: 'image/png' }] : []

  const defaultMetadata: Omit<Metadata, 'openGraph' | 'twitter'> = {
    title,
    description,
    applicationName: METADATA.title,
    alternates: {
      canonical: url,
      languages: {
        en: [{
          title: 'In English',
          url: getURL(path, { lang: 'en' })
        }],
        fr: [{
          title: 'In French',
          url: getURL(path, { lang: 'fr' })
        }],
        de: [{
          title: 'In German',
          url: getURL(path, { lang: 'de' })
        }]
      },
      types: {
        'application/rss+xml': [
          { title: blog.title, url: ROUTES.RSS_FEED }
        ],
        'application/atom+xml': [
          { title: blog.title, url: ROUTES.ATOM_FEED }
        ],
        'application/json': [
          { title: blog.title, url: ROUTES.JSON_FEED }
        ]
      }
    },
    appleWebApp: {
      capable: true,
      title: METADATA.title,
      statusBarStyle: 'black-translucent'
    },
    authors: {
      name: author.name,
      url: PAGES.ABOUT
    },
    generator: 'Next.js',
    creator: author.name,
    publisher: author.name,
    formatDetection: { telephone: false },
    keywords,
    other: {
      'google': 'notranslate',
      'apple-mobile-web-app-capable': 'yes'
    },
    referrer: 'strict-origin-when-cross-origin',
    manifest: '/manifest.webmanifest',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  }

  const openGraphMetadata: Metadata['openGraph'] = {
    url,
    title,
    description,
    images,
    siteName: METADATA.title,
    emails: [author.email]
  }

  const twitterMetadata: Metadata['twitter'] = {
    card: 'summary_large_image',
    title,
    description,
    images,
    site: author.handle,
    creator: author.handle,
    creatorId: author.handle
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...rest }, twitter: twitterMetadata }
}
