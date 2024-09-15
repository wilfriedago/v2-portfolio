'use client'

// Code from: https://www.joshwcomeau.com/snippets/react-hooks/use-has-mounted/
import { useEffect, useState } from 'react'

export function useHasMounted() {
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
  }, [])

  return hasMounted
}
