import { test } from "@playwright/test";

test("handlenewpage",async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const newlink=await page.locator("[href*='documents-request']");


const [newbrowser]=await Promise.all([
context.waitForEvent('page'),
newlink.click()]);

const text =await newbrowser.locator(".red").textContent();
if(text!==null){
const arrytext=text.split("@");
console.log(arrytext);
const domain=arrytext[1].split(" ")[0]
console.log(domain);
await page.locator("#username").fill(domain);
}

console.log(await page.locator("#username").inputValue());


})