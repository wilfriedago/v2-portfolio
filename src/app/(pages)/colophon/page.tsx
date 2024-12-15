import { useTranslations } from 'next-intl'

import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Colophon',
  description: 'Colophon description',
  keywords: ['colophon']
})

export default function ColophonPage() {
  const t = useTranslations('page.colophon')

  return (
    <div>
      <h1>{t('title')}</h1>
      {/* Add your content here */}
    </div>
  )
}
