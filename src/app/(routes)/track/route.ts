import { NextResponse } from 'next/server'

import { getCurrentlyPlaying, getRecentlyPlayed } from '@/libs/spotify'

function getTrackData(track: Track) {
  const { name, explicit, external_urls, preview_url, artists, album } = track

  return {
    name,
    explicit,
    url: external_urls.spotify,
    previewUrl: preview_url,
    artists: artists.map((artist) => ({ name: artist.name, url: artist.external_urls.spotify })),
    album: {
      name: album.name,
      cover: album.images[1],
      url: album.external_urls.spotify
    }
  }
}

export async function GET() {
  try {
    const { item, currently_playing_type } = await getCurrentlyPlaying()

    if (currently_playing_type !== 'track') {
      throw new Error('Currently Not Playing')
    }

    return NextResponse.json({ isPlaying: true, ...getTrackData(item) }, {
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

        return NextResponse.json({ isPlaying: false, ...getTrackData(track) }, {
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
