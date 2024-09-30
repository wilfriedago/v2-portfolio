import { Feed } from 'feed'

import { METADATA, PAGES, ROUTES } from '@/constants'
import { getYear } from '@/utils/date'
import { getURL } from '@/utils/url'

import { articles } from 'contents'

export function GET(_request: Request) {
  const feed = new Feed({
    id: METADATA.url,
    language: 'en-US',
    title: 'Wilfried AGO, Blog',
    description: METADATA.description,
    link: getURL(PAGES.BLOG),
    favicon: getURL('favicon.ico'),
    image: getURL('favicon.ico'), // TODO: Add a logo
    feed: getURL(ROUTES.FEED),
    author: {
      name: METADATA.author.name,
      email: METADATA.author.email,
      link: getURL(PAGES.ABOUT)
    },
    ttl: 60, // Time to live in minutes
    updated: new Date(),
    copyright: `Copyright ${getYear()}, ${METADATA.author.name}`,
    docs: 'https://www.rssboard.org/rss-specification'
  })

  for (const article of articles) {
    const authors = article.authors.map((author) => ({
      name: author.name,
      email: author.email,
      link: author.website
    }))

    feed.addItem({
      id: article.slug,
      guid: getURL(article.permalink),
      link: getURL(article.permalink),
      title: article.title,
      description: article.description,
      category: [{ name: article.category }],
      author: authors,
      contributor: authors,
      // content: article.content,
      image: getURL(article.cover?.src ?? 'article-fallback-image.jpg'), // TODO: Add a fallback image
      date: new Date(article.publishedAt),
      published: new Date(article.publishedAt)
    })
  }

  return new Response(feed.rss2(), { headers: { 'Content-Type': 'application/xml' } })
}
