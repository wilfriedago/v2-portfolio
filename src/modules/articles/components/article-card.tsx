import type { Article } from 'contents'
import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'

import { Card, CardCta, CardDescription, CardEyebrow, CardTitle } from '~/components/molecules'
import { Tag } from '~/modules/tags/components'
import { cx } from '~/utils/cx'
import { format } from '~/utils/date'

type ArticleCardProps = {
  article: Article
  variant?: 'default' | 'large'
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'default' }) => {
  const t = useTranslations('components.features.articles.article-card')

  const content = (
    <>
      {variant === 'large' && (
        <CardEyebrow
          as="time"
          dateTime={article.publishedAt}
          className="mt-1 hidden md:block"
        >
          {format(article.publishedAt)}
        </CardEyebrow>
      )}

      <Card
        key={article.slug}
        as={variant === 'large' ? 'div' : 'article'}
        className={cx(variant === 'large' && 'md:col-span-3')}
      >
        {variant === 'default' && (
          <CardEyebrow as="time" decorate dateTime={article.publishedAt}>
            {format(article.publishedAt)}
          </CardEyebrow>
        )}

        <ViewTransition name={`article-${article.slug}-title`} share="shared-title">
          <CardTitle
            href={article.permalink}
            title={`Read ${article.title} by ${article.authors.map((author) => author.name).join(', ')}`}
          >
            {article.title}
          </CardTitle>
        </ViewTransition>

        <CardDescription className={cx(variant === 'default' && 'line-clamp-3', variant === 'large' && 'line-clamp-2')}>
          {article.excerpt}
        </CardDescription>

        {article.tags.length > 0 && (
          <ul className="z-10 mt-4 flex flex-wrap gap-2">
            {article.tags.slice(0, variant === 'default' ? 5 : 4).map((tag) => (
              <li key={`${article.slug}-${tag}`}>
                <Tag>
                  {tag}
                </Tag>
              </li>
            ))}
          </ul>
        )}

        <CardCta>
          {t('read-article')}
        </CardCta>
      </Card>
    </>
  )

  return variant === 'large'
    ? (
        <article className="md:grid md:grid-cols-4 md:items-baseline">
          {content}
        </article>
      )
    : content
}
