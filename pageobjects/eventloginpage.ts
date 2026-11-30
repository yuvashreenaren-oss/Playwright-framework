import { Page, Locator } from "@playwright/test";
class eventloginpage {
    page: Page;
    username: Locator;
    password: Locator;
    signin: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator("//input[@id='email']");
        this.password = page.locator("//input[@id='password']");
        this.signin = page.locator("//button[@type='submit']");

    }

    async goto() {
        await this.page.goto("https://eventhub.rahulshettyacademy.com/login");
        
    }

    async validlogin(username:string,password:string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signin.click();
    }
}
export default eventloginpage

