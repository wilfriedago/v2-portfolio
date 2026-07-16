import type { ResolvingMetadata } from 'next'

import { useTranslations } from 'next-intl'

import { Newsletter } from '~/components/molecules'
import { PAGES } from '~/constants'
import { ArticleList } from '~/modules/articles/components'
import { CategoryList } from '~/modules/categories/components'
import { TagList } from '~/modules/tags/components'
import { getMetadata } from '~/utils/metadata'

export async function generateMetadata({ params, searchParams }: NextPageProps, _parent: ResolvingMetadata) {
  return getMetadata({
    type: 'website',
    pathname: PAGES.BLOG,
    title: 'Blog',
    description: 'Blog description',
    keywords: ['blog'],
    params,
    searchParams
  })
}

export default function BlogPage() {
  const t = useTranslations('pages.blog')

  return (
    <div className="space-y-20 sm:space-y-28">
      <header className="max-w-4xl space-y-8">
        <h1>
          {t('title')}
        </h1>
        <p>
          {t('description')}
        </p>
      </header>
      <div className="mx-auto flex max-w-xl justify-between gap-20 lg:max-w-none">
        <section className="flex flex-col justify-between lg:w-3/5">
          <ArticleList />
        </section>

        <aside className="space-y-10 lg:w-2/5">
          <section className="flex flex-col gap-4">
            <h3 className="mx-4">
              {t('categories.title')}
            </h3>
            <p className="mx-4 text-base text-zinc-600 dark:text-zinc-400">
              {t('categories.description')}
            </p>
            <CategoryList />
          </section>

          <section className="flex flex-col gap-4">
            <h3 className="mx-4">
              {t('tags.title')}
            </h3>
            <p className="mx-4 text-base text-zinc-600 dark:text-zinc-400">
              {t('tags.description')}
            </p>
            <TagList />
          </section>

          <Newsletter />
        </aside>
      </div>
    </div>
  )
}
