/// <reference types="react/canary" />

import type { ReactNode } from 'react'

import type de from './src/locales/de.json'
import type en from './src/locales/en.json'
import type fr from './src/locales/fr.json'

declare global {
  /**
   * Global type definitions for the project.
   */
  export type IntlMessages = typeof en | typeof de | typeof fr
  export type Locale = 'en' | 'de' | 'fr'

  /**
   * Type definition for Next.js parameters.
   * @template P - Type of the parameters object.
   */
  type NextParams<P extends object> = Promise<P>

  /**
   * Type definition for Next.js search parameters.
   */
  type NextSearchParams = Promise<Record<string, string | string[] | undefined>>

  /**
   * Type definition for Next.js layout properties.
   * @property children - ReactNode representing the children components.
   */
  type NextLayoutProps = Readonly<{
    children: ReactNode
  }>

  /**
   * Type definition for Next.js page properties.
   * @template P - Type of the parameters object.
   * @property params - Promise resolving to the parameters object.
   * @property searchParams - Promise resolving to the search parameters object.
   */
  type NextPageProps<P extends object = { [key: string]: string }> = Readonly<{
    params: NextParams<P>
    searchParams: NextSearchParams
  }>

  /**
   * Type definition for error properties in Next.js.
   * @property reset - Function to reset the error state.
   * @property error - Error object with an optional digest property.
   */
  type NextErrorPageProps = Readonly<{
    reset: () => void
    error: Error & { digest?: string }
  }>

}
