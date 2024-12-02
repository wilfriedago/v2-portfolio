'use client'

import { SWRConfig } from 'swr'

const fetcher = (input: string | URL | globalThis.Request, init?: RequestInit) => fetch(input, init).then((res) => res.json())

export const SWRProvider = ({ children }: React.PropsWithChildren) => {
  return <SWRConfig value={{ fetcher }}>{children}</SWRConfig>
}
