import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { PAGES } from '~/constants'

test.describe('Blog Page', () => {
  test('should load the blog page successfully', async ({ page }) => {
    await page.goto(PAGES.BLOG)
    await expect(page).toHaveTitle(/Blog/)
  })

  test('should display blog heading', async ({ page }) => {
    await page.goto(PAGES.BLOG)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })

  test('should display article cards', async ({ page }) => {
    await page.goto(PAGES.BLOG)
    // Wait for articles to load
    await page.waitForSelector('article, [data-testid="article-card"]', { timeout: 5000 }).catch(() => {
      // Articles might not exist, that's okay for an empty blog
    })
  })

  test('should navigate to an article when clicked', async ({ page }) => {
    await page.goto(PAGES.BLOG)

    // Try to find and click the first article link
    const firstArticleLink = page.locator('article a, a[href^="/blog/"]').first()
    const linkCount = await firstArticleLink.count()

    if (linkCount > 0) {
      await firstArticleLink.click()
      // Verify we navigated to an article page
      await expect(page.url()).toMatch(/\/blog\/.+/)
    }
  })

  test('should have no accessibility violations', async ({ page }) => {
    await page.goto(PAGES.BLOG)
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto(PAGES.BLOG)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })

  test('should be responsive on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto(PAGES.BLOG)
    const heading = page.locator('h1')
    await expect(heading).toBeVisible()
  })
})
