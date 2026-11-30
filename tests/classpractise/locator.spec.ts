import {test} from "@playwright/test";

// test("locators",async({page})=>{
//     await page.goto("https://practicetestautomation.com/practice-test-login/");
//     await page.locator('input#username').fill("student");//id
//     await page.locator('[name="password"]').fill("Password123");//attribute
//     //await page.locator('button#submit').click();

//     await page.locator('button.btn').click();//class

// }) 

test("locatorslogin",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/login");
    await page.locator('[name="email"]').fill("student");//attribute
    await page.locator('input#password').fill("Password123");//attribute
    await page.locator('[type="submit"]').click();

   

})