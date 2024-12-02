import { categories, type Category } from 'contents'

import { paginate, type PaginateOptions, type PaginateResult } from '@/utils/paginate'

import { MIN_CATEGORIES_PER_PAGE } from './constants'

export type GetAllCategoriesParams = Partial<PaginateOptions>

export const getAllCategories = ({ itemsPerPage = MIN_CATEGORIES_PER_PAGE, page = 1 }: GetAllCategoriesParams = {}): PaginateResult<Category> => {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error('Page number must be a positive integer')
  }

  if (!Number.isInteger(itemsPerPage) || itemsPerPage < 1) {
    throw new Error('Items per page must be a positive integer')
  }

  return paginate<Category>({ items: categories, itemsPerPage, page })
}
