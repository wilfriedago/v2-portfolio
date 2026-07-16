import { describe, expect, it } from 'vitest'

import { HttpError } from './http-error'

describe('http error', () => {
  it('creates a runtime error with status and code metadata', () => {
    const error = new HttpError('Rate limited', { code: 'RATE_LIMITED', status: 429 })

    expect(error).toBeInstanceOf(Error)
    expect(error).toBeInstanceOf(HttpError)
    expect(error.name).toBe('HttpError')
    expect(error.message).toBe('Rate limited')
    expect(error.code).toBe('RATE_LIMITED')
    expect(error.status).toBe(429)
  })
})
