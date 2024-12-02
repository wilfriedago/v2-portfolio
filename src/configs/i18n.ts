import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async ({ requestLocale }) => {
  // Provide a static locale, fetch a user setting,
  // read from `cookies()`, `headers()`, etc.
  const locale = (await requestLocale) ?? 'en'

  const { default: messages } = await import(`../../locales/${locale}.json`)

  return { locale, messages }
})
