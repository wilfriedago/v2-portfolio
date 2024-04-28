import type { Metadata } from "next";

import { SITE_METADATA } from "@/shared/constants";

interface BaseMetadata {
  title: string;
  description?: string;
  url: string;
  keywords?: string[];
}

interface WebsiteMetadata extends BaseMetadata {
  type: "website";
}

interface ArticleMetadata extends BaseMetadata {
  type: "article";
  publishedTime: string;
  modifiedTime?: string;
  authors: string[];
  tags: string[];
}

export const createMetadata = ({
  type,
  title,
  description,
  url,
  keywords,
  ...restMetadata
}: WebsiteMetadata | ArticleMetadata): Metadata => {
  const defaultMetadata: Partial<Metadata> = {
    title,
    description,
    keywords,
    generator: "Next.js",
    publisher: "Vercel",
    creator: SITE_METADATA.author.name,
    bookmarks: SITE_METADATA.blogUrl,
    authors: [{ name: SITE_METADATA.author.name, url: SITE_METADATA.author.url }],
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_METADATA.title}`,
      creator: SITE_METADATA.author.twitter,
      description
    }
  };

  const commonOpenGraph = {
    title: `${title} | ${SITE_METADATA.title}`,
    description,
    url,
    siteName: SITE_METADATA.title,
    locale: SITE_METADATA.locale,
    images: [{ url: SITE_METADATA.socialBanner, width: 1200, height: 630, alt: "Social banner" }]
  };

  return { ...defaultMetadata, openGraph: { type, ...commonOpenGraph, ...restMetadata } };
};
