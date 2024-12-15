'use client'

import { useTranslations } from 'next-intl'
import useSWR from 'swr'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/atoms'
import { ROUTES } from '@/constants'

export function CodingActivity() {
  const t = useTranslations('component.molecules.coding-activity')

  const { isLoading, data: stats, error } = useSWR<Stats, { message: string }>(ROUTES.STATS)

  if (isLoading) {
    return (
      <div className="flex md:flex-row">
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col gap-y-1">
            <span className="font-mono" style={{ fontSize: '0.4rem' }}>{t('loading')}</span>
            <div className="mb-2 h-2 animate-pulse bg-emerald-500 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
          </li>
        </ul>
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col items-start gap-y-1 md:items-end">
            <span className="font-mono" style={{ fontSize: '0.4rem' }}>{t('loading')}</span>
            <div className="mb-2 h-2 animate-pulse bg-emerald-400 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
          </li>
        </ul>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex md:flex-row">
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col gap-y-1">
            <span className="font-mono" style={{ fontSize: '0.4rem' }}>{t('no-data')}</span>
            <div className="mb-2 h-2 bg-emerald-500 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
          </li>
        </ul>
        <ul className="relative flex w-full flex-col">
          <li className="flex flex-col items-start gap-y-1 md:items-end">
            <span className="font-mono" style={{ fontSize: '0.4rem' }}>{t('no-data')}</span>
            <div className="mb-2 h-2 bg-emerald-400 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
          </li>
        </ul>
      </div>
    )
  }

  return (
    <div className="flex md:flex-row">
      <ul className="relative flex w-full flex-col">
        {stats?.editors.slice(0, 4).map((editor) => (
          <Tooltip key={editor.name}>
            <li className="relative flex flex-col gap-y-1">
              <span className="font-mono" style={{ fontSize: '0.4rem' }}>{`${editor.name}`}</span>
              <TooltipTrigger title={`I spent ${editor.text} in ${editor.name} this week.`} className="mb-2 h-2 bg-emerald-500 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: `${editor.percent}%` }} />
              <TooltipContent align="end" className="bg-emerald-900 py-0 font-mono text-zinc-200 dark:ring-0" style={{ fontSize: '0.4rem' }}>
                {`${editor.percent}% (${editor.text})`}
              </TooltipContent>
            </li>
          </Tooltip>
        ))}
      </ul>
      <ul className="relative flex w-full flex-col">
        {stats?.languages.slice(0, 4).map((language) => (
          <Tooltip key={language.name}>
            <li className="relative flex flex-col items-end gap-y-1">
              <span className="font-mono" style={{ fontSize: '0.4rem' }}>{`${language.name}`}</span>
              <TooltipTrigger title={`I've been coding with ${language.name} for ${language.text} this week.`} className="mb-2 h-2 bg-emerald-400 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: `${language.percent}%` }} />
              <TooltipContent align="end" className="bg-emerald-900 py-0 font-mono text-zinc-200" style={{ fontSize: '0.4rem' }}>
                {language.text}
              </TooltipContent>
            </li>
          </Tooltip>
        ))}
      </ul>
    </div>
  )
}
