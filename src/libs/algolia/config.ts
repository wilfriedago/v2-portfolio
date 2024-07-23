export const algoliaConfig = {
  indexName: "docsearch",
  // The application ID provided by Algolia
  appId: process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
  // Public API key: it is safe to commit it
  apiKey: process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
}
