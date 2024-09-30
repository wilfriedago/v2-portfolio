import type { MetadataRoute } from 'next'

import { METADATA } from '@/constants'
import { getAllCategories } from '@/features/categories/services'

export default function manifest(): MetadataRoute.Manifest {
  const { items: categories } = getAllCategories({ itemsPerPage: Number.MAX_SAFE_INTEGER })

  return {
    dir: 'ltr',
    display: 'standalone',
    lang: METADATA.locale.split('_')[0],
    orientation: 'portrait',
    name: METADATA.title,
    short_name: METADATA.title,
    description: METADATA.description,
    categories: categories.map(({ name }) => name),
    background_color: '#fff',
    theme_color: '#fff'
  }
}
