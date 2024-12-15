'use client'

import { createContext } from 'react'

import type { ArticlesAction, ArticlesState } from './reducer'

interface ArticlesContextType {
  state: ArticlesState
  dispatch: React.Dispatch<ArticlesAction>
}

export const ArticlesContext = createContext<ArticlesContextType | undefined>(undefined)
