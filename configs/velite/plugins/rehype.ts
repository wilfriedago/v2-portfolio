import type { Options as RehypeAutolinkHeadings } from "rehype-autolink-headings"
import type { Options as RehypePrettyCodeOptions } from "rehype-pretty-code"

const rehypePrettyCodeOptions: RehypePrettyCodeOptions = {
  keepBackground: false,
  theme: {
    dark: "vitesse-dark",
    light: "vitesse-light"
  }
}

const rehypeAutolinkHeadingsOptions: RehypeAutolinkHeadings = {
  properties: { className: ["anchor"] }
}

export { rehypeAutolinkHeadingsOptions, rehypePrettyCodeOptions }
