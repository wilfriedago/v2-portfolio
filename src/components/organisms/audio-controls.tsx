'use client'

import { VolumeIcon } from 'lucide-react'

import { useEffect, useRef, useState } from 'react'

import { PauseIcon, PlayIcon, VolumeHighIcon, VolumeLowIcon } from '../atoms/icons'

function DisclaimerModal({ isOpen, onAccept, onDecline }: { isOpen: boolean, onAccept: () => void, onDecline: () => void }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="mx-4 max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-zinc-800">
        <h3 className="mb-4 text-lg font-semibold">
          Audio Preview
        </h3>
        <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
          This will play a 30-second preview of the song from Spotify. The volume will be set to 50% by default.
          You can adjust the volume using the controls that will appear.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onDecline}
            className="px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="rounded-md bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            Play Preview
          </button>
        </div>
      </div>
    </div>
  )
}

// Audio Controls Component
export function AudioControls({ previewUrl, trackName }: { previewUrl: string, trackName: string }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [hasAcceptedDisclaimer, setHasAcceptedDisclaimer] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Cleanup audio when component unmounts
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const initializeAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(previewUrl)
      audioRef.current.volume = volume
      audioRef.current.addEventListener('ended', () => setIsPlaying(false))
      audioRef.current.addEventListener('error', () => {
        setIsPlaying(false)
        console.error('Audio failed to load')
      })
    }
  }

  const handlePlayClick = () => {
    if (!hasAcceptedDisclaimer) {
      setShowDisclaimer(true)
      return
    }

    initializeAudio()

    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            setIsPlaying(false)
            console.error('Audio play failed')
          })
      }
    }
  }

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleAcceptDisclaimer = () => {
    setHasAcceptedDisclaimer(true)
    setShowDisclaimer(false)
    // Auto-play after accepting
    initializeAudio()
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => console.error('Audio play failed'))
    }
  }

  const getVolumeIcon = () => {
    if (volume === 0) {
      return <VolumeIcon />
    }
    if (volume < 0.5) {
      return <VolumeLowIcon />
    }
    return <VolumeHighIcon />
  }

  return (
    <>
      <div className="flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-100/80 p-2 backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-800/80">
        {/* Play/Pause Button */}
        <button
          type="button"
          onClick={handlePlayClick}
          className="flex size-8 items-center justify-center rounded-full bg-primary-500 text-white transition-colors hover:bg-primary-600 dark:bg-emerald-500 dark:hover:bg-emerald-600"
          title={isPlaying ? `Pause ${trackName}` : `Play ${trackName} preview`}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        {/* Volume Control */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleVolumeChange(volume === 0 ? 0.5 : 0)}
            className="p-1 text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            title={`${volume === 0 ? 'Unmute' : 'Mute'} audio`}
          >
            {getVolumeIcon()}
          </button>

          <input
            aria-label="Volume"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => handleVolumeChange(Number.parseFloat(e.target.value))}
            className="slider h-1 w-16 cursor-pointer appearance-none rounded-lg bg-zinc-300 dark:bg-zinc-600"
            title={`Volume: ${Math.round(volume * 100)}%`}
          />

          <span className="min-w-10 text-center text-xs text-zinc-500 dark:text-zinc-400">
            {Math.round(volume * 100)}
            %
          </span>
        </div>
      </div>

      <DisclaimerModal
        isOpen={showDisclaimer}
        onAccept={handleAcceptDisclaimer}
        onDecline={() => setShowDisclaimer(false)}
      />

      <style jsx>
        {`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
        }

        .slider::-moz-range-thumb {
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
          border: none;
        }
      `}
      </style>
    </>
  )
}
