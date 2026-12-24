import { test, expect } from '@playwright/test'

test('learning dashboard renders', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('/')
  await expect(page).toHaveTitle(/Learnly/)
  await expect(page.getByRole('heading', { name: /Grow your skills/ })).toBeVisible()
  await expect(page.getByText('CONTINUE LEARNING')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Explore popular courses' })).toBeVisible()
  expect(pageErrors).toEqual([])
})

test('course search filters the course catalogue', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('textbox', { name: 'Search courses' }).fill('React')
  await expect(page.getByRole('heading', { name: 'The Complete React Guide' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Data Analytics with Python' })).toHaveCount(0)
})

test('learner can save and open a course', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Save course' }).first().click()
  await page.getByRole('button', { name: 'View course' }).first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'UI Design Fundamentals' })).toBeVisible()
  await page.getByRole('button', { name: 'Enroll in course' }).click()
  await expect(page.getByRole('heading', { name: 'Your learning journey' })).toBeVisible()
})
