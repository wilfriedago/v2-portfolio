import { defineCollection, s } from "velite"

export const categories = defineCollection({
  name: "Category",
  pattern: "categories.yml",
  schema: s.object({
    slug: s.slug("categories"), // slug of the category
    name: s.string(), // name of the category
    count: s.number().optional() // count of articles in the category
  })
})
