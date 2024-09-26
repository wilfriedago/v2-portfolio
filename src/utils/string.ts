import { createHmac } from 'node:crypto'

/** Represents an author of an article. */
type Author = {
  /** The full name of the author. */
  name: string
  /** The author's email address (optional). */
  email?: string
  /** The author's personal or professional website URL (optional). */
  website?: string
  /** The URL to the author's avatar image (optional). */
  avatarUrl?: string
  /** A description of the author's contribution to the article (optional). */
  contribution?: string
}

/**
 * Parses a string to extract author details including full name, email, website URL, avatar URL, and contribution.
 *
 * The input string should follow the format:
 * `Full Name <Email> | Website URL | Avatar URL | 'Contribution'`
 *
 * Example input:
 * ```plaintext
 * John Doe <john.doe@example.com> | https://johndoe.com | https://johndoe.com/avatar.png | 'Wrote the initial draft of the article and provided research.'
 * ```
 *
 * Example output:
 * ```json
 * {
 *   "name": "John Doe",
 *   "email": "john.doe@example.com",
 *   "website": "https://johndoe.com",
 *   "avatarUrl": "https://johndoe.com/avatar.png",
 *   "contribution": "Wrote the initial draft of the article and provided research."
 * }
 * ```
 *
 * @param {string} input - The input string in the format `Full Name <Email> | Website URL | Avatar URL | 'Contribution'`.
 * @returns {Author} An object containing the parsed author details:
 * - `name` {string}: The full name of the author.
 * - `email` {string}: The email address of the author.
 * - `website` {string}: The website URL of the author.
 * - `avatarUrl` {string}: The URL to the author's avatar image.
 * - `contribution` {string}: The description or contribution of the author.
 * @throws {Error} Throws an error with detailed context if the input string does not match the expected format.
 */
export function parseAuthor(input: string): Author {
  const regex = /^(.*?)\s<(.+?)>\s\|\s(https?:\/\/\S+)\s\|\s(https?:\/\/\S+)\s\|\s'(.+)'$/

  const match = input.match(regex)

  if (!match || !match[1] || match.length !== 6) {
    throw new Error(`Invalid author string format. Expected format: "Full Name <Email> | Website URL | Avatar URL | 'Contribution'". Received: "${input}"`)
  }

  return {
    name: match[1],
    email: match[2],
    website: match[3],
    avatarUrl: match[4],
    contribution: match[5]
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
