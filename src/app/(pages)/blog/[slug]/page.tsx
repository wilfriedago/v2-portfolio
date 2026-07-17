import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'

import Script from 'next/script'
import { ViewTransition } from 'react'

import { Link, Mdx } from '~/components/atoms'
import { BackLink, TableOfContent } from '~/components/molecules'
import { METADATA, PAGES } from '~/constants'
import { getAllArticles, getArticle } from '~/modules/articles/services'
import { Tag } from '~/modules/tags/components'
import { format } from '~/utils/date'
import { getMetadata } from '~/utils/metadata'

export function generateStaticParams() {
  const { items: articles } = getAllArticles({ itemsPerPage: 100 })
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params, searchParams }: NextPageProps<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params

  const article = getArticle({ slug })

  if (!slug || !article) {
    return getMetadata({
      type: 'website',
      pathname: '/blog/404',
      title: { absolute: `Article Not Found - ${METADATA.blog.title}` },
      description: 'Something went wrong and the article you\'re looking for couldn\'t be found.',
      keywords: ['404', 'not found']
    })
  }

  return getMetadata({
    type: 'article',
    pathname: article.permalink,
    imageUrl: article.ogImageUrl,
    title: { absolute: `${article.title} - ${METADATA.blog.title}` },
    description: article.description,
    section: article.category,
    category: article.category,
    tags: article.tags,
    keywords: [...article.tags, article.category],
    authors: article.authors.map((author) => author.name),
    publishedTime: article.publishedAt,
    modifiedTime: article.modifiedAt,
    params,
    searchParams
  })
}

export default async function ArticlePage({ params }: NextPageProps<{ slug: string }>) {
  const { slug } = await params
  const article = getArticle({ slug })

  if (!slug || !article) {
    notFound()
  }

  const t = await getTranslations('pages.blog.article')

  const publishedDate = format(article.publishedAt)
  const { wordCount, readingTime } = article.metadata

  return (
    <div className="space-y-8">
      <BackLink href={PAGES.BLOG} title="Back to blog" />

      <header className="max-w-4xl space-y-4">
        <ViewTransition name={`article-${slug}-title`} share="shared-title">
          <h1>
            {article.title}
          </h1>
        </ViewTransition>
        <p>
          {article.description}
        </p>
        <p className="flex gap-2 font-mono text-xs">
          <span title={`This article was published on ${publishedDate}.`}>
            <span className="sr-only">
              {t('published-on')}
            </span>
            <time dateTime={article.publishedAt}>
              {publishedDate}
            </time>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`It takes ${readingTime} minutes to read this article.`}>
            <span className="sr-only">
              {t('reading-time')}
            </span>
            <span>
              {`${readingTime} minutes read`}
            </span>
          </span>
          <span aria-hidden="true">
            ·
          </span>
          <span title={`This article contains ${wordCount} words.`}>
            <span className="sr-only">
              {t('word-count')}
            </span>
            <span>
              {`${wordCount} words`}
            </span>
          </span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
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

      <div className="flex w-full justify-between">
        <article className="mdx w-8/12">
          <Mdx code={article.code} />
        </article>

        <aside className="hidden lg:block lg:w-4/12">
          <div className="sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <TableOfContent headings={article.toc} className="ml-8 max-w-64 border-l-2 border-zinc-200 dark:border-zinc-700" />
          </div>
        </aside>
      </div>

      <Script
        id={`ld+json-${article.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article.jsonLd) }}
      />
    </div>
  )
}
