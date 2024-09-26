import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import Script from 'next/script'

import { Link, MDX } from '@/components/atoms'
import { TableOfContent } from '@/components/molecules'
import { SITE_METADATA } from '@/constants'
import { getAllArticles, getArticle } from '@/features/articles/services'
import { TagBadge } from '@/features/tags/components'
import { formatDate } from '@/utils/date'
import { getMetadata } from '@/utils/metadata'
import { getURL } from '@/utils/url'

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
    url: getURL(article.permalink),
    ogImageUrl: article.ogImageUrl,
    title: { absolute: `${article.title} – ${SITE_METADATA.author.name} Blog` },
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

export default function ArticlePage({ params }: Readonly<ArticlePageProps>) {
  const nonce = headers().get('x-nonce')!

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
      <header className="flex max-w-4xl flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">{article.title}</h1>
        <p className="text-zinc-600 dark:text-zinc-400">{article.description}</p>
        <p className="flex flex-row flex-wrap items-center gap-2 text-xs tabular-nums">
          <span title={`This article was published on ${publishedDate}`} aria-label={`This article was published on ${publishedDate}`}>
            <span className="sr-only">Published on</span>
            <time dateTime={article.publishedAt}>{publishedDate}</time>
          </span>

          <span aria-hidden="true" className="font-bold">
            ·
          </span>

          <span
            title={`It takes ${readingTime} minutes to read this article`}
            aria-label={`It takes ${readingTime} minutes to read this article`}
          >
            {Math.ceil(readingTime)}
            &nbsp;minutes read
          </span>

          <span aria-hidden="true" className="font-bold">
            ·
          </span>

          <span title={`This article has ${wordCount} words`} aria-label={`This article has ${wordCount} words`}>
            {wordCount}
            &nbsp;words
          </span>
        </p>
      </header>

      <div className="flex w-full justify-between">
        <article className="mdx w-9/12">
          <MDX content={article.content} />
        </article>
        <aside className="relative w-3/12">
          <TableOfContent headings={article.toc} className="sticky top-0 ml-8 max-w-64 border-l-2 border-zinc-200 dark:border-zinc-700" />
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

      <Script type="application/ld+json" id={`ld+json-${article.slug}`} nonce={nonce} strategy="afterInteractive">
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
