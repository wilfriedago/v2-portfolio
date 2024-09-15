import { defineConfig } from 'unlighthouse'

export default defineConfig({
  site: 'https://localhost:3000/',
  scanner: {
    // use desktop to scan
    device: 'desktop',
    // exclude specific routes
    exclude: ['/.*?pdf', '.*/amp', 'en-*'],
    // run lighthouse for each URL 3 times
    samples: 3,
    skipJavascript: false,
    // enable the throttling mode
    throttle: true
  }
})
