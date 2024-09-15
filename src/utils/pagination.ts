export type PaginationOptions = {
  page: number
  itemsPerPage: number
}

export type PaginationMetadata = {
  totalPages: number
  totalItems: number
  hasNextPage: boolean
  hasPreviousPage: boolean
} & PaginationOptions

export type PaginationResult<T> = {
  items: T[]
} & PaginationMetadata

export function paginate<T>({ items, itemsPerPage, page }: { items: T[] } & PaginationOptions): PaginationResult<T> {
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
