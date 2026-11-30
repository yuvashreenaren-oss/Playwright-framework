import {test,expect} from "@playwright/test";
import path from "node:path";
import fs from "fs" //file system

test("upload",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
//connecting approac in PW folder only
 await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname, "../../uploadfiles/myfile1.txt"),path.join(__dirname,"../../uploadfiles/myfile2.txt")]);
//coping path from pW  or local workspace
 // await page.locator("#singleFileInput").setInputFiles("C:/Users/yuvas/OneDrive/Desktop/Playwright/tests/Uploadfiles/text1.txt");
// await page.getByRole("button",{name:'Upload Single File',exact:true}).click();
// await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/yuvas/OneDrive/Desktop/Playwright/tests/Uploadfiles/text1.txt","C:/Users/yuvas/OneDrive/Desktop/Playwright/tests/Uploadfiles/text2.txt"]);
// await page.getByRole("button",{name:'Upload Multiple Files',exact:true}).click();




})

test.only("download",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.getByPlaceholder("Enter text here").fill("yuvashree");
    await page.getByPlaceholder("Filename").fill("myfirstdownload");
    
   let [downloadfile]= await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button",{name:'Download',exact:true}).click()
    ])

    await downloadfile.saveAs(path.join("C:/Users/yuvas/Downloads","myfirstdownload"))
let downloadpath="C:/Users/yuvas/Downloads";
let filename=downloadfile.suggestedFilename();
await downloadfile.saveAs(path.join(downloadpath,filename));
let filepath=path.join(downloadpath,filename)
let data=fs.readFileSync(filepath,'utf-8');
await expect(data).toContain('yuvashree')
})