import { type Tag, tags } from 'contents'

import { paginate, type PaginationOptions, type PaginationResult } from '@/utils/pagination'

import { MIN_TAGS_PER_PAGE } from './constants'

export type GetAllTagsOptions = Partial<PaginationOptions>

export function getAllTags({ itemsPerPage = MIN_TAGS_PER_PAGE, page = 1 }: GetAllTagsOptions = {}): PaginationResult<Tag> {
  return paginate<Tag>({ items: tags, itemsPerPage, page })
}
