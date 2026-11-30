//input[@placeholder="First Name"]
//input[@id="lastName"]
//input[@placeholder="name@example.com"]
//input[@value="Male"]
////input[@id="userNumber"]
//input[@id="dateOfBirthInput"]
import {test} from "@playwright/test";

test("xpath",async({page})=>{
await page.goto("https://demoqa.com/automation-practice-form")
await page.locator('//input[@placeholder="First Name"]').fill("Yuvashree");
await page.locator('//input[@id="lastName"]').fill("yuvashree");
await page.locator('//input[@placeholder="name@example.com"]').fill("abc@xyz.com");
await page.locator('//input[@value="Male"]').click();
await page.locator('//input[@id="userNumber"]').fill("6543217890");
await page.locator('//input[@id="dateOfBirthInput"]').fill("01 Oct 2026");
await page.locator('//input[@id="subjectsInput"]').fill("Playwright");
await page.locator('#hobbies-checkbox-1').click();
await page.locator('[placeholder="Current Address"]').fill("No123 abc street india");


})