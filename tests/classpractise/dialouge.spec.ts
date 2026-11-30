import {test} from "@playwright/test";

test("alert",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.getByRole("button",{name:'Simple Alert'}).click();
await page.waitForTimeout(5000);
await page.getByRole("button",{name:'Confirmation Alert'}).click();
await page.waitForTimeout(5000);
await page.getByRole("button",{name:'Prompt Alert'}).click();
await page.waitForTimeout(5000);

})