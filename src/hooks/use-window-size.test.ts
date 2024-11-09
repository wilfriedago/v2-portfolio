import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useWindowSize } from './use-window-size'

describe('useWindowSize', () => {
  it('should update size on window resize', () => {
    const { result } = renderHook(() => useWindowSize())

    act(() => {
      window.innerWidth = 1024
      window.innerHeight = 768
      globalThis.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({ width: 1024, height: 768 })

    act(() => {
      window.innerWidth = 800
      window.innerHeight = 600
      globalThis.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({ width: 800, height: 600 })
  })
})
