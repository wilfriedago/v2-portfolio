import { InfoIcon } from 'lucide-react'

import { Link, Tooltip, TooltipContent, TooltipTrigger } from '@/components/atoms'
import { getStats } from '@/libs/wakatime'

export async function CodingActivity() {
  try {
    const stats = await getStats()

    return (
      <div>
        <div className="flex w-full flex-col gap-y-5 md:flex-row">
          <div className="flex w-full flex-col space-y-2">
            <strong className="text-start">Editors</strong>
            <p className="text-xs">
              The editors I've been using lately.
            </p>
            <ul className="relative flex flex-col">
              {stats.editors?.slice(0, 4).map((editor) => (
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
          </div>

          <div className="flex w-full flex-col space-y-2 md:items-end">
            <strong className="text-start md:text-end">Languages</strong>
            <p className="text-xs">
              The languages I've been using lately.
            </p>
            <ul className="flex w-full flex-col">
              {stats.languages?.slice(0, 4).map((language) => (
                <Tooltip key={language.name}>
                  <li className="relative flex flex-col items-start gap-y-1 md:items-end">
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
        </div>
        <Tooltip>
          <TooltipTrigger>
            <InfoIcon className="size-4" />
          </TooltipTrigger>
          <TooltipContent>
            Stats provided by
            {' '}
            <Link href="https://wakatime.com/wilfriedago" className="underline" openInNewTab>Wakatime</Link>
            .
          </TooltipContent>
        </Tooltip>
      </div>
    )
  } catch {
    return (
      <div className="flex w-full flex-col gap-y-5 md:flex-row">
        <div className="flex w-full flex-col space-y-2">
          <strong className="text-start">Editors</strong>
          <p className="text-xs">
            The editors I've been using lately.
          </p>
          <ul className="relative flex flex-col">
            <li className="flex flex-col gap-y-1">
              <span className="font-mono" style={{ fontSize: '0.4rem' }}>No data</span>
              <div className="mb-2 h-2 bg-emerald-500 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
            </li>
          </ul>
        </div>

        <div className="flex w-full flex-col space-y-2 md:items-end">
          <strong className="text-start md:text-end">Languages</strong>
          <p className="text-xs">
            The languages I've been using lately.
          </p>
          <ul className="flex w-full flex-col">
            <li className="flex flex-col items-start gap-y-1 md:items-end">
              <span className="font-mono" style={{ fontSize: '0.4rem' }}>No data</span>
              <div className="mb-2 h-2 bg-emerald-400 opacity-70 transition-opacity duration-300 hover:opacity-100" style={{ width: '100%' }} />
            </li>
          </ul>
        </div>
      </div>
    )
  }
}
