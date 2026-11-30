import {test} from "@playwright/test";

test("draganddrop",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
await page.getByText("Laptop Charger",{exact:true}).hover();
await page.mouse.down();
await page.locator("//div[text()='Laptop Accessories']/parent::div").hover();
await page.mouse.up();

})