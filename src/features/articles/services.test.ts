import { describe, expect, it } from 'vitest'

import { articles } from 'contents'

import { MIN_ARTICLES_PER_PAGE } from './constants'
import { getAllArticles, getArticle } from './services'

describe('getAllArticles', () => {
  it('should return paginated articles with default options', () => {
    const result = getAllArticles()
    expect(result.items.length).toBeLessThanOrEqual(MIN_ARTICLES_PER_PAGE)
    expect(result.page).toBe(1)
  })

  it('should throw an error if page number is invalid', () => {
    expect(() => getAllArticles({ page: -1 })).toThrow('Page number must be a positive integer')
  })

  it('should throw an error if items per page is invalid', () => {
    expect(() => getAllArticles({ itemsPerPage: 0 })).toThrow('Items per page must be a positive integer')
  })

  it('should filter articles by categories', () => {
    const article = articles.at(0)

    if (!article) {
      throw new Error('No articles found')
    }

    const category = article.category

    const result = getAllArticles({ filters: { categories: [category] } })
    expect(result.items.every((article) => article.category === category)).toBe(true)
  })

  it('should filter articles by tags', () => {
    const article = articles.at(0)

    if (!article) {
      throw new Error('No articles found')
    }

    const tag = article.tags.at(0)

    if (!tag) {
      throw new Error('No tags found')
    }

    const result = getAllArticles({ filters: { tags: [tag] } })
    expect(result.items.every((article) => article.tags.includes(tag))).toBe(true)
  })

  it('should paginate filtered articles', () => {
    const result = getAllArticles({ itemsPerPage: 1, page: 2 })
    expect(result.items.length).toBe(1)
    expect(result.page).toBe(2)
  })
})

describe('getArticle', () => {
  it('should return null if slug is not provided', () => {
    const result = getArticle({})
    expect(result).toBeNull()
  })

  it('should return the correct article by slug', () => {
    const article = articles.at(0)

    if (!article) {
      throw new Error('No articles found')
    }

    const slug = article.slug

    const result = getArticle({ slug })
    expect(result).toEqual(articles.at(0))
  })

  it('should return null if article with the given slug does not exist', () => {
    const result = getArticle({ slug: 'non-existent-slug' })
    expect(result).toBeNull()
  })
})
