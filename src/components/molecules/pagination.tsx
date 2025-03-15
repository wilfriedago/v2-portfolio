import { useTranslations } from 'next-intl'

import { cx } from '@/utils/cx'
import type { PaginateMetadata } from '@/utils/paginate'

import { Button } from '../atoms'
import { ArrowLeftIcon, ArrowRightIcon } from '../atoms/icons'

type PaginationProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> &
  PaginateMetadata & {
    collections?: string
    onPageChange: (_page: number) => void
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
  const t = useTranslations('components.molecules.pagination')

  const firstItemPerPage = itemsPerPage * (currentPage - 1) + 1
  const lastItemPerPage = Math.min(itemsPerPage * currentPage, totalItems)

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
          title={t('navigate-to-page', { page })}
          aria-current={page === currentPage ? 'page' : undefined}
          disabled={page === currentPage}
          className={cx(
            page === currentPage && 'border-t-2 border-emerald-700',
            'inline-flex items-center px-4 py-2 text-sm font-medium disabled:opacity-100 disabled:pointer-events-none'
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
    <nav aria-label={t('title')} className={cx('flex items-center md:justify-between md:border-t md:border-zinc-100 md:dark:border-zinc-700/40', className)} {...props}>
      <p className="hidden text-sm md:block">
        {t('details', { firstItemPerPage, lastItemPerPage, totalItems, collections: collections ?? '' })}
      </p>
      <div className="flex items-center">
        <Button
          variant="ghost"
          className="group"
          title={t('previous-title')}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPreviousPage}
        >
          <ArrowLeftIcon className="size-5 group-hocus:fill-emerald-500 duration-200 ease-in" />
          <span className="group-hocus:text-emerald-500 duration-200 ease-in">{t('previous')}</span>
        </Button>

        <div>{renderPageLinks()}</div>

        <Button
          variant="ghost"
          title={t('next-title')}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
        >
          <span>{t('next')}</span>
          <ArrowRightIcon className="size-5" />
        </Button>
      </div>
    </nav>
  )
}
