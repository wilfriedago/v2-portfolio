import { defineCollection, s } from "velite"

import { getOGToken, parseAuthor } from "@/utils/string"
import { getUrl } from "@/utils/url"

export const articles = defineCollection({
  name: "Article",
  pattern: "articles/**/*.md(x)",
  schema: s
    .object({
      slug: s.slug("articles"), // slug of the article
      title: s.string().min(3).max(99), // title of the article
      description: s.string().max(999).optional(), // description of the article
      publishedAt: s.isodate(), // date of the article
      modifiedAt: s.isodate().optional(), // last modified date of the article
      category: s.string(), // Category of the article
      tags: s.string(), // article tags
      authors: s.array(s.string()), // article authors
      cover: s.image().optional(), // article cover image
      metadata: s.metadata(), // metadata of the article (e.g.: reading time, word count, etc.)
      excerpt: s.excerpt(), // excerpt of the article
      content: s.mdx(), // content of the article
      toc: s.toc(), // table of contents of the article
      draft: s.boolean().default(false) // draft status of the article
    })
    .transform((article) => {
      const permalink = `/blog/${article.slug}`
      const authors = article.authors.map((author) => parseAuthor(author))

      return {
        ...article,
        authors,
        permalink,
        ogImageUrl: `/og?id=${article.slug}&token=${getOGToken(article.slug)}`,
        tags: article.tags.split(",").map((tag) => tag.trim().toLowerCase()),
        structuredData: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          url: getUrl(permalink, process.env.SITE_URL),
          wordCount: article.metadata.wordCount,
          datePublished: article.publishedAt,
          dateModified: article.modifiedAt,
          author: authors.map((author) => ({
            "@type": "Person",
            name: author.name,
            url: author.url
          }))
        })
      }
    })
})
