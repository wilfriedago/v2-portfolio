'use client'

import type { Category, Tag } from 'contents'
import { createContext, useContext, useRef } from 'react'
import { createStore, type StoreApi, useStore } from 'zustand'

type FiltersState = {
  search: string
  tags: Set<Tag['slug']>
  categories: Set<Category['slug']>
}

type FiltersActions = {
  setSearch: (action: string) => void

  setTags: (action: Tag['slug'][]) => void
  addTag: (action: Tag['slug']) => void
  removeTag: (action: Tag['slug']) => void

  setCategories: (action: Category['slug'][]) => void
  addCategory: (action: Category['slug']) => void
  removeCategory: (action: Category['slug']) => void
  toggleCategory: (action: Category['slug']) => void

  resetFilters: () => void
}

type FiltersStore = FiltersState & FiltersActions

const defaultInitState: FiltersState = {
  categories: new Set(),
  search: '',
  tags: new Set()
}

function createFiltersStore(initState: FiltersState = defaultInitState) {
  return createStore<FiltersStore>()((set) => ({
    ...initState,
    addCategory: (category) =>
      set((state) => {
        const categories = new Set(state.categories)
        categories.add(category)
        return { ...state, categories }
      }),
    addTag: (tag) =>
      set((state) => {
        const tags = new Set(state.tags)
        tags.add(tag)
        return { ...state, tags }
      }),
    removeCategory: (category) =>
      set((state) => {
        const categories = new Set(state.categories)
        categories.delete(category)
        return { ...state, categories }
      }),
    removeTag: (tag) =>
      set((state) => {
        const tags = new Set(state.tags)
        tags.delete(tag)
        return { ...state, tags }
      }),
    resetFilters: () => set(defaultInitState),

    setCategories: (categories) => set((state) => ({ ...state, categories: new Set(categories) })),
    setSearch: (search) => set((state) => ({ ...state, search })),
    setTags: (tags) => set((state) => ({ ...state, tags: new Set(tags) })),
    toggleCategory: (category) =>
      set((state) => {
        const categories = new Set(state.categories)

        if (categories.has(category)) {
          categories.delete(category)
        } else {
          categories.add(category)
        }

        return { ...state, categories }
      })
  }))
}

const FiltersStoreContext = createContext<StoreApi<FiltersStore> | null>(null)

export function FiltersStoreProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const storeRef = useRef<StoreApi<FiltersStore>>()

  if (!storeRef.current) {
    storeRef.current = createFiltersStore()
  }

  return <FiltersStoreContext.Provider value={storeRef.current}>{children}</FiltersStoreContext.Provider>
}

export function useFiltersStore<T,>(selector: (store: FiltersStore) => T): T {
  const filtersStoreContext = useContext(FiltersStoreContext)

  if (!filtersStoreContext) {
    throw new Error('useFiltersStore must be used within a FiltersStoreProvider')
  }

  return useStore(filtersStoreContext, selector)
}
