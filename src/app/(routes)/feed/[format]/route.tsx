import { type NextRequest, NextResponse } from 'next/server'

import { type Author, Feed } from 'feed'

import { articles } from 'contents'

import { MDX } from '@/components/atoms'
import { METADATA, PAGES, ROUTES } from '@/constants'
import { getYear } from '@/utils/date'
import { getURL } from '@/utils/url'

const feedFormats = new Set(['rss.xml', 'atom.xml', 'feed.json'])

export async function generateStaticParams() {
  return [...feedFormats].map((format) => ({ format }))
}

type GetFeedContext = {
  params: Promise<{ format: 'rss.xml' | 'atom.xml' | 'feed.json' }>
}

export const dynamic = 'force-dynamic'
export const revalidate = 86_400 // 1 day

export async function GET(_: NextRequest, { params }: GetFeedContext) {
  // eslint-disable-next-line unicorn/no-await-expression-member
  const ReactDOM = (await import('react-dom/server')).default

  const { format } = await params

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

  const { author } = METADATA
  const blogUrl = getURL(PAGES.BLOG)

  const feed = new Feed({
    id: blogUrl,
    link: blogUrl,
    language: 'en-US',
    title: 'Wilfried AGO, Blog',
    description: 'Wilfried AGO, Blog',
    favicon: getURL('favicon.ico'),
    image: getURL('favicon.ico'), // TODO: Add a logo
    generator: 'Feed for Node.js',
    feed: getURL(ROUTES.RSS_FEED),
    feedLinks: {
      rss: getURL('rss.xml'),
      atom: getURL('atom.xml'),
      json: getURL('feed.json')
    },
    author: {
      name: author.name,
      email: author.email,
      link: getURL(PAGES.ABOUT)
    },
    ttl: 86_400,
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

    const link = getURL(article.permalink)

    feed.addItem({
      link,
      id: article.slug,
      guid: link,
      title: article.title,
      description: article.description,
      category: [{ name: article.category }, ...article.tags.map((tag) => ({ name: tag }))],
      author: authors,
      contributor: authors,
      content: ReactDOM.renderToString(<MDX code={article.code} />),
      image: getURL(article.cover?.src ?? 'article-fallback-image.jpg'), // TODO: Add a fallback image
      date: new Date(article.publishedAt),
      published: new Date(article.publishedAt)
    })
  }

  feed.addItem({
    link: 'https://follow.is',
    title: 'Next Follow Feed Verification',
    description: 'This message is used to verify that this feed (feedId:83802370872873984) belongs to me (userId:67900033190561792). Join me in enjoying the next generation information browser https://follow.is.',
    date: new Date('2024-11-25T10:30:00Z')
  })

  const responseMap: Record<string, { content: string, contentType: string }> = {
    'rss.xml': { content: feed.rss2(), contentType: 'application/xml' },
    'atom.xml': { content: feed.atom1(), contentType: 'application/xml' },
    'feed.json': { content: feed.json1(), contentType: 'application/json' }
  }

  const response = responseMap[format] as { content: string, contentType: string }

  return new NextResponse(response.content, {
    headers: {
      'Content-Type': response.contentType,
      'Cache-Control': 'max-age=60, s-maxage=86400',
      'CDN-Cache-Control': 'max-age=86400',
      'Cloudflare-CDN-Cache-Control': 'max-age=86400',
      'Vercel-CDN-Cache-Control': 'max-age=86400'
    }
  })
}
