import { defineCollection, s } from "velite"

export const tags = defineCollection({
  name: "Tag",
  pattern: "tags.yml",
  schema: s.object({
    slug: s.slug("tags"), // slug of the tag
    name: s.string(), // name of the tag
    count: s.number().optional() // count of articles with the tag
  })
})
