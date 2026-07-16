import { NextResponse } from 'next/server'

import { HttpError } from '~/libs/http-error'
import { getCurrentlyPlaying, getTrackData } from '~/libs/spotify'

export async function GET() {
  try {
    const data = await getCurrentlyPlaying()

    if (!data) {
      return new NextResponse(null, { status: 204 })
    }

    return NextResponse.json(
      { isPlaying: true, ...getTrackData(data.item) }
    )
  } catch (error) {
    if (error instanceof HttpError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.status }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
