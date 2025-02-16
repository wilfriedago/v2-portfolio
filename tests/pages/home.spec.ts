import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { PAGES } from '@/constants'

test('has title', async ({ page }) => {
  await page.goto(PAGES.HOME)

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Wilfried AGO - Full-stack Software Engineer')
})

test('get started link', async ({ page }) => {
  await page.goto(PAGES.HOME)

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click()

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible()
})

test('should not have any automatically detectable accessibility issues', async ({ page }) => {
  await page.goto(PAGES.HOME)

  const results = await new AxeBuilder({ page }).analyze()

  // Expect no a11y issues.
  expect(results.violations).toEqual([])
})
