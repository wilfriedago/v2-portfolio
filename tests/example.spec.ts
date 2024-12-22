import AxeBuilder from '@axe-core/playwright' // 1
import { expect, test } from '@playwright/test'

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/')

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/)
})

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/')

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click()

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible()
})

test('should not have any automatically detectable accessibility issues', async ({ page }) => {
  await page.goto('https://wilfriedago.dev/')

  const results = await new AxeBuilder({ page }).analyze()

  // Expect no a11y issues.
  expect(results.violations).toEqual([])
})
