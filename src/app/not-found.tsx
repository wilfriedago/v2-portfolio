"use client"

import { useRouter } from "next/navigation"

import { ChevronRightIcon } from "@/components/icons"
import { Button, ButtonLink } from "@/components/ui"

export default function NotFound() {
  const router = useRouter()

  return (
    <div className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center md:space-x-6">
      <div className="space-x-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-6xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 md:border-r-2 md:px-6 md:text-8xl">
          404
        </h1>
      </div>
      <div className="max-w-md">
        <p className="mb-4 text-xl font-bold leading-normal md:text-2xl">Sorry we couldn&apos;t find this page.</p>
        <p className="mb-8">But don&apos;t worry, you can find plenty of other things on our homepage.</p>
        <div className="flex gap-4">
          <Button onClick={() => router.back()}>
            <ChevronRightIcon className="mr-2 size-4 fill-current" />
            Go back
          </Button>

          <ButtonLink variant="secondary" href="/">
            Back to homepage
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
