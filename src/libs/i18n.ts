import { cookies as getCookies, headers as getHeaders } from 'next/headers'

import { getRequestConfig } from 'next-intl/server'

const defaultLocale = 'en'

const COOKIE_NAME = 'NEXT_LOCALE'

/**
 * Utility function to validate a locale.
 */
export function validateLocale(locale?: string) {
  if (!locale) {
    return
  }
  const locales = ['en', 'fr', 'de']
  return locales.includes(locale) ? locale : undefined
}

/**
 * Extract locale from headers.
 */
export async function getLocaleFromHeaders() {
  const headers = await getHeaders()
  const locale = headers.get('accept-language')?.split(',')[0]?.split('-')[0]
  return validateLocale(locale)
}

/**
 * Extract locale from cookies.
 */
export async function getLocaleFromCookies() {
  const cookies = await getCookies()
  const locale = cookies.get(COOKIE_NAME)?.value
  return validateLocale(locale)
}

/**
 * Set a locale in cookies.
 */
export async function setLocaleCookie(locale: string) {
  const cookies = await getCookies()
  cookies.set(COOKIE_NAME, locale)
}

/**
 * Resolve the effective locale based on precedence:
 * requestLocale > cookies > headers > defaultLocale.
 */
export async function resolveLocale(requestLocale: Promise<string | undefined>) {
  return (
    (await requestLocale)
    ?? (await getLocaleFromCookies())
    ?? (await getLocaleFromHeaders())
    ?? defaultLocale
  )
}

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await resolveLocale(requestLocale)
  const { default: messages } = await import(`../../locales/${locale}.json`)
  return { locale, messages }
})
