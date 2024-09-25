import type { MetadataRoute } from 'next'

import { SITE_METADATA } from '@/constants'
import { getAllCategories } from '@/features/categories/services'

export default function manifest(): MetadataRoute.Manifest {
  const { items: categories } = getAllCategories({ itemsPerPage: Number.MAX_SAFE_INTEGER })

  return {
    display: 'standalone',
    lang: 'en',
    name: SITE_METADATA.title,
    short_name: SITE_METADATA.title,
    description: SITE_METADATA.description,
    categories: categories.map(({ name }) => name),
    start_url: '/',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon'
      }
    ]
  }
}
