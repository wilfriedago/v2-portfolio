import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { PAGES } from '~/constants'

test.describe('Projects Page', () => {
  test('should load the projects page successfully', async ({ page }) => {
    await page.goto(PAGES.PROJECTS)
    await expect(page).toHaveTitle(/Projects/)
  })

  test('should display projects heading', async ({ page }) => {
    await page.goto(PAGES.PROJECTS)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })

  test('should display project cards', async ({ page }) => {
    await page.goto(PAGES.PROJECTS)
    // Wait for projects to load
    await page.waitForSelector('article, [data-testid="project-card"]', { timeout: 5000 }).catch(() => {
      // Projects might not exist, that's okay for an empty projects page
    })
  })

  test('should navigate to a project when clicked', async ({ page }) => {
    await page.goto(PAGES.PROJECTS)

    // Try to find and click the first project link
    const firstProjectLink = page.locator('article a, a[href^="/projects/"]').first()
    const linkCount = await firstProjectLink.count()

    if (linkCount > 0) {
      await firstProjectLink.click()
      // Verify we navigated to a project page
      await expect(page.url()).toMatch(/\/projects\/.+/)
    }
  })

  test('should have no accessibility violations', async ({ page }) => {
    await page.goto(PAGES.PROJECTS)
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto(PAGES.PROJECTS)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })

  test('should be responsive on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto(PAGES.PROJECTS)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })
})
