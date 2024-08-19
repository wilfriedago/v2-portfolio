import { defineCollection, s } from "velite"

import { getTodayUTC } from "@/utils/date"

export const projects = defineCollection({
  name: "Project",
  pattern: "projects.yml",
  schema: s.object({
    name: s.string(), // The name of the project
    description: s.string(), // The description of the project
    icon: s.string(), // The icon of the project
    preview: s.image().optional(), // The preview image of the project
    url: s.string().url(), // The URL of the project
    repo: s.string().optional(), // The repository URL of the project
    owner: s.string().optional(), // The owner of the project
    private: s.boolean().optional().default(false), // Hide a project from the public
    createdAt: s.isodate().default(getTodayUTC().toISOString()) // The creation date of the project
  })
})
