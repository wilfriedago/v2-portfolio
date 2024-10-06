import type { Options as RehypeAutolinkHeadingsOptions } from 'rehype-autolink-headings'
import type { Options as RehypePrettyCodeOptions } from 'rehype-pretty-code'
import type { Options as RehypeSlugOptions } from 'rehype-slug'

export const rehypePrettyCodeOptions: RehypePrettyCodeOptions = {
  theme: {
    dark: 'vitesse-dark',
    light: 'vitesse-light'
  }
}

export const rehypeAutolinkHeadingsOptions: RehypeAutolinkHeadingsOptions = {
  properties: { className: ['anchor'] }
}

export const rehypeSlugOptions: RehypeSlugOptions = {}
