'use client'

import { useTranslations } from 'next-intl'

import { useRouter } from 'next/navigation'

import { Button, Link } from '~/components/atoms'
import { PAGES } from '~/constants'

export default function NotFoundPage() {
  const t = useTranslations('pages.not-found')
  const router = useRouter()

  return (
    <div className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center md:space-x-6">
      <div className="space-x-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-6xl md:border-r-2 md:px-6 md:text-8xl">
          404
        </h1>
      </div>
      <div className="max-w-md">
        <h3 className="mb-4">
          {t('title')}
        </h3>
        <p className="mb-8">
          {t('description')}
        </p>
        <div className="flex gap-4">
          <Button onClick={() => router.back()}>
            {t('button.back')}
          </Button>
          <Button variant="secondary" asChild>
            <Link href={PAGES.HOME}>
              {t('button.home')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
