'use client'

import { useEffect } from 'react'

import { Button } from '@/components/atoms'

export default function GlobalErrorPage({ error, reset }: NextErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center gap-10">
      <h2>Something went wrong!</h2>
      <code>{`${error.name}: ${error.message}`}</code>
      <Button onClick={() => reset()}>
        Try again
      </Button>
    </div>
  )
}
