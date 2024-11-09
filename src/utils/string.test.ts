import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { btoa, capitalizeSlug, generateOgToken, getDuration, parseAuthor } from './string'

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

  it('should handle missing optional fields (email, website, avatarUrl)', () => {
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

  describe('btoa', () => {
    it('should correctly encode a string to Base64', () => {
      const input = 'Hello, World!'
      const result = btoa(input)
      expect(result).toBe('SGVsbG8sIFdvcmxkIQ==')
    })

    it('should handle an empty string', () => {
      const input = ''
      const result = btoa(input)
      expect(result).toBe('')
    })

    it('should correctly encode a string with special characters', () => {
      const input = 'Special chars: !@#$%^&*()_+'
      const result = btoa(input)
      expect(result).toBe('U3BlY2lhbCBjaGFyczogIUAjJCVeJiooKV8r')
    })

    it('should correctly encode a string with unicode characters', () => {
      const input = 'こんにちは'
      const result = btoa(input)
      expect(result).toBe('44GT44KT44Gr44Gh44Gv')
    })

    describe('getDuration', () => {
      it('should return "0:00" when duration is undefined', () => {
        const result = getDuration()
        expect(result).toBe('0:00')
      })

      it('should correctly format duration less than a minute', () => {
        const result = getDuration(45_000) // 45 seconds
        expect(result).toBe('0:45')
      })

      it('should correctly format duration of exactly one minute', () => {
        const result = getDuration(60_000) // 1 minute
        expect(result).toBe('1:00')
      })

      it('should correctly format duration of multiple minutes', () => {
        const result = getDuration(125_000) // 2 minutes and 5 seconds
        expect(result).toBe('2:05')
      })

      it('should correctly format duration with seconds less than 10', () => {
        const result = getDuration(61_000) // 1 minute and 1 second
        expect(result).toBe('1:01')
      })

      it('should correctly format duration with seconds exactly 10', () => {
        const result = getDuration(70_000) // 1 minute and 10 seconds
        expect(result).toBe('1:10')
      })

      it('should correctly format duration with seconds more than 10', () => {
        const result = getDuration(75_000) // 1 minute and 15 seconds
        expect(result).toBe('1:15')
      })
    })
  })
})
