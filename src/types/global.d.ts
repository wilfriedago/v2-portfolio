interface PaginationMetadata {
  currentPage: number
  itemsPerPage: number
  totalPages: number
  totalItems: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

interface PaginatedData<T> extends PaginationMetadata {
  items: T[]
}
