import { Button } from '@/components/atoms'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'
import type { PaginateMetadata } from '@/utils/paginate'

type PaginationProps = React.HTMLAttributes<HTMLDivElement> &
  PaginateMetadata & {
    collections?: string
    onPageChange: (newPage: number) => void
  }

export function Pagination({
  className,
  collections,
  hasNextPage,
  hasPreviousPage,
  itemsPerPage,
  onPageChange,
  page: currentPage,
  totalItems,
  totalPages,
  ...props
}: PaginationProps) {
  const firstItemPerPage = itemsPerPage * (currentPage - 1) + 1
  const lastItemPerPage = Math.min(itemsPerPage * currentPage, totalItems)

  // eslint-disable-next-line sonarjs/cognitive-complexity
  const renderPageLinks = () => {
    const pageLinks = []
    const displayedPages = []

    // Display the first 3 pages
    for (let i = 1; i <= 3 && i <= totalPages; i += 1) {
      displayedPages.push(i)
    }

    // Add ellipsis if there are more than 6 pages
    if (totalPages > 6 && currentPage > 4) {
      pageLinks.push(
        <Button key="ellipsis-start" variant="ghost" className="inline-flex items-center px-4 py-2 text-sm font-medium" disabled>
          ...
        </Button>
      )
    }

    // Display the current page and 2 pages before and after it
    const startPage = Math.max(4, currentPage - 2)
    const endPage = Math.min(totalPages - 3, currentPage + 2)

    for (let i = startPage; i <= endPage; i += 1) {
      if (!displayedPages.includes(i)) {
        displayedPages.push(i)
      }
    }

    // Add ellipsis if there are more than 6 pages
    if (totalPages > 6 && currentPage < totalPages - 3) {
      pageLinks.push(
        <Button key="ellipsis-end" variant="ghost" className="inline-flex items-center px-4 py-2 text-sm font-medium" disabled>
          ...
        </Button>
      )
    }

    // Display the last 3 pages
    const lastPageStart = Math.max(4, totalPages - 2)
    for (let i = lastPageStart; i <= totalPages; i += 1) {
      if (!displayedPages.includes(i)) {
        displayedPages.push(i)
      }
    }

    for (const page of displayedPages) {
      pageLinks.push(
        <Button
          key={`pagination-${page}`}
          variant="ghost"
          title={`Navigate to page ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
          className={cx(
            page === currentPage ? 'border-t-2 border-emerald-700' : '',
            'inline-flex items-center px-4 py-2 text-sm font-medium'
          )}
          onClick={() => onPageChange(page)}
        >
          {page}
        </Button>
      )
    }

    return pageLinks
  }

  return (
    <nav
      aria-label="Pagination"
      className={cx('flex items-center justify-end px-0 md:justify-between md:border-t md:border-zinc-100 md:dark:border-zinc-700/40', className)}
      {...props}
    >
      <p className="hidden text-sm text-zinc-500 md:block">
        Showing
        {' '}
        <span className="font-medium">{firstItemPerPage}</span>
        {' '}
        to
        {' '}
        <span className="font-medium">{lastItemPerPage}</span>
        {' '}
        of
        {' '}
        <span className="font-medium">{totalItems}</span>
        {' '}
        {collections}
        .
      </p>
      <div className="flex items-center">
        <Button variant="ghost" title="Navigate to the previous page" onClick={() => onPageChange(currentPage - 1)} disabled={!hasPreviousPage}>
          <ArrowLeftIcon className="size-5" />
          Previous
        </Button>
        <div>{renderPageLinks()}</div>
        <Button variant="ghost" title="Navigate to the next page" onClick={() => onPageChange(currentPage + 1)} disabled={!hasNextPage}>
          Next
          <ArrowRightIcon className="size-5" />
        </Button>
      </div>
    </nav>
  )
}
