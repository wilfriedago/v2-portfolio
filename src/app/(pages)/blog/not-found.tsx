import { useTranslations } from 'next-intl'

import { BackLink } from '@/components/molecules'
import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Article Not Found',
  description: 'Blog description',
  keywords: ['blog']
})

export default function ArticleNotFoundPage() {
  const t = useTranslations('page.blog.not-found')

  return (
    <section className="space-y-8">
      <BackLink href={PAGES.BLOG} title="Back to blog" />
      <header className="max-w-4xl space-y-4">
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
        {/* <p className="flex gap-2 font-mono text-xs">
          <span title={`This article was published on ${publishedDate}.`}>
            <span className="sr-only">{t('published-on')}</span>
            <time dateTime={article.publishedAt}>{publishedDate}</time>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`It takes ${readingTime} minutes to read this article.`}>
            <span className="sr-only">{t('reading-time')}</span>
            <span>{`${readingTime} minutes read`}</span>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`This article contains ${wordCount} words.`}>
            <span className="sr-only">{t('word-count')}</span>
            <span>{`${wordCount} words`}</span>
          </span>
        </p> */}
        {/* <ul className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <TagBadge>{tag}</TagBadge>
              </Link>
            </li>
          ))}
        </ul> */}
      </header>

      {/* <div className="flex w-full justify-between">
        <article className="mdx w-8/12">test</article>
        <aside className="sticky top-40 hidden h-fit w-4/12 lg:block">
          <TableOfContent headings={article.toc} className="ml-8 max-w-64 border-l-2 border-zinc-200 dark:border-zinc-700" />
        </aside>
      </div> */}

      {/* <footer>
        <ul className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <TagBadge>{tag}</TagBadge>
              </Link>
            </li>
          ))}
        </ul>
      </footer> */}
    </section>
  )
}
