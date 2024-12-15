import type { Article, Category, Tag } from 'contents'

export interface FilterArticlesOptions {
  categories?: Category['slug'][]
  tags?: Tag['slug'][]
}

/**
 * Filters a list of articles based on the provided categories and tags.
 *
 * @param articles - The list of articles to filter.
 * @param options - The filter options.
 * @param options.categories - The categories to filter by.
 * @param options.tags - The tags to filter by.
 * @returns The filtered list of articles.
 */
export const filterArticles = (articles: Article[], { categories, tags }: FilterArticlesOptions): Article[] => {
  let filteredArticles = articles

  if (categories?.length) {
    filteredArticles = filteredArticles.filter((article) => categories?.includes(article.category))
  }

  if (tags?.length) {
    filteredArticles = filteredArticles.filter((article) => tags?.every((tag) => article.tags.includes(tag)))
  }

  return filteredArticles
}

export interface SortArticlesOptions {
  by: 'date' | 'title'
  order: 'asc' | 'desc'
}

/**
 * Sorts articles based on the provided options.
 * @param articles - The list of articles to sort.
 * @param options - The options to sort by.
 * @param options.by - The property to sort by.
 * @param options.order - The order to sort by.
 * @returns The sorted list of articles.
 */
export const sortArticles = (articles: Article[], { by, order }: SortArticlesOptions): Article[] => {
  return articles.sort((a, b) => {
    if (by === 'date') {
      return order === 'asc'
        ? new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
        : new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    }

    return order === 'asc'
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  })
}

export interface SearchArticlesOptions {
  query: string
}

/**
 * Searches articles based on the provided query.
 * @param articles - The list of articles to search.
 * @param options - The search query.
 * @param options.query - The query to search by.
 * @returns The search results.
 */
export const searchArticles = (articles: Article[], { query }: SearchArticlesOptions): Article[] => {
  const searchQuery = query.toLowerCase()

  return articles.filter((article) => {
    const articleTitle = article.title.toLowerCase()
    const articleContent = article.code.toLocaleLowerCase() // TODO: Implement search in article content

    return articleTitle.includes(searchQuery) || articleContent.includes(searchQuery)
  })
}
