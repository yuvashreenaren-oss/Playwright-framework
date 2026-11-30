import {test, expect} from "@playwright/test";

test("uploaddownload",async({page})=>{
    // const textsearch="Mango";
    // const updatevalue=300;
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const download= page.waitForEvent("download");

     await page.getByRole('button',{name:'Download'}).click();
     
   const filepath='C:\\Users\\yuvas\\Downloads\\download.xlsx';
   await page.locator("#fileinput").setInputFiles(filepath);



})