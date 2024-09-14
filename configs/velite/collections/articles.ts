import { defineCollection, s } from "velite"

import { parseAuthor } from "@/utils/string"
import { getURL } from "@/utils/url"

export const articles = defineCollection({
  name: "Article",
  pattern: "articles/**/*.md(x)",
  schema: s
    .object({
      authors: s.array(s.string()),
      category: s.string(),
      content: s.mdx(),
      cover: s.image().optional(),
      description: s.string().max(999).optional(),
      status: s.enum(["draft", "published"]).default("published"),
      excerpt: s.excerpt(),
      metadata: s.metadata(),
      modifiedAt: s.isodate().optional(),
      publishedAt: s.isodate(),
      slug: s.slug("articles"),
      tags: s.string(),
      title: s.string().min(3).max(99),
      toc: s.toc()
    })
    .transform((article) => {
      const permalink = `/blog/${article.slug}`
      const authors = article.authors.map((author) => parseAuthor(author))

      return {
        ...article,
        authors,
        permalink,
        structuredData: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "author": authors.map((author) => ({
            "@type": "Person",
            "name": author.name,
            "url": author.url
          })),
          "dateModified": article.modifiedAt,
          "datePublished": article.publishedAt,
          "description": article.description,
          "headline": article.title,
          "url": getURL(permalink, process.env.SITE_URL),
          "wordCount": article.metadata.wordCount
        }),
        tags: article.tags.split(",").map((tag) => tag.trim().toLowerCase())
      }
    })
})
