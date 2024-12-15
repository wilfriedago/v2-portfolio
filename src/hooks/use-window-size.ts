'use client'

import { useLayoutEffect, useState } from 'react'

interface Size {
  width: number
  height: number
}

export const useWindowSize = () => {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const handleResize = () => setSize({ height: window.innerHeight, width: window.innerWidth })

    handleResize()

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}
