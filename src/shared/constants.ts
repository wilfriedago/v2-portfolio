/** Site metadata */
export const SITE_METADATA = {
  title: "Wilfried AGO Portfolio",
  description: "My personal portfolio website",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  lang: "en-US",
  locale: "en_US",
  author: {
    name: "Wilfried AGO",
    email: "me@wilfriedago.dev",
    handle: "@wilfriedago",
    description: "Full-stack Software Engineer based in Cotonou, Benin. I love building software solutions that solve real-world problems."
  }
} as const

/** Navigation links */
export const PAGES = {
  HOME: "/",
  ABOUT: "/about",
  BLOG: "/blog",
  CONTACT: "/contact",
  COLOPHON: "/colophon",
  PROJECTS: "/projects",
  USES: "/uses"
} as const

export const ROUTES = {
  RSS: "/api/rss",
  OG: "/api/og"
} as const

/** Social media links */
export const LINKS = {
  GITHUB: "https://github.com/wilfriedago",
  LINKEDIN: "https://www.linkedin.com/in/wilfriedago",
  X: "https://x.com/wilfriedago_",
  INSTAGRAM: "https://www.instagram.com/wilfriedago_/",
  EMAIL: `mailto:${SITE_METADATA.author.email}`
} as const
