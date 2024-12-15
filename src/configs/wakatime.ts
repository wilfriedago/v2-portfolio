export const wakatimeConfig = {
  // The base URL for the WakaTime API
  baseUrl: 'https://api.wakatime.com/api/v1',
  // The API key for the WakaTime API
  apiKey: process.env['WAKATIME_API_KEY'] ?? ''
}
