import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import smartypants from "remark-smartypants";
import remarkSqueezeParagraphs from "remark-squeeze-paragraphs";
import remarkUnwrapImages from "remark-unwrap-images";
import { defineCollection, defineConfig, s } from "velite";

import { capitalizeSlug, parseAuthor } from "@/utils/string";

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
});

const posts = defineCollection({
  name: "Post",
  pattern: "posts/**/*.mdx",
  schema: s
    .object({
      slug: s.slug("posts"), // slug of the post
      title: s.string().min(3).max(99), // title of the post
      summary: s.string().max(999).optional(), // summary of the post
      publishedAt: s.isodate(), // date of the post
      modifiedAt: s.isodate().optional(), // last modified date of the post
      categories: s.array(s.string()).optional(), // Categories or topics of the post
      tags: s.string(), // post tags
      authors: s.array(s.string()).optional(), // post authors
      cover: s.image().optional(), // post cover image
      metadata: s.metadata(), // metadata of the post (e.g: reading time, word count, etc.)
      excerpt: s.excerpt(), // excerpt of the post
      content: s.mdx(), // content of the post
      relatedPosts: s.array(s.string()).optional(), // Related or recommended posts
      draft: s.boolean().default(false) // draft status of the post
    })
    .transform((data) => ({
      ...data,
      permalink: `/blog/${data.slug}`,
      authors: data.authors?.map((author) => parseAuthor(author)) ?? [],
      tags: data.tags.split(",").map((tag) => tag.trim().toLowerCase())
    }))
});

const tags = defineCollection({
  name: "Tag",
  pattern: "tags.yml",
  schema: s
    .object({
      slug: s.slug("tags"), // slug of the tag
      name: s.string(), // name of the tag
      count: s.number(), // count of the tag
      permalink: s.string() // permalink of the tag
    })
    .transform((data) => ({
      ...data,
      permalink: `/tags/${data.slug}`
    }))
});

export default defineConfig({
  root: "contents",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true
  },
  collections: { projects, posts, tags },
  mdx: {
    copyLinkedFiles: false,
    remarkPlugins: [smartypants, remarkUnwrapImages, remarkSqueezeParagraphs],
    rehypePlugins: [rehypeSlug, rehypePrettyCode, [rehypeAutolinkHeadings, { properties: { className: ["anchor"] } }]]
  },
  prepare: (collections) => {
    const publishablePosts = collections.posts
      .filter((post) => process.env.NODE_ENV !== "production" || !post.draft) // Filter draft posts in production
      .sort((postA, postB) => (postA.publishedAt > postB.publishedAt ? -1 : 1)); // Sort posts by date

    const publishableProjects = collections.projects
      .filter((project) => !project.hide) // Filter hidden projects
      .sort((projectA, projectB) => (projectA.order > projectB.order ? 1 : -1)); // Sort projects by order

    const tagSlugsFromPosts = Array.from(new Set(publishablePosts.flatMap((post) => post.tags)));

    const publishableTags = tagSlugsFromPosts.map((tagSlug) => ({
      slug: tagSlug,
      name: capitalizeSlug(tagSlug),
      count: publishablePosts.filter((post) => post.tags.includes(tagSlug)).length,
      permalink: `/tags/${tagSlug}`
    }));

    Object.assign(collections, {
      posts: publishablePosts,
      projects: publishableProjects,
      tags: publishableTags
    });
  }
});
