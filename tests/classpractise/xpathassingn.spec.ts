import {test} from '@playwright/test';

test("rahulshetty",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("//a[text()='Register']").click();
    await page.locator("//input[@id='register-email']").fill("yuvashre@xyz.com");
    await page.locator("//input[@id='register-password']").fill("Yuv@1234");
    await page.locator("//input[@placeholder='Repeat your password']").fill("Yuv@1234");
    await page.locator("//button[@type='submit']").click();
    await page.locator("//a[text()='Events']").click();
    await page.locator("//button[@type='button']").click();
    await page.locator("//input[@id='event-title-input']").fill("Customized movie");
    await page.locator("//textarea[@placeholder='Describe the event…']").fill("Im doing my assingement for end to end testing");
    await page.locator("//select[@id='category']").selectOption("Conference");
    await page.pause()
})

test ("login",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("//input[@id='email']").fill("yuvashree@xyz.com");
    await page.locator("//input[@id='password']").fill("Yuva@1234");
    await page.locator("//button[@type='submit']").click();
    await page.locator("//a[text()='Events']").click();
    await page.locator("//button[@type='button']").click();
    await page.locator("//input[@id='event-title-input']").fill("Customized movie");
    await page.locator("//textarea[@placeholder='Describe the event…']").fill("Im doing my assingement for end to end testing");
    await page.locator("//select[@id='category']").selectOption("Conference");
    await page.getByLabel("City").fill("Chennai");
    await page.getByLabel("Venue").fill("No 12/32 first street");
    await page.getByLabel("Event Date & Time").fill("2026-10-06T22:37");
    await page.getByLabel("Price").fill("12")
    await page.getByLabel("Total Seats").fill("34");
    await page.getByRole("button",{name:"Add Event"}).click();


})

test.only("Bookticket",async({page})=>{
await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("//input[@id='email']").fill("yuvashree@xyz.com");
    await page.locator("//input[@id='password']").fill("Yuva@1234");
    await page.locator("//button[@type='submit']").click();
    // await page.getByTestId("book-now-btn").nth(1).click();
    // await page.getByPlaceholder("Your full name").fill("Yuvashree");
    // await page.getByRole("button",{name:"+"}).click();
    // await page.getByLabel("Email").fill("abc@zxy.com");
    const ans=await page.locator("span.text-emerald-600").last();
    const text=await ans.innerText();
    console.log(text);
    

})