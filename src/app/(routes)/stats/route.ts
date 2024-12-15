import { NextResponse } from 'next/server'

import { getStats } from '@/libs/wakatime'

export const revalidate = 86_400

export async function GET() {
  try {
    const { editors, categories, languages, operating_systems } = await getStats()
    return NextResponse.json({ editors, categories, languages, operating_systems }, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'max-age=60, s-maxage=86400',
        'CDN-Cache-Control': 'max-age=86400',
        'Cloudflare-CDN-Cache-Control': 'max-age=86400',
        'Vercel-CDN-Cache-Control': 'max-age=86400'
      }
    })
  } catch {
    return NextResponse.json({ error: 'No data is currently available.' }, {
      status: 404,
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json'
      }
    })
  }
}
