import { describe, expect, it } from 'vitest'

import { METADATA } from '~/constants'
import { getURL } from '~/utils/url'

import robots from './robots'

describe('robots', () => {
  it('should return correct host and sitemap', async () => {
    const result = await robots()

    expect(result.host).toBe(METADATA.baseUrl.href)
    expect(result.sitemap).toBe(getURL('sitemap.xml'))
  })

  it('should return a valid sitemap URL', async () => {
    const result = await robots()

    expect(result.sitemap).toContain('sitemap.xml')
  })

  it('should return a valid host URL', async () => {
    const result = await robots()

    expect(result.host).toBeTruthy()
    expect(result.host).toMatch(/^https?:\/\//)
  })
})
