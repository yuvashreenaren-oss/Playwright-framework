import {test,expect,request} from "@playwright/test";
const {APIUtils}=import('../utils/APIUtils')
const loginpayload={userEmail: "susi@123.com", userPassword: "Wiki#123456"};
const orderpayload={orders: [{country: "Bahrain", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token:string|undefined;
let orderId: string;
let responses:string;

test.beforeAll("apipractise",async()=>{
const apiContext=await request.newContext();
const loginresponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:loginpayload});
expect (loginresponse.ok()).toBeTruthy();
const LoginResJson= await loginresponse.json();
token= LoginResJson.token;
if (typeof token !== "string" || token.length === 0) {
throw new Error("Login token is missing or invalid");
}


console.log(token);
const orderresponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
data:orderpayload,
headers:{ 'authorization':token, 'Content-Type':"application/json" },
});
const orderResJson=await orderresponse.json();
console.log(orderResJson);

orderId=orderResJson.orders[0]
})



test("loginwithApisession",async({page})=>{

    page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },token);
    
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows=await page.locator("tbody tr");
    await page.pause;
    
    //for(let i=0; i<await rows.count();i++){
      //  const roworderID=await rows.nth(i).locator("th").textContent();
        //        if( await responses.orderId.includes(roworderID)){
       //await rows.nth(i).locator("button").first().click();
      // break;
      //  }
   // }
})