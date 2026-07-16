import { useTranslations } from 'next-intl'

import { PAGES } from '~/constants'
import { getMetadata } from '~/utils/metadata'

export async function generateMetadata({ params, searchParams }: NextPageProps) {
  return getMetadata({
    type: 'website',
    title: 'Contact',
    pathname: PAGES.CONTACT,
    description: 'Contact description',
    keywords: ['contact'],
    params,
    searchParams
  })
}

export default function ContactPage() {
  const t = useTranslations('pages.contact')

  return (
    <div>
      <h1>
        {t('title')}
      </h1>
      {/* Add your content here */}
    </div>
  )
}
