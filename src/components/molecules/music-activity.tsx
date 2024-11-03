'use client'

import useSWR from 'swr'

import { Image } from '@/components/atoms'
import { ThreeDotsLoadingIcon } from '@/components/icons'
import { ROUTES } from '@/constants'
import { cx } from '@/utils/cx'

export function MusicActivity() {
  const { data: track, isLoading } = useSWR<PlayedTrack, { message: string }>(ROUTES.CURRENTLY_PLAYED)

  if (isLoading) {
    return (
      <div className="relative block h-auto w-full max-w-md self-start truncate rounded-md border border-gray-500 no-underline transition hocus:shadow-sm">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-white/30 md:max-h-32">
          <span className="grid aspect-square size-20 place-items-center border transition group-hocus/track:scale-105">
            <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-10 motion-safe:animate-pulse dark:fill-white">
              <path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path>
            </svg>
          </span>

          <div className="flex flex-1 flex-col gap-1.5 truncate mix-blend-hard-light motion-safe:animate-pulse">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
              <span>Now Playing</span>
              <ThreeDotsLoadingIcon className="stroke-emerald-500 text-2xl" />
            </p>
            <span className="min-h-6 w-full truncate text-xs font-medium transition-colors">
              Loading...
            </span>
            <span className="-mt-2 min-h-5 w-full truncate text-xs transition-colors">
              Loading...
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div aria-disabled title={`${track?.name} by ${track?.artist.name}`} className="group/track relative block h-28 w-full max-w-md self-start overflow-hidden truncate rounded-md border border-zinc-300 no-underline transition hocus:shadow-sm dark:border-zinc-600">
      <Image alt={`Album cover: ${track?.album.name}`} width={track?.album.cover?.width ?? 78} height={track?.album.cover?.height ?? 78} className={cx('pointer-events-none absolute -top-full left-[-5%] -z-10 w-[110%] max-w-[unset] select-none truncate rounded-sm object-cover object-center blur-md saturate-200 md:top-[-125%]', track?.isPlaying && 'motion-safe:animate-spin')} src={track?.album.cover?.url} style={{ color: 'transparent', animationDuration: '15s' }} />

      <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-zinc-100/10 md:max-h-28">
        <Image src={track?.album.cover.url} alt={`Album cover: ${track?.album.name}`} width={78} height={78} className="aspect-square h-full w-auto max-w-full border object-cover object-center transition group-hocus/track:scale-105 sm:max-h-20 sm:max-w-20" style={{ color: 'transparent' }} priority />
        <div className="flex flex-1 flex-col gap-1.5 truncate mix-blend-hard-light">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-zinc-50">
            {track?.isPlaying ? 'Now Playing' : 'Recently Played'}
            {track?.isPlaying && (
              // eslint-disable-next-line tailwindcss/no-custom-classname
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="equalizer dark:fill-emerald-500">
                <rect x="4" y="4" width="3" height="10" />
                <rect x="10.2" y="4" width="3" height="16" />
                <rect x="16.3" y="4" width="3" height="11" />
              </svg>
            )}
          </p>
          <span className="flex min-h-6 w-full items-center gap-x-2 truncate text-xs font-medium transition-colors">
            {track?.explicit && (
              <span className="pointer-events-none flex size-4 items-center justify-center rounded-sm bg-zinc-950 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950">
                <span aria-label="Explicit" title="Explicit" style={{ fontSize: '0.5rem' }}>E</span>
              </span>
            )}

            <span>
              {track?.name}
            </span>
          </span>
          <span className="-mt-2 min-h-5 w-full truncate text-xs transition-colors">
            {track?.artist.name}
          </span>
        </div>
      </div>
    </div>
  )
}
