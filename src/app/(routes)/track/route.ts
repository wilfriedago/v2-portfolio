import { NextResponse } from 'next/server'

import { HttpError } from '~/libs/http-error'
import { getCurrentlyPlaying, getRecentlyPlayed, getTrackData } from '~/libs/spotify'

const headers = {
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json'
}

export async function GET() {
  try {
    const data = await getCurrentlyPlaying()

    if (data && data.currently_playing_type === 'track') {
      return NextResponse.json(
        { isPlaying: true, ...getTrackData(data.item) },
        { headers }
      )
    }

    const { items } = await getRecentlyPlayed({ limit: 5 })

    if (!items.length) {
      return NextResponse.json({ error: 'No tracks found.' }, { status: 404, headers })
    }

    return NextResponse.json(
      items.slice(0, 5).map((item) => ({
        isPlaying: false,
        timePlayed: item.played_at,
        ...getTrackData(item.track)
      })),
      { headers }
    )
  } catch (error) {
    if (error instanceof HttpError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.status, headers }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500, headers }
    )
  }
}
