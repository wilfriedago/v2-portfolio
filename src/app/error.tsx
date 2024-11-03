'use client'

import { useEffect } from 'react'

import { Button } from '@/components/atoms'

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log the error to an error reporting service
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
