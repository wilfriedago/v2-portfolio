'use client'

import { SWRConfig } from 'swr'

async function fetcher(input: string | URL | globalThis.Request, init?: RequestInit) {
  const res = await fetch(input, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers
    },
    signal: AbortSignal.timeout(5000) // 5 second timeout
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null) as { error?: string } | null
    const error = new Error(body?.error ?? 'An error occurred while fetching the data.', { cause: res.statusText })
    error.name = 'FetchError'
    throw error
  }

  return res.json()
}

export function SWRProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SWRConfig value={{ fetcher }}>
      {children}
    </SWRConfig>
  )
}
