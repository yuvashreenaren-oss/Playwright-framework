import {test,expect} from "@playwright/test";
import { permission } from "node:process";

test("notification",async({browser})=>{
    //this context notification is applicable for single context
//const context=await browser.newContext({permissions:["notifications"]});
    //to handle overall notification need to do changes in config file
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
    await page.getByRole("button",{name:'Notification',exact:true}).click();

//validation for permission status
let result=await page.evaluate(()=>{
    return Notification.requestPermission();
})
console.log(result);

//to revoke all permission
await context.clearPermissions();
let result1=await page.evaluate(()=>{
    return Notification.requestPermission();
})
console.log(result1);

})

test("athentication",async({browser})=>{
 const context=await browser.newContext({
    httpCredentials:{
        username:"admin",
        password:"admin"
    }

 });
 
 const page=await context.newPage();
 await page.goto("https://basic-auth-git-main-shashis-projects-4fa03ca5.vercel.app/");
 await expect(page.locator("//p")).toHaveText("congratulations with valid credentials")
 

})