import {test,expect} from "@playwright/test";

test("frames4",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/");
const frame4=page.frameLocator("//frame[@src='frame_4.html']");
await frame4.locator("//input[@name='mytext4']").fill("Yuvashree");

//approach2
const frame5= page.locator("//frame[@src='frame_5.html']").contentFrame();
await frame5.locator("//input[@name='mytext5']").fill("Narendran");

})

test.only("nestedframe",async({page})=>{
await page.goto("https://ui.vision/demo/webtest/frames/");
const frame3=page.frameLocator("//frame[@src='frame_3.html']");
await frame3.locator("//input[@name='mytext3']").fill("Dhanushree");
const innerframe=await frame3.frameLocator("//iframe").locator("//div[@class='AB7Lab Id5V1']").nth(1);
await innerframe.click();

const innerframe2=frame3.frameLocator("//iframe");
const innerlocator=await innerframe2.locator("#i21 ");
await innerlocator.check();
await expect(innerlocator).toBeChecked();



})