import { defineCollection, s } from 'velite'

export const categories = defineCollection({
  name: 'Category',
  pattern: 'categories.yml',
  schema: s.object({
    count: s.number().optional(), // count of articles in the category
    name: s.string(), // name of the category
    slug: s.slug('categories') // slug of the category
  })
})
