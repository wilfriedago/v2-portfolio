type Language = {
  name: string
  total_seconds: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type GrandTotal = {
  hours: number
  minutes: number
  total_seconds: number
  digital: string
  decimal: string
  text: string
}

type Editor = {
  name: string
  total_seconds: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type OperatingSystem = {
  name: string
  total_seconds: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type Category = {
  name: string
  total_seconds: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type Dependency = {
  name: string
  total_seconds: number
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type Machine = {
  name: string
  total_seconds: number
  machine_name_id: string
  digital: string
  decimal: string
  text: string
  hours: number
  minutes: number
  seconds: number
  percent: number
}

type DailyAverage = {
  holidays: number
  days_minus_holidays: number
  days_including_holidays: number
  seconds: number
  seconds_including_other_language: number
  text: string
  text_including_other_language: string
}

export type SummariesResponse = {
  data: {
    languages: Language[]
    grand_total: GrandTotal
    editors: Editor[]
    operating_systems: OperatingSystem[]
    categories: Category[]
    dependencies: Dependency[]
    machines: Machine[]
  }[]
  start: string
  end: string
  cumulative_total: {
    seconds: number
    text: string
    digital: string
    decimal: string
  }
  daily_average: DailyAverage
}
