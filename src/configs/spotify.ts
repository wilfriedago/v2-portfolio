export const baseUrl = 'https://api.spotify.com/v1'

export const endpoints = {
  token: 'https://accounts.spotify.com/api/token',
  currentlyPlaying: `${baseUrl}/me/player/currently-playing`,
  recentlyPlayed: `${baseUrl}/me/player/recently-played?limit=1`
}

// Spotify-specific error codes
export const SPOTIFY_ERROR_CODE = {
  NOT_PLAYING: 'Currently Not Playing',
  UNABLE_TO_FETCH: 'Unable to Fetch Song',
  RATE_LIMITED: 'Rate Limited',
  SERVER_ERROR: 'Server Error'
}
