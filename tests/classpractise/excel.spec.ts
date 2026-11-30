import {test, expect} from "@playwright/test";
import path from "path";
import excel from "exceljs"

test("reading singledata from excel", async()=>{
let book=new excel.Workbook();
await book.xlsx.readFile(path.join(__dirname,"../../DDT/excelfile.xlsx"));
let sheet=book.getWorksheet("Sheet1");
//non undefined operator
let data=await sheet!.getRow(1).getCell(2).toString();
console.log(data);


})

test("reading multipledata from excel",async()=>{

})

test("reading data from application",async({page})=>{
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname))
})