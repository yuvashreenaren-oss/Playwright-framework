import {test} from "@playwright/test"
import registration  from "../../pageobjects/registration.page"

test("registration page", async({page})=>{
    let registrationpage= new registration(page);

    await page.goto("https://demoqa.com/automation-practice-form");
    await registrationpage.Name.fill("yuvashree");
    await registrationpage.Lastname.fill("Naren");
    await registrationpage.Email.fill("abc@xyz.com");
    await registrationpage.Gender.click();
    await registrationpage.Mobile.fill("8765432109");
    await registrationpage.DOB.fill("17 Nov 2000");
    await registrationpage.Subjects.fill("PlayWright");
    await registrationpage.Hobbies.check();
    await registrationpage.Picture.setInputFiles("C:/Users/yuvas/OneDrive/Desktop/Playwright/ssfol/login.png");
    await registrationpage.Currentaddress.fill("No.123 street , chennai,TN");
    // await registrationpage.State.click();
    // await registrationpage.Statevalue.click();
    // await registrationpage.City.click();
    // await registrationpage.Cityvalue.click();
    await registrationpage.Submit.click();
    await registrationpage.Confirmationmsg.isVisible();
    await registrationpage.Close.click();

    
})