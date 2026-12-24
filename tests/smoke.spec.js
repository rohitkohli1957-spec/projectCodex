import { test, expect } from '@playwright/test'

test('Hello World page renders', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/')

  await expect(page).toHaveTitle(/Hello World/)
  await expect(page.getByRole('heading', { name: /Hello, World!/ })).toBeVisible()
  await expect(page.getByText('INTERACTIVE DEMO')).toBeVisible()
  expect(pageErrors).toEqual([])
})

test('counter increments when clicked', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('.counter-number')).toHaveText('0')
  await page.getByRole('button', { name: /Click me/ }).click()
  await expect(page.locator('.counter-number')).toHaveText('1')
  await expect(page.getByText('button click')).toBeVisible()
})

test('counter can be incremented repeatedly and reset', async ({ page }) => {
  await page.goto('/')

  const counter = page.locator('.counter-number')
  const resetButton = page.getByRole('button', { name: 'Reset counter' })

  await expect(resetButton).toBeDisabled()
  await page.getByRole('button', { name: /Click me/ }).click()
  await page.getByRole('button', { name: /Click me/ }).click()
  await expect(counter).toHaveText('2')
  await expect(resetButton).toBeEnabled()

  await resetButton.click()
  await expect(counter).toHaveText('0')
  await expect(resetButton).toBeDisabled()
})
