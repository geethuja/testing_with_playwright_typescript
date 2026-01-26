import {test, expect } from '@playwright/test'

test('Test1', async function(){

})

test('Test2', async ()=>{
    
})

test('practice Automation login page', async function({ page }) {
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill('student');
    await expect(page.locator('#username')).toHaveValue("student");

    await page.locator("#password").fill('Password123')
    await expect(page.getByLabel('Password')).toHaveValue("Password123")
    await page.locator("#submit").click()
    await  expect(page.locator('.post-title')).toBeVisible()
    await expect(page.locator("h1.post-title")).toContainText("Logged In Successfully")
})