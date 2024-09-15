import { articles } from 'contents'
import { Feed } from 'feed'

import { PAGES, ROUTES, SITE_METADATA } from '@/shared/constants'
import { getYear } from '@/utils/date'
import { getURL } from '@/utils/url'

export function GET(_request: Request) {
  const feed = new Feed({
    author: {
      email: SITE_METADATA.author.email,
      link: getURL(PAGES.ABOUT),
      name: SITE_METADATA.author.name
    },
    copyright: `Copyright ${getYear()}, ${SITE_METADATA.author.name}`,
    description: 'Wilfried AGO, Blog',
    docs: 'https://www.rssboard.org/rss-specification',
    favicon: getURL('favicon.ico'),
    feed: getURL(ROUTES.FEED),
    id: SITE_METADATA.url,
    image: getURL('favicon.ico'), // TODO: Add a logo
    language: SITE_METADATA.lang,
    link: getURL(PAGES.BLOG),
    title: 'Wilfried AGO, Blog',
    ttl: 60, // Time to live in minutes
    updated: new Date()
  })

  for (const article of articles) {
    feed.addItem({
      author: article.authors.map((author) => ({
        email: author.email,
        link: author.url,
        name: author.name
      })),
      category: [{ name: article.category }],
      contributor: article.authors.map((author) => ({
        email: author.email,
        link: author.url,
        name: author.name
      })),
      date: new Date(article.publishedAt),
      // content: article.content,
      description: article.description,
      guid: getURL(article.permalink),
      id: article.slug,
      image: getURL(article.cover?.src ?? 'article-fallback-image.jpg'), // TODO: Add a fallback image
      link: getURL(article.permalink),
      published: new Date(article.publishedAt),
      title: article.title
    })
  }

  return new Response(feed.rss2(), { headers: { 'Content-Type': 'application/xml' } })
}
