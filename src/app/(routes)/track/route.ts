import { NextResponse } from 'next/server'

import { getCurrentlyPlaying, getRecentlyPlayed } from '@/libs/spotify'
import { getDuration } from '@/utils/string'

function getTrackData(track: Track) {
  const { name, explicit, external_urls, preview_url, artists, album, duration_ms } = track

  return {
    name,
    explicit,
    url: external_urls.spotify,
    previewUrl: preview_url,
    artist: {
      name: artists.map((artist) => artist.name).join(', '),
      url: artists[0]?.external_urls.spotify
    },
    album: {
      name: album.name,
      cover: album.images[1],
      url: album.external_urls.spotify
    },
    timeTotal: getDuration(duration_ms)
  }
}

export async function GET() {
  try {
    const { item, progress_ms, currently_playing_type } = await getCurrentlyPlaying()

    if (currently_playing_type !== 'track') {
      throw new Error('Currently Not Playing')
    }

    return NextResponse.json({ isPlaying: true, ...getTrackData(item), timePlayed: getDuration(progress_ms) }, {
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json'
      }
    })
  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'Currently Not Playing') {
      try {
        const { items } = await getRecentlyPlayed()
        const track = items[0]?.track

        if (!track) {
          return NextResponse.json({ error: 'No track is currently playing.' }, {
            status: 404,
            headers: {
              'Cache-Control': 'no-store',
              'Content-Type': 'application/json'
            }
          })
        }

        return NextResponse.json({ isPlaying: false, ...getTrackData(track), timePlayed: getDuration(track.duration_ms) }, {
          headers: {
            'Cache-Control': 'no-store',
            'Content-Type': 'application/json'
          }
        })
      } catch {
        return NextResponse.json({ error: 'No track is currently playing.' }, {
          status: 404,
          headers: {
            'Cache-Control': 'no-store',
            'Content-Type': 'application/json'
          }
        })
      }
    }

    return NextResponse.json({ error: 'No track is currently playing.' }, {
      status: 404,
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json'
      }
    })
  }
}
