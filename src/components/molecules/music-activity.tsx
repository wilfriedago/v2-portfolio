'use client'

import { Fragment } from 'react'

import useSWR from 'swr'

import { Image, Link } from '@/components/atoms'
import { BarsLoading, BarsPlaying } from '@/components/icons'
import { ROUTES } from '@/constants'
import { cx } from '@/utils/cx'

export function MusicActivity() {
  const { data: track, isLoading } = useSWR<PlayedTrack, { message: string }>(ROUTES.TRACK)

  return (
    <div className="flex flex-col justify-end gap-y-5">
      <header className="flex flex-col">
        <strong>Music</strong>
        <p className="text-xs">
          I enjoy listening to music while I work. Here's what I've been listening to lately.
        </p>
      </header>
      {isLoading || !track
        ? (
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
                    <BarsLoading />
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
        : (
            <div aria-disabled title={`${track?.name} by ${track?.artists.map((artist) => artist.name).join(', ')}`} className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 hocus:shadow-sm dark:border-zinc-700">
              <Image src={track?.album.cover?.url} alt={`Album cover: ${track?.album.name}`} width={track?.album.cover?.width ?? 78} height={track?.album.cover?.height ?? 78} className={cx('pointer-events-none absolute -top-full left-[-5%] -z-10 w-[110%] max-w-[unset] select-none truncate rounded-sm object-cover object-center blur-md saturate-200 md:top-[-125%]', track?.isPlaying && 'motion-safe:animate-spin')} style={{ animationDuration: '15s' }} />
              <div className="flex size-full max-w-full items-center gap-3.5 truncate p-3 md:max-h-28">
                <Image src={track?.album.cover.url} alt={`Album cover: ${track?.album.name}`} width={78} height={78} className="z-10 aspect-square h-full w-auto max-w-full rounded-sm border border-zinc-300 object-cover object-center transition group-hocus/track:scale-105 sm:max-h-20 sm:max-w-20" style={{ color: 'transparent' }} priority />
                <div className="flex flex-1 flex-col gap-1.5 truncate mix-blend-hard-light">
                  <p className="flex w-full items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-zinc-50">
                    {track?.isPlaying ? 'Now Playing' : 'Recently Played'}
                    {track?.isPlaying && <BarsPlaying />}
                  </p>
                  <Link href={track?.url} title={`Listen to ${track.name} on Spotify`} className="group/track-title flex min-h-6 w-fit items-center gap-x-2 truncate text-xs font-medium transition-colors hocus:text-emerald-950 hocus:outline-none dark:hocus:text-emerald-400">
                    {track?.explicit && (
                      <span className="pointer-events-none flex size-4 items-center justify-center rounded-sm bg-zinc-950 text-zinc-50 group-hocus/track-title:bg-emerald-950 dark:bg-zinc-50 dark:text-zinc-950 dark:group-hocus/track-title:bg-emerald-400">
                        <span aria-label="Explicit" title="Explicit" style={{ fontSize: '0.4rem' }}>E</span>
                      </span>
                    )}
                    {track?.name}
                  </Link>
                  <span className="-mt-2 min-h-5 w-fit truncate text-xs">
                    {track?.artists.map((artist, index, array) => (
                      <Fragment key={artist.url}>
                        <Link href={artist.url} title={`Discover ${artist.name} on Spotify`} className="transition-colors hocus:text-emerald-950 hocus:underline hocus:decoration-emerald-950 hocus:outline-none dark:hocus:text-emerald-300 dark:hocus:decoration-emerald-500">
                          {artist.name}
                        </Link>
                        {index < array.length - 1 && ', '}
                      </Fragment>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          )}
    </div>
  )
}
