import { useTranslations } from 'next-intl'

import { Link } from '~/components/atoms'
import { BackLink } from '~/components/molecules'
import { PAGES } from '~/constants'
import { Tag } from '~/modules/tags/components'
import { format } from '~/utils/date'

export default function ArticleNotFoundPage() {
  const t = useTranslations('pages.blog.not-found')

  const notFoundArticle = {
    title: t('title'),
    description: t('description'),
    publishedAt: '1900-01-01T00:00:00Z',
    readingTime: 1,
    wordCount: 100,
    tags: ['404', 'not found', 'error']
  }

  const publishedDate = format(notFoundArticle.publishedAt)

  return (
    <section id="article" className="space-y-10">
      <BackLink href={PAGES.BLOG} title="Back to blog" />
      <header className="max-w-4xl space-y-4">
        <h1>
          {notFoundArticle.title}
        </h1>
        <p>
          {notFoundArticle.description}
        </p>
        <p className="flex gap-2 font-mono text-xs">
          <span title={`This article was published on ${publishedDate}.`}>
            <span className="sr-only">
              {t('published-on')}
            </span>
            <time dateTime={notFoundArticle.publishedAt}>
              {publishedDate}
            </time>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`It takes ${notFoundArticle.readingTime} minutes to read this article.`}>
            <span className="sr-only">
              {t('reading-time')}
            </span>
            <span>
              {`${notFoundArticle.readingTime} minutes read`}
            </span>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`This article contains ${notFoundArticle.wordCount} words.`}>
            <span className="sr-only">
              {t('word-count')}
            </span>
            <>
              {`${notFoundArticle.wordCount} word${notFoundArticle.wordCount > 1 ? 's' : ''}`}
            </>
          </span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {notFoundArticle.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <Tag>
                  {tag}
                </Tag>
              </Link>
            </li>
          ))}
        </ul>
      </header>
      <main className="max-w-4xl space-y-6">
        <p>
          {t('error-message')}
        </p>
        <ul className="list-disc pl-6">
          <li>
            <Link href={PAGES.BLOG} className="underline">
              {t('explore-blog')}
            </Link>
            .
          </li>
          <li>
            {t('use-search')}
          </li>
          <li>
            {t('visit-homepage.prefix')}
            {' '}
            <Link href={PAGES.HOME} className="underline">
              {t('visit-homepage.link')}
            </Link>
            {' '}
            {t('visit-homepage.suffix')}
          </li>
        </ul>
        <p>
          {t('contact.prefix')}
          {' '}
          <Link href={PAGES.CONTACT} className="underline">
            {t('contact.link')}
          </Link>
          .
        </p>
      </main>
      <footer className="max-w-4xl space-y-4">
        <h3>
          {t('suggested-articles.title')}
        </h3>
        <ul className="list-disc pl-6">
          <li>
            <Link href={t('suggested-articles.first.href')} className="underline">
              {t('suggested-articles.first.title')}
            </Link>
          </li>
          <li>
            <Link href={t('suggested-articles.second.href')} className="underline">
              {t('suggested-articles.second.title')}
            </Link>
          </li>
          <li>
            <Link href={t('suggested-articles.third.href')} className="underline">
              {t('suggested-articles.third.title')}
            </Link>
          </li>
        </ul>
      </footer>
    </section>
  )
}
