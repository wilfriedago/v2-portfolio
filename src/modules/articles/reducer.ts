import type { FilterArticlesOptions, SearchArticlesOptions, SortArticlesOptions } from './utils'

import type { PaginateOptions } from '~/utils/paginate'
import { getAllArticles } from './services'

export type ArticlesState = ReturnType<typeof getAllArticles>

export type ArticlesAction
  = { type: 'PAGINATE', payload: Partial<PaginateOptions> }
    | { type: 'FILTER', payload: FilterArticlesOptions }
    | { type: 'SORT', payload: SortArticlesOptions }
    | { type: 'SEARCH', payload: SearchArticlesOptions }
    | { type: 'RESET' }

export function articlesReducer(state: ArticlesState, action: ArticlesAction) {
  switch (action.type) {
    case 'PAGINATE': {
      return getAllArticles({ page: action.payload.page, itemsPerPage: action.payload.itemsPerPage })
    }

    case 'FILTER':{
      return getAllArticles({ filters: action.payload })
    }

    case 'SORT': {
      return getAllArticles({ sort: action.payload })
    }

    case 'SEARCH': {
      return getAllArticles({ search: action.payload })
    }

    case 'RESET': {
      return getAllArticles()
    }

    default: {
      return state
    }
  }
}
