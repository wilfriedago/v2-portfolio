import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { capitalizeSlug, generateOgToken, parseAuthor, slugify } from './string'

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

describe('slugify', () => {
  it('should throw an error when passed undefined', () => {
    expect(() => slugify(undefined)).toThrowError(TypeError)
  })

  it('should return an empty string when passed an empty string', () => {
    expect(slugify('')).toBe('')
  })

  it('should lowercase and replace spaces with dashes', () => {
    const input = 'Hello World'
    const expected = 'hello-world'
    expect(slugify(input)).toBe(expected)
  })

  it('should remove dots and all non-alphanumeric characters except dashes', () => {
    const input = 'My.Title! With$Special#Chars'
    const expected = 'mytitle-withspecialchars'
    expect(slugify(input)).toBe(expected)
  })

  it('should replace multiple spaces with a single dash', () => {
    const input = 'Multiple   Spaces Here'
    const expected = 'multiple-spaces-here'
    expect(slugify(input)).toBe(expected)
  })

  it('should handle already slugified text', () => {
    const input = 'already-slugified-text'
    expect(slugify(input)).toBe(input)
  })

  it('should trim leading and trailing dashes', () => {
    const input = '-starting and ending-'
    const expected = 'starting-and-ending'
    expect(slugify(input)).toBe(expected)
  })
})
