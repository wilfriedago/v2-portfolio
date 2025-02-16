import { pbkdf2Sync, randomBytes } from 'node:crypto'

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
