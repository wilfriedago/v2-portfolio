import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { BlogPosting, Project } from 'schema-dts'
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
  pattern: 'projects/*.yml', // The pattern for identifying project files
  schema: s.object({
    // The name of the project, e.g., "Portfolio Website"
    name: s.string(),
    // A short, concise description of the project
    description: s.string(),
    // The live URL or main link for the project
    url: s.string().url(),
    // The current status of the project
    status: s.enum(['completed', 'in-progress', 'paused']).default('completed'),
    // A small icon representing the project, e.g., a logo
    icon: s.string(),
    // A preview image or screenshot of the project, useful for visual representation
    preview: s.image({ absoluteRoot }).optional(),
    // The owner of the project (useful for collaborative or team projects)
    owner: s.string().optional(),
    // Indicates if the project is private and should not be displayed publicly
    private: s.boolean().optional().default(false),
    // The repository URL (e.g., GitHub, GitLab) for the project source code
    repo: s.string().url().optional(),
    // The ISO 8601 format date when the project was created
    createdAt: s.isodate().default(getTodayUTC().toISOString()),
    // The date when the project was last updated
    updatedAt: s.isodate().optional(),
    // Tags or categories associated with the project, e.g., ["React", "Design"]
    tags: s.array(s.string()).optional().default([]),
    // A list of technologies used in the project, e.g., ["React", "Node.js", "PostgreSQL"]
    technologies: s.array(s.string()).optional(),
    // Highlighted features or functionalities of the project
    features: s.array(s.string()).optional().default([]),
    // A list of contributors to the project
    contributors: s.array(
      s.object({
        // Contributor's name
        name: s.string(),
        // Role or contribution of the person (e.g., "Frontend Developer")
        role: s.string().optional(),
        // Link to the contributor's profile (e.g., LinkedIn, GitHub)
        profileUrl: s.string().url().optional()
      })
    ).optional()
  }).transform(({ tags, technologies, ...project }) => {
    const projectTags = tags.map((tag) => tag.toLowerCase())
    const projectTechnologies = technologies?.map((tech) => tech.toLowerCase()) ?? []

    const jsonLd: Project = {
      '@type': 'Project',
      '@id': project.url,
      'url': project.url,
      'name': project.name,
      'description': project.description,
      'image': project.preview?.src,
      'logo': project.icon,
      'keywords': [...new Set([...projectTags, ...projectTechnologies])].sort()
    }

    return {
      ...project,
      tags: projectTags,
      technologies: projectTechnologies,
      jsonLd
    }
  })
})
