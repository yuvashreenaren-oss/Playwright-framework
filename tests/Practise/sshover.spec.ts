import {test,expect} from "@playwright/test";

test("sshover",async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.screenshot({path:"ssfol/ss1.png"});
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#displayed-text").screenshot({path:"ssfol/ss2.png"})
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();
//page.on("dialog",dialog=>dialog.accept());
page.on("dialog",dialog=>dialog.dismiss());
await page.locator("#confirmbtn").click();
await page.locator("#mousehover").hover();
const framepage=page.frameLocator("#courses-iframe");
await framepage.locator("li a[href*='lifetime-access']:visible").click
const extracttext=await framepage.locator(".text h2").textContent();
console.log(extracttext?.split(" ")[1]);


})
test.only("visualtest",async({page})=>{
    await page.goto("https://www.google.com");
    await expect (page.screenshot()).toMatchSnapshot('sample.png')
})