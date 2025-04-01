'use client'

import { Fragment } from 'react'

import { useTranslations } from 'next-intl'
import useSWR from 'swr'

import { ROUTES } from '~/constants'
import { cx } from '~/utils/cx'

import { Image, Link } from '../atoms'
import { BarsLoading, BarsPlaying } from '../atoms/icons'

export function MusicActivity() {
  const t = useTranslations('components.molecules.music-activity')

  const { data: track, error, isLoading } = useSWR<PlayedTrack, { message: string }>(ROUTES.TRACK)

  if (error) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 hocus:shadow-sm dark:border-zinc-700">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-white/5 md:max-h-32">
          <span className="grid aspect-square size-20 place-items-center border transition group-hocus/track:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
              <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
                <path strokeDasharray="64" strokeDashoffset="64" d="M12 3l9 17h-18l9 -17Z">
                  <animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="64;0" />
                </path>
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
          <div className="flex flex-col w-full gap-y-1 text-sm">
            <span className="font-semibold uppercase tracking-wider">
              {t('error')}
            </span>
            <span className="font-medium">
              {t('error-occurred')}
            </span>
            <span className="min-h-5 w-[365px] truncate font-medium">
              {error?.message ?? t('unknown-error')}
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 hocus:shadow-sm dark:border-zinc-700">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 dark:bg-white/5 md:max-h-32">
          <span className="grid aspect-square size-20 place-items-center border transition group-hocus/track:scale-105">
            <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-10 motion-safe:animate-pulse dark:fill-white">
              <path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path>
            </svg>
          </span>
          <div className="flex flex-col w-full gap-y-1 text-sm">
            <span className="flex items-center gap-x-2 font-semibold uppercase tracking-wider">
              <span className="animate-pulse">{t('currently-playing')}</span>
              <BarsLoading />
            </span>
            <span className="font-medium">
              {t('loading')}
            </span>
            <span className="min-h-5 w-[365px] truncate font-medium">
              {t('please-wait')}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group/track relative h-28 w-full overflow-hidden rounded-md border border-zinc-300/50 hocus:shadow-sm dark:border-zinc-700/50">
      <Image
        src={track?.album.cover?.url ?? '#'}
        alt={t('album-cover', { albumName: track?.album.name ?? t('unknown-album') })}
        style={{ animationDuration: '15s' }}
        width={78}
        height={78}
        className={cx('absolute -top-full left-[-5%] z-[-1] w-[110%] max-w-[unset] select-none object-cover object-center opacity-35 blur-md saturate-200 md:top-[-125%]', track?.isPlaying && 'motion-safe:animate-spin')}
      />
      <div className="flex size-full max-w-full flex-row items-center gap-3.5 bg-white/50 p-3 dark:bg-zinc-800/15 md:max-h-28">
        <Image
          src={track?.album.cover?.url ?? '#'}
          alt={t('album-cover', { albumName: track?.album.name ?? t('unknown-album') })}
          width={78}
          height={78}
          className="aspect-square h-full w-auto max-w-full border border-zinc-300 object-cover object-center transition group-hocus/track:scale-105 sm:max-h-20 sm:max-w-20"
        />
        <div className="flex flex-col w-full gap-y-1 text-sm">
          <span className="flex items-center gap-x-2 font-semibold uppercase tracking-wider">
            {track?.isPlaying ? t('currently-playing') : t('recently-played')}
            {track?.isPlaying && <BarsPlaying />}
          </span>

          <span className="flex items-center gap-x-1.5 w-[365px] font-semibold">
            {track?.explicit && (
              <span aria-label={t('explicit')} title={t('explicit')} className="center size-4 rounded-xs bg-zinc-950 dark:bg-zinc-50 text-xs dark:text-zinc-950 text-zinc-50">E</span>
            )}

            <Link href={track?.url ?? '#'} title={t('listen-on-spotify', { trackName: track?.name ?? t('unknown-track') })} className="truncate hocus:underline outline-0">
              {track?.name ?? t('unknown-track')}
            </Link>
          </span>

          <span className="w-[365px] truncate font-medium">
            {track?.artists.map((artist, index, array) => (
              <Fragment key={artist.url}>
                <Link href={artist.url} title={t('discover-artist', { artistName: artist.name })} className="hocus:underline outline-0">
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
