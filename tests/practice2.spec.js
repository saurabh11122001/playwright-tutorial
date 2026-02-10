import { test, expect } from '@playwright/test';


test("Testing 1", async ({ page }) => {
    const email ="srautela+2004@akitra.com";
    const password ="Akitra@123";
    const url ="https://qa.akitra.net/";
    await page.goto(url);
    const title = await page.title(/Welcome to Andromeda/);
    expect(title).toBe("Welcome to Andromeda");
    await  page.waitForTimeout(3000);
    await page.getByPlaceholder("Email Address").type(email);
    await page.getByPlaceholder("Password").type(password);
    await page.locator("//button[text()='Sign In']").click();
    await page.waitForTimeout(5000);
    const logo = await page.locator("//div[@class='logo-navbar']");
    logo.click();
    let security = await page.locator("//p[text()='Security']");
    let uar = await page.locator("//p[text()='User Access Review']");
    security.click();
    uar.click();
    const fPage = page.frameLocator("iframe");
    await page.reload();
    await page.waitForTimeout(2000);
    await fPage.getByText("System Review").click();
    await page.waitForTimeout(2000);

    await fPage.getByPlaceholder("Search").type("Jira",{delay:100});
    await fPage.locator("//button[text()='Search']").click();
    await page.waitForTimeout(1000);
    let systemSearchCount=await fPage.locator("//span[contains(@class,'resultColor')]").textContent();
    let resultCount = parseInt(systemSearchCount.split(" ")[0]);
    let singleRowLocator = await fPage.locator("//tbody//tr");
    let rowCount =await singleRowLocator.count();
    console.log("System Search Count: "+resultCount);
    console.log("Row Count: "+rowCount);
    await expect(resultCount).toBe(rowCount);
    singleRowLocator.click();
    await page.waitForTimeout(2000);
    await expect(fPage.locator("//div[text()='System Details']")).toBeVisible();

    await fPage.locator("//div[@data-pc-name='dropdown']").click();
    await fPage.selectOption("select");
});