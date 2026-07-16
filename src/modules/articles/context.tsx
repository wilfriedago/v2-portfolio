'use client'

import type { ArticlesAction, ArticlesState } from './reducer'

import { createContext } from 'react'

type ArticlesContextType = {
  state: ArticlesState
  dispatch: React.Dispatch<ArticlesAction>
}

export const ArticlesContext = createContext<ArticlesContextType | undefined>(undefined)
ArticlesContext.displayName = 'ArticlesContext'
