import {test} from "@playwright/test"
test ("url",async({page})=>{
await page.goto("https://www.amazon.com")
await page.goto("https://www.flipkart.com")
})