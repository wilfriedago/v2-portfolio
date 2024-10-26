import { wakatimeConfig } from '@/configs/wakatime'

type Activity = {
  name: string
  total_seconds: number
  percent: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
}

type Stats = {
  id: string
  user_id: string
  range: string
  timeout: number
  writes_only: boolean
  holidays: number
  status: string
  editors: Activity[]
  categories: Activity[]
  daily_average_including_other_language: number
  days_minus_holidays: number
  is_already_updating: boolean
  total_seconds: number
  is_up_to_date: boolean
  days_including_holidays: number
  total_seconds_including_other_language: number
  languages: Activity[]
  is_stuck: boolean
  human_readable_daily_average: string
  human_readable_total: string
  percent_calculated: number
  human_readable_daily_average_including_other_language: string
  human_readable_total_including_other_language: string
  is_up_to_date_pending_future: boolean
  daily_average: number
  operating_systems: Activity[]
  is_cached: boolean
  username: string
  is_including_today: boolean
  human_readable_range: string
  is_coding_activity_visible: boolean
  is_other_usage_visible: boolean
}

const { baseUrl, apiKey } = wakatimeConfig

export async function getStats() {
  const response = await fetch(`${baseUrl}/users/current/stats`, {
    cache: 'default',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${btoa(apiKey)}`
    }
  })

  if (!response.ok) {
    throw new Error('Failed to fetch stats')
  }

  const { data } = await response.json() as { data: Stats }

  return data
}
