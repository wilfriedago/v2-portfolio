import type { MetadataRoute } from "next"

import { SITE_METADATA } from "@/shared/constants"
import { getUrl } from "@/utils/url"

export default function robots(): MetadataRoute.Robots {
  return {
    host: SITE_METADATA.url,
    sitemap: getUrl("sitemap.xml"),
    rules: {
      userAgent: "*",
      allow: ["/api/og/*"],
      disallow: [],
      crawlDelay: 3600
    }
  }
}
