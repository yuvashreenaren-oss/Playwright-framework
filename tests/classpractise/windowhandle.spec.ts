import {test, expect} from "@playwright/test";

test("windowhandle",async({browser})=>{
let context=await browser.newContext();
let page=await context.newPage();

await page.goto("https://www.flipkart.com/mens-footwear/~cs-415d70f3df8f3c66c20fd5efe7ebf5cc/pr?sid=osp,cil,1cu&marketplace=FLIPKART");
await page.getByTitle("HURRICANE Running Shoes For Men").click();

})