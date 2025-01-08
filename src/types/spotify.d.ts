/* eslint-disable no-unused-vars */
type PlayedTrack = {
  isPlaying: boolean
  name: string
  explicit: boolean
  url: string
  previewUrl: string
  artists: { name: string, url: string }[]
  album: {
    name: string
    cover: Image
    url: string
  }
  timePlayed?: string
  timeTotal?: string
}

type RecentlyPlayed = {
  cursors: Cursors
  href: string
  items: Item[]
  limit: number
  next: string
}

type Cursors = {
  after: string
  before: string
}

type Item = {
  context: Context
  played_at: Date
  track: Track
}

type Context = {
  external_urls: ExternalUrls
  href: string
  type: string
  uri: string
}

type ExternalUrls = {
  spotify: string
}

type Track = {
  name: string
  album: Album
  artists: Artist[]
  disc_number: number
  duration_ms: number
  explicit: boolean
  external_ids: ExternalIDS
  external_urls: ExternalUrls
  href: string
  id: string
  is_local: boolean
  popularity: number
  preview_url?: string
  track_number: number
  type: string
  uri: string
}

type Album = {
  name: string
  album_type: string
  artists: Artist[]
  external_urls: ExternalUrls
  href: string
  id: string
  images: Image[]
  release_date: Date
  release_date_precision: string
  total_tracks: number
  type: string
  uri: string
}

type Artist = {
  name: string
  external_urls: ExternalUrls
  href: string
  id: string
  type: string
  uri: string
}

type Image = {
  height: number
  url: string
  width: number
}

type ExternalIDS = {
  isrc: string
}

type CurrentlyPlaying = {
  actions: Actions
  context: Context
  currently_playing_type: string
  is_playing: boolean
  item: Track
  progress_ms: number
  timestamp: number
}

type Actions = {
  disallows: Disallows
}

type Disallows = {
  resuming: boolean
}
