import type { MetadataRoute } from 'next'

import { PAGES } from '@/constants'
import { getAllArticles } from '@/features/articles/services'
import { getURL } from '@/utils/url'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items: articles } = getAllArticles({ itemsPerPage: 100 })

  const routes: MetadataRoute.Sitemap = Object.values(PAGES).map((route) => ({
    priority: 0.8,
    changeFrequency: 'monthly',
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
