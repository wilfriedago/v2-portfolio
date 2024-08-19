import { Feed } from "feed"

import { getAllArticles } from "@/features/articles/services"
import { PAGES, ROUTES, SITE_METADATA } from "@/shared/constants"
import { getYear } from "@/utils/date"
import { getUrl } from "@/utils/url"

type RssFormat = "rss2" | "json1" | "atom1"

enum FeedType {
  RSS = "rss2",
  JSON = "json1",
  ATOM = "atom1"
}

const { items: articles } = getAllArticles({ itemsPerPage: Number.MAX_SAFE_INTEGER })

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const rssFormat = searchParams.get("format") as RssFormat

  const feed = new Feed({
    id: SITE_METADATA.url,
    title: "Wilfried AGO, Blog",
    link: getUrl(PAGES.BLOG),
    description: "Wilfried AGO, Blog",
    language: SITE_METADATA.lang,
    copyright: `Copyright ${getYear()}, ${SITE_METADATA.author.name}`,
    updated: new Date(),
    image: getUrl("favicon.ico"), // TODO: Add a logo
    favicon: getUrl("favicon.ico"),
    feed: getUrl(ROUTES.FEED),
    docs: "https://www.rssboard.org/rss-specification",
    ttl: 60, // Time to live in minutes
    author: {
      name: SITE_METADATA.author.name,
      email: SITE_METADATA.author.email,
      link: getUrl(PAGES.ABOUT)
    }
  })

  articles.forEach((article) => {
    feed.addItem({
      id: article.slug,
      link: getUrl(article.permalink),
      guid: getUrl(article.permalink),
      title: article.title,
      // content: article.content,
      description: article.description,
      image: getUrl(article.cover?.src ?? "article-fallback-image.jpg"), // TODO: Add a fallback image
      published: new Date(article.publishedAt),
      category: [{ name: article.category }],
      author: article.authors.map((author) => ({
        name: author.name,
        email: author.email,
        link: author.url
      })),
      contributor: article.authors.map((author) => ({
        name: author.name,
        email: author.email,
        link: author.url
      })),
      date: new Date(article.publishedAt)
    })
  })

  let feedContent
  switch (rssFormat) {
    case FeedType.JSON:
      feedContent = feed.json1()
      break
    case FeedType.ATOM:
      feedContent = feed.atom1()
      break
    case FeedType.RSS:
    default:
      feedContent = feed.rss2()
      break
  }

  return new Response(feedContent, {
    headers: { "Content-Type": "application/xml" }
  })
}
