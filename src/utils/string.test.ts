import process from 'node:process'

import bcrypt from 'bcrypt'
import { afterAll, beforeAll, describe, it, vi } from 'vitest'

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
  // Mocking environment variable for HMAC generation
  const originalEnv = process.env

  const saltRounds = 10

  beforeAll(() => {
    process.env['OG_SIGN_SECRET'] = 'test_secret_key'
  })

  afterAll(() => {
    process.env = originalEnv
  })

  it('should generate a hashed token from the given id', async ({ expect }) => {
    vi.spyOn(bcrypt, 'hash').mockImplementation(() => Promise.resolve('hashedIdMock'))

    const id = 'testId'
    const result = await generateOgToken(id)

    // Assert bcrypt.hash is called with the correct arguments
    expect(bcrypt.hash).toHaveBeenCalledWith(id, saltRounds)

    // Assert the returned value is the mocked hash
    expect(result).toBe('hashedIdMock')
  })

  it('should generate different hashes for different ids', async ({ expect }) => {
    vi.spyOn(bcrypt, 'hash')
      .mockImplementationOnce(() => Promise.resolve('hashedId1'))
      .mockImplementationOnce(() => Promise.resolve('hashedId2'))

    const result1 = await generateOgToken('testId1')
    const result2 = await generateOgToken('testId2')

    // Assert bcrypt.hash is called with the correct ids
    expect(bcrypt.hash).toHaveBeenCalledWith('testId1', saltRounds)
    expect(bcrypt.hash).toHaveBeenCalledWith('testId2', saltRounds)

    // Assert the returned values are different
    expect(result1).toBe('hashedId1')
    expect(result2).toBe('hashedId2')
  })

  it('should handle errors thrown during hashing', async ({ expect }) => {
    vi.spyOn(bcrypt, 'hash').mockRejectedValue(new Error('Hashing failed'))

    const id = 'testId'

    await expect(generateOgToken(id)).rejects.toThrow('Hashing failed')

    // Assert bcrypt.hash was still called
    expect(bcrypt.hash).toHaveBeenCalledWith(id, saltRounds)
  })

  it('should use the correct salt rounds', async ({ expect }) => {
    vi.spyOn(bcrypt, 'hash').mockImplementation(() => Promise.resolve(''))

    const id = 'testId'
    await generateOgToken(id)

    // Assert bcrypt.hash uses the correct salt rounds
    expect(bcrypt.hash).toHaveBeenCalledWith(id, saltRounds)
  })
})
