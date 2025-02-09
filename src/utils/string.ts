import { pbkdf2Sync, randomBytes } from 'node:crypto'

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
 * @returns {Author} An object containing the parsed author details.
 * @throws {Error} Throws an error with detailed context if the input string does not match the expected format.
 */
export const parseAuthor = (input: string): Author => {
  // Define the regex pattern to match the expected format
  const pattern = /^([^<]+)\s<([^>]*)>\s\|\s([^|]*)\s\|\s([^|]*)\s\|\s'([^']*)'$/

  // Attempt to match the input string against the pattern
  const match = input.match(pattern)

  if (!match) {
    // If no match is found, throw an error with context
    throw new Error(
      `Invalid author string format. Expected format: "Full Name <Email> | Website URL | Avatar URL | 'Contribution'". Received: "${input}"`
    )
  }

  // Destructure the matched groups into respective fields
  const [, name, email, website, avatarUrl, contribution] = match

  if (!name) {
    // If the name is missing, throw an error
    throw new Error(`Author name is required. Received: "${input}"`)
  }

  // Return an object with the parsed values
  return {
    name: name.trim(),
    email: email?.trim(),
    website: website?.trim(),
    avatarUrl: avatarUrl?.trim(),
    contribution: contribution?.trim()
  }
}

export const capitalizeSlug = (slug: string) => {
  // Replace "-" and "_" with spaces
  const stringWithSpaces = slug.replaceAll(/[_-]/g, ' ')

  // Split the string into an array of words
  const words = stringWithSpaces.split(' ')

  // Capitalize the first letter of each word
  const capitalizedWords = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))

  // Join the capitalized words back into a string
  return capitalizedWords.join(' ')
}

/**
 * Generates a secure token for the given ID.
 * @param {string} id - The ID to hash.
 * @returns {Promise<string>} - The hashed token.
 */
export async function generateOgToken(id: string): Promise<string> {
  const salt = randomBytes(16).toString('hex') // Generate a random salt
  const iterations = 10000 // Number of iterations for the hash function
  const keyLength = 64 // Length of the generated hash
  const digest = 'sha512' // Hashing algorithm

  // Generate the hash using pbkdf2Sync
  const hashedId = pbkdf2Sync(id, salt, iterations, keyLength, digest).toString('hex')

  return `${salt}:${hashedId}` // Return the salt and hashed ID
}

export function slugify(string?: string): string {
  if (typeof string !== 'string') {
    throw new TypeError('slugify: string argument expected')
  }

  return string
    .trim() // Remove leading and trailing whitespace
    .toLowerCase() // Convert the string to lowercase
    .replace(/\./g, '') // Remove dots
    .replace(/\s+/g, '-') // Replace spaces with dashes
    .replace(/[^A-Z0-9\-]/gi, '') // Remove all non-alphanumeric characters except dashes
    .replace(/-+/g, '-') // Replace consecutive dashes with a single dash
    // eslint-disable-next-line sonarjs/anchor-precedence
    .replace(/^-|-$/g, '') // Remove leading and trailing dashes
}
