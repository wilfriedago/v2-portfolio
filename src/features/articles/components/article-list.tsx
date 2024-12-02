'use client'

import { useEffect, useState } from 'react'

import type { Category, Tag } from 'contents'

import { Pagination } from '@/components/molecules'

import { getAllArticles, type GetAllArticlesOptions } from '../services'

import { ArticleCard } from './article-card'

type ArticleListProps = {
  filteredTags?: Tag['slug'][]
  filteredCategories?: Category['slug'][]
}

export const ArticleList = ({ filteredCategories, filteredTags }: ArticleListProps) => {
  const [options, setOptions] = useState<GetAllArticlesOptions>({ filters: { categories: filteredCategories, tags: filteredTags } })

  const { items: articles, ...rest } = getAllArticles(options)

  useEffect(() => {
    if (filteredCategories !== options.filters?.categories || filteredTags !== options.filters?.tags) {
      setOptions({ ...options, filters: { categories: filteredCategories, tags: filteredTags } })
    }
  }, [filteredCategories, filteredTags, options])

  return (
    <>
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => (
            <ArticleCard variant="large" key={article.slug} article={article} />
          ))}
        </div>
      </div>
      <Pagination collections="articles" onPageChange={(newPage) => setOptions({ ...options, page: newPage })} {...rest} />
    </>
  )
}
