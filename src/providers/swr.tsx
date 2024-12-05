'use client'

import { SWRConfig } from 'swr'

const fetcher = async (input: string | URL | globalThis.Request, init?: RequestInit) => {
  const res = await fetch(input, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers
    },
    signal: AbortSignal.timeout(5000) // 5 second timeout
  })

  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.', { cause: res.statusText })
    error.name = 'FetchError'
    throw error
  }

  return res.json().catch((error) => {
    throw new Error('Failed to parse JSON response')
  })
}

export const SWRProvider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return <SWRConfig value={{ fetcher }}>{children}</SWRConfig>
}
