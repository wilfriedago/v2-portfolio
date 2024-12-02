import { GithubIcon, InstagramIcon, LinkedInIcon, XIcon } from '@/components/atoms/icons'

import { PAGES } from './pages'
import { ROUTES } from './routes'

/** Header links */
export const HEADER_LINKS = [
  {
    name: 'About',
    href: PAGES.ABOUT,
    title: 'Learn more about me'
  },
  {
    name: 'Projects',
    href: PAGES.PROJECTS,
    title: 'Explore my projects'
  },
  {
    name: 'Blog',
    href: PAGES.BLOG,
    title: 'Read my latest articles'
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
        name: 'RSS',
        href: ROUTES.RSS_FEED,
        title: 'Subscribe to my RSS feed'
      },
      {
        name: 'Sitemap',
        href: ROUTES.SITEMAP,
        title: 'View the sitemap of this website'
      },
      {
        name: 'Colophon',
        href: PAGES.COLOPHON,
        title: 'Learn more about this website'
      }
    ]
  }
]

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
