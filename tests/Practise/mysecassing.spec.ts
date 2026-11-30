import { test,expect } from "@playwright/test";

test("loginpage",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("input#username").fill("rahulshettyacademy");
    await page.locator("input#password").fill("Learning@830$3mK2");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("select.form-control").selectOption("consult");
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    expect(await page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");


    //await page.locator("[name='signin']").click();
//     const text=await page.locator("[style*='block']").textContent();
//     console.log(text);
//     await page.locator("input#password").fill("");
//     await page.locator("input#password").fill("Learning@830$3mK2");
//     await page.locator("[name='signin']").click();
//     await page.locator(".card-title a").first().waitFor();
// const title=await page.locator(".card-title a").allTextContents();
// console.log(title);
    
    
})