import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineCollection, s } from 'velite'

import { ROUTES } from '@/constants'
import { getTodayUTC } from '@/utils/date'
import { generateOgToken, parseAuthor } from '@/utils/string'
import { getURL } from '@/utils/url'

// Get the current file's directory
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const absoluteRoot = path.resolve(__dirname, '../public/')

export const articles = defineCollection({
  name: 'Article',
  pattern: 'articles/**/*.md(x)',
  schema: s
    .object({
      authors: s.array(s.string()),
      category: s.string(),
      code: s.mdx(),
      cover: s.image({ absoluteRoot }).optional(),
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

export const projects = defineCollection({
  name: 'Project',
  pattern: 'projects.yml',
  schema: s.object({
    name: s.string(), // The name of the project
    description: s.string(), // The description of the project
    url: s.string().url(), // The URL of the project
    icon: s.string(), // The icon of the project
    preview: s.image({ absoluteRoot }).optional(), // The preview image of the project
    owner: s.string().optional(), // The owner of the project
    private: s.boolean().optional().default(false), // Hide a project from the public
    repo: s.string().optional(), // The repository URL of the project
    createdAt: s.isodate().default(getTodayUTC().toISOString()) // The creation date of the project
  })
})

export const categories = defineCollection({
  name: 'Category',
  pattern: 'categories.yml',
  schema: s.object({
    count: s.number().optional(), // count of articles in the category
    name: s.string(), // name of the category
    slug: s.slug('categories') // slug of the category
  })
})

export const tags = defineCollection({
  name: 'Tag',
  pattern: 'tags.yml',
  schema: s.object({
    count: s.number().optional(), // count of articles with the tag
    name: s.string(), // name of the tag
    slug: s.slug('tags') // slug of the tag
  })
})
