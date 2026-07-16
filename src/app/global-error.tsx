'use client'

import { useEffect } from 'react'

const errorTitle = 'Something went wrong'
const resetLabel = 'Try again'

export default function GlobalErrorPage({ error, reset }: NextErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
          <h1 className="text-2xl font-semibold">
            {errorTitle}
          </h1>
          <code className="max-w-2xl overflow-auto rounded-md bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
            {`${error.name}: ${error.message}`}
          </code>
          <button
            type="button"
            className="rounded-md bg-zinc-950 px-4 py-2 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
            onClick={reset}
          >
            {resetLabel}
          </button>
        </main>
      </body>
    </html>
  )
}
