import { test, expect } from '@playwright/test';
import { log } from 'console';


// test("Clicking Checkboxes", async ({ page }) => {
//     const url = 'https://freelance-learn-automation.vercel.app/signup';
//     await page.goto(url);

//     await page.waitForSelector("//label[@class='interest']");
//     const checkboxLocator = await page.locator("//label[@class='interest']");
//     const count = await checkboxLocator.count();

//     console.log(`Total checkboxes found: ${count}`);

//     for (let i = 0; i < count; i++) {
//         await checkboxLocator.nth(i).click();
//     }

//     await page.waitForTimeout(2000);
// });


test("Dropdown Values", async ({ page }) => {
    const url = 'https://freelance-learn-automation.vercel.app/signup';
    await page.goto(url);

    // await page.locator("#state").selectOption({value:'Goa'});
    // await page.waitForTimeout(2000);

    // await page.locator("#state").selectOption({label:'Rajasthan'});

    // await page.waitForTimeout(3000);

    // await page.locator("#state").selectOption({index:4});

    // const value = await page.locator("#state").textContent();

    // console.log(`Selected value from dropdown is: ${value}`);

    // await expect(value.includes("Goa")).toBeTruthy();

    await page.waitForSelector("#state");
    let found = false;
    let state = await page.locator("#state").locator("option");
    let count = await state.count();

    console.log(`Total dropdown values: ${count}`);

    for (let i = 0; i < count; i++) {
        let value = await state.nth(i).textContent();
        if (value === "Kerala") {
            found = true;
            console.log(`Dropdown value found: ${found}`);
            break;
        }
    }

    await expect(found).toBeTruthy();
});


