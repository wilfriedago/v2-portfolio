/* eslint-disable no-unused-vars */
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

type Stats = { // TODO: Find a way to disable this rule for types and interfaces
  editors: Activity[]
  categories: Activity[]
  languages: Activity[]
  operating_systems: Activity[]
}
