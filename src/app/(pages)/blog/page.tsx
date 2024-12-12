import { useTranslations } from 'next-intl'

import { Newsletter } from '@/components/molecules'
import { PAGES } from '@/constants'
import { ArticleList } from '@/features/articles/components'
import { CategoryList } from '@/features/categories/components'
import { TagList } from '@/features/tags/components'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Blog',
  description: 'Blog description',
  keywords: ['blog']
})

export default function BlogPage() {
  const t = useTranslations('pages.blog')

  return (
    <>
      <header className="max-w-4xl space-y-8">
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </header>
      <div className="mx-auto flex max-w-xl justify-between gap-20 lg:max-w-none">
        <section className="space-y-10 lg:w-3/5">
          <ArticleList />
        </section>

        <section className="space-y-10 lg:w-2/5">
          <CategoryList />
          <TagList />
          <Newsletter />
        </section>
      </div>
    </>
  )
}
