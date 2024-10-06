import type { MetadataRoute } from 'next'

import { METADATA, ROUTES } from '@/constants'
import { getUrl } from '@/utils/url'

export default function robots(): MetadataRoute.Robots {
  return {
    host: METADATA.url,
    sitemap: getUrl('sitemap.xml'),
    rules: {
      userAgent: '*',
      allow: [`${ROUTES.FEED}`, `${ROUTES.OG}/*`],
      disallow: []
      // crawlDelay: 3600 // TODO: Get more information on this
    }
  }
}
