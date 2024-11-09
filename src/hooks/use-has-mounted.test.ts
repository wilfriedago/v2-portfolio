import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useHasMounted } from './use-has-mounted'

describe('useHasMounted', () => {
  it('should return true after component has mounted', () => {
    const { result } = renderHook(() => useHasMounted())

    // Wait for the next update which happens after useEffect runs
    expect(result.current).toBe(true)
  })
})
