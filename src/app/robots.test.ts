import { describe, expect, it } from 'vitest'

import { METADATA } from '@/constants'
import { getURL } from '@/utils/url'

import robots from './robots'

describe('robots', () => {
  it('should return correct host and sitemap', () => {
    const result = robots()
    expect(result.host).toBe(METADATA.baseUrl)
    expect(result.sitemap).toBe(getURL('sitemap.xml'))
  })
})
