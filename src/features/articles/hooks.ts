import { useContext } from 'react'

import type { PaginateOptions } from '@/utils/paginate'

import { ArticlesContext } from './context'
import type { FilterArticlesOptions, SearchArticlesOptions, SortArticlesOptions } from './utils'

const useArticlesContext = () => {
  const context = useContext(ArticlesContext)

  if (!context) {
    throw new Error('This hook must be used within an ArticlesProvider.')
  }

  return context
}

export const useGetAllArticles = () => {
  const context = useArticlesContext()

  return {
    ...context.state,
    paginate: (paginateOptions: Partial<PaginateOptions>) => context.dispatch({
      type: 'PAGINATE',
      payload: paginateOptions
    })
  }
}

/**
 * Custom hook to filter articles based on provided filter options.
 *
 * This hook uses the `useArticlesContext` to get the current articles context
 * and dispatches a 'FILTER' action with the provided filter options.
 *
 * @returns A function that takes `FilterArticlesOptions` and dispatches a 'FILTER' action.
 */
export const useFilterArticles = () => {
  const context = useArticlesContext()
  return (filtersOptions: FilterArticlesOptions) => context.dispatch({
    type: 'FILTER',
    payload: filtersOptions
  })
}

/**
 * Custom hook to sort articles using the articles context.
 *
 * @returns A function that takes a sort option and dispatches a sort action to the articles context.
 *
 * @example
 * const sortArticles = useSortArticles();
 * sortArticles({ key: 'date', order: 'asc' });
 */
export const useSortArticles = () => {
  const context = useArticlesContext()
  return (sortOptions: SortArticlesOptions) => context.dispatch({
    type: 'SORT',
    payload: sortOptions
  })
}

/**
 * Custom hook to search articles within the articles context.
 *
 * This hook returns a function that dispatches a search action to the articles context.
 *
 * @returns {Function} A function that takes search options and dispatches a search action.
 */
export const useSearchArticles = () => {
  const context = useArticlesContext()
  return (searchOptions: SearchArticlesOptions) => context.dispatch({
    type: 'SEARCH',
    payload: searchOptions
  })
}

/**
 * Custom hook to reset the articles state in the context.
 *
 * This hook retrieves the articles context and returns a function
 * that dispatches a 'RESET' action to the context's dispatch function.
 *
 * @returns {Function} A function that dispatches a 'RESET' action to the articles context.
 */
export const useResetArticles = () => {
  const context = useArticlesContext()
  return () => context.dispatch({
    type: 'RESET'
  })
}
