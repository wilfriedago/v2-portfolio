import { METADATA } from '@/constants'

export const getURL = (pathname: string, searchParams?: Record<string, string>, baseUrl: string = METADATA.url) => {
  const url = new URL(pathname, baseUrl)

  url.search = new URLSearchParams(searchParams).toString()

  return url.toString()
}
