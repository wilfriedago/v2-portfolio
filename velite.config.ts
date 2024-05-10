import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkSmartypants from "remark-smartypants"
import remarkSqueezeParagraphs from "remark-squeeze-paragraphs"
import remarkUnwrapImages from "remark-unwrap-images"
import { defineCollection, defineConfig, s } from "velite"

import { capitalizeSlug, parseAuthor } from "@/utils/string"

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
      categories: s.array(s.string()), // Categories or topics of the article
      tags: s.string(), // article tags
      authors: s.array(s.string()).optional(), // article authors
      cover: s.image().optional(), // article cover image
      metadata: s.metadata(), // metadata of the article (e.g: reading time, word count, etc.)
      excerpt: s.excerpt(), // excerpt of the article
      content: s.mdx(), // content of the article
      draft: s.boolean().default(false), // draft status of the article
      relatedArticles: s.array(s.string()).optional() // Related or recommended articles
    })
    .transform((data) => ({
      ...data,
      permalink: `/blog/${data.slug}`,
      authors: data.authors?.map((author) => parseAuthor(author)) ?? [],
      tags: data.tags?.split(",").map((tag) => tag.trim().toLowerCase())
    }))
})

const categories = defineCollection({
  name: "Category",
  pattern: "categories.yml",
  schema: s.object({
    slug: s.slug("categories"), // slug of the category
    name: s.string(), // name of the category
    description: s.string().optional(), // description of the category
    permalink: s.string() // permalink of the category
  })
})

const tags = defineCollection({
  name: "Tag",
  pattern: "tags.yml",
  schema: s.object({
    slug: s.slug("tags"), // slug of the tag
    name: s.string(), // name of the tag
    count: s.number(), // count of the tag
    permalink: s.string() // permalink of the tag
  })
})

const projects = defineCollection({
  name: "Project",
  pattern: "projects.yml",
  schema: s.object({
    order: s.number().min(0),
    name: s.string(), // The name of the project
    description: s.string(), // The description of the project
    icon: s.string(), // The icon of the project
    preview: s.image().optional(), // The preview image of the project
    url: s.string().url(), // The URL of the project
    repo: s.string().optional(), // The repository URL of the project
    owner: s.string().optional(), // The owner of the project
    hide: s.boolean().optional().default(false) // Hide project from public
  })
})

export default defineConfig({
  root: "contents",
  collections: { articles, categories, projects, tags },
  mdx: {
    copyLinkedFiles: false,
    development: process.env.NODE_ENV !== "production",
    minify: process.env.NODE_ENV === "production",
    remarkPlugins: [remarkSmartypants, remarkSqueezeParagraphs, remarkUnwrapImages],
    rehypePlugins: [[rehypeAutolinkHeadings, { properties: { className: ["anchor"] } }], rehypePrettyCode, rehypeSlug]
  },
  prepare: (collections) => {
    const publishablePosts = collections.articles
      .filter((article) => process.env.NODE_ENV !== "production" || !article.draft) // Filter draft articles in production
      .sort((articleA, articleB) => (articleA.publishedAt > articleB.publishedAt ? -1 : 1)) // Sort articles by date

    const publishableProjects = collections.projects
      .filter((project) => !project.hide) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.order > projectB.order ? 1 : -1)) // Sort projects by order

    const categorySlugsFromPosts = Array.from(new Set(publishablePosts.flatMap((article) => article.categories)))

    const publishableCategories = categorySlugsFromPosts.map((categorySlug) => ({
      slug: categorySlug,
      name: capitalizeSlug(categorySlug),
      count: publishablePosts.filter((article) => article.categories.includes(categorySlug)).length,
      permalink: `/blog?category=${categorySlug}`
    }))

    const tagSlugsFromPosts = Array.from(new Set(publishablePosts.flatMap((article) => article.tags)))

    const publishableTags = tagSlugsFromPosts.map((tagSlug) => ({
      slug: tagSlug,
      name: capitalizeSlug(tagSlug),
      count: publishablePosts.filter((article) => article.tags.includes(tagSlug)).length,
      permalink: `/blog?tag=${tagSlug}`
    }))

    Object.assign(collections, {
      articles: publishablePosts,
      projects: publishableProjects,
      tags: publishableTags,
      categories: publishableCategories
    })
  }
})
