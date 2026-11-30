import { test, expect } from "@playwright/test";
import fs from "fs"

const jsonPath = "C:/Users/yuvas/OneDrive/Desktop/Playwright/DDT/login.json"
const login: any = JSON.parse(fs.readFileSync(jsonPath, "utf-8"))
test.describe("Login data driven test", () => {
    for (const { username, password, validity } of login) {
        test(`login test with email:"${username}" and password: "${password}"`, async ({ page }) => {
            await page.goto("https://practicetestautomation.com/practice-test-login/");
            await page.locator("input#username").fill(username);
            await page.locator("input#password").fill(password);
            await page.getByRole("button",{name:'Submit',exact:true}).click();

            if(validity.toLowerCase()==="valid"){
                const logout=page.getByText("Logged In Successfully")
                await expect(logout).toBeVisible({timeout:5000});
            } else{
                const errormsg=page.getByText("Your password is invalid!");
                await expect(errormsg).toBeVisible({timeout:5000});
            }
        })
    }
})

