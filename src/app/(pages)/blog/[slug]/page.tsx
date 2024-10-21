import { notFound } from 'next/navigation'
import Script from 'next/script'

import { Link, MDX } from '@/components/atoms'
import { TableOfContent } from '@/components/molecules'
import { METADATA } from '@/constants'
import { getAllArticles, getArticle } from '@/features/articles/services'
import { TagBadge } from '@/features/tags/components'
import { formatDate } from '@/utils/date'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

type ArticlePageProps = {
  params: { slug: string }
}

export function generateStaticParams() {
  const { items: articles } = getAllArticles({ itemsPerPage: Number.MAX_SAFE_INTEGER })
  return articles.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: ArticlePageProps) {
  const article = getArticle(params)

  if (!params.slug || !article) {
    notFound()
  }

  return getMetadata({
    type: 'article',
    url: getUrl(article.permalink),
    imageUrl: article.ogImageUrl,
    title: { absolute: `${article.title} – ${METADATA.author.name} Blog` },
    description: article.description,
    section: article.category,
    category: article.category,
    tags: article.tags,
    keywords: [...article.tags, article.category],
    authors: article.authors.map((author) => author.name),
    publishedTime: article.publishedAt,
    modifiedTime: article.modifiedAt
  })
}

export default function ArticlePage({ params }: ArticlePageProps) {
  if (!params.slug) {
    notFound()
  }

  const article = getArticle(params)

  if (!article) {
    notFound()
  }

  const publishedDate = formatDate(article.publishedAt)
  const { wordCount, readingTime } = article.metadata

  return (
    <>
      <header className="max-w-4xl space-y-4">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <p className="flex gap-2 font-mono text-xs">
          <span title={`This article was published on ${publishedDate}.`}>
            <span className="sr-only">Published on</span>
            <time dateTime={article.publishedAt}>{publishedDate}</time>
          </span>

          <span aria-hidden="true">
            ·
          </span>

          <span title={`It takes ${readingTime} minutes to read this article.`}>
            {`${readingTime} minutes read`}
          </span>

          <span aria-hidden="true">
            ·
          </span>

          <span title={`This article contains ${wordCount} words.`}>
            {`${wordCount} words`}
          </span>
        </p>
        <ul className="flex gap-x-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <TagBadge>{tag}</TagBadge>
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <div className="flex w-full justify-between">
        <article className="mdx w-8/12">
          <MDX code={article.code} />
        </article>
        <aside className="sticky top-6 hidden w-4/12 lg:block">
          <TableOfContent headings={article.toc} className="ml-8 max-w-64 border-l-2 border-zinc-200 dark:border-zinc-700" />
        </aside>
      </div>

      <footer>
        <ul className="flex gap-x-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/tags/${tag}`}>
                <TagBadge>{tag}</TagBadge>
              </Link>
            </li>
          ))}
        </ul>
      </footer>

      <Script type="application/ld+json" id={`ld+json-${article.slug}`} nonce="ce40eb49" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'author': article.authors.map((author) => ({
            '@type': 'Person',
            'name': author.name,
            'url': author.website
          })),
          'dateModified': article.modifiedAt,
          'datePublished': article.publishedAt,
          'description': article.description,
          'headline': article.title,
          'url': article.permalink,
          'wordCount': article.metadata.wordCount
        })}
      </Script>
    </>
  )
}
