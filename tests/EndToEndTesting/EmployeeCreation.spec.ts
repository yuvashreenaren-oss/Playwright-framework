import {test,expect} from "@playwright/test"
import EmpLogin from "../../pageobjects/EmpLogin"
import  orangeHRMData from "../../DDT/orangeHRMData.json"

//login
for (const empdata of orangeHRMData){
    test(`EmpLogin-${empdata.validity}`,async({page})=>{
        const Login= new EmpLogin(page);
        await Login.goto();
        await Login.validEmplogin(empdata.username,empdata.password);
        
        if(empdata.validity==="valid"){

            await expect(page.getByRole("heading", { name: "Dashboard" }))
        .toHaveText("Dashboard");
        
        } else {
            await expect(page.getByText("Invalid credentials")).toHaveText("Invalid credentials")
        }
    })
}

//PIM

test("PIM", async({page})=>{
    await page.getByRole("link",{name:"PIM",exact:true}).click();
})

