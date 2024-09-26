import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import remarkSmartypants from 'remark-smartypants'
import remarkSqueezeParagraphs from 'remark-squeeze-paragraphs'
import remarkUnwrapImages from 'remark-unwrap-images'
import { defineConfig } from 'velite'

import { capitalizeSlug } from '@/utils/string'

import { articles, categories, projects, tags } from './configs/velite/collections'
import { rehypeAutolinkHeadingsOptions, rehypePrettyCodeOptions } from './configs/velite/plugins'

export default defineConfig({
  root: 'contents',
  strict: process.env.NODE_ENV === 'production',
  collections: { articles, categories, projects, tags },
  output: {
    assets: 'public/static',
    base: '/static/',
    clean: true,
    data: '.velite',
    name: '[name]-[hash:6].[ext]'
  },
  mdx: {
    copyLinkedFiles: false,
    minify: process.env.NODE_ENV === 'production',
    // development: process.env.NODE_ENV !== "production",
    removeComments: process.env.NODE_ENV === 'production',
    remarkPlugins: [remarkSmartypants, remarkSqueezeParagraphs, remarkUnwrapImages],
    recmaPlugins: [],
    rehypePlugins: [
      [rehypeAutolinkHeadings, rehypeAutolinkHeadingsOptions],
      [rehypePrettyCode, rehypePrettyCodeOptions]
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
      articles: publishableArticles,
      categories: publishableCategories,
      projects: publishableProjects,
      tags: publishableTags
    })
  }
})
