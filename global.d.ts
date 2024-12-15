import type { ReactNode } from 'react'

declare global {
  /**
   * Global type definitions for the project.
   */

  /**
   * Type definition for error properties in Next.js.
   * @property reset - Function to reset the error state.
   * @property error - Error object with an optional digest property.
   */
  export interface NextErrorProps {
    reset: () => void
    error: Error & { digest?: string }
  }

  /**
   * Type definition for Next.js parameters.
   * @template P - Type of the parameters object.
   */
  type NextParams<P extends object> = Promise<P>

  /**
   * Type definition for Next.js search parameters.
   */
  type NextSearchParams = Promise<{ [key: string]: string | string[] | undefined }>

  /**
   * Type definition for Next.js page properties.
   * @template P - Type of the parameters object.
   * @property params - Promise resolving to the parameters object.
   * @property searchParams - Promise resolving to the search parameters object.
   */
  export interface NextPageProps<P extends object> {
    params: NextParams<P>
    searchParams: NextSearchParams
  }

  /**
   * Type definition for Next.js layout properties.
   * @property children - ReactNode representing the children components.
   */
  export interface NextLayoutProps {
    children: ReactNode
  }

  /**
   * Nullable<T> is a type that allows null and undefined values.
   * @template T - Type of the value.
   */
  export type Nullable<T> = T | null | undefined

  /**
   * Optional<T> is a type that makes a property optional.
   * @template T - Type of the value.
   */
  export type Optional<T> = T | undefined
}
