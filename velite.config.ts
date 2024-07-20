import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkSmartypants from "remark-smartypants"
import remarkSqueezeParagraphs from "remark-squeeze-paragraphs"
import remarkUnwrapImages from "remark-unwrap-images"
import { defineCollection, defineConfig, s } from "velite"

import { getTodayUTC } from "@/utils/date"
import { capitalizeSlug, parseAuthor } from "@/utils/string"
import { getUrl } from "@/utils/url"

const articles = defineCollection({
  name: "Article",
  pattern: "articles/**/*.mdx",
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
      draft: s.boolean().default(false), // draft status of the article
      relatedArticles: s.array(s.string()).optional() // Related or recommended articles
    })
    .transform((article) => {
      const permalink = `/blog/${article.slug}`
      const authors = article.authors.map((author) => parseAuthor(author))

      return {
        ...article,
        permalink,
        authors,
        tags: article.tags?.split(",").map((tag) => tag.trim().toLowerCase()),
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

const categories = defineCollection({
  name: "Category",
  pattern: "categories.yml",
  schema: s.object({
    slug: s.slug("categories"), // slug of the category
    name: s.string(), // name of the category
    count: s.number().optional() // count of articles in the category
  })
})

const tags = defineCollection({
  name: "Tag",
  pattern: "tags.yml",
  schema: s.object({
    slug: s.slug("tags"), // slug of the tag
    name: s.string(), // name of the tag
    count: s.number().optional() // count of articles with the tag
  })
})

const projects = defineCollection({
  name: "Project",
  pattern: "projects.yml",
  schema: s.object({
    name: s.string(), // The name of the project
    description: s.string(), // The description of the project
    icon: s.string(), // The icon of the project
    preview: s.image().optional(), // The preview image of the project
    url: s.string().url(), // The URL of the project
    repo: s.string().optional(), // The repository URL of the project
    owner: s.string().optional(), // The owner of the project
    private: s.boolean().optional().default(false), // Hide a project from the public
    createdAt: s.isodate().default(getTodayUTC().toISOString()) // The creation date of the project
  })
})

export default defineConfig({
  root: "contents",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true
  },
  collections: { articles, categories, projects, tags },
  mdx: {
    copyLinkedFiles: false,
    minify: process.env.NODE_ENV === "production",
    development: process.env.NODE_ENV !== "production",
    remarkPlugins: [remarkSmartypants, remarkSqueezeParagraphs, remarkUnwrapImages],
    rehypePlugins: [[rehypeAutolinkHeadings, { properties: { className: ["anchor"] } }], rehypePrettyCode, rehypeSlug]
  },
  prepare: (collections) => {
    const publishableArticles = collections.articles
      .filter((article) => process.env.NODE_ENV !== "production" || !article.draft) // Filter draft articles in production
      .sort((articleA, articleB) => (articleA.publishedAt > articleB.publishedAt ? -1 : 1)) // Sort articles by date

    const publishableProjects = collections.projects
      .filter((project) => !project.private) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.createdAt > projectB.createdAt ? -1 : 1)) // Sort projects by date

    const categorySlugs = [...new Set(publishableArticles.flatMap((article) => article.category))].sort((a, b) => a.localeCompare(b))

    const publishableCategories = categorySlugs.map((categorySlug) => ({
      slug: categorySlug,
      name: capitalizeSlug(categorySlug),
      count: publishableArticles.filter((article) => article.category === categorySlug).length
    }))

    const tagSlugs = [...new Set(publishableArticles.flatMap((article) => article.tags))].sort((a, b) => a.localeCompare(b))

    const publishableTags = tagSlugs.map((tagSlug) => ({
      slug: tagSlug,
      name: capitalizeSlug(tagSlug),
      count: publishableArticles.filter((article) => article.tags.includes(tagSlug)).length
    }))

    Object.assign(collections, {
      articles: publishableArticles,
      projects: publishableProjects,
      tags: publishableTags,
      categories: publishableCategories
    })
  }
})
