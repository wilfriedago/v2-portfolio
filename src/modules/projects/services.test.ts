import { projects } from 'contents'
import { describe, expect, it } from 'vitest'

import { MIN_PROJECTS_PER_PAGE } from './constants'
import { getAllProjects, getProject } from './services'

describe('getAllProjects', () => {
  it('should return paginated projects with default options', () => {
    const result = getAllProjects()
    expect(result.items.length).toBeLessThanOrEqual(MIN_PROJECTS_PER_PAGE)
    expect(result.page).toBe(1)
  })

  it('should return the correct items for the first page', () => {
    const result = getAllProjects({ page: 1, itemsPerPage: 2 })
    expect(result.items).toEqual(projects.slice(0, 2))
    expect(result.page).toBe(1)
  })

  it('should return the correct items for a middle page', () => {
    const result = getAllProjects({ page: 2, itemsPerPage: 2 })
    expect(result.items).toEqual(projects.slice(2, 4))
    expect(result.page).toBe(2)
  })

  it('should return the correct items for the last page', () => {
    const itemsPerPage = 2
    const lastPage = Math.ceil(projects.length / itemsPerPage)
    const result = getAllProjects({ page: lastPage, itemsPerPage })
    expect(result.page).toBe(lastPage)
  })

  it('should handle custom items per page', () => {
    const result = getAllProjects({ itemsPerPage: 5 })
    expect(result.items.length).toBeLessThanOrEqual(5)
  })

  it('should return correct pagination metadata', () => {
    const result = getAllProjects({ page: 1, itemsPerPage: 2 })
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('itemsPerPage')
    expect(result).toHaveProperty('totalItems')
    expect(result).toHaveProperty('totalPages')
    expect(result.totalItems).toBe(projects.length)
  })
})

describe('getProject', () => {
  it('should return null if slug is not provided', () => {
    const result = getProject({})
    expect(result).toBeNull()
  })

  it('should return the correct project by slug', () => {
    const project = projects.at(0)

    if (!project) {
      throw new Error('No projects found')
    }

    const slug = project.slug

    const result = getProject({ slug })
    expect(result).toEqual(projects.at(0))
  })

  it('should return undefined if project with the given slug does not exist', () => {
    const result = getProject({ slug: 'non-existent-slug' })
    expect(result).toBeUndefined()
  })
})
