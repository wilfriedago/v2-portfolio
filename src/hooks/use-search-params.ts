'use client'

import { useCallback, useMemo } from 'react'
import { usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation'

export const useSearchParams = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useNextSearchParams()

  const params = useMemo(() => new URLSearchParams(searchParams.toString()), [searchParams])

  const updateSearchParams = useCallback(
    (name: string, value: string | string[]) => {
      if (Array.isArray(value)) {
        params.set(name, value.sort().join(','))
      } else {
        params.set(name, value)
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false })
    },
    [params, router, pathname]
  )

  const deleteSearchParams = useCallback((name: string) => {
    params.delete(name)

    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }, [params, router, pathname])

  return { deleteSearchParams, searchParams, updateSearchParams }
}
