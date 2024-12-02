'use client'

import { useEffect, useState } from 'react'

/**
 * Custom hook that determines if the component has mounted.
 *
 * @returns {boolean} - Returns `true` if the component has mounted, otherwise `false`.
 *
 * @example
 * ```typescript
 * const hasMounted = useHasMounted();
 *
 * useEffect(() => {
 *   if (hasMounted) {
 *     // Component has mounted
 *   }
 * }, [hasMounted]);
 * ```
 */
export const useHasMounted = (): boolean => {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return hasMounted
}
