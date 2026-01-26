import { test, expect } from '@playwright/test'

test.only('Browser fixture', async ({browser}) => {

    const context = await browser.newContext()

    const page = await context.newPage()
    await page.goto("https://google.com")

    const page1 = await context.newPage()
    await page1.goto("https://facebook.com")

    const page2 = await context.newPage()
    await page2.goto("https://microsoft.com")

    const context1 = await browser.newContext()
    const page3 = await context1.newPage()
    await page3.goto("https://linkedin.com")

})

test('Page Fixture',async ({page})=>{
     await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill('student')
    await page.locator("#password").fill('Password123')
    await page.locator("#submit").click()
    await  expect(page.locator('.post-title')).toBeVisible()
})