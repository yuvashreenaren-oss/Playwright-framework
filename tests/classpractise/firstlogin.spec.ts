import{chromium, test} from '@playwright/test';

test("loginpage",async({browser})=>{
    const page=await browser.newPage();
    await page.goto("https://demoapps.qspiders.com/user-management/loginss");
    const b=await page.title();
    console.log(b);
    await page.url();
    await page.screenshot({path:"SSfolder/screenshot1"})
    
    await page.locator("#username").fill("demo");
    await page.locator("#password").fill("demo123");
    await page.locator("#button-login-sumit").click();
})

test ("loginwithoutpage",async({browser})=>{
//const browser=await chromium.launch();
    const context=await browser.newContext();
    const page=await browser.newPage();
    await page.goto("www.amazon.com");
    await page.setViewportSize({width:12, height:12});
    const b=await page.viewportSize();
    console.log(b);

    

})

//browser control methods

