import type { Metadata } from "next"
import type { TemplateString } from "next/dist/lib/metadata/types/metadata-types"
import type { OpenGraph } from "next/dist/lib/metadata/types/opengraph-types"
import type { Twitter } from "next/dist/lib/metadata/types/twitter-types"

import { ROUTES, SITE_METADATA } from "@/shared/constants"

interface BaseMetadata {
  url: string
  title: string | TemplateString
  description?: string
  ogImageUrl?: string
  keywords?: string[]
}

interface WebsiteMetadata extends BaseMetadata {
  type?: "website"
}

interface ArticleMetadata extends BaseMetadata {
  type: "article"
  publishedTime?: string
  modifiedTime?: string
  expirationTime?: string
  authors?: string[]
  section?: string
  tags?: string[]
}

export const getMetadata = (metadata: WebsiteMetadata | ArticleMetadata): Metadata => {
  const { type = "website", title, description, url, keywords, ogImageUrl, ...restOpenGraphMetadata } = metadata

  const defaultMetadata: Metadata = {
    title,
    description,
    keywords,
    authors: {
      name: SITE_METADATA.author.name,
      url: SITE_METADATA.url
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: SITE_METADATA.title
    },
    robots: "index, follow",
    alternates: {
      canonical: url,
      types: { "application/rss+xml": ROUTES.FEED }
    },
    generator: "Next.js",
    referrer: "origin",
    other: {
      "mobile-web-app-capable": "yes",
      "msapplication-config": "/browserconfig.xml"
    },
    creator: SITE_METADATA.author.name,
    publisher: SITE_METADATA.author.name,
    applicationName: SITE_METADATA.title,
    formatDetection: { telephone: false }
  }

  const openGraphMetadata: OpenGraph = {
    type,
    url,
    title,
    description,
    ttl: 604800,
    images: ogImageUrl ? [{ url: ogImageUrl, alt: description, secureUrl: ogImageUrl, height: 620, width: 1200, type: "image/png" }] : [],
    emails: [SITE_METADATA.author.email],
    siteName: SITE_METADATA.title,
    locale: SITE_METADATA.locale
  }

  const twitterMetadata: Twitter = {
    card: "summary_large_image",
    title,
    images: ogImageUrl ? [{ url: ogImageUrl, alt: description, secureUrl: ogImageUrl, height: 620, width: 1200, type: "image/png" }] : [],
    creator: SITE_METADATA.author.handle,
    site: SITE_METADATA.author.handle,
    creatorId: SITE_METADATA.author.handle,
    description
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...restOpenGraphMetadata }, twitter: twitterMetadata }
}
