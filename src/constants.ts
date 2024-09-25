import { GithubIcon, InstagramIcon, LinkedInIcon, XIcon } from '@/components/icons'

/** Site metadata */
export const SITE_METADATA = {
  title: 'Wilfried AGO – Full-stack Software Engineer',
  description: 'My personal portfolio website',
  locale: 'en_US',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://localhost:3000',
  author: {
    name: 'Wilfried AGO',
    handle: '@wilfriedago',
    email: 'me@wilfriedago.dev',
    country: 'Benin',
    description: 'Full-stack Software Engineer based in Cotonou, Benin. I love building software solutions that solve real-world problems.'
  }
} as const

/** Navigation links */
export const PAGES = {
  HOME: '/',
  ABOUT: '/about',
  BLOG: '/blog',
  COLOPHON: '/colophon',
  CONTACT: '/contact',
  PROJECTS: '/projects',
  USES: '/uses'
} as const

export const ROUTES = {
  FEED: '/rss.xml',
  OG: '/og'
} as const

/** Social media links */
export const SOCIAL_LINKS = [
  {
    href: 'https://github.com/wilfriedago',
    icon: GithubIcon,
    title: 'Check out my GitHub profile'
  },
  {
    href: 'https://www.linkedin.com/in/wilfriedago',
    icon: LinkedInIcon,
    title: 'Connect with me on LinkedIn'
  },
  {
    href: 'https://x.com/wilfriedago_',
    icon: XIcon,
    title: 'Follow me on X'
  },
  {
    href: 'https://www.instagram.com/wilfriedago_/',
    icon: InstagramIcon,
    title: 'Follow me on Instagram'
  }
]

/** Header links */
export const HEADER_LINKS = [
  {
    href: PAGES.ABOUT,
    title: 'About'
  },
  {
    href: PAGES.BLOG,
    title: 'Blog'
  },
  {
    href: PAGES.PROJECTS,
    title: 'Projects'
  },
  {
    href: PAGES.CONTACT,
    title: 'Contact'
  },
  {
    href: PAGES.USES,
    title: 'Uses'
  }
]

/** Footer links */
export const FOOTER_LINKS = [
  {
    title: 'Navigate',
    alt: 'Navigation links',
    links: [
      {
        href: PAGES.HOME,
        title: 'Home'
      },
      {
        href: PAGES.ABOUT,
        title: 'About'
      },
      {
        href: PAGES.BLOG,
        title: 'Blog'
      },
      {
        href: PAGES.PROJECTS,
        title: 'Projects'
      },
      {
        href: PAGES.USES,
        title: 'Uses'
      }
    ]
  },
  {
    title: 'Misc',
    alt: 'Miscellaneous links',
    links: [
      {
        href: PAGES.CONTACT,
        title: 'Contact'
      },
      {
        href: ROUTES.FEED,
        title: 'RSS Feed'
      },
      {
        href: PAGES.COLOPHON,
        title: 'Colophon'
      },
      {
        href: '#header',
        title: 'Back to Top'
      }
    ]
  }
]

/** Experiences */
export const EXPERIENCES = [
  {
    company: 'Planetaria',
    end: 'present',
    logoUrl: '/images/logos/planetaria.svg',
    start: '2020-09-01',
    title: 'CEO'
  },
  {
    company: 'Airbnb',
    end: '2019-09-01',
    logoUrl: '/images/logos/airbnb.svg',
    start: '2014-03-01',
    title: 'Product Designer'
  },
  {
    company: 'Facebook',
    end: '2014-02-01',
    logoUrl: '/images/logos/facebook.svg',
    start: '2012-12-01',
    title: 'iOS Software Engineer'
  },
  {
    company: 'Starbucks',
    end: '2012-08-01',
    logoUrl: '/images/logos/starbucks.svg',
    start: '2010-01-01',
    title: 'Shift Supervisor'
  }
]
