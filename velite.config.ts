import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import remarkSmartypants from "remark-smartypants"
import remarkSqueezeParagraphs from "remark-squeeze-paragraphs"
import remarkUnwrapImages from "remark-unwrap-images"
import { defineConfig } from "velite"

import { capitalizeSlug } from "@/utils/string"

import { articles, categories, projects, tags } from "./config/velite/collections"
import { rehypePrettyCodeOptions } from "./config/velite/plugins"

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
    remarkPlugins: [remarkSmartypants, remarkSqueezeParagraphs, remarkUnwrapImages],
    rehypePlugins: [
      [rehypeAutolinkHeadings, { properties: { className: ["anchor"] } }],
      [rehypePrettyCode, rehypePrettyCodeOptions]
    ]
  },
  prepare: (collections) => {
    const publishableArticles = collections.articles
      .filter((article) => process.env.NODE_ENV !== "production" || !article.draft) // Filter draft articles in production
      .sort((articleA, articleB) => (articleA.publishedAt > articleB.publishedAt ? -1 : 1)) // Sort articles by date

    const publishableProjects = collections.projects
      .filter((project) => !project.private) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.createdAt > projectB.createdAt ? -1 : 1)) // Sort projects by date

    const categorySlugs = [...new Set(publishableArticles.flatMap((article) => article.category))].sort()

    const publishableCategories = categorySlugs.map((categorySlug) => ({
      slug: categorySlug,
      name: capitalizeSlug(categorySlug),
      count: publishableArticles.filter((article) => article.category === categorySlug).length
    }))

    const tagSlugs = [...new Set(publishableArticles.flatMap((article) => article.tags))].sort()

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
