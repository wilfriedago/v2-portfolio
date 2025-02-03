import { useTranslations } from 'next-intl'

import { Link } from '@/components/atoms'
import { BackLink } from '@/components/molecules'
import { PAGES } from '@/constants'
import { TagBadge } from '@/features/tags/components'
import { format } from '@/utils/date'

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
        <h1>{notFoundArticle.title}</h1>
        <p>{notFoundArticle.description}</p>
        <p className="flex gap-2 font-mono text-xs">
          <span title={`This article was published on ${publishedDate}.`}>
            <span className="sr-only">{t('published-on')}</span>
            <time dateTime={notFoundArticle.publishedAt}>{publishedDate}</time>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`It takes ${notFoundArticle.readingTime} minutes to read this article.`}>
            <span className="sr-only">{t('reading-time')}</span>
            <span>{`${notFoundArticle.readingTime} minutes read`}</span>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`This article contains ${notFoundArticle.wordCount} words.`}>
            <span className="sr-only">{t('word-count')}</span>
            <>{`${notFoundArticle.wordCount} word${notFoundArticle.wordCount > 1 ? 's' : ''}`}</>
          </span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {notFoundArticle.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <TagBadge>{tag}</TagBadge>
              </Link>
            </li>
          ))}
        </ul>
      </header>
      <main className="max-w-4xl space-y-6">
        <p>
          Oops! It seems the article you're looking for doesn't exist or has been removed. But don't worry, we've got you covered!
        </p>
        <ul className="list-disc pl-6">
          <li>
            <Link href={PAGES.BLOG} className="underline">
              Explore other articles in our blog
            </Link>
            .
          </li>
          <li>
            Use the search bar at the top to find specific topics.
          </li>
          <li>
            Visit our
            {' '}
            <Link href={PAGES.HOME} className="underline">homepage</Link>
            {' '}
            for the latest updates.
          </li>
        </ul>
        <p>
          If you believe this is an error, feel free to
          {' '}
          <Link href={PAGES.CONTACT} className="underline">contact us</Link>
          .
        </p>
      </main>
      <footer className="max-w-4xl space-y-4">
        <h3>Suggested Articles</h3>
        <ul className="list-disc pl-6">
          <li>
            <Link href="/blog/how-to-get-started-with-our-platform" className="underline">
              How to Get Started with Our Platform
            </Link>
          </li>
          <li>
            <Link href="/blog/top-5-tips-for-success" className="underline">
              Top 5 Tips for Success
            </Link>
          </li>
          <li>
            <Link href="/blog/our-story" className="underline">
              The Story Behind Our Blog
            </Link>
          </li>
        </ul>
      </footer>
    </section>
  )
}
