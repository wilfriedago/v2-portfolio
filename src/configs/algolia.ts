import process from 'node:process'

export const algoliaConfig = {
  // Public API key: it is safe to commit it
  apiKey: process.env['NEXT_PUBLIC_ALGOLIA_SEARCH_KEY'],
  // The application ID provided by Algolia
  appId: process.env['NEXT_PUBLIC_ALGOLIA_APP_ID'],
  indexName: 'docsearch'
}
