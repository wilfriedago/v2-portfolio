import type { MetadataRoute } from 'next'

import { PAGES } from '@/constants'
import { getAllArticles } from '@/features/articles/services'
import { getUrl } from '@/utils/url'

export default function sitemap(): MetadataRoute.Sitemap {
  const { items: articles } = getAllArticles({ itemsPerPage: Number.MAX_SAFE_INTEGER })

  const routes: MetadataRoute.Sitemap = Object.values(PAGES).map((route) => ({
    priority: 0.8,
    lastModified: new Date().toISOString(),
    url: getUrl(route)
  }))

  const blogRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: article.modifiedAt,
    url: getUrl(article.permalink)
  }))

  return [...routes, ...blogRoutes].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0))
}
