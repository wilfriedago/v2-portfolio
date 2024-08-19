export interface PaginationOptions {
  page: number
  itemsPerPage: number
}

export interface PaginationMetadata extends PaginationOptions {
  totalPages: number
  totalItems: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface PaginationResult<T> extends PaginationMetadata {
  items: T[]
}

export function paginate<T>({ items, page, itemsPerPage }: { items: T[] } & PaginationOptions): PaginationResult<T> {
  const totalItems = items.length

  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const validPage = Math.max(1, Math.min(page, totalPages))

  const startIndex = (validPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems)

  const itemsOnPage = items.slice(startIndex, endIndex)

  return {
    page: validPage,
    items: itemsOnPage,
    totalItems,
    itemsPerPage,
    totalPages,
    hasNextPage: validPage < totalPages,
    hasPreviousPage: validPage > 1
  }
}
