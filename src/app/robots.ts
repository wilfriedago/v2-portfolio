import type { MetadataRoute } from 'next'

import { METADATA, ROUTES } from '~/constants'
import { getURL } from '~/utils/url'

export default async function robots(): Promise<MetadataRoute.Robots> {
  return {
    host: METADATA.baseUrl.href,
    sitemap: getURL('sitemap.xml'),
    rules: {
      userAgent: '*',
      allow: [`${ROUTES.OG}/*`, ROUTES.RSS_FEED, ROUTES.ATOM_FEED, ROUTES.JSON_FEED],
      disallow: [],
      crawlDelay: 10
    }
  }
}
