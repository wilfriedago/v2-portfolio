import type { Article, Category, Project, Tag } from 'contents'

/**
 * Test data factories for creating mock objects
 */

export const mockArticle = (overrides?: Partial<Article>): Article => ({
  slug: 'test-article',
  title: 'Test Article',
  description: 'Test article description',
  publishedAt: '2024-01-01',
  updatedAt: '2024-01-01',
  category: 'web-development',
  tags: ['nextjs', 'react'],
  status: 'published',
  body: { raw: 'Test content', code: 'Test content' },
  readingTime: { text: '5 min read', minutes: 5, time: 300000, words: 1000 },
  ...overrides
})

export const mockProject = (overrides?: Partial<Project>): Project => ({
  slug: 'test-project',
  title: 'Test Project',
  description: 'Test project description',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
  status: 'published',
  body: { raw: 'Test content', code: 'Test content' },
  githubUrl: 'https://github.com/test/repo',
  demoUrl: 'https://test-demo.com',
  technologies: ['React', 'TypeScript'],
  ...overrides
})

export const mockCategory = (overrides?: Partial<Category>): Category => ({
  name: 'Test Category',
  slug: 'test-category',
  count: 5,
  ...overrides
})

export const mockTag = (overrides?: Partial<Tag>): Tag => ({
  name: 'Test Tag',
  slug: 'test-tag',
  count: 3,
  ...overrides
})

/**
 * Create an array of mock objects
 */
export function createMockArray<T>(factory: (index: number) => T, count: number): T[] {
  return Array.from({ length: count }, (_, index) => factory(index))
}

/**
 * Create multiple mock articles
 */
export function createMockArticles(count: number): Article[] {
  return createMockArray(
    (index) =>
      mockArticle({
        slug: `test-article-${index}`,
        title: `Test Article ${index}`,
        publishedAt: new Date(2024, 0, index + 1).toISOString()
      }),
    count
  )
}

/**
 * Create multiple mock projects
 */
export function createMockProjects(count: number): Project[] {
  return createMockArray(
    (index) =>
      mockProject({
        slug: `test-project-${index}`,
        title: `Test Project ${index}`,
        createdAt: new Date(2024, 0, index + 1).toISOString()
      }),
    count
  )
}

/**
 * Create multiple mock categories
 */
export function createMockCategories(count: number): Category[] {
  return createMockArray(
    (index) =>
      mockCategory({
        slug: `test-category-${index}`,
        name: `Test Category ${index}`,
        count: index + 1
      }),
    count
  )
}

/**
 * Create multiple mock tags
 */
export function createMockTags(count: number): Tag[] {
  return createMockArray(
    (index) =>
      mockTag({
        slug: `test-tag-${index}`,
        name: `Test Tag ${index}`,
        count: index + 1
      }),
    count
  )
}
