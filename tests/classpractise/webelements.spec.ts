import {test} from '@playwright/test';

test("webelements",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("//input[@id='email']").fill("yuvashree@xyz.com");
    await page.locator("//input[@id='password']").fill("Yuva@1234");
    await page.locator("//button[@type='submit']").click();
    const a=await page.locator("//div/h1").textContent();
    console.log(a);
    const b=await page.locator("//div").allTextContents();
    console.log(b);
    const c=await page.locator
    
    
})