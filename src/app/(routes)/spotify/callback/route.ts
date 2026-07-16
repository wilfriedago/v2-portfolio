import { type NextRequest, NextResponse } from 'next/server'

import { HttpError } from '~/libs/http-error'
import { exchangeSpotifyAuthorizationCode } from '~/libs/spotify-auth'

const stateCookie = 'spotify_oauth_state'

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { 'Cache-Control': 'no-store' } }
  )
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const error = request.nextUrl.searchParams.get('error')
  const state = request.nextUrl.searchParams.get('state')
  const expectedState = request.cookies.get(stateCookie)?.value

  if (error) {
    return errorResponse(`Spotify authorization failed: ${error}`, 400)
  }

  if (!state || !expectedState || state !== expectedState) {
    return errorResponse('Spotify authorization state is invalid or expired.', 400)
  }

  if (!code) {
    return errorResponse('Spotify did not provide an authorization code.', 400)
  }

  try {
    const refreshToken = await exchangeSpotifyAuthorizationCode(code)
    const response = NextResponse.json(
      {
        refreshToken,
        next: 'Save this value as SPOTIFY_REFRESH_TOKEN in Vercel, then redeploy. This response will not be cached.'
      },
      { headers: { 'Cache-Control': 'no-store, private' } }
    )

    response.cookies.set(stateCookie, '', {
      expires: new Date(0),
      path: '/spotify/callback'
    })
    return response
  } catch (exchangeError) {
    if (exchangeError instanceof HttpError) {
      return errorResponse(exchangeError.message, exchangeError.status ?? 400)
    }

    return errorResponse('Unable to exchange the Spotify authorization code.', 500)
  }
}
