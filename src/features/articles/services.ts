import { paginate, type PaginationOptions } from '@/utils/pagination'

import { type Article, articles, type Category, type Tag } from 'contents'

import { MIN_ARTICLES_PER_PAGE } from './constants'

/**
 * Parameters for retrieving articles with pagination and filters.
 */
export type GetAllArticlesOptions = Partial<PaginationOptions> & {
  filters?: {
    tags?: Tag['slug'][]
    categories?: Category['slug'][]
  }
}

/**
 * Retrieves articles based on the provided parameters.
 * @throws {Error} If page number of items per page are invalid.
 */
export function getAllArticles({ filters = {}, itemsPerPage = MIN_ARTICLES_PER_PAGE, page = 1 }: GetAllArticlesOptions = {}) {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('Page number must be a positive integer')
  }

  if (!Number.isInteger(itemsPerPage) || itemsPerPage < 1) {
    throw new Error('Items per page must be a positive integer')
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
export type GetArticleParams = {
  slug?: Article['slug']
}

/**
 * Retrieves a single article by slug.
 */
export function getArticle({ slug }: GetArticleParams) {
  if (!slug) {
    return null
  }

  // TODO: Simplify this implementation by using a Map instead of an array, for faster lookups.
  return articles.find((article) => article.slug === slug)
}
