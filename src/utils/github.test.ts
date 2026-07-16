import { describe, expect, it } from 'vitest'

import { getPushCommitCount } from './github'

describe('getPushCommitCount', () => {
  it('returns the number of commits from legacy GitHub push events', () => {
    expect(getPushCommitCount({ commits: [{ sha: 'one' }, { sha: 'two' }] })).toBe(2)
  })

  it('handles current GitHub push events that omit commits', () => {
    expect(getPushCommitCount({ before: 'old', head: 'new' })).toBeUndefined()
  })

  it('handles malformed event payloads', () => {
    expect(getPushCommitCount(null)).toBeUndefined()
    expect(getPushCommitCount({ commits: 'not-an-array' })).toBeUndefined()
  })
})
