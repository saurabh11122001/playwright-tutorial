import {test, expect} from '@playwright/test';

test("Login", async ({page}) => {
    await page.goto('https://qa.akitra.net/signin');
    await page.locator("//input[@placeholder='Email Address']").fill("srautela+2004@akitra.com");
    await page.getByPlaceholder("Password").fill("Akitra@123");
    await page.locator("//button[text()='Sign In']").click();
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL(/newDashboard/);

    await page.locator("//div[@class='logo-navbar']").click();
    await page.waitForTimeout(2000);

    await page.getByAltText("AccUsername").click();
    await page.waitForTimeout(2000);

    

});