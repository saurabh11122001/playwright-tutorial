



function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}


test("Test", async ({ page }) => {
    await page.goto('https://qa.akitra.net/');
    const title = await page.title(/Welcome to Andromeda/);
    expect(title).toBe("Welcome to Andromeda");
    await page.getByPlaceholder("Email Address").fill("srautela+1677admin@akitra.com");
    await page.getByPlaceholder("Password").fill("Akitra@123");
    await page.locator("//button[text()='Sign In']").click();
    await expect(page).toHaveURL(/newDashboard/);
    await page.locator("//div[@class='logo-navbar']").click();
    await page.getByText("EQMS").click();
    await page.getByText("CAPA").click();
    await expect(page).toHaveURL(/capa/);
    const frame = page.frameLocator("iframe");
    await frame.locator("//i[contains(@class,'pi')]").click();
    await frame.locator("//a//span[text()='Global Configurations']").click();
    await expect(page).toHaveURL(/globalConfig/);
    await frame.locator("//button[text()='Add Department']").click();

    let text = await frame.getByText("Department Name").textContent();
    await expect(text.includes("Department Name *")).toBeTruthy();

    let deparmentToBeAdded = "Dept_" + generateRandomString(5);
    await frame.locator("//div[text()='Add Department']/following-sibling::input").fill(`${deparmentToBeAdded}`);
    await frame.locator("//button[text()='Save']").click();

    const sucessToast = await frame.locator("//div[text()='Successfully saved.']");
    await expect(sucessToast).toBeVisible();

    await frame.getByText("CAPA").first().click();
    await frame.locator("//button[text()='New Form']").click();

    await page.mouse.wheel(0, 500);  // scroll down 500px

    await frame.locator("//div[text()='Select Department']").click();


    await frame.locator("//input[@role='searchbox']").type(`${deparmentToBeAdded}`, { delay: 100 });

    await page.waitForTimeout(500);
    let value = await frame.locator("//li//div/following-sibling::span").nth(0).textContent();

    console.log("Value:", value);
    await expect(value).toBe(deparmentToBeAdded);

    // await page.waitForTimeout(5000);
    // let list = await frame.locator("//li//div/following-sibling::span");
    // let count = await list.count();
    // console.log("Total Departments:",count);
    // for(let i=0;i<count;i++){
    //     let text = await list.nth(i).textContent();
    //     console.log(text);
    // }
})