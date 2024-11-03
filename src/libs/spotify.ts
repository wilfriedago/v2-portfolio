import querystring from 'node:querystring'

import { btoa } from '@/utils/string'

const clientId = process.env['SPOTIFY_CLIENT_ID'] || ''
const clientSecret = process.env['SPOTIFY_CLIENT_SECRET'] || ''
const refreshToken = process.env['SPOTIFY_REFRESH_TOKEN'] || ''

const basic = btoa(`${clientId}:${clientSecret}`)

const baseUrl = 'https://api.spotify.com/v1'

const endpoints = {
  token: 'https://accounts.spotify.com/api/token',
  currentlyPlaying: `${baseUrl}/me/player/currently-playing`,
  recentlyPlayed: `${baseUrl}/me/player/recently-played?limit=1`
}

// TODO: Make this global to avoid duplication
export const SPOTIFY_ERROR_CODE = {
  NOT_PLAYING: 'Currently Not Playing',
  UNABLE_TO_FETCH: 'Unable to Fetch Song',
  RATE_LIMITED: 'Rate Limited',
  SERVER_ERROR: 'Server Error'
}

/**
 * Fetches a new access token from the Spotify API using a refresh token.
 *
 * @returns {Promise<{ access_token?: string }>} A promise that resolves to an object containing the access token.
 *
 * @throws {Error} If the fetch request fails or the response is not in the expected format.
 */
async function getAccessToken(): Promise<{ access_token?: string }> {
  const response = await fetch(endpoints.token, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: querystring.stringify({
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    }),
    next: {
      revalidate: 0
    }
  })

  return response.json() as Promise<{ access_token?: string }>
}

/**
 * Fetches the currently playing track from Spotify.
 *
 * @returns {Promise<NowPlaying>} A promise that resolves to the currently playing track.
 * @throws {Error} Throws an error with a specific message and cause based on the response status:
 * - 204: "Currently Not Playing" if there is no content.
 * - 401: "Unable to Fetch Song" if the token is bad or expired.
 * - 403: "Unable to Fetch Song" if the OAuth request is bad and re-authenticating won't help.
 * - 429: "Rate Limited" if the app has exceeded its rate limits.
 * - Default: "Server Error" if there was an error on the server.
 */
export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying> {
  const { access_token } = await getAccessToken()

  const response = await fetch(endpoints.currentlyPlaying, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${access_token}`
    }
  })

  if (!response.ok) {
    switch (response.status) {
      case 401: {
        throw new Error(SPOTIFY_ERROR_CODE.UNABLE_TO_FETCH, {
          cause: 'Bad or expired token. Please re-authenticate the user.'
        })
      }

      case 403: {
        throw new Error(SPOTIFY_ERROR_CODE.UNABLE_TO_FETCH, {
          cause: 'Bad OAuth request. Re-authenticating the user won\'t help here.'
        })
      }

      case 429: {
        throw new Error(SPOTIFY_ERROR_CODE.RATE_LIMITED, {
          cause: 'The app has exceeded its rate limits.'
        })
      }

      default: {
        throw new Error(SPOTIFY_ERROR_CODE.SERVER_ERROR, {
          cause: 'There was an error on the server.'
        })
      }
    }
  }

  if (response.status === 204) {
    throw new Error(SPOTIFY_ERROR_CODE.NOT_PLAYING, {
      cause: 'Currently not playing any track.'
    })
  }

  return response.json() as Promise<CurrentlyPlaying>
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
export async function getRecentlyPlayed(): Promise<RecentlyPlayed> {
  const { access_token } = await getAccessToken()

  const response = await fetch(endpoints.recentlyPlayed, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${access_token}`
    }
  })

  if (!response.ok) {
    const errorResponse = await response.json() as { status: number, message: string }

    switch (response.status) {
      case 401: {
        throw new Error('Unable to Fetch Song', {
          cause: errorResponse.message || 'Bad or expired token. Please re-authenticate the user.'
        })
      }

      case 403: {
        throw new Error('Unable to Fetch Song', {
          cause: errorResponse.message || 'Bad OAuth request. Re-authenticating the user won\'t help here.'
        })
      }

      case 429: {
        throw new Error('Rate Limited', {
          cause: errorResponse.message || 'The app has exceeded its rate limits.'
        })
      }

      default: {
        throw new Error('Server Error', {
          cause: errorResponse.message || 'There was an error on the server.'
        })
      }
    }
  }

  return response.json() as Promise<RecentlyPlayed>
}
