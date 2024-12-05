import { type Article, articles, type Category, type Tag } from 'contents'

import { paginate, type PaginateOptions, type PaginateResult } from '@/utils/paginate'

import { MIN_ARTICLES_PER_PAGE } from './constants'

/**
 * Parameters for retrieving articles with paginate and filters.
 */
export type GetAllArticlesOptions = Partial<PaginateOptions> & {
  filters?: {
    tags?: Tag['slug'][]
    categories?: Category['slug'][]
  }
}

/**
 * Retrieves articles based on the provided parameters.
 * @throws {Error} If page number of items per page are invalid.
 */
export const getAllArticles = ({ filters = {}, itemsPerPage = MIN_ARTICLES_PER_PAGE, page = 1 }: GetAllArticlesOptions = {}): PaginateResult<Article> => {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('Page number must be a positive integer', {
      cause: ''
    })
  }

  if (!Number.isInteger(itemsPerPage) || itemsPerPage < 1) {
    throw new Error('Items per page must be a positive integer', {
      cause: ''
    })
  }

  let filteredArticles = articles

  if (filters.categories?.length) {
    filteredArticles = filteredArticles.filter((article) => filters.categories?.includes(article.category))
  }

  if (filters.tags?.length) {
    filteredArticles = filteredArticles.filter((article) => filters.tags?.every((tag) => article.tags.includes(tag)))
  }

  return paginate<Article>({ items: filteredArticles, itemsPerPage, page })
}

/**
 * Parameters for retrieving a single article by slug.
 */
export type GetArticleOptions = {
  slug?: Article['slug']
}

/**
 * Retrieves a single article by slug.
 */
export const getArticle = ({ slug }: GetArticleOptions): Article | null => {
  if (!slug) {
    return null
  }

  const articleMap = new Map(articles.map((article) => [article.slug, article]))

  return articleMap.get(slug) || null
}
