import { test, expect } from "@playwright/test";

// test("dropdown",async({page})=>{
// await page.goto("https://rahulshettyacademy.com/dropdownsPractise/");
// await page.locator("input#ctl00_mainContent_ddl_originStation1_CTXT").click();
// await page.getByRole("link",{name:'Hubli (HBX)'}).click();
// const StartCity=await page.locator("input#ctl00_mainContent_ddl_originStation1_CTXT")
// await expect(StartCity).toBeVisible();
// await expect (StartCity).toHaveValue('Hubli (HBX)');

// await page.locator("input#ctl00_mainContent_ddl_destinationStation1_CTXT").click();
// await page.getByRole("link",{name:'Chennai (MAA)'}).click();
// const destination=await page.locator("input#ctl00_mainContent_ddl_destinationStation1_CTXT");
// await expect(destination).toBeVisible();
// await expect(destination).toHaveValue('Chennai (MAA)');

// const datepicker=await page.locator("[name='ctl00$mainContent$view_date1']");
// await datepicker.click();
//  await page.locator("td[data-month='4'] a").filter({ hasText: /^8$/ }).click();

//  const seconddatepicker=await page.locator("[name='ctl00$mainContent$view_date2']");
//  await seconddatepicker.click;
//  await page.locator("td[data-month='4'] a").filter({ hasText: /^12$/ }).click();

//  await page.locator("div#divpaxinfo").click();
//  await page.locator("#hrefIncAdt").dblclick();
//  await page.locator("#hrefIncChd").dblclick();
//  await page.locator("#hrefDecInf").isDisabled();
//  await page.getByRole("button",{name:'Done'});
// const currency=await page.locator("[name='ctl00$mainContent$DropDownListCurrency']")
//  currency.selectOption({value:'AED'});
//  currency.selectOption({index:2});
//  await expect(currency).toBeVisible();
//  const checkbox=await page.getByRole("checkbox",{name: 'Family and Friends'});
//  await checkbox.hover();
//  //await expect.soft(checkbox).toHaveAttribute("title","Friends and Family discount is applicable");
//  await expect(page.getByText("Family and Friends discount is applicable for a minimum of four passenger (excluding infant)")).toBeVisible();
//  await checkbox.check();

// await page.getByRole("link",{name:'Special Assistance'}).click();
// await page.locator(".SpecialAssistanceContent");
// await page.mouse.wheel(0,1000);
// await page.mouse.wheel(0,-500);
// await page.mouse.wheel(10,100);

// await page.locator("#SpecialAssistanceWindow").click();


// })

test("custom dropdon", async ({ page }) => {
    await page.goto("https://www.amazon.in/s?k=shoes&crid=39QFMSSQK00OF&sprefix=shoe%2Caps%2C312&ref=nb_sb_noss_2 ");
    await page.locator("#a-autoid-0-announce").click({ force: true });
    await page.locator("[class='a-dropdown-link']").first().waitFor();
    let lists = await page.locator("[class='a-dropdown-link']").all();
    console.log(lists);

    for (let list of lists) {
        let text = await list.textContent()
        if (text?.includes('Best')) {
            await list.click()
        
        }
    }


})

test("autosuggestdropdown", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in", { exact: true }).fill("shoes");
    const options = await page.locator("//div[@role='row']").all();
    //await page.locator("//div[@role='row']").nth(0).waitFor();

    // for (let option of options){
    //     let text=await option.textContent();
    //     if(text?.includes("sports")){
    //         await option.click();
    //         break;
    //     }
    // }
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter")

})

test("blogspot", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");

    await expect(page).toHaveTitle("Automation Testing Practice");
    await page.getByText("Data Entry Form").isVisible();
    await expect(page.getByText("Data Entry Form")).toHaveText("Data Entry Form")

    await page.getByPlaceholder("Enter Name").fill("Yuvashree");
    await expect(page.getByPlaceholder("Enter Name")).toHaveValue("Yuvashree");

    await page.getByPlaceholder("Enter EMail").fill("yuva@123@xyz.com");
    await expect(page.getByPlaceholder("Enter EMail")).toHaveValue("yuva@123@xyz.com");

    await page.getByPlaceholder("Enter Phone").fill("1234567890");
    await expect(page.getByPlaceholder("Enter Phone")).toBeFocused();

    await page.locator(("textarea#textarea")).isEditable();
    await page.locator("textarea#textarea").fill("Address");
    await page.locator("textarea#textarea").inputValue();

    await page.getByLabel("Gender:").isVisible();
    await page.getByLabel("Female").check();
    await expect(page.getByLabel("Female")).toBeEnabled;

    await page.getByLabel("Days:").isVisible();
    await expect(page.locator("//input[@value='friday']")).toBeEditable();
    await page.locator("//input[@value='friday']").click();
    await expect(page.locator("//input[@value='friday']")).toBeEnabled();

    await page.locator("#country").selectOption({ value: "india" });

    await page.locator("#colors").selectOption(["Red","Yellow" ]);

    await page.locator("#animals").click();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");

    // await page.locator("//input[@id='datepicker']").click();
    // await page.locator("#ui-datepicker-div").waitFor({ state: 'visible' });
    // await page.getByRole("button", { name: 'Next' }).dblclick();

    await page.locator(".submit-btn").click();










})



