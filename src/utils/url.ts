import { METADATA } from '~/constants'

export function getURL(pathname: string, searchParams?: string[][] | Record<string, string> | string | URLSearchParams, baseUrl: string | URL = METADATA.baseUrl) {
  const url = new URL(pathname, baseUrl)

  url.search = new URLSearchParams(searchParams).toString()

  url.searchParams.sort()

  return url.href
}
