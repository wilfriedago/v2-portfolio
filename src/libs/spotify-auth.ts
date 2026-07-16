import { Buffer } from 'node:buffer'
import { timingSafeEqual } from 'node:crypto'

import { HttpError } from './http-error'

import 'server-only'

const authorizeEndpoint = 'https://accounts.spotify.com/authorize'
const tokenEndpoint = 'https://accounts.spotify.com/api/token'

const defaultRedirectUri = process.env.NODE_ENV === 'production'
  ? 'https://wilfriedago.me/spotify/callback'
  : 'https://127.0.0.1:3000/spotify/callback'

export const spotifyRedirectUri = process.env.SPOTIFY_REDIRECT_URI ?? defaultRedirectUri

const clientId = process.env.SPOTIFY_CLIENT_ID ?? ''
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? ''
const authPassword = process.env.SPOTIFY_AUTH_PASSWORD ?? ''
const isProduction = process.env.NODE_ENV === 'production'

const scopes = [
  'user-read-currently-playing',
  'user-read-recently-played'
]

type SpotifyAuthorizationTokenResponse = {
  access_token?: string
  error?: string
  error_description?: string
  refresh_token?: string
}

function safeEqual(actual: string, expected: string) {
  const actualBuffer = Buffer.from(actual)
  const expectedBuffer = Buffer.from(expected)

  return actualBuffer.length === expectedBuffer.length
    && timingSafeEqual(actualBuffer, expectedBuffer)
}

export function hasSpotifyConfiguration() {
  return Boolean(clientId && clientSecret && (!isProduction || authPassword))
}

export function isSpotifySetupAuthorized(authorization: string | null) {
  if (!isProduction) {
    return true
  }

  if (!authorization?.startsWith('Basic ') || !authPassword) {
    return false
  }

  try {
    const credentials = Buffer.from(authorization.slice(6), 'base64').toString('utf8')
    const separator = credentials.indexOf(':')

    if (separator === -1) {
      return false
    }

    const username = credentials.slice(0, separator)
    const password = credentials.slice(separator + 1)

    return safeEqual(username, 'spotify') && safeEqual(password, authPassword)
  } catch {
    return false
  }
}

export function getSpotifyAuthorizationUrl(state: string) {
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: spotifyRedirectUri,
    response_type: 'code',
    scope: scopes.join(' '),
    show_dialog: 'true',
    state
  })

  return `${authorizeEndpoint}?${params}`
}

export async function exchangeSpotifyAuthorizationCode(code: string) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      code,
      grant_type: 'authorization_code',
      redirect_uri: spotifyRedirectUri
    }),
    cache: 'no-store'
  })

  const data = await response.json() as SpotifyAuthorizationTokenResponse

  if (!response.ok || !data.refresh_token) {
    throw new HttpError(
      data.error_description ?? 'Spotify did not return a refresh token.',
      { code: data.error, status: response.status || 400 }
    )
  }

  return data.refresh_token
}
