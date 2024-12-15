export interface PaginateOptions {
  page: number
  itemsPerPage: number
}

export interface PaginateMetadata extends PaginateOptions {
  totalPages: number
  totalItems: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface PaginateResult<T> extends PaginateMetadata {
  items: T[]
}

export function paginate<T>({ items, itemsPerPage, page }: { items: T[] } & PaginateOptions): PaginateResult<T> {
  const totalItems = items.length

  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const validPage = Math.max(1, Math.min(page, totalPages))

  const startIndex = (validPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems)

  const itemsOnPage = items.slice(startIndex, endIndex)

  return {
    hasNextPage: validPage < totalPages,
    hasPreviousPage: validPage > 1,
    items: itemsOnPage,
    itemsPerPage,
    page: validPage,
    totalItems,
    totalPages
  }
}
