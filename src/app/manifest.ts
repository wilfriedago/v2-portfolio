import type { MetadataRoute } from 'next'

import { getLocale } from 'next-intl/server'

import { METADATA } from '@/constants'
import { getAllCategories } from '@/features/categories/services'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { items: categories } = getAllCategories({ itemsPerPage: 100 })
  const locale = await getLocale()

  return {
    dir: 'ltr',
    display: 'standalone',
    orientation: 'portrait',
    lang: locale,
    name: METADATA.title,
    start_url: '/',
    short_name: METADATA.title,
    description: METADATA.description,
    categories: categories.map(({ name }) => name),
    background_color: '#fff',
    theme_color: '#fff'
  }
}
