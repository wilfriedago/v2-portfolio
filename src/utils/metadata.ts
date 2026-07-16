import type { Metadata } from 'next'

import { getLocale, getTranslations } from 'next-intl/server'

import { SUPPORTED_LOCALES } from '~/configs/i18n'
import { METADATA, PAGES, ROUTES } from '~/constants'

import { getURL } from './url'

export type BaseMetadata = {
  pathname: string
  title: Exclude<Metadata['title'], null | undefined>
  description?: string
  imageUrl?: string
  keywords?: string[]
  params?: NextParams<{ [key: string]: string }>
  searchParams?: NextSearchParams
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

const { author, blog, siteName, baseUrl } = METADATA

type GetMetadataProps = WebsiteMetadata | ArticleMetadata | ProfileMetadata

export async function getMetadata(metadata: GetMetadataProps): Promise<Metadata> {
  const { pathname, title, description, keywords, imageUrl, ...rest } = metadata
  delete rest.params
  delete rest.searchParams

  const locale = await getLocale()

  const t = await getTranslations('common')

  const defaultMetadata: Omit<Metadata, 'openGraph' | 'twitter'> = {
    title,
    description,
    applicationName: siteName,
    metadataBase: baseUrl,
    alternates: {
      canonical: locale === 'en' ? pathname : getURL(`en${pathname}`),
      languages: {
        en: [{ title: t('browse-in-english'), url: getURL(pathname) }],
        fr: [{ title: t('browse-in-french'), url: getURL(`fr${pathname}`) }],
        de: [{ title: t('browse-in-german'), url: getURL(`de${pathname}`) }]
      },
      types: {
        'application/rss+xml': [{ title: blog.title, url: ROUTES.RSS_FEED }],
        'application/atom+xml': [{ title: blog.title, url: ROUTES.ATOM_FEED }],
        'application/json': [{ title: blog.title, url: ROUTES.JSON_FEED }]
      }
    },
    appleWebApp: {
      capable: true,
      title: siteName,
      statusBarStyle: 'black-translucent'
    },
    authors: {
      name: author.name,
      url: getURL(PAGES.ABOUT)
    },
    creator: author.name,
    publisher: author.name,
    formatDetection: { telephone: false },
    keywords,
    referrer: 'strict-origin-when-cross-origin',
    manifest: '/manifest.webmanifest',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    other: {
      'google': 'notranslate',
      'apple-mobile-web-app-capable': 'yes'
    }
  }

  const images = imageUrl ? [{ url: imageUrl, alt: description, secureUrl: imageUrl, height: 630, width: 1200, type: 'image/png' }] : []

  const openGraphMetadata: Metadata['openGraph'] = {
    url: pathname,
    title,
    images,
    locale,
    siteName,
    description,
    emails: [author.email],
    alternateLocale: SUPPORTED_LOCALES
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
