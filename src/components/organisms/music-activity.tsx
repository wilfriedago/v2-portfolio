'use client'

import { Fragment } from 'react'

import { useTranslations } from 'next-intl'
import useSWR from 'swr'

import { ROUTES } from '@/constants'
import { cx } from '@/utils/cx'

import { Image, Link } from '../atoms'
import { BarsLoading, BarsPlaying } from '../atoms/icons'

export const MusicActivity = () => {
  const t = useTranslations('component.molecules.music-activity')

  const { isLoading, data: track, error } = useSWR<PlayedTrack, { message: string }>(ROUTES.TRACK)

  if (isLoading) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 hover:shadow-sm dark:border-zinc-700">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-white/5 md:max-h-32">
          <span className="grid aspect-square size-20 place-items-center border transition group-hover/track:scale-105">
            <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-10 motion-safe:animate-pulse dark:fill-white">
              <path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path>
            </svg>
          </span>
          <div className="flex flex-1 flex-col gap-1.5 truncate mix-blend-hard-light motion-safe:animate-pulse">
            <p className="pointer-events-none flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
              <span>{t('currently-playing')}</span>
              <BarsLoading />
            </p>
            <span className="pointer-events-none min-h-6 w-full truncate text-xs font-medium transition-colors">
              {t('loading')}
            </span>
            <span className="pointer-events-none -mt-2 min-h-5 w-full truncate text-xs transition-colors">
              {t('please-wait')}
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 hover:shadow-sm dark:border-zinc-700">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-white/5 md:max-h-32">
          <span className="grid aspect-square size-20 place-items-center border transition group-hover/track:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
              <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                <path strokeDasharray="64" strokeDashoffset="64" d="M12 3l9 17h-18l9 -17Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="64;0" /></path>
                <path strokeDasharray="6" strokeDashoffset="6" d="M12 10v4">
                  <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.6s" dur="0.2s" values="6;0" />
                  <animate attributeName="stroke-width" begin="1.8s" dur="3s" keyTimes="0;0.1;0.2;0.3;1" repeatCount="indefinite" values="2;3;3;2;2" />
                </path>
                <path strokeDasharray="2" strokeDashoffset="2" d="M12 17v0.01">
                  <animate fill="freeze" attributeName="stroke-dashoffset" begin="0.8s" dur="0.2s" values="2;0" />
                  <animate attributeName="stroke-width" begin="2.1s" dur="3s" keyTimes="0;0.1;0.2;0.3;1" repeatCount="indefinite" values="2;3;3;2;2" />
                </path>
              </g>
            </svg>
          </span>
          <div className="flex flex-1 flex-col gap-1.5 truncate">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
              {t('error')}
            </p>
            <span className="min-h-6 w-full truncate text-xs font-medium">
              {t('error-occurred')}
            </span>
            <span className="-mt-2 min-h-5 w-full truncate text-xs">
              {error.message ?? t('unknown-error')}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group/track relative h-28 w-full overflow-hidden rounded-md border border-zinc-300/50 hover:shadow-sm dark:border-zinc-700/50">
      <Image
        src={track?.album.cover?.url ?? '/path/to/default/image.jpg'} // TODO: Replace with a real image URL
        alt={t('album-cover', { albumName: track?.album.name })}
        style={{ animationDuration: '15s' }}
        width={78}
        height={78}
        className={cx('absolute -top-full left-[-5%] z-[-1] w-[110%] max-w-[unset] select-none object-cover object-center opacity-35 blur-md saturate-200 md:top-[-125%]', track?.isPlaying && 'motion-safe:animate-spin')}
      />
      <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate bg-white/50 p-3 dark:bg-zinc-800/15 md:max-h-28">
        <Image
          src={track?.album.cover.url ?? '/path/to/default/image.jpg'} // TODO: Replace with a real image URL
          alt={t('album-cover', { albumName: track?.album.name })}
          width={78}
          height={78}
          className="aspect-square h-full w-auto max-w-full border border-zinc-300 object-cover object-center transition group-hover/track:scale-105 sm:max-h-20 sm:max-w-20"
        />
        <div className="flex w-full flex-col items-start justify-center space-y-0">
          <span className="flex w-full items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-zinc-50">
            {track?.isPlaying ? t('currently-playing') : t('recently-played')}
            {track?.isPlaying && <BarsPlaying />}
          </span>

          <Link
            href={track?.url ?? '#'} // TODO: Replace with a real URL
            title={t('listen-on-spotify', { trackName: track?.name })}
            className="group/track-name flex min-h-6 w-fit items-center gap-x-2 truncate text-xs font-medium transition-colors hover:text-emerald-950"
          >
            {track?.explicit && (
              <span className="pointer-events-none flex size-4 items-center justify-center rounded-sm bg-zinc-950 text-zinc-50 group-hover/track-title:bg-emerald-950 dark:bg-zinc-50 dark:text-zinc-950 dark:group-hover/track-title:bg-emerald-400">
                <span aria-label={t('explicit')} title={t('explicit')} className="text-xs font-medium">E</span>
              </span>
            )}
            <p className="text-xs w-80 truncate group-hover/track-name:underline group-hover/track-name:decoration-emerald-950 group-hover/track-name:outline-none dark:group-hover/track-name:text-emerald-400 dark:group-hover/track-name:decoration-emerald-500">
              {track?.name}
            </p>
          </Link>

          <span className="-mt-2 min-h-5 w-96 truncate text-xs" style={{ maxWidth: 'calc(100% - 1.25rem)' }}>
            {track?.artists.map((artist, index, array) => (
              <Fragment key={artist.url}>
                <Link
                  href={artist.url}
                  title={t('discover-artist', { artistName: artist.name })}
                  className="transition-colors hover:text-emerald-950 hover:underline hover:decoration-emerald-950 hover:outline-none dark:hover:text-emerald-300 dark:hover:decoration-emerald-500"
                >
                  {artist.name}
                </Link>
                {index < array.length - 1 && ', '}
              </Fragment>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
