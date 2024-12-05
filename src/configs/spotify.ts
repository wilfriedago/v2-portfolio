import querystring from 'node:querystring'

const clientId = process.env['SPOTIFY_CLIENT_ID'] || ''
const clientSecret = process.env['SPOTIFY_CLIENT_SECRET'] || ''
const refreshToken = process.env['SPOTIFY_REFRESH_TOKEN'] || ''

const basic = btoa(`${clientId}:${clientSecret}`)

const endpoints = {
  token: 'https://accounts.spotify.com/api/token'
}

// Spotify-specific error codes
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
export async function getAccessToken(): Promise<{ access_token?: string }> {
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
