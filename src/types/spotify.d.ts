/* eslint-disable no-unused-vars */
interface PlayedTrack {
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

interface RecentlyPlayed {
  cursors: Cursors
  href: string
  items: Item[]
  limit: number
  next: string
}

interface Cursors {
  after: string
  before: string
}

interface Item {
  context: Context
  played_at: Date
  track: Track
}

interface Context {
  external_urls: ExternalUrls
  href: string
  type: string
  uri: string
}

interface ExternalUrls {
  spotify: string
}

interface Track {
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

interface Album {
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

interface Artist {
  name: string
  external_urls: ExternalUrls
  href: string
  id: string
  type: string
  uri: string
}

interface Image {
  height: number
  url: string
  width: number
}

interface ExternalIDS {
  isrc: string
}

interface CurrentlyPlaying {
  actions: Actions
  context: Context
  currently_playing_type: string
  is_playing: boolean
  item: Track
  progress_ms: number
  timestamp: number
}

interface Actions {
  disallows: Disallows
}

interface Disallows {
  resuming: boolean
}
