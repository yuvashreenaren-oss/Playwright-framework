import {test} from "@playwright/test";
test.use({actionTimeout:4000}); //this for the entire seperate test block present in the specific spec file
test("autowait",async({page})=>{
    await page.setDefaultTimeout(2000);// at test level (complete block present inside the test)
 await page.goto("https://testautomationpractice.blogspot.com/");
  await page.getByPlaceholder("Enter Name").fill("Yuvashree",{timeout:3000});// action timeout at step level
  //action timeout can be set at golbally in config file 
//await page.waitForTimeout(5000); //(Hardcoded time not recommended)
console.log("hardwaiting completed");
//expect assertion level global and step level
//explicit wait //waitfor(), wait forevent()
//page wait==> wait for newtwork(),wait forevent()

})

