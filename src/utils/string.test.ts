import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { capitalizeSlug, generateOgToken, parseAuthor } from './string'

describe('parseAuthor', () => {
  it('should correctly parse a valid author string', () => {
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

  it('should throw an error for an invalid author string format', () => {
    const input = 'John Doe | johndoe.com | /avatar.png | \'No email or valid format.\''

    expect(() => parseAuthor(input)).toThrow(
      'Invalid author string format. Expected format: "Full Name <Email> | Website URL | Avatar URL | \'Contribution\'". Received: "John Doe | johndoe.com | /avatar.png | \'No email or valid format.\'"'
    )
  })

  it('should handle missing optional fields (email, website, avatarUrl)', ({ expect, skip }) => {
    // TODO: Implement this test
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

describe('capitalizeSlug', () => {
  it('should capitalize each word in the slug and replace dashes/underscores with spaces', () => {
    const slug = 'this-is_a-test_slug'
    const result = capitalizeSlug(slug)
    expect(result).toBe('This Is A Test Slug')
  })

  it('should handle a single word without modifications', () => {
    const slug = 'slug'
    const result = capitalizeSlug(slug)
    expect(result).toBe('Slug')
  })

  it('should return an empty string when passed an empty string', () => {
    const slug = ''
    const result = capitalizeSlug(slug)
    expect(result).toBe('')
  })
})

describe('generateOgToken', () => {
  // Mocking environment variable for HMAC generation
  const originalEnv = process.env

  beforeAll(() => {
    process.env['OG_SIGN_SECRET'] = 'test_secret_key'
  })

  afterAll(() => {
    process.env = originalEnv
  })

  it('should generate a token for a given ID', async () => {
    const id = 'test-id'
    const token = await generateOgToken(id)
    expect(token).toMatch(/^[a-f0-9]{32}:[a-f0-9]{128}$/) // Check the format of the token
  })

  it('should generate different tokens for different IDs', async () => {
    const id1 = 'test-id-1'
    const id2 = 'test-id-2'
    const token1 = await generateOgToken(id1)
    const token2 = await generateOgToken(id2)
    expect(token1).not.toEqual(token2)
  })

  it('should generate different tokens for the same ID', async () => {
    const id = 'test-id'
    const token1 = await generateOgToken(id)
    const token2 = await generateOgToken(id)
    expect(token1).not.toEqual(token2)
  })
})
