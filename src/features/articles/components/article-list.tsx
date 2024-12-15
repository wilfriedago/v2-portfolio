'use client'

import { Pagination } from '@/components/molecules'
import { cx } from '@/utils/cx'

import { useGetAllArticles } from '../hooks'
import { ArticleCard } from './article-card'

type ArticleListProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLUListElement>, HTMLUListElement>

export const ArticleList = ({ className, ...props }: ArticleListProps) => {
  const { items: articles, paginate, ...rest } = useGetAllArticles()

  return (
    <>
      <ul className={cx('max-w-3xl space-y-16', className)} {...props}>
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard variant="large" article={article} />
          </li>
        ))}
      </ul>

      <Pagination collections="articles" onPageChange={(page) => paginate({ page })} {...rest} />
    </>
  )
}
