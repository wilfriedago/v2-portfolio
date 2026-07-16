import type { NextRequest } from 'next/server'
import { ImageResponse } from 'next/og'

import { getArticle } from '~/modules/articles/services'

export const runtime = 'edge'
export const revalidate = 86400 // 24h * 60m * 60s = 86400s = 1d

function toHex(arrayBuffer: ArrayBuffer) {
  return Array.prototype.map.call(new Uint8Array(arrayBuffer), (n: number) => n.toString(16).padStart(2, '0')).join('')
}

const key = crypto.subtle.importKey(
  'raw',
  new TextEncoder().encode(process.env.OG_SIGN_SECRET),
  { hash: { name: 'SHA-256' }, name: 'HMAC' },
  false,
  ['sign']
)

export async function GET({ nextUrl: { searchParams } }: NextRequest) {
  const id = searchParams.get('id')
  const token = searchParams.get('token')

  if (!id || !token) {
    return new Response(
      JSON.stringify({
        code: 'error.missing_parameters',
        error: 'Missing required parameters: `id` and `token`'
      }),
      {
        status: 400,
        headers: {
          'Content-Type': 'application/problem+json'
        }
      }
    )
  }

  const verifyToken = toHex(await crypto.subtle.sign('HMAC', await key, new TextEncoder().encode(JSON.stringify({ id }))))

  const isValidToken = token === verifyToken

  if (!isValidToken) {
    return new Response(
      JSON.stringify({
        type: 'https://httpstatuses.com/401',
        title: 'Invalid token',
        detail: 'The token provided is invalid, please provide a valid token'
      }),
      {
        status: 401,
        headers: {
          'Content-Type': 'application/problem+json'
        }
      }
    )
  }

  const article = getArticle({ slug: id })

  if (!article) {
    return new Response(
      JSON.stringify(
        {
          code: 'error.http.not_found',
          error: 'Article not found'
        }
      ),
      {
        status: 404,
        headers: {
          'Content-Type': 'application/problem+json'
        }
      }
    )
  }

  return new ImageResponse(
    (
      <div tw="flex h-[630px] w-[1200px] items-center justify-center bg-white text-black">
        <div tw="flex h-full w-1/2 flex-col items-center justify-center">
          <p tw="text-xl">
            {new Date().toLocaleString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
              hour: 'numeric',
              minute: 'numeric',
              second: 'numeric'
            })}
          </p>
          <p tw="-mt-4 text-lg text-[#828282]">
            {article.authors.map((author) => author.name).join(', ')}
          </p>
        </div>
        <div tw="flex h-full w-1/2 items-center justify-center">
          <div tw="flex flex-col px-6">
            <div tw="mb-4 flex flex-col">
              <h1 tw="text-3xl font-bold">
                {article.title}
              </h1>
              <p tw="mt-2 text-xl text-[#858585]">
                {article.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      height: 630,
      width: 1200,
      emoji: 'twemoji',
      headers: new Headers([
        ['content-type', 'image/svg+xml'],
        ['cache-control', 'max-age=3600, s-maxage=3600, stale-while-revalidate=600'],
        ['cdn-cache-control', 'max-age=3600, stale-while-revalidate=600']
      ])
    }
  )
}
