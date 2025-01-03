import { NextResponse } from 'next/server'

import { octokit } from '@/configs/github'
import { METADATA } from '@/constants'

export const dynamic = 'force-dynamic'
export const revalidate = 24 * 60 * 60 // 24h * 60m * 60s = 86400s = 1d

export async function GET() {
  try {
    const { data } = await octokit.rest.activity.listPublicEventsForUser({
      username: process.env['GITHUB_USERNAME'] ?? METADATA.author.handle.replace('@', ''),
      per_page: 15
    })

    return NextResponse.json(data, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'max-age=86400, s-maxage=86400',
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
