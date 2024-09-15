import { categories, type Category } from 'contents'

import { paginate, type PaginationOptions, type PaginationResult } from '@/utils/pagination'

import { MIN_CATEGORIES_PER_PAGE } from './constants'

export type GetAllCategoriesParams = Partial<PaginationOptions>

export function getAllCategories({ itemsPerPage = MIN_CATEGORIES_PER_PAGE, page = 1 }: GetAllCategoriesParams): PaginationResult<Category> {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('Page number must be a positive integer')
  }

  if (!Number.isInteger(itemsPerPage) || itemsPerPage < 1) {
    throw new Error('Items per page must be a positive integer')
  }

  return paginate<Category>({ items: categories, itemsPerPage, page })
}
