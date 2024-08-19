import type { Metadata } from "next"
import type { TemplateString } from "next/dist/lib/metadata/types/metadata-types"
import type { OpenGraph } from "next/dist/lib/metadata/types/opengraph-types"
import type { Twitter } from "next/dist/lib/metadata/types/twitter-types"

import { SITE_METADATA } from "@/shared/constants"

interface BaseMetadata {
  url: string
  title: string | TemplateString
  description?: string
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
  const { type = "website", title, description, url, keywords, ...restOpenGraphMetadata } = metadata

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
    emails: [SITE_METADATA.author.email],
    siteName: SITE_METADATA.title,
    locale: SITE_METADATA.locale
  }

  const twitterMetadata: Twitter = {
    card: "summary_large_image",
    title,
    creator: SITE_METADATA.author.handle,
    site: SITE_METADATA.author.handle,
    description
  }

  return { ...defaultMetadata, openGraph: { ...openGraphMetadata, ...restOpenGraphMetadata }, twitter: twitterMetadata }
}
