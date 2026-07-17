'use client'

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

import { useTranslations } from 'next-intl'
import { Fragment, useEffect, useState } from 'react'
import useSWR from 'swr'

import { ROUTES } from '~/constants'
import { cx } from '~/utils/cx'

import { Image, Link } from '../atoms'
import { BarsLoading, BarsPlaying, ErrorIcon } from '../atoms/icons'

export function MusicActivity() {
  const t = useTranslations('components.molecules.music-activity')

  const { isLoading, error, data } = useSWR<PlayedTrack | PlayedTrack[], { message: string }>(ROUTES.TRACK)

  if (isLoading) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 dark:border-zinc-700 hocus:shadow-sm">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 md:max-h-32 dark:bg-white/5">
          <span className="grid aspect-square size-[78px] place-items-center border transition group-hocus/track:scale-105">
            <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className="size-10 motion-safe:animate-pulse dark:fill-white">
              <path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path>
            </svg>
          </span>
          <div className="flex w-full flex-col gap-y-1 text-sm">
            <span className="flex items-center gap-x-2 font-semibold tracking-wider uppercase">
              <span className="animate-pulse">
                {t('currently-playing')}
              </span>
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

  if (error) {
    return (
      <div className="group/track relative h-28 w-full self-start overflow-hidden rounded-md border border-zinc-300 dark:border-zinc-700 hocus:shadow-sm">
        <div className="flex size-full max-w-full flex-row items-center gap-3.5 truncate rounded-md p-3 md:max-h-32 dark:bg-white/5">
          <span className="grid aspect-square size-[78px] place-items-center border transition group-hocus/track:scale-105">
            <ErrorIcon />
          </span>
          <div className="flex w-full flex-col gap-y-1 text-sm">
            <span className="font-semibold tracking-wider uppercase">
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

  return !Array.isArray(data) ? <TrackDisplay track={data} /> : <TrackCarousel tracks={data} />
}

function TrackDisplay({ track }: { track?: PlayedTrack }) {
  const t = useTranslations('components.molecules.music-activity')

  return (
    <div className="relative isolate block h-28 w-full overflow-hidden rounded-md border border-zinc-300/50 dark:border-zinc-700/50 hocus:shadow-sm">
      <Image
        src={track?.album.cover?.url ?? '#'}
        alt={t('album-cover', { albumName: track?.album.name ?? t('unknown-album') })}
        width={78}
        height={78}
        style={{ animationDuration: '15s' }}
        className={cx(
          'pointer-events-none absolute z-0 w-[110%] max-w-[unset] object-cover object-center opacity-45 saturate-200 md:top-[-125%] dark:opacity-35',
          track?.isPlaying && 'motion-safe:animate-spin'
        )}
      />

      <div className="relative z-10 flex size-full max-w-full items-center gap-3 truncate bg-white/55 p-3 backdrop-blur-md transition-all dark:bg-zinc-900/35">
        <Link href={track?.album.url ?? '#'} title={t('check-album', { albumName: track?.album.name ?? t('unknown-album') })}>
          <Image
            src={track?.album.cover?.url ?? '#'}
            alt={t('album-cover', { albumName: track?.album.name ?? t('unknown-album') })}
            width={78}
            height={78}
            className="aspect-square size-[78px] max-w-full rounded-sm border border-zinc-300 object-cover object-center transition dark:border-zinc-700 hocus:scale-105 hocus:shadow-md hocus:shadow-primary-500/20 dark:hocus:shadow-sm dark:hocus:shadow-emerald-500/20"
          />
        </Link>

        <div className="flex max-w-4/5 flex-1 flex-col gap-y-1 truncate">
          <span className="flex items-center gap-x-2 text-sm font-semibold tracking-wider uppercase">
            {track?.isPlaying ? t('currently-playing') : t('recently-played')}
            {track?.isPlaying && <BarsPlaying />}
          </span>

          <span className="flex items-center gap-x-2">
            {track?.explicit && (
              <span aria-label={t('explicit')} title={t('explicit')} className="center size-4 shrink-0 rounded-xs bg-zinc-950 text-xs font-semibold text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950">
                E
              </span>
            )}
            <Link href={track?.url ?? '#'} title={t('listen-on-spotify', { trackName: track?.name ?? t('unknown-track') })} className="truncate text-sm font-semibold outline-0 hocus:underline">
              {track?.name ?? t('unknown-track')}
            </Link>
          </span>

          <span className="truncate text-sm font-semibold">
            {track?.artists.map((artist, index, array) => (
              <Fragment key={artist.url}>
                <Link href={artist.url} title={t('discover-artist', { artistName: artist.name })} className="outline-0 hocus:underline">
                  {artist.name}
                </Link>
                {index < array.length - 1 && ', '}
              </Fragment>
            ))}
          </span>

          {/* Show time played for recently played tracks */}
          {/* {track?.timePlayed && !track?.isPlaying && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('played-at', { time: track.timePlayed })}
            </span>
          )} */}
        </div>
      </div>
    </div>
  )
}

function TrackCarousel({ tracks }: { tracks: PlayedTrack[] }) {
  const t = useTranslations('components.molecules.music-activity')

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || tracks.length <= 1) {
      return
    }

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tracks.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, tracks.length])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length)
    setIsAutoPlaying(false) // Stop auto-play when user manually navigates
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length)
    setIsAutoPlaying(false)
  }

  if (tracks.length === 0) {
    return (
      <div className="relative block h-28 w-full overflow-hidden rounded-md border border-zinc-300/50 dark:border-zinc-700/50">
        <div className="flex size-full items-center justify-center bg-white/50 backdrop-blur-sm dark:bg-zinc-800/15">
          <div className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            <p className="font-medium">
              {t('no-recent-tracks')}
            </p>
            <p className="text-xs">
              {t('start-listening-spotify')}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative">
      <TrackDisplay track={tracks.at(currentIndex)} />

      {tracks.length > 1 && (
        <>
          <button
            type="button"
            title={t('previous-track')}
            onClick={goToPrevious}
            className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-black/40"
          >
            <ChevronLeftIcon />
          </button>

          <button
            type="button"
            title={t('next-track')}
            onClick={goToNext}
            className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-black/40"
          >
            <ChevronRightIcon />
          </button>

          <div className="absolute top-2 right-2 rounded-sm bg-black/20 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {`${currentIndex + 1} / ${tracks.length}`}
          </div>
        </>
      )}
    </div>
  )
}
