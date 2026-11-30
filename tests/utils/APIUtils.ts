class APIUtils{

    constructor(apiContext){
        this.apiContext=apiContext;
    }
async getToken(){
const loginresponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:loginpayload});
expect (loginresponse.ok()).toBeTruthy();
const LoginResJson= await loginresponse.json();
token= LoginResJson.token;
if (typeof token !== "string" || token.length === 0) {
throw new Error("Login token is missing or invalid");
}


console.log(token);
return token
}

}