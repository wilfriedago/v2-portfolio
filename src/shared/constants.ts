// Description: Constants used throughout the application.

export const MAX_POSTS_PER_PAGE = 5;

// Site metadata
export const SITE_METADATA = {
  title: "Next.js Starter Blog",
  description: "A blog created with Next.js and Tailwind.css",
  author: {
    name: "Wilfried AGO",
    email: "me@wilfriedago.dev",
    summary: "who loves building useful things.",
    url: "https://wilfriedago.dev",
    twitter: "@wilfriedago_", // Twitter username
    avatar: "/static/images/avatar.jpg"
  },
  language: "en-us",
  theme: "system", // system, dark or light
  siteUrl: "https://wilfriedago.vercel.app",
  aboutUrl: "https://wilfriedago.vercel.app/about",
  blogUrl: "https://wilfriedago.vercel.app/blog",
  siteRepo: "https://github.com/wilfriedago/portfolio",
  siteLogo: "/static/images/logo.png",
  socialBanner: "/static/images/twitter-card.png",
  locale: "en_US",
  analytics: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // supports Plausible, Simple Analytics, Umami, Posthog or Google Analytics.
    umamiAnalytics: {
      // We use an env variable for this site to avoid other users cloning our analytics ID
      umamiWebsiteId: process.env.NEXT_UMAMI_ID // e.g. 123e4567-e89b-12d3-a456-426614174000
      // You may also need to overwrite the script if you're storing data in the US - ex:
      // src: 'https://us.umami.is/script.js'
      // Remember to add 'us.umami.is' in `next.config.js` as a permitted domain for the CSP
    }
    // plausibleAnalytics: {
    //   plausibleDataDomain: '', // e.g. tailwind-nextjs-starter-blog.vercel.app
    // },
    // simpleAnalytics: {},
    // posthogAnalytics: {
    //   posthogProjectApiKey: '', // e.g. 123e4567-e89b-12d3-a456-426614174000
    // },
    // googleAnalytics: {
    //   googleAnalyticsId: '', // e.g. G-XXXXXXX
    // },
  },
  newsletter: {
    // supports mailchimp, buttondown, convertkit, klaviyo, revue, emailoctopus
    // Please add your .env file and modify it according to your selection
    provider: "buttondown"
  },
  comments: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // Select a provider and use the environment variables associated to it
    // https://vercel.com/docs/environment-variables
    provider: "giscus", // supported providers: giscus, utterances, disqus
    giscusConfig: {
      // Visit the link below, and follow the steps in the 'configuration' section
      // https://giscus.app/
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: "pathname", // supported options: pathname, url, title
      reactions: "1", // Emoji reactions: 1 = enable / 0 = disable
      // Send discussion metadata periodically to the parent window: 1 = enable / 0 = disable
      metadata: "0",
      // theme example: light, dark, dark_dimmed, dark_high_contrast
      // transparent_dark, preferred_color_scheme, custom
      theme: "light",
      // theme when dark mode
      darkTheme: "transparent_dark",
      // If the theme option above is set to 'custom`
      // please provide a link below to your custom theme css file.
      // example: https://giscus.app/themes/custom_example.css
      themeURL: "",
      // This corresponds to the `data-lang="en"` in giscus's configurations
      lang: "en"
    }
  },
  search: {
    provider: "algolia",
    algoliaConfig: {
      // The application ID provided by Algolia
      appId: process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
      // Public API key: it is safe to commit it
      apiKey: process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY,
      indexName: "docsearch"
    }
  }
} as const;

// Navigation links
export const PAGES = {
  HOME: "/",
  ABOUT: "/about",
  BLOG: "/blog",
  CONTACT: "/contact",
  COLOPHON: "/colophon",
  PROJECTS: "/projects",
  USES: "/uses"
} as const;

// Social media links
export const LINKS = {
  GITHUB: "https://github.com/wilfriedago",
  LINKEDIN: "https://www.linkedin.com/in/wilfriedago",
  XTWITTER: "https://x.com/wilfriedago_",
  INSTAGRAM: "https://www.instagram.com/wilfriedago_/",
  WEBSITE: "https://wilfriedago.dev",
  EMAIL: `mailto:${SITE_METADATA.author.email}`
} as const;

// The number of posts per page
export const POSTS_PER_PAGE = 5;
