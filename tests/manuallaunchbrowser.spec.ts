//without using fixtures it means tht we need to create browser and page manually

import {test,chromium} from '@playwright/test'

//create
//launch the browser
test('home page is displayed',async()=>{
const browser=await chromium.launch({
    channel:'chrome',
    headless:false
});
const context = await browser.newContext();
const page=await context.newPage();

//enter the url

await page.goto('https://www.amazon.com');

//wait for particular duration

await page.waitForTimeout(2000);

//close the browser

await browser.close()
})