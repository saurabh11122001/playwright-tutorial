import {test,expect} from '@playwright/test';

test("Upload file test", async ({page})=> {
    const url = "https://the-internet.herokuapp.com/upload";
    await page.goto(url);

    await page.locator("#file-upload").setInputFiles(["./uploads/image.png"]);
    await page.locator("//input[@class='button']").click();
    await page.waitForTimeout(5000);
});