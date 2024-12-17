import { NextResponse } from 'next/server'

import { octokit } from '@/configs/github'
import { METADATA } from '@/constants'

export const revalidate = 31_536_000

export async function GET() {
  try {
    const { data } = await octokit.rest.activity.listPublicEventsForUser({
      username: process.env['GITHUB_USERNAME'] ?? METADATA.author.handle.replace('@', ''),
      per_page: 15
    })

    return NextResponse.json(data, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'max-age=31536000, s-maxage=31536000',
        'CDN-Cache-Control': 'max-age=31536000',
        'Cloudflare-CDN-Cache-Control': 'max-age=31536000',
        'Vercel-CDN-Cache-Control': 'max-age=31536000'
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
