import {test,expect} from '@playwright/test';

test("Valid Login",async({page})=>{
    const url = 'https://freelance-learn-automation.vercel.app/login';
    await page.goto(url);

    // await expect(page.getByText("Sign In")).toBeVisible();

    await page.getByPlaceholder("Enter Email").type("admin@email.com",{delay:100});
    await page.getByPlaceholder("Enter Password").type("admin@123",{delay:100});

    // await page.locator("//button[text()='Sign in']").click();

    await page.getByRole('button',{name:'Sign in'}).click();

    await expect(page).toHaveURL(/freelance-learn-automation.vercel.app/);


    await page.locator("//span[text()='Manage']").hover();
    

    await page.getByAltText("manage category").click();
    
    
});