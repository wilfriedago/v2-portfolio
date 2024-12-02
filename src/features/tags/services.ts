import { type Tag, tags } from 'contents'

import { paginate, type PaginateOptions, type PaginateResult } from '@/utils/paginate'

import { MIN_TAGS_PER_PAGE } from './constants'

export type GetAllTagsOptions = Partial<PaginateOptions>

export const getAllTags = ({ itemsPerPage = MIN_TAGS_PER_PAGE, page = 1 }: GetAllTagsOptions = {}): PaginateResult<Tag> => {
  return paginate<Tag>({ items: tags, itemsPerPage, page })
}
