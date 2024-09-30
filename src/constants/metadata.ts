/** Site metadata */
export const METADATA = {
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
