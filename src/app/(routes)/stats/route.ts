import { NextResponse } from 'next/server'

import { getStats } from '@/libs/wakatime'

/**
 * GET function to fetch and return WakaTime stats with caching headers.
 * @returns {Promise<NextResponse>} JSON response containing WakaTime stats.
 */
export async function GET(): Promise<NextResponse> {
  try {
    const stats = await getStats()

    return NextResponse.json(stats, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600' // Cache for 1 hour
      }
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch stats.' }, {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }
}
