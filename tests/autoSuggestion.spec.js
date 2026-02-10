import {test,expect} from '@playwright/test';


test("Auto Suggestions  Test", async ({page})=> {

    const url = "https://google.com";
    await page.goto(url);

    await page.locator("textarea[name='q']").fill("Jonathan Gaming");
    await page.waitForSelector("//li[@role='presentation']")

    const suggestions = await page.locator("//li[@role='presentation']");

    const count = await suggestions.count();
    console.log("Total suggestions:", count);
    await page.waitForTimeout(2000);
    for(let i=0;i<count;i++){
        let text = await suggestions.nth(i).innerText();
        if(text?.includes("age")){
            await suggestions.nth(i).click();
            break;
        }
        console.log(text);
    }

    await page.waitForTimeout(5000)

});