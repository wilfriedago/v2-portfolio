'use client'

import { useEffect } from 'react'

import { useTranslations } from 'next-intl'

import { Button } from '@/components/atoms'

export default function GlobalErrorPage({ error, reset }: NextErrorProps) {
  const t = useTranslations('page.global-error')

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center gap-10">
      <h1>{t('title')}</h1>
      <code>{`${error.name}: ${error.message}`}</code>
      <Button onClick={() => reset()}>
        {t('reset')}
      </Button>
    </div>
  )
}
