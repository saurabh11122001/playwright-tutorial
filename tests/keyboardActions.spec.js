import {test,expect} from '@playwright/test';


test("Keyboard Actions Test", async ({page})=> {

    const url = "https://google.com";
    await page.goto(url);

    await page.locator("textarea[name='q']").focus();
    await page.keyboard.type("Saurabh Singh Rautela");

    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");

    await page.waitForTimeout(2000);
    await page.keyboard.press("Backspace");

    await page.keyboard.press("Control+V");
    // await page.keyboard.press("Enter");

    await page.waitForTimeout(5000)

});