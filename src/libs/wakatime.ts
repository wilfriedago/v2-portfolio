import { btoa } from '@/utils/string'

const baseUrl = 'https://api.wakatime.com/api/v1'
const apiKey = process.env['WAKATIME_API_KEY'] || ''

export async function getStats(): Promise<Stats> {
  const response = await fetch(`${baseUrl}/users/current/stats`, {
    cache: 'default',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${btoa(apiKey)}`
    }
  })

  const { data } = await response.json() as { data: Stats }

  return data
}
