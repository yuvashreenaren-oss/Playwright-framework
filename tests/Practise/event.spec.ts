import {test,expect} from "@playwright/test";
import eventloginpage from "../../pageobjects/eventloginpage";
import addeventpage from "../../pageobjects/addeventpage";

test("eventlogin",async({page})=>{
    const login=new eventloginpage(page);
    await login.goto();
    await login.validlogin("Harsha@gmail.com","Harsha@1234");
    const addeventtothis=new addeventpage(page);
    await addeventtothis.addevents();

})