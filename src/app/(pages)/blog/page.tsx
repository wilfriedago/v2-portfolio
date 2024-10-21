import { Newsletter } from '@/components/molecules'
import { PAGES } from '@/constants'
import { ArticleList } from '@/features/articles/components'
import { CategoryList } from '@/features/categories/components'
import { TagList } from '@/features/tags/components'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

export const metadata = getMetadata({
  type: 'website',
  title: 'Blog',
  description: 'Blog description',
  keywords: ['blog'],
  url: getUrl(PAGES.BLOG)
})

export default function BlogPage() {
  return (
    <>
      <header className="max-w-4xl space-y-8">
        <h1>Writing on software design, company building, and the aerospace industry.</h1>
        <p>All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.</p>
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
