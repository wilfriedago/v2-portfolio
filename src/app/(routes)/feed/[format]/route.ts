import { NextResponse } from 'next/server'

import { type Author, Feed } from 'feed'

import { articles } from 'contents'

import { METADATA, PAGES, ROUTES } from '@/constants'
import { getYear } from '@/utils/date'
import { getUrl } from '@/utils/url'

const feedFormats = new Set(['rss.xml', 'atom.xml', 'feed.json'])

export async function generateStaticParams() {
  return [...feedFormats].map((format) => ({ format }))
}

export function GET(_: Request, { params: { format } }: { params: { format: string } }) {
  if (!feedFormats.has(format)) {
    return new NextResponse(JSON.stringify(
      {
        type: 'https://httpstatuses.com/404',
        title: 'The requested format is not supported',
        detail: `The requested format "${format}" is not supported, please use one of the following formats: ${[...feedFormats].join(', ')}`
      }
    ), {
      status: 404,
      headers: {
        'Content-Type': 'application/problem+json'
      }
    })
  }

  const feed = new Feed({
    id: METADATA.url,
    language: 'en-US',
    title: 'Wilfried AGO, Blog',
    description: METADATA.description,
    link: getUrl(PAGES.BLOG),
    favicon: getUrl('favicon.ico'),
    image: getUrl('favicon.ico'), // TODO: Add a logo
    generator: 'Feed for Node.js',
    feed: getUrl(ROUTES.RSS_FEED),
    feedLinks: {
      rss: getUrl('rss.xml'),
      atom: getUrl('atom.xml'),
      json: getUrl('feed.json')
    },
    author: {
      name: METADATA.author.name,
      email: METADATA.author.email,
      link: getUrl(PAGES.ABOUT)
    },
    ttl: 60, // Time to live in minutes
    updated: new Date(),
    copyright: `Copyright ${getYear()}, ${METADATA.author.name}`,
    docs: 'https://www.rssboard.org/rss-specification'
  })

  for (const article of articles) {
    const authors: Author[] = article.authors.map((author) => ({
      name: author.name,
      email: author.email,
      link: author.website
    }))

    feed.addItem({
      id: article.slug,
      guid: getUrl(article.permalink),
      link: getUrl(article.permalink),
      title: article.title,
      description: article.description,
      category: [{ name: article.category }, ...article.tags.map((tag) => ({ name: tag }))],
      author: authors,
      contributor: authors,
      // content: article.content,
      image: getUrl(article.cover?.src ?? 'article-fallback-image.jpg'), // TODO: Add a fallback image
      date: new Date(article.publishedAt),
      published: new Date(article.publishedAt)
    })
  }

  const responseMap: Record<string, { content: string, contentType: string }> = {
    'rss.xml': { content: feed.rss2(), contentType: 'application/xml' },
    'atom.xml': { content: feed.atom1(), contentType: 'application/xml' },
    'feed.json': { content: feed.json1(), contentType: 'application/json' }
  }

  const response = responseMap[format] as { content: string, contentType: string }

  return new NextResponse(response.content, {
    headers: {
      'Content-Type': response.contentType
    }
  })
}
