import { type Tag, tags } from "contents"

import { paginate, type PaginationOptions, type PaginationResult } from "@/utils/pagination"

import { MIN_TAGS_PER_PAGE } from "./constants"

export type GetAllTagsOptions = Partial<PaginationOptions>

export function getAllTags({ page = 1, itemsPerPage = MIN_TAGS_PER_PAGE }: GetAllTagsOptions = {}): PaginationResult<Tag> {
  return paginate<Tag>({ items: tags, page, itemsPerPage })
}
