import { Page,Locator } from "@playwright/test";

class LoginPage{

    page:Page;
    username:Locator;
    password:Locator;
    signin:Locator;
    constructor(page:Page){
        this.page=page;
        this.username=page.locator("#userEmail");
        this.password=page.locator("#userPassword");
        this.signin=page.locator("#login");
    }
async goto(){
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");

}

async Validlogin(username:string,password:string)
{
await this.username.fill(username);
await this.password.fill(password);
await this.signin.click();
}
    
    


}

export default LoginPage;