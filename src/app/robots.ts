import type { MetadataRoute } from 'next'

import { METADATA, ROUTES } from '@/constants'
import { getUrl } from '@/utils/url'

export default function robots(): MetadataRoute.Robots {
  return {
    host: METADATA.url,
    sitemap: getUrl('sitemap.xml'),
    rules: {
      userAgent: '*',
      allow: [`${ROUTES.OG}/*`, ROUTES.RSS_FEED, ROUTES.ATOM_FEED, ROUTES.JSON_FEED],
      disallow: [],
      crawlDelay: 10
    }
  }
}
