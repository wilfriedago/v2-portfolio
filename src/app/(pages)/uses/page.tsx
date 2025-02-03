import { useTranslations } from 'next-intl'

import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Uses',
  description: 'Software I use, gadgets I love, and other things I recommend.',
  keywords: ['uses']
})

export default function UsesPage() {
  const t = useTranslations('pages.uses')

  return (
    <div>
      <h1>{t('title')}</h1>
      {/* Add your content here */}
    </div>
  )
}
