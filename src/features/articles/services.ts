import { type Article, articles } from 'contents'

import { paginate, type PaginateOptions } from '@/utils/paginate'

import { MIN_ARTICLES_PER_PAGE } from './constants'
import {
  filterArticles,
  type FilterArticlesOptions,
  searchArticles,
  type SearchArticlesOptions,
  sortArticles,
  type SortArticlesOptions
} from './utils'

/**
 * Parameters for retrieving articles with paginate and filters.
 */
export type GetAllArticlesOptions = Partial<PaginateOptions> & {
  filters?: FilterArticlesOptions
  sort?: SortArticlesOptions
  search?: SearchArticlesOptions
}

/**
 * Retrieves articles based on the provided parameters.
 * @throws {Error} If page number of items per page are invalid.
 */
export const getAllArticles = ({ filters, sort, search, itemsPerPage = MIN_ARTICLES_PER_PAGE, page = 1 }: GetAllArticlesOptions = {}) => {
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

  let processedArticles = articles

  if (filters) {
    processedArticles = filterArticles(processedArticles, filters)
  }

  if (sort) {
    processedArticles = sortArticles(processedArticles, sort)
  }

  if (search) {
    processedArticles = searchArticles(processedArticles, search)
  }

  return paginate({ items: processedArticles, itemsPerPage, page })
}

/**
 * Parameters for retrieving a single article by slug.
 */
export interface GetArticleOptions {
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
