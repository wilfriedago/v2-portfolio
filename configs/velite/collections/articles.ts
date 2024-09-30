import { defineCollection, s } from 'velite'

import { ROUTES } from '@/constants'
import { generateOgToken, parseAuthor } from '@/utils/string'
import { getURL } from '@/utils/url'

export const articles = defineCollection({
  name: 'Article',
  pattern: 'articles/**/*.md(x)',
  schema: s
    .object({
      authors: s.array(s.string()),
      category: s.string(),
      content: s.mdx(),
      cover: s.image().optional(),
      description: s.string().max(999).optional(),
      status: s.enum(['draft', 'published']).default('published'),
      excerpt: s.excerpt(),
      metadata: s.metadata(),
      modifiedAt: s.isodate().optional(),
      publishedAt: s.isodate(),
      slug: s.slug('articles'),
      tags: s.string(),
      title: s.string().min(3).max(99),
      toc: s.toc()
    })
    .transform(async (article) => ({
      ...article,
      permalink: `/blog/${article.slug}`,
      authors: article.authors.map((author) => parseAuthor(author)),
      tags: article.tags.split(',').map((tag) => tag.trim().toLowerCase()),
      ogImageUrl: getURL(ROUTES.OG, { id: article.slug, token: await generateOgToken(article.slug) })
    }))
})
