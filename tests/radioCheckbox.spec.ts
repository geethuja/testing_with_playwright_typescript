import {test, expect } from '@playwright/test'

test('handling Radio button and checkbox', async function({ page }) {
    await page.goto("https://testautomationpractice.blogspot.com/")
    const radioBtn = page.getByRole('radio', {name :'Female'})
    await expect(radioBtn).not.toBeChecked();
    await radioBtn.click();
    await expect(radioBtn).toBeChecked();

    const checkbox = page.getByRole('checkbox',{name:'Thursday'})

    await checkbox.check();
    await checkbox.uncheck();

    await expect(checkbox).not.toBeChecked();

}) 

test("Getting the text value from an element and from multiple Elements", async function({ page}){
    await page.goto("https://testautomationpractice.blogspot.com/")
    //textContent() - get the text value from an elemnt even if the element is disabled
    // innerText() - get the text value ONLY from visible elemnt on the webpage
    
    const singleText = await page.locator("h3.post-title").innerText();
    console.log(singleText)

    const multipleTexts = await page.locator("h2.title").allInnerTexts();
    console.log(multipleTexts)

    const allcheckboxName=  page.getByRole("checkbox")
    console.log(allcheckboxName)
})

