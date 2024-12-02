import type { FC, PropsWithChildren } from 'react'

declare global {
  export type NextErrorProps = { reset: () => void, error: Error & { digest?: string } }

  export type NextParams<P extends object> = Promise<P>

  export type NextSearchParams = Promise<{ [key: string]: string | string[] | undefined }>

  export type NextPageProps<P extends object> = {
    params: NextParams<P>
    searchParams: NextSearchParams
  }

  export type NextLayoutProps = Readonly<{ children: React.ReactNode }>

  export type ComponentType<P = object> = { className?: string } & PropsWithChildren & P

  export type Component<P = object> = FC<ComponentType & P>

  /** Nullable<T> is a type that allows null and undefined values */
  export type Nullable<T> = T | null | undefined
}
