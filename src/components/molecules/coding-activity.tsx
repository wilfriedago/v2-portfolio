'use client'

import useSWR from 'swr'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/atoms'
import { ROUTES } from '@/constants'

export function CodingActivity() {
  const { data: stats, isLoading } = useSWR<Stats, { message: string }>(ROUTES.STATS)

  if (isLoading) {
    return (
      <div className="flex w-full flex-col space-y-2">
        <strong className="text-start md:text-end">Editors</strong>
        <ul className="relative flex w-full flex-nowrap">
          <Tooltip>
            <TooltipTrigger className="h-2 w-full opacity-70 transition-opacity duration-300 first:rounded-l-full last:rounded-r-full hover:opacity-100 motion-safe:animate-pulse" />
            <TooltipContent align="end" className="bg-emerald-950 py-0 font-mono">
              Loading...
            </TooltipContent>
          </Tooltip>
        </ul>
        <p className="text-xs">
          Loading...
        </p>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-y-5 md:flex-row">
      <div className="flex w-full flex-col space-y-2">
        <strong className="text-start">Editors</strong>
        <p className="text-xs">
          The editors I've been using lately.
        </p>
        <ul className="relative flex flex-col">
          {stats?.editors.slice(0, 4).map((editor) => (
            <Tooltip key={editor.name}>
              <li className="relative flex flex-col gap-y-1">
                <span className="font-mono" style={{ fontSize: '0.4rem' }}>{`${editor.name}`}</span>
                <TooltipTrigger className="mb-2 h-2 bg-emerald-500 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: `${editor.percent}%` }} />
                <TooltipContent align="end" className="bg-emerald-950 py-0 font-mono" style={{ fontSize: '0.4rem' }}>
                  {editor.text}
                </TooltipContent>
              </li>
            </Tooltip>
          ))}
        </ul>
      </div>

      <div className="flex w-full flex-col items-end space-y-2">
        <strong className="text-start md:text-end">Languages</strong>
        <p className="text-xs">
          The languages I've been using lately.
        </p>
        <ul className="flex w-full flex-col">
          {stats?.languages.slice(0, 4).map((language) => (
            <Tooltip key={language.name}>
              <li className="relative flex flex-col items-start gap-y-1 md:items-end">
                <span className="font-mono" style={{ fontSize: '0.4rem' }}>{`${language.name}`}</span>
                <TooltipTrigger className="mb-2 h-2 bg-emerald-400 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: `${language.percent}%` }} />
                <TooltipContent align="end" className="bg-emerald-950 py-0 font-mono" style={{ fontSize: '0.4rem' }}>
                  {language.text}
                </TooltipContent>
              </li>
            </Tooltip>
          ))}
        </ul>
      </div>
    </div>
  )
}
