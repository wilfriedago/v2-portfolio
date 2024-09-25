import { SITE_METADATA } from '@/constants'

export function getURL(path: string, baseUrl: string = SITE_METADATA.url) {
  const url = new URL(baseUrl)
  url.pathname = path
  return url.toString()
}
