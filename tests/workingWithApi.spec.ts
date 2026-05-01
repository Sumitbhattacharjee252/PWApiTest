import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json'

test.beforeEach(async ({page})=>{

  await page.route('*/**/api/tags', async route=>{
    await route.fulfill({
      body: JSON.stringify(tags)
    })
  })

  await page.route('*/**/api/articles*', async (route) =>{
    const response = await route.fetch()
    const responsBody = await response.json()
    responsBody.articles[0].title = "This is a test title"
    responsBody.articles[0].description = "This is a description"

    await route.fulfill({
      body: JSON.stringify(responsBody)
    })
  })
  await page.goto('https://conduit.bondaracademy.com/')
})

test('has title', async ({page})=>{

  await expect(page.locator('.navbar-brand')).toHaveText('conduit');
  await expect(page.getByText('Popular Tags')).toHaveText('Popular Tags');
  await expect(page.locator('.preview-link h1').first()).toContainText("This is a test title")
  await expect(page.locator('.preview-link p').first()).toContainText("This is a description")
})