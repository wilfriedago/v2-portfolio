import { expect, test } from '@playwright/test'

test('navigates to the about page without a client error', async ({ page }) => {
  const pageErrors: Error[] = []

  page.on('pageerror', (error) => pageErrors.push(error))

  await page.goto('/')
  await page.getByRole('link', { name: 'About' }).first().click()

  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { name: /Hi I'm Will/ })).toBeVisible()
  await expect.poll(() => pageErrors.map((error) => error.message)).toEqual([])
})
