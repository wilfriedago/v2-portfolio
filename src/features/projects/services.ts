import { type Project, projects } from 'contents'

import { paginate, type PaginateOptions, type PaginateResult } from '@/utils/paginate'

import { MIN_PROJECTS_PER_PAGE } from './constants'

export type GetAllProjectsOptions = Partial<PaginateOptions>

export const getAllProjects = (options: GetAllProjectsOptions = {}): PaginateResult<Project> => {
  const { itemsPerPage = MIN_PROJECTS_PER_PAGE, page = 1 } = options
  return paginate<Project>({ items: projects, itemsPerPage, page })
}

/**
 * Parameters for retrieving a single project by slug.
 */
export interface GetProjectOptions {
  slug?: Project['slug']
}

/**
 * Retrieves a single project by slug.
 */
export const getProject = (options: GetProjectOptions) => {
  const { slug } = options

  if (!slug) {
    return null
  }

  const projectMap = new Map(projects.map((project) => [project.slug, project]))

  return projectMap.get(slug)
}
