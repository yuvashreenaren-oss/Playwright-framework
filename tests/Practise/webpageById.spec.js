import {test} from "@playwright/test";

test("webpagebyId",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("susi@123.com");
    await page.getByPlaceholder("enter your passsword").fill("Wiki#123456");
    await page.locator("#login").click();
    await page.waitForLoadState("networkidle");
    //await page.localStorage(".card-body b").nth(1).waitFor();
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:' Add To Cart'}).click();
    //await page.pause()
    await page.getByRole("listitem").getByRole("button",{name:'cart'}).click();
    await page.locator("div li").first().waitFor();
    //await expect (page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole("button",{name:'Checkout'});
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button",{name:'India'}).nth(1).click();
    await page.getByRole("button",{name:'Place Order '}).click();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

    




})