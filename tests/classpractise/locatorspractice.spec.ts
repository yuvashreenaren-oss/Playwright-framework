import {test} from "@playwright/test";

test("locators Practise",async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.getByTitle("We Make Your Shopping Simple").isVisible();
//await page.getByLabel("email",{exact:true}).fill("Yuvashree@xyz.com");
//await page.getByLabel("password").fill("Yuva@12345");
await page.getByText("Forgot password?").click();
})