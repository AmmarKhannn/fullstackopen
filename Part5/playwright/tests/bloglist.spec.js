import { test, expect } from '@playwright/test'

const username = process.env.E2E_USERNAME || 'testuser'
const password = process.env.E2E_PASSWORD || 'password'

test.describe('Blog List app', () => {
  test('login form is visible by default', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
  })

  test('user can log in and log out', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('Username').fill(username)
    await page.getByLabel('Password').fill(password)
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page.getByTestId('logged-user')).toBeVisible()
    await page.getByRole('button', { name: 'Logout' }).click()
    await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
  })
})
