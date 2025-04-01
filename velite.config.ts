import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import remarkSmartypants from 'remark-smartypants'
import remarkSqueezeParagraphs from 'remark-squeeze-paragraphs'
import { defineConfig } from 'velite'

import { rehypeAutolinkHeadingsOptions, rehypePrettyCodeOptions, rehypeSlugOptions } from '~/configs/rehype'
import { articles, categories, projects, tags } from '~/configs/velite'
import { capitalizeSlug } from '~/utils/string'

const __IS_DEV__ = process.env.NODE_ENV === 'development'

export default defineConfig({
  root: 'src/contents',
  collections: { articles, projects, categories, tags },
  mdx: {
    development: __IS_DEV__,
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
      .filter((article) => !__IS_DEV__ || article.status !== 'draft') // Filter drafts in production
      .sort((articleA, articleB) => (articleA.publishedAt > articleB.publishedAt ? -1 : 1)) // Sort articles by date

    const publishableProjects = collections.projects
      .filter((project) => !project.private) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.createdAt > projectB.createdAt ? -1 : 1)) // Sort projects by date

    const categorySlugs = [...new Set(publishableArticles.flatMap((article) => article.category))] // Get unique categories
      .sort((categoryA, categoryB) => (categoryA > categoryB ? 1 : -1)) // Sort categories by name

    const publishableCategories = categorySlugs.map((categorySlug) => ({
      count: publishableArticles.filter((article) => article.category === categorySlug).length,
      name: capitalizeSlug(categorySlug),
      slug: categorySlug
    }))

    const tagSlugs = [...new Set(publishableArticles.flatMap((article) => article.tags))] // Get unique tags
      .sort((tagA, tagB) => (tagA > tagB ? 1 : -1)) // Sort tags by name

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
