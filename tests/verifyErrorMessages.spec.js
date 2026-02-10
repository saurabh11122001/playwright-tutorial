import {test, expect} from '@playwright/test';

test("verfiy error messages on invalid login", async ({page}) => {
    const url = 'https://qa.akitra.net/signin';
    await page.goto(url);
    const emailLocator = "//input[@placeholder='Email Address']";
    const passwordLocator = "Password";
    const signInButton = "//button[text()='Sign In']";
    await page.locator(emailLocator).type("saurabh",{delay:100});
    await page.getByPlaceholder(passwordLocator).type("saurabh",{delay:100});
    await page.locator(signInButton).click();

    const errorMessageLocator = "//div[@class='Toastify__toast-body']";
    const errorMessage = await page.locator(errorMessageLocator).innerText();
    console.log("Error Message:", errorMessage);
    expect(errorMessage).toBe("Invalid Credentials!");

});