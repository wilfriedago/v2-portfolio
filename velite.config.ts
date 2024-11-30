import path from 'node:path'
import { fileURLToPath } from 'node:url'

import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import remarkSmartypants from 'remark-smartypants'
import remarkSqueezeParagraphs from 'remark-squeeze-paragraphs'
import type { BlogPosting, Project } from 'schema-dts'
import { defineCollection, defineConfig, s } from 'velite'

import { rehypeAutolinkHeadingsOptions, rehypePrettyCodeOptions, rehypeSlugOptions } from '@/configs/rehype'
import { METADATA, PAGES, ROUTES } from '@/constants'
import { getTodayUTC } from '@/utils/date'
import { timestamp } from '@/utils/schema'
import { capitalizeSlug, generateOgToken, parseAuthor } from '@/utils/string'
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
      // The slug of the article (e.g., "how-to-build-a-blog-with-velite")
      slug: s.slug('articles'),
      // The title of the article (e.g., "How to Build a Blog with Velite")
      title: s.string().min(3).max(99),
      // A concise description of the article (e.g., "Learn how to build a blog with Velite, a static site generator.")
      description: s.string().max(999).optional(),
      // A short excerpt or summary of the article (e.g., "Learn how to build a blog with Velite.")
      excerpt: s.excerpt(),
      // The current status of the article (e.g., "draft", "published")
      status: s.enum(['draft', 'published']).default('published'),
      // The main content of the article, written in Markdown or MDX format
      cover: s.image({ absoluteRoot }).optional(),
      // The category or topic of the article (e.g., "Web Development")
      category: s.string(),
      // A comma-separated list of tags associated with the article (e.g., "web development, static site generator")
      tags: s.string(),
      // The author(s) of the article
      authors: s.array(s.string()),
      // The main content of the article, written in Markdown or MDX format (e.g., "## Hello, World!")
      code: s.mdx(),
      // The table of contents (TOC) of the article (e.g., [{ title: "Introduction", slug: "introduction" }])
      toc: s.toc(),
      // The metadata of the article, including word count and reading time (e.g., { wordCount: 1000, readingTime: 5 })
      metadata: s.metadata(),
      // The ISO 8601 format date when the article was published (e.g., "2022-01-01T00:00:00Z")
      publishedAt: s.isodate(),
      // The date when the article was last updated (e.g., "2022-01-01T00:00:00Z")
      modifiedAt: timestamp().optional()
    })
    .transform(async ({ tags, category, authors, ...article }) => {
      const permalink = `${PAGES.BLOG}/${article.slug}`
      const url = getURL(permalink)

      const articleCategory = category.toLowerCase()
      const articleTags = tags.split(',').map((tag) => tag.trim().toLowerCase())
      const articleAuthors = authors.map((author) => parseAuthor(author))
      const ogImageUrl = getURL(ROUTES.OG, { id: article.slug, token: await generateOgToken(article.slug) })

      const { author } = METADATA

      const jsonLd: BlogPosting = {
        '@type': 'BlogPosting',
        '@id': url,
        'url': url,
        'headline': article.title,
        'description': article.description,
        'image': ogImageUrl,
        'keywords': [...tags, articleCategory],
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
        'author': articleAuthors.map((author) => ({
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

      return {
        ...article,
        jsonLd,
        permalink,
        category: articleCategory,
        tags: articleTags,
        authors: articleAuthors,
        ogImageUrl
      }
    })
})

export const projects = defineCollection({
  name: 'Project', // The name of the collection
  pattern: 'projects/**/*.yml', // The pattern for identifying project files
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

export const categories = defineCollection({
  name: 'Category',
  pattern: 'categories/**/*.yml',
  schema: s.object({
    slug: s.slug('categories'),
    name: s.string(),
    count: s.number().default(0)
  })
})

export const tags = defineCollection({
  name: 'Tag',
  pattern: 'tags/**/*.yml',
  schema: s.object({
    slug: s.slug('tags'),
    name: s.string(),
    count: s.number().default(0)
  })
})

const veliteConfig = defineConfig({
  root: 'contents',
  collections: { articles, projects, categories, tags },
  mdx: {
    minify: process.env.NODE_ENV !== 'development',
    development: process.env.NODE_ENV === 'development',
    removeComments: process.env.NODE_ENV !== 'development',
    recmaPlugins: [],
    remarkPlugins: [
      [remarkSmartypants, {}],
      [remarkSqueezeParagraphs, {}]
    ],
    rehypePlugins: [
      [rehypeSlug, rehypeSlugOptions],
      [rehypePrettyCode, rehypePrettyCodeOptions],
      [rehypeAutolinkHeadings, rehypeAutolinkHeadingsOptions],
      [rehypeUnwrapImages]
    ]
  },
  prepare: (collections) => {
    const publishableArticles = collections.articles
      .filter((article) => process.env.NODE_ENV !== 'production' || article.status !== 'draft') // Filter drafts in production
      .sort((articleA, articleB) => (articleA.publishedAt > articleB.publishedAt ? -1 : 1)) // Sort articles by date

    const publishableProjects = collections.projects
      .filter((project) => !project.private) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.createdAt > projectB.createdAt ? -1 : 1)) // Sort projects by date

    const categorySlugs = [...new Set(publishableArticles.flatMap((article) => article.category))].sort()

    const publishableCategories = categorySlugs.map((categorySlug) => ({
      count: publishableArticles.filter((article) => article.category === categorySlug).length,
      name: capitalizeSlug(categorySlug),
      slug: categorySlug
    }))

    const tagSlugs = [...new Set(publishableArticles.flatMap((article) => article.tags))].sort()

    const publishableTags = tagSlugs.map((tagSlug) => ({
      count: publishableArticles.filter((article) => article.tags.includes(tagSlug)).length,
      name: capitalizeSlug(tagSlug),
      slug: tagSlug
    }))

    Object.assign(collections, {
      tags: publishableTags,
      articles: publishableArticles,
      projects: publishableProjects,
      categories: publishableCategories
    })
  }
})

export default veliteConfig
