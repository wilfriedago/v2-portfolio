import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import smartypants from "remark-smartypants";
import remarkSqueezeParagraphs from "remark-squeeze-paragraphs";
import remarkUnwrapImages from "remark-unwrap-images";
import { defineCollection, defineConfig, s } from "velite";

const projects = defineCollection({
  name: "Project",
  pattern: "projects.yml",
  schema: s.object({
    order: s.number().min(0),
    name: s.string(),
    description: s.string(),
    icon: s.string(),
    preview: s.string().optional(),
    url: s.string().url(),
    color: s.string().regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/),
    darkColor: s.string().regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/),
    repo: s.string().optional(),
    owner: s.string().optional(),
    hide: s.boolean().optional().default(false)
  })
  // .transform(async (data) => ({ ...data, iconMeta: await getBlurData(`/media/projects/${data.icon}`) }))
});

export default defineConfig({
  root: "contents",
  collections: { projects },
  mdx: {
    copyLinkedFiles: false,
    remarkPlugins: [smartypants, remarkUnwrapImages, remarkSqueezeParagraphs],
    rehypePlugins: [rehypeSlug, rehypePrettyCode, [rehypeAutolinkHeadings, { properties: { className: ["anchor"] } }]]
  }
});
