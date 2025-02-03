'use client'

import type { RestEndpointMethodTypes } from '@octokit/rest'
import { useTranslations } from 'next-intl'
import useSWR from 'swr'

import { ROUTES } from '@/constants'

import { Link } from '../atoms'
import { GitHubEvent } from '../molecules'

type GithubEvents = RestEndpointMethodTypes['activity']['listPublicEventsForUser']['response']['data']

export const GithubActivity = () => {
  const t = useTranslations('components.molecules.github-activity')

  const { isLoading, data: events, error } = useSWR<GithubEvents, { message: string }>(ROUTES.GITHUB)

  const isEmpty = !events?.length
  const isError = !!error

  if (isLoading) {
    return (
      <div className="flex max-w-2xl flex-col gap-4 text-start text-xs" aria-busy="true">
        {[...Array.from({ length: 10 })].map((_, i) => (
          <div
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            role="status"
            aria-label={t('loading')}
            className="h-3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700"
          />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600 dark:border-red-800 dark:bg-red-900/50 dark:text-red-400"
      >
        <h3 className="mb-2 font-semibold">{t('error.title')}</h3>
        <p>{t('error.message', { message: error.message })}</p>
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div
        role="status"
        className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-600 dark:border-gray-800 dark:bg-gray-900/50 dark:text-gray-400"
      >
        {t('no-activity')}
      </div>
    )
  }

  return (
    <div className="flex max-w-2xl flex-col gap-4 text-start text-xs">
      {events.map((event) => (
        <Link
          key={event.id}
          id={`${event.type}-${event.id}`}
          href={event.repo.url.replace('https://api.github.com/repos/', 'https://github.com/')}
          className="duration-0 hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <GitHubEvent event={event} />
        </Link>
      ))}
    </div>
  )
}
