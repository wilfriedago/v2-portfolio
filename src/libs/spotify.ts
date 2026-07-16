import { Buffer } from 'node:buffer'

import { HttpError } from './http-error'

const baseUrl = 'https://api.spotify.com/v1'

const endpoints = {
  token: 'https://accounts.spotify.com/api/token',
  currentlyPlaying: `${baseUrl}/me/player/currently-playing`,
  recentlyPlayed: `${baseUrl}/me/player/recently-played`
}

const SPOTIFY_ERROR_CODE = {
  CONFIGURATION: 'Spotify Configuration Error',
  UNAUTHORIZED: 'Unable to Fetch Song',
  RATE_LIMITED: 'Rate Limited',
  SERVER_ERROR: 'Server Error'
} as const

const clientId = process.env.SPOTIFY_CLIENT_ID ?? ''
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? ''
const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN ?? ''

const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')

type SpotifyTokenResponse = {
  access_token?: string
  error?: string
  error_description?: string
}

/**
 * Fetches a new access token from the Spotify API using a refresh token.
 *
 * @returns The refreshed Spotify access token.
 *
 * @throws {Error} If the fetch request fails or the response is not in the expected format.
 */
async function getAccessToken(): Promise<string> {
  if (!clientId || !clientSecret || !refreshToken) {
    throw new HttpError('Spotify credentials are not configured.', {
      code: SPOTIFY_ERROR_CODE.CONFIGURATION,
      status: 503
    })
  }

  const response = await fetch(endpoints.token, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    })
  })

  const data = await response.json() as SpotifyTokenResponse

  if (!response.ok || !data.access_token) {
    throw new HttpError(
      data.error_description ?? 'Spotify rejected the configured credentials.',
      {
        code: data.error ?? SPOTIFY_ERROR_CODE.UNAUTHORIZED,
        status: response.status || 401
      }
    )
  }

  return data.access_token
}

/**
 * Fetches the currently playing track from Spotify.
 *
 * @returns The currently playing track, or null when no track is playing.
 * @throws {Error} Throws an error with a specific message and cause based on the response status:
 * - 204: Returns null when there is no content.
 * - 401: "Unable to Fetch Song" if the token is bad or expired.
 * - 403: "Unable to Fetch Song" if the OAuth request is bad and re-authenticating won't help.
 * - 429: "Rate Limited" if the app has exceeded its rate limits.
 * - Default: "Server Error" if there was an error on the server.
 */
export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying | null> {
  const accessToken = await getAccessToken()

  const response = await fetch(endpoints.currentlyPlaying, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  })

  if (!response.ok) {
    switch (response.status) {
      case 401: {
        throw new HttpError('Bad or expired token. Please re-authenticate the user.', {
          status: response.status,
          code: SPOTIFY_ERROR_CODE.UNAUTHORIZED
        })
      }

      case 403: {
        throw new HttpError('Bad OAuth request. Re-authenticating the user won\'t help here.', {
          status: response.status,
          code: SPOTIFY_ERROR_CODE.UNAUTHORIZED
        })
      }

      case 429: {
        throw new HttpError('The app has exceeded its rate limits.', {
          code: SPOTIFY_ERROR_CODE.RATE_LIMITED,
          status: response.status
        })
      }

      default: {
        throw new HttpError('There was an error on the server.', {
          code: SPOTIFY_ERROR_CODE.SERVER_ERROR,
          status: response.status
        })
      }
    }
  }

  if (response.status === 204) {
    return null
  }

  const data = await response.json() as CurrentlyPlaying

  if (data.currently_playing_type !== 'track') {
    return null
  }

  return data
}

/**
 * Fetches the recently played tracks from the Spotify API.
 *
 * @returns {Promise<RecentlyPlayed>} A promise that resolves to the recently played tracks.
 * @throws {Error} Throws an error if the request fails with a specific status code:
 * - 204: "Currently Not Playing" if there is no content.
 * - 401: "Unable to Fetch Song" if the token is bad or expired.
 * - 403: "Unable to Fetch Song" if the OAuth request is bad and re-authenticating won't help.
 * - 429: "Rate Limited" if the app has exceeded its rate limits.
 * - Default: "Server Error" if there is an error on the server.
 */
export async function getRecentlyPlayed({ limit }: { limit: number }): Promise<RecentlyPlayed> {
  const accessToken = await getAccessToken()

  const response = await fetch(`${endpoints.recentlyPlayed}?limit=${limit}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`
    }
  })

  if (!response.ok) {
    const errorResponse = await response.json() as { status: number, message: string }

    switch (response.status) {
      case 401: {
        throw new HttpError(errorResponse.message ?? 'Bad or expired token. Please re-authenticate the user.', {
          code: SPOTIFY_ERROR_CODE.UNAUTHORIZED,
          status: response.status
        })
      }

      case 403: {
        throw new HttpError(errorResponse.message ?? 'Bad OAuth request. Re-authenticating the user won\'t help here.', {
          code: SPOTIFY_ERROR_CODE.UNAUTHORIZED,
          status: response.status
        })
      }

      case 429: {
        throw new HttpError(errorResponse.message ?? 'The app has exceeded its rate limits.', {
          code: SPOTIFY_ERROR_CODE.RATE_LIMITED,
          status: response.status
        })
      }

      default: {
        throw new HttpError(errorResponse.message ?? 'There was an error on the server.', {
          code: SPOTIFY_ERROR_CODE.SERVER_ERROR,
          status: response.status
        })
      }
    }
  }

  return response.json() as Promise<RecentlyPlayed>
}

export function getTrackData(track: Track) {
  const { name, explicit, external_urls, preview_url, artists, album } = track

  return {
    name,
    explicit,
    url: external_urls.spotify,
    previewUrl: preview_url,
    artists: artists.map((artist) => ({ name: artist.name, url: artist.external_urls.spotify })),
    album: {
      name: album.name,
      cover: album.images[1],
      url: album.external_urls.spotify
    }
  }
}
