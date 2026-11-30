import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("write single data",async()=>{
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../DDT/excelfile1.xlsx"));
    let sheet=await book.getWorksheet("Sheet4");
    if(!sheet){
        sheet=await book.addWorksheet("Sheet4")
    }
    sheet.getRow(1).getCell(1).value="Yuvashree";
    sheet.getRow(2).getCell(2).value="Infosys";
    await book.xlsx.writeFile(path.join(__dirname,"../DDT/excelfile1.xlsx"));

})