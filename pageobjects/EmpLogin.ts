import { Page, Locator } from "@playwright/test"

class EmpLogin {
    page: Page;
    username: Locator;
    password: Locator;
    login: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.login = page.getByRole("button", { name: " Login " });
    }

    async goto() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    }

    async validEmplogin(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.login.click();
    }
}

export default EmpLogin