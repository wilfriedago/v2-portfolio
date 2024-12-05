import type { ReactNode } from 'react'

declare global {
  type NextErrorProps = { reset: () => void, error: Error & { digest?: string } }

  type NextParams<P extends object> = Promise<P>

  type NextSearchParams = Promise<{ [key: string]: string | string[] | undefined }>

  type NextPageProps<P extends object> = {
    params: NextParams<P>
    searchParams: NextSearchParams
  }

  type NextLayoutProps = { children: ReactNode }

  /** Nullable<T> is a type that allows null and undefined values */
  type Nullable<T> = T | null | undefined
}
