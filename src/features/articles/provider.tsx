'use client'

import { useMemo, useReducer } from 'react'

import { ArticlesContext } from './context'
import { articlesReducer } from './reducer'
import { getAllArticles } from './services'

export const ArticlesProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(articlesReducer, getAllArticles())

  const value = useMemo(() => ({ state, dispatch }), [state])

  return (
    <ArticlesContext value={value}>
      {children}
    </ArticlesContext>
  )
}
