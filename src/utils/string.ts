import { createHmac } from 'node:crypto'

type Author = {
  name: string
  avatarUrl?: string
  contribution?: string
  url?: string
}

// Example input: "[John Doe](https://example.com) - https://example.com/avatar.png - description"

export function parseAuthor(input: string): Author {
  // eslint-disable-next-line unicorn/better-regex
  const regex = /^(.*?)\s<(.+?)>\s\[(.+?)\]\((.+?)\)$/ // Regular expression to match the input string

  const match = input.match(regex)

  if (!match) throw new Error('Invalid author string')

  return {
    name: match[1] ?? '',
    avatarUrl: match[2],
    contribution: match[3],
    url: match[4]
  }
}

export function capitalizeSlug(slug: string) {
  // Replace "-" and "_" with spaces
  const stringWithSpaces = slug.replaceAll(/[_-]/g, ' ')

  // Split the string into an array of words
  const words = stringWithSpaces.split(' ')

  // Capitalize the first letter of each word
  const capitalizedWords = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))

  // Join the capitalized words back into a string
  return capitalizedWords.join(' ')
}

export function generateOgToken(id: string) {
  const hmac = createHmac('sha256', process.env['OG_SIGN_SECRET']!)
  hmac.update(JSON.stringify({ id }))
  return hmac.digest('hex')
}
