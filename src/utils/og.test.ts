import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { generateOgToken } from './og'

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
