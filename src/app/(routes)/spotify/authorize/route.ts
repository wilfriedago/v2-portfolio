import { randomBytes } from 'node:crypto'

import { type NextRequest, NextResponse } from 'next/server'

import {
  getSpotifyAuthorizationUrl,
  hasSpotifyConfiguration,
  isSpotifySetupAuthorized
} from '~/libs/spotify-auth'

const stateCookie = 'spotify_oauth_state'

export function GET(request: NextRequest) {
  if (!hasSpotifyConfiguration()) {
    return NextResponse.json(
      { error: 'Spotify OAuth is not configured.' },
      { status: 503 }
    )
  }

  if (!isSpotifySetupAuthorized(request.headers.get('authorization'))) {
    return new NextResponse('Spotify authorization requires authentication.', {
      status: 401,
      headers: {
        'Cache-Control': 'no-store',
        'WWW-Authenticate': 'Basic realm="Spotify setup", charset="UTF-8"'
      }
    })
  }

  const state = randomBytes(32).toString('base64url')
  const response = NextResponse.redirect(getSpotifyAuthorizationUrl(state))

  response.cookies.set(stateCookie, state, {
    httpOnly: true,
    maxAge: 10 * 60,
    path: '/spotify/callback',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  })
  response.headers.set('Cache-Control', 'no-store')

  return response
}
