import type { Metadata } from "next"

import { SITE_METADATA } from "@/shared/constants"

interface BaseMetadata {
  title: Metadata["title"]
  description?: string
  url?: string
  keywords?: Metadata["keywords"]
}

interface WebsiteMetadata extends BaseMetadata {
  type?: "website"
}

interface ArticleMetadata extends BaseMetadata {
  type?: "article"
  publishedTime?: string
  modifiedTime?: string
  expirationTime?: string
  authors?: null | string | URL | (string | URL)[]
  section?: null | string
  tags?: null | string | string[]
}

export const createMetadata = ({
  type = "website",
  title,
  description,
  url,
  keywords,
  ...restMetadata
}: Readonly<WebsiteMetadata | ArticleMetadata>): Metadata => {
  const defaultMetadata: Partial<Metadata> = {
    title,
    description,
    keywords,
    generator: "Next.js",
    publisher: "Vercel",
    creator: SITE_METADATA.author.name,
    bookmarks: SITE_METADATA.siteUrl,
    authors: [{ name: SITE_METADATA.author.name, url: SITE_METADATA.author.url }],
    twitter: {
      card: "summary_large_image",
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      title: `${title} | ${SITE_METADATA.title}`,
      creator: SITE_METADATA.author.twitter,
      description
    }
  }

  const commonOpenGraph = {
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    title: `${title} | ${SITE_METADATA.title}`,
    description,
    url,
    siteName: SITE_METADATA.title,
    locale: SITE_METADATA.locale,
    images: [{ url: SITE_METADATA.socialBanner, width: 1200, height: 630, alt: "Social banner" }]
  }

  return { ...defaultMetadata, openGraph: { type, ...commonOpenGraph, ...restMetadata } }
}
