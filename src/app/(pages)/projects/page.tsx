import { useTranslations } from 'next-intl'

import { PAGES } from '@/constants'
import { ProjectGrid } from '@/features/projects/components'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Projects',
  description: 'Things I\'ve made trying to put my dent in the universe.',
  keywords: ['projects']
})

export default function ProjectsPage() {
  const t = useTranslations('pages.projects')

  return (
    <>
      <header className="max-w-4xl space-y-8">
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </header>
      <ProjectGrid />
    </>
  )
}
