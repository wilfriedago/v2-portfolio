import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { BlogPosting } from 'schema-dts'
import { defineCollection, s } from 'velite'

import { METADATA, PAGES, ROUTES } from '@/constants'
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
    .transform(async (article) => {
      const permalink = `${PAGES.BLOG}/${article.slug}`
      const url = getURL(permalink)
      const tags = article.tags.split(',').map((tag) => tag.trim().toLowerCase())
      const keywords = [...tags, article.category]
      const authors = article.authors.map((author) => parseAuthor(author))
      const ogImageUrl = getURL(ROUTES.OG, { id: article.slug, token: await generateOgToken(article.slug) })
      const { author } = METADATA

      const jsonLd: BlogPosting = {
        '@type': 'BlogPosting',
        '@id': url,
        'url': url,
        'headline': article.title,
        'description': article.description,
        'image': ogImageUrl,
        'keywords': keywords,
        'wordCount': article.metadata.wordCount,
        'timeRequired': `PT${article.metadata.readingTime}M`,
        'abstract': article.excerpt,
        'articleSection': article.toc.map((section) => section.title),
        'discussionUrl': `${url}#comments`,
        'datePublished': article.publishedAt,
        'dateModified': article.modifiedAt,
        'publisher': {
          '@type': 'Person',
          '@id': author.website,
          'url': author.website,
          'name': author.name,
          'description': author.description,
          'email': author.email,
          'image': getURL(author.avatarUrl)
        },
        'author': authors.map((author) => ({
          '@type': 'Person',
          '@id': author.website,
          'url': author.website,
          'name': author.name,
          'hasOccupation': {
            '@type': 'Occupation',
            'name': 'Full-Stack Software Engineer'
          },
          'description': author.contribution,
          'email': author.email,
          'image': author.avatarUrl
        }))
      }

      return ({ ...article, jsonLd, permalink, authors, tags, ogImageUrl })
    })
})

export const projects = defineCollection({
  name: 'Project', // The name of the collection
  pattern: 'projects.yml', // The pattern for identifying project files
  schema: s.object({
    name: s.string(), // The name of the project, e.g., "Portfolio Website"
    description: s.string(), // A short, concise description of the project
    url: s.string().url(), // The live URL or main link for the project
    icon: s.string(), // A small icon representing the project, e.g., a logo
    preview: s.image({ absoluteRoot }).optional(), // A preview image or screenshot of the project, useful for visual representation
    owner: s.string().optional(), // The owner of the project (useful for collaborative or team projects)
    private: s.boolean().optional().default(false), // Indicates if the project is private and should not be displayed publicly
    repo: s.string().optional(), // The repository URL (e.g., GitHub, GitLab) for the project source code
    createdAt: s.isodate().default(getTodayUTC().toISOString()), // The ISO 8601 format date when the project was created
    updatedAt: s.isodate().optional(), // The date when the project was last updated
    tags: s.array(s.string()).optional().default([]), // Tags or categories associated with the project, e.g., ["React", "Design"]
    technologies: s.array(s.string()).optional(), // A list of technologies used in the project, e.g., ["React", "Node.js", "PostgreSQL"]
    status: s.enum(['completed', 'in-progress', 'paused']).default('completed'), // The current status of the project
    contributors: s.array(
      s.object({
        name: s.string(), // Contributor's name
        role: s.string().optional(), // Role or contribution of the person (e.g., "Frontend Developer")
        profileUrl: s.string().url().optional() // Link to the contributor's profile (e.g., LinkedIn, GitHub)
      })
    ).optional(), // A list of contributors to the project
    features: s.array(s.string()).optional().default([]), // Highlighted features or functionalities of the project
    visibility: s.enum(['public', 'restricted', 'private']).default('public') // Defines who can view the project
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
