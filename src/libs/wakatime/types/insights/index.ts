import type { InsightsBestDayResponse } from './best-day'
import type { InsightsCategoriesResponse } from './categories'
import type { InsightsDailyAverageResponse } from './daily-average'
import type { InsightsDaysResponse } from './days'
import type { InsightsEditorsResponse } from './editors'
import type { InsightsLanguagesResponse } from './languages'
import type { InsightsMachinesResponse } from './machines'
import type { InsightsOperatingSystemsResponse } from './operating-systems'
import type { InsightsProjectsResponse } from './projects'
import type { InsightsWeekdaysResponse } from './weekdays'

export * from './best-day'
export * from './categories'
export * from './daily-average'
export * from './days'
export * from './editors'
export * from './languages'
export * from './machines'
export * from './operating-systems'
export * from './projects'
export * from './weekdays'

export type InsightsType =
  | InsightsBestDayResponse
  | InsightsCategoriesResponse
  | InsightsDailyAverageResponse
  | InsightsDaysResponse
  | InsightsEditorsResponse
  | InsightsLanguagesResponse
  | InsightsMachinesResponse
  | InsightsOperatingSystemsResponse
  | InsightsProjectsResponse
  | InsightsWeekdaysResponse
