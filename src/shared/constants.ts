import { GithubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/icons"

/** Site metadata */
export const SITE_METADATA = {
  title: "Wilfried AGO Portfolio",
  description: "My personal portfolio website",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wilfriedago.dev",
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
  FEED: "/blog/feed",
  OG: "/og"
} as const

/** Social media links */
export const SOCIAL_LINKS = [
  {
    title: "Check out my GitHub profile",
    icon: GithubIcon,
    href: "https://github.com/wilfriedago"
  },
  {
    title: "Connect with me on LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/wilfriedago"
  },
  {
    title: "Follow me on X",
    icon: XIcon,
    href: "https://x.com/wilfriedago_"
  },
  {
    title: "Follow me on Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/wilfriedago_/"
  }
]

/** Header links */
export const HEADER_LINKS = [
  {
    title: "About",
    href: PAGES.ABOUT
  },
  {
    title: "Blog",
    href: PAGES.BLOG
  },
  {
    title: "Projects",
    href: PAGES.PROJECTS
  },
  {
    title: "Contact",
    href: PAGES.CONTACT
  },
  {
    title: "Uses",
    href: PAGES.USES
  }
]

/** Footer links */
export const FOOTER_LINKS = [
  {
    title: "Navigate",
    alt: "Navigation links",
    links: [
      {
        title: "Home",
        href: PAGES.HOME
      },
      {
        title: "About",
        href: PAGES.ABOUT
      },
      {
        title: "Blog",
        href: PAGES.BLOG
      },
      {
        title: "Projects",
        href: PAGES.PROJECTS
      },
      {
        title: "Uses",
        href: PAGES.USES
      }
    ]
  },
  {
    title: "Misc",
    alt: "Miscellaneous links",
    links: [
      {
        title: "Contact",
        href: PAGES.CONTACT
      },
      {
        title: "RSS Feed",
        href: ROUTES.FEED
      },
      {
        title: "Colophon",
        href: PAGES.COLOPHON
      },
      {
        title: "Back to Top",
        href: "#header"
      }
    ]
  }
]

/** Experiences */
export const EXPERIENCES = [
  {
    company: "Planetaria",
    title: "CEO",
    logoUrl: "/images/logos/planetaria.svg",
    start: "2020-09-01",
    end: "present"
  },
  {
    company: "Airbnb",
    title: "Product Designer",
    logoUrl: "/images/logos/airbnb.svg",
    start: "2014-03-01",
    end: "2019-09-01"
  },
  {
    company: "Facebook",
    title: "iOS Software Engineer",
    logoUrl: "/images/logos/facebook.svg",
    start: "2012-12-01",
    end: "2014-02-01"
  },
  {
    company: "Starbucks",
    title: "Shift Supervisor",
    logoUrl: "/images/logos/starbucks.svg",
    start: "2010-01-01",
    end: "2012-08-01"
  }
]
