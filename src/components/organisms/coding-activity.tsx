'use client'

import { useTranslations } from 'next-intl'
import useSWR from 'swr'

import { ROUTES } from '~/constants'

import { Link, Tooltip, TooltipContent, TooltipTrigger } from '../atoms'

export function CodingActivity() {
  const t = useTranslations('components.molecules.coding-activity')

  const { error, isLoading, data: stats } = useSWR<Stats, { message: string }>(ROUTES.STATS)

  if (error) {
    return (
      <div className="flex md:flex-row">
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col gap-y-1">
            <span className="font-mono text-xs">
              {t('no-data')}
            </span>
            <div className="mb-2 h-2 w-full bg-emerald-500 opacity-70 transition-opacity duration-300 hocus:opacity-100" />
          </li>
        </ul>
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col items-start gap-y-1 md:items-end">
            <span className="font-mono text-xs">
              {t('no-data')}
            </span>
            <div className="mb-2 h-2 w-full bg-emerald-400 opacity-70 transition-opacity duration-300 hocus:opacity-100" />
          </li>
        </ul>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex md:flex-row">
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col gap-y-1">
            <span className="font-mono text-sm">
              {t('loading')}
            </span>
            <div className="mb-2 h-2 w-full animate-pulse bg-emerald-500 opacity-70 transition-opacity duration-300 hocus:opacity-100" />
          </li>
        </ul>
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col items-start gap-y-1 md:items-end">
            <span className="font-mono text-sm">
              {t('loading')}
            </span>
            <div className="mb-2 h-2 w-full animate-pulse bg-emerald-400 opacity-70 transition-opacity duration-300 hocus:opacity-100" />
          </li>
        </ul>
      </div>
    )
  }

  return (
    <>
      <div className="flex md:flex-row">
        <ul className="relative flex w-full flex-col">
          {stats?.editors.slice(0, 5).map((editor) => (
            <Tooltip key={editor.name}>
              <li className="relative flex flex-col gap-y-1">
                <span className="font-mono text-xs">
                  {`${editor.name}`}
                </span>
                <TooltipTrigger
                  title={`I spent ${editor.text} in ${editor.name} this week.`}
                  style={{ width: `${editor.percent}%` }}
                  className="mb-2 h-2 bg-emerald-700 opacity-80 transition-opacity duration-300 dark:bg-emerald-500 hocus:opacity-100"
                />
                <TooltipContent align="end" className="bg-emerald-800 font-mono text-xs text-zinc-200 dark:ring-0">
                  {`${editor.percent}% (${editor.text})`}
                </TooltipContent>
              </li>
            </Tooltip>
          ))}
        </ul>

        <ul className="relative flex w-full flex-col">
          {stats?.languages.slice(0, 5).map((language) => (
            <Tooltip key={language.name}>
              <li className="relative flex flex-col items-end gap-y-1">
                <span className="font-mono text-xs">
                  {`${language.name}`}
                </span>
                <TooltipTrigger
                  title={`I've been coding with ${language.name} for ${language.text} this week.`}
                  style={{ width: `${language.percent}%` }}
                  className="mb-2 h-2 bg-emerald-700 opacity-80 transition-opacity duration-300 dark:bg-emerald-500 hocus:opacity-100"
                />
                <TooltipContent align="end" className="bg-emerald-800 font-mono text-xs text-zinc-200">
                  {language.text}
                </TooltipContent>
              </li>
            </Tooltip>
          ))}
        </ul>
      </div>
      <div className="flex justify-end-safe">
        <p className="text-xs">
          {t.rich('wakatime', {
            link: (children) => (
              <Link href="https://wakatime.com" className="underline">
                {children}
              </Link>
            )
          })}
        </p>
      </div>
    </>
  )
}
