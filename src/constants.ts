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
    name: 'GitHub',
    icon: GithubIcon,
    href: 'https://github.com/wilfriedago',
    title: 'Check out my GitHub profile'
  },
  {
    name: 'LinkedIn',
    icon: LinkedInIcon,
    href: 'https://www.linkedin.com/in/wilfriedago',
    title: 'Connect with me on LinkedIn'
  },
  {
    name: 'X',
    icon: XIcon,
    href: 'https://x.com/wilfriedago_',
    title: 'Follow me on X'
  },
  {
    name: 'Instagram',
    icon: InstagramIcon,
    href: 'https://www.instagram.com/wilfriedago_/',
    title: 'Follow me on Instagram'
  }
]

/** Header links */
export const HEADER_LINKS = [
  {
    name: 'About',
    href: PAGES.ABOUT,
    title: 'Learn more about me'
  },
  {
    name: 'Blog',
    href: PAGES.BLOG,
    title: 'Read my latest articles'
  },
  {
    name: 'Projects',
    href: PAGES.PROJECTS,
    title: 'Explore my projects'
  },
  {
    name: 'Contact',
    href: PAGES.CONTACT,
    title: 'Feel free to reach out'
  },
  {
    name: 'Uses',
    href: PAGES.USES,
    title: 'Discover the tools I use'
  }
]

/** Footer links */
export const FOOTER_LINKS = [
  {
    title: 'Navigate',
    alt: 'Navigation links',
    links: [
      {
        name: 'Home',
        href: PAGES.HOME,
        title: 'Navigate to the Home page'
      },
      {
        name: 'About',
        href: PAGES.ABOUT,
        title: 'Learn more about me'
      },
      {
        name: 'Blog',
        href: PAGES.BLOG,
        title: 'Read my latest articles'
      },
      {
        name: 'Projects',
        href: PAGES.PROJECTS,
        title: 'Explore my projects'
      },
      {
        name: 'Uses',
        href: PAGES.USES,
        title: 'Discover the tools I use'
      }
    ]
  },
  {
    title: 'Misc',
    alt: 'Miscellaneous links',
    links: [
      {
        name: 'Contact',
        href: PAGES.CONTACT,
        title: 'Feel free to reach out'
      },
      {
        name: 'RSS Feed',
        href: ROUTES.FEED,
        title: 'Subscribe to my RSS feed'
      },
      {
        name: 'Colophon',
        href: PAGES.COLOPHON,
        title: 'Learn more about this website'
      },
      {
        name: 'Back to Top',
        href: '#header',
        title: 'Navigate to the top of the page'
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
