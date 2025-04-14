'use client'
import { type JSX, useEffect } from 'react'

import { scan } from 'react-scan'

export function Scan(): JSX.Element {
  useEffect(() => {
    scan({ enabled: true })
  }, [])

  return <></>
}
