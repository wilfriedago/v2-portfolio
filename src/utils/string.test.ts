import { afterAll, beforeAll, describe, it } from 'vitest'

import { capitalizeSlug, generateOgToken, parseAuthor } from './string'

describe('parseAuthor', () => {
  it('should correctly parse a valid author string', ({ expect }) => {
    const input = 'John Doe <john.doe@example.com> | https://johndoe.com | https://johndoe.com/avatar.png | \'Wrote the initial draft of the article and provided research.\''

    const result = parseAuthor(input)

    expect(result).toEqual({
      name: 'John Doe',
      email: 'john.doe@example.com',
      website: 'https://johndoe.com',
      avatarUrl: 'https://johndoe.com/avatar.png',
      contribution: 'Wrote the initial draft of the article and provided research.'
    })
  })

  it('should throw an error for an invalid author string format', ({ expect }) => {
    const input = 'John Doe | johndoe.com | /avatar.png | \'No email or valid format.\''

    expect(() => parseAuthor(input)).toThrow(
      'Invalid author string format. Expected format: "Full Name <Email> | Website URL | Avatar URL | \'Contribution\'". Received: "John Doe | johndoe.com | /avatar.png | \'No email or valid format.\'"'
    )
  })

  it('should handle missing optional fields (email, website, avatarUrl)', ({ expect, skip }) => {
    // TODO: Implement test
    skip()

    const input = 'Jane Smith <> | | | \'Provided research and final edits.\''

    const result = parseAuthor(input)

    expect(result).toEqual({
      name: 'Jane Smith',
      email: '',
      website: '',
      avatarUrl: '',
      contribution: 'Provided research and final edits.'
    })
  })
})

// Mocking environment variable for HMAC generation
const originalEnv = process.env

beforeAll(() => {
  process.env['OG_SIGN_SECRET'] = 'test_secret_key'
})

afterAll(() => {
  process.env = originalEnv
})

describe('capitalizeSlug', () => {
  it('should capitalize each word in the slug and replace dashes/underscores with spaces', ({ expect }) => {
    const slug = 'this-is_a-test_slug'
    const result = capitalizeSlug(slug)
    expect(result).toBe('This Is A Test Slug')
  })

  it('should handle a single word without modifications', ({ expect }) => {
    const slug = 'slug'
    const result = capitalizeSlug(slug)
    expect(result).toBe('Slug')
  })

  it('should return an empty string when passed an empty string', ({ expect }) => {
    const slug = ''
    const result = capitalizeSlug(slug)
    expect(result).toBe('')
  })
})

describe('generateOgToken', () => {
  it('should generate a valid HMAC token', ({ expect }) => {
    const id = '12345'
    const result = generateOgToken(id)
    // Expected output will depend on your secret, but for testing purposes, match the length
    expect(result).toMatch(/^[\da-f]{64}$/) // Sha256 hash is 64 chars
  })

  it('should throw an error if OG_SIGN_SECRET is missing', ({ expect }) => {
    delete process.env['OG_SIGN_SECRET']
    expect(() => generateOgToken('123')).toThrowError()
  })
})
