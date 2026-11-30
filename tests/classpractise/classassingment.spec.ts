import {test,expect} from "@playwright/test";

test("orderproduct",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("susi@123.com");
    await page.getByPlaceholder("enter your passsword").fill("Wiki#123456");
    await page.getByRole("button",{name:"login"}).click();
    await page.getByText(" Add To Cart").nth(0).click();
    await page.locator("//button[@class='btn btn-custom']").nth(2).click();
    await page.getByRole('heading', { name: 'My Cart' });
    await expect(page.getByRole('heading', { name: 'My Cart' })).toBeVisible();
    const productName = page.locator("h3");
    await expect(productName).toHaveText("ADIDAS ORIGINAL");

})