import {test,expect} from '@playwright/test';

// test("assertion",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/user-management/login");
//     //https://demoapps.qspiders.com/ui?scenario=1 
//     await page.getByTestId("username").fill("demo");
//     await page.getByTestId("password").fill("demo123");
//     await page.getByRole("button",{name:"Login"}).click();
//     const a=await page.getByRole("heading",{name:"User Management"}).textContent();

//     if(a==="User Management"){
//         console.log("logged in Successfully");
        

//     }
//     else{
//         console.log("Please log in to continue");
        
//     }


// })

// test("autoretryingassertion",async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
// await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1");
// await expect(page).toHaveTitle("DemoApps | Qspiders | Text Box");
// //await expect(page).toHaveTitle("DemoApps | Qspiders | text Box");
// await expect(page.getByPlaceholder("Enter your name",{exact:true}).isVisible());
// await expect(page.getByPlaceholder("Enter Your Email",{exact:true}).isVisible());
// await expect(page.getByPlaceholder("Enter your password",{exact:true}).isVisible())
// })

test("autoretyassertionassingn",async({page})=>{
    //url
   await page.goto("https://eventhub.rahulshettyacademy.com/login");
   await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/login");
    //email
   const email=await page.getByPlaceholder("you@email.com")
   await email.fill("yuvashree@xyz.com");
   await expect(email).toHaveValue("yuvashree@xyz.com");
    //password
   await page.locator("input#password").isVisible();
   const password=await page.locator("input#password");
   await expect(password).toBeVisible();
   await password.fill("Yuva@1234");
   //signin   
   const signin=await page.locator("//button[text()='Sign In']")
   await expect (signin).toBeVisible();
   await signin.click();
   //broser events
   const events=await page.getByText("Browse Events",{exact:true});
   await expect(events).toBeVisible();
   await expect (events).toHaveText("Browse Events")
   await events.click();
   //Booknow
   const seatavailabitity=await page.locator("span.text-emerald-600").nth(1);
   await expect(seatavailabitity).toContainText(" seats available");
   const booknow=await page.getByTestId("book-now-btn").nth(1);
   await expect(booknow).toBeVisible();
   await booknow.click();
   //Ticketbooking
   //const bookticket=await page.getByText("Book Tickets",{exact:true}).textContent();
   const bookticket=await page.getByText("Book Tickets",{exact:true});
   const textone=await expect(bookticket).toContainText("Book Tickets");
   console.log(textone);
   

    await page.getByText("Tickets",{exact:true}).isVisible();
    //- button disabled bec not less than 1 ticket
   const minusbotton= await page.getByRole("button",{name:'−',exact:true}).isDisabled();
   console.log(minusbotton);
   
    //Click + to book twotickets
    await page.getByRole("button",{name:'+'}).dblclick();
    //entering other details
   const fullname= await page.getByPlaceholder("Your full name");
   await fullname.fill("Yuvashree");
   await expect(fullname).toHaveText("Yuvashree");
   const mailid=await page.getByPlaceholder("you@email.com");
   await mailid.fill("yuvashree@xyz.com");
   await expect (mailid).toHaveText("yuvashree@xyz.com");
   await page.getByPlaceholder("+91 98765 43210").fill("1234567812");
   await expect(page.getByPlaceholder("+91 98765 43210").fill("1234567812")).toContain("1234567812");
   

})

test("ss",async({page})=>{
   await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
  await page.screenshot({path:"ssfol/login.png"});
   await expect(page).toHaveScreenshot({timeout:10000})
})

test.("nonretryingAssertion",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    let text=await page.locator("//button[text()='Register']").textContent();
        await expect(text).toBe("Register")
})

test.only("Check Assertions", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui");

    const text = await page
        .locator("//button[text()='Register']")
        .textContent();

    expect(text).toEqual(expect.stringContaining("Regis"));

    const text1 = await page
        .locator("//button[text()='Register']")
        .textContent();

    expect(text).toEqual(expect.stringContaining("Regis"));
    expect(text).toEqual(expect.stringMatching("Regis"));
    const products = ["laptop","mobile","keyboard","mouse"]
    expect(products).toEqual(expect.arrayContaining(["laptop","mouse"]))

});
