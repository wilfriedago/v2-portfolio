interface Paginate<T> {
  currentPage: number;
  itemsPerPage: number;
  items: T[];
  totalItems: number;
  totalPages: number;
  nextPage: number | null;
  prevPage: number | null;
}
