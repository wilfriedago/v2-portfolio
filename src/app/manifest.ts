import type { MetadataRoute } from 'next'

import { getLocale } from 'next-intl/server'

import { METADATA, PAGES } from '@/constants'
import { getAllCategories } from '@/features/categories/services'

const { siteName, siteShortName, description } = METADATA

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { items: categories } = getAllCategories({ itemsPerPage: 100 })
  const locale = await getLocale()

  return {
    dir: 'ltr',
    display: 'standalone',
    orientation: 'portrait',
    lang: locale,
    name: siteName,
    short_name: siteShortName,
    start_url: PAGES.HOME,
    description,
    categories: categories.map(({ name }) => name),
    background_color: '#fff',
    theme_color: '#fff'
  }
}
