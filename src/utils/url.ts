import { METADATA } from '@/constants'

export const getURL = (path: string, searchParams?: Record<string, string>, baseUrl: string = METADATA.url) => {
  const url = new URL(baseUrl)

  url.pathname = path

  if (searchParams) {
    const params = new URLSearchParams(searchParams)
    url.search = params.toString()
  }

  return url.href
}
