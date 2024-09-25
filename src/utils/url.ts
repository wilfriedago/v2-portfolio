import { SITE_METADATA } from '@/constants'

export function getURL(path: string, searchParams?: Record<string, string>, baseUrl: string = SITE_METADATA.url) {
  const url = new URL(baseUrl)

  url.pathname = path

  if (searchParams) {
    const params = new URLSearchParams(searchParams)
    url.search = params.toString()
  }

  return url.href
}
