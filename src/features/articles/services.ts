import { type Article, articles, type Category, type Tag } from "contents"

import { paginate, type PaginationOptions } from "@/utils/pagination"

import { MIN_ARTICLES_PER_PAGE } from "./constants"

/**
 * Parameters for retrieving articles with pagination and filters.
 */
export interface GetAllArticlesOptions extends Partial<PaginationOptions> {
  filters?: {
    tags?: Tag["slug"][]
    categories?: Category["slug"][]
  }
}

/**
 * Retrieves articles based on the provided parameters.
 * @throws {Error} If page number of items per page are invalid.
 */
export function getAllArticles({ page = 1, itemsPerPage = MIN_ARTICLES_PER_PAGE, filters = {} }: GetAllArticlesOptions = {}) {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error("Page number must be a positive integer")
  }

  if (!Number.isInteger(itemsPerPage) || itemsPerPage < 1) {
    throw new Error("Items per page must be a positive integer")
  }

  let filteredArticles = articles

  if (filters.categories?.length) {
    filteredArticles = filteredArticles.filter((article) => filters.categories?.includes(article.category))
  }

  if (filters.tags?.length) {
    filteredArticles = filteredArticles.filter((article) => filters.tags?.every((tag) => article.tags.includes(tag)))
  }

  return paginate<Article>({ items: filteredArticles, page, itemsPerPage })
}

/**
 * Parameters for retrieving a single article by slug.
 */
export interface GetArticleParams {
  slug?: Article["slug"]
}

/**
 * Retrieves a single article by slug.
 */
export function getArticle({ slug }: GetArticleParams) {
  // TODO: Simplify this implementation by using a Map instead of an array, for faster lookups.
  return (!slug ? null : articles.find((article) => article.slug === slug)) ?? null
}
