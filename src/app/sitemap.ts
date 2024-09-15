import type { MetadataRoute } from 'next'

import { getAllArticles } from '@/features/articles/services'
import { PAGES } from '@/shared/constants'
import { getURL } from '@/utils/url'

export default function sitemap(): MetadataRoute.Sitemap {
  const { items: articles } = getAllArticles({ itemsPerPage: Number.MAX_SAFE_INTEGER })

  const routes: MetadataRoute.Sitemap = Object.values(PAGES).map((route) => ({
    priority: 0.8,
    lastModified: new Date().toISOString(),
    url: getURL(route)
  }))

  const blogRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: article.modifiedAt,
    url: getURL(article.permalink)
  }))

  return [...routes, ...blogRoutes].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0))
}
