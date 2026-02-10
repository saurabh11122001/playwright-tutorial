import {test, expect} from '@playwright/test';

//For particular screen size testing

// test.use({ viewport: { width: 1000, height: 700 } });

test("verfiy error messages on invalid login", async ({page}) => {
    const url = 'https://qa.akitra.net/signin';
    await page.goto(url);
    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);
    const emailLocator = "//input[@placeholder='Email Address']";
    const passwordLocator = "Password";
    const signInButton = "//button[text()='Sign In']";
    await page.locator(emailLocator).type("saurabh",{delay:100});
    await page.getByPlaceholder(passwordLocator).type("saurabh",{delay:100});
    await page.locator(signInButton).click();

});