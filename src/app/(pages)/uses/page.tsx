import { useTranslations } from 'next-intl'

import { PAGES } from '~/constants'
import { getMetadata } from '~/utils/metadata'

export async function generateMetadata({ params, searchParams }: NextPageProps) {
  return getMetadata({
    type: 'website',
    title: 'Uses',
    pathname: PAGES.USES,
    description: 'Software I use, gadgets I love, and other things I recommend.',
    keywords: ['uses'],
    params,
    searchParams
  })
}

export default function UsesPage() {
  const t = useTranslations('pages.uses')

  return (
    <div>
      <h1>
        {t('title')}
      </h1>
      {/* Add your content here */}
    </div>
  )
}
