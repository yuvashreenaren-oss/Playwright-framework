
//headless
import { chromium } from "@playwright/test";
(async () => {
    const browser=await chromium.launch({
        headless:true
    });
    const page= await browser.newPage() ;
    await page.goto('https://www.amazon.com');
    await page.title();
    await browser.close();
})

//headed

import { chromium } from "@playwright/test";
(async()=>{
    const browser=await chromium.launch({
        headless:false
    });
    const page= await browser.newPage() ;
    await page.goto('https://www.amazon.com');
    await page.title();
    await browser.close();

})