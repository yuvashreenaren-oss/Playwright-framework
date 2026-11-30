import {test} from '@playwright/test'

test("register",async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator('a[routerlink="/auth/register"]').click();
await page.locator("input#firstName").fill("yuvashree");
await page.locator("input#lastName").fill("Narendran");
await page.locator("[type='email']").fill("yuvashri.19@gmail.com");
await page.locator("input#userMobile").fill("1234567890");
await page.locator("[formcontrolname='occupation']").selectOption("3: Engineer");
await page.locator("label").filter({hasText:"Female"}).click()
await page.locator("input#userPassword").fill("naren#12345");
await page.locator("input#confirmPassword").fill("naren#12345");
await page.locator("[type='checkbox']").click();
await page.locator("[value='Register']");
await page.waitForTimeout(2000);
});
test("loginaftreg",async({page})=>{
    const products=page.locator(".card-body");
    const prodname="ZARA COAT 3"
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("susi@123.com");
    await page.locator("#userPassword").fill("Wiki#123456");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
    
    const count=products.count();
    for(let i=0; i<count;i++){
        if(await products.nth(i).locator("b").textContent()===prodname){
       await products.nth(i).locator("text=Add To Cart").click();
       break;
        }
    }
//await page.pause();
})