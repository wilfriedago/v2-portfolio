export function getPushCommitCount(payload: unknown): number | undefined {
  if (typeof payload !== 'object' || payload === null || !('commits' in payload)) {
    return undefined
  }

  return Array.isArray(payload.commits) ? payload.commits.length : undefined
}
