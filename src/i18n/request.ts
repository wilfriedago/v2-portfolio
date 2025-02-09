import { cookies as getCookies, headers as getHeaders } from 'next/headers'

import { getRequestConfig } from 'next-intl/server'

export const DEFAULT_LOCALE = 'en'

export const LOCALE_SEARCH_PARAM = 'locale'

export const SUPPORTED_LOCALES = ['en', 'fr', 'de']

export const COOKIE_NAME = 'NEXT_LOCALE'

/**
 * Validates and normalizes the provided locale string.
 *
 * @param locale - The locale string to validate (e.g., 'en-US').
 * @returns The normalized locale string if it's supported; otherwise, undefined.
 */
export function validateLocale(locale?: string) {
  if (!locale) {
    return
  }

  return SUPPORTED_LOCALES.includes(locale) ? locale : undefined
}

/**
 * Retrieves and validates the user's locale from the request headers.
 *
 * This function fetches the request headers, extracts the primary locale
 * from the 'accept-language' header, and validates it.
 *
 * @returns A promise that resolves to the validated locale string.
 */
export async function getLocaleFromHeaders() {
  const headers = await getHeaders()
  const locale = headers.get('accept-language')?.split(',')[0]?.split('-')[0]
  return validateLocale(locale)
}

/**
 * Retrieves the locale value from cookies and validates it.
 *
 * @returns The validated locale string or undefined if not found.
 */
export async function getLocaleFromCookies() {
  const cookies = await getCookies()
  const locale = cookies.get(COOKIE_NAME)?.value
  return validateLocale(locale)
}

/**
 * Sets the locale cookie with the specified locale value.
 *
 * @param locale - The locale identifier to set in the cookie.
 */
export async function setLocaleCookie(locale: string) {
  const cookies = await getCookies()
  cookies.set(COOKIE_NAME, locale)
}

/**
 * Resolves the locale based on the provided request locale, cookies, and headers.
 *
 * @param requestLocale - A promise that resolves to the desired locale or undefined.
 * @returns The resolved locale as a string.
 */
export async function resolveLocale(requestLocale: Promise<string | undefined>) {
  return (
    (await requestLocale)
    ?? await getLocaleFromCookies()
    ?? await getLocaleFromHeaders()
    ?? DEFAULT_LOCALE
  )
}

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await resolveLocale(requestLocale)

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default
  }
})
