import{test,expect} from "@playwright/test";
import LoginPage from "../../pageobjects/loginPage";
test("login using POM",async({page})=>{
const login=new LoginPage(page);
await login.goto();
await login.Validlogin("susi@123.com","Wiki#123456");


})