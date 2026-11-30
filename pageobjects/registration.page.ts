import { Locator, Page } from "@playwright/test";

class registration{
    page:Page;
    Name:Locator;
    Lastname:Locator;
    Email:Locator;
    Gender:Locator;
    Mobile:Locator;
    DOB:Locator;
    Subjects:Locator;
    Hobbies:Locator;
    Picture:Locator;
    Currentaddress:Locator;
    // State:Locator;
    // Statevalue:Locator;
    // City:Locator;
    // Cityvalue:Locator;
    Submit:Locator;
    Confirmationmsg:Locator;
    Close:Locator;

    constructor(page:Page){
        this.page=page;
        this.Name=page.getByPlaceholder("First Name",{exact:true});
        this.Lastname=page.getByPlaceholder("Last Name",{exact:true});
        this.Email=page.getByPlaceholder("name@example.com",{exact:true});
        this.Gender=page.locator("#gender-radio-2");
        this.Mobile=page.getByPlaceholder("Mobile Number",{exact:true});
        this.DOB=page.locator('#dateOfBirthInput');
        this.Subjects=page.locator(".subjects-auto-complete__input")
        this.Hobbies=page.getByRole('checkbox', { name: 'Reading' });
        this.Picture=page.getByRole('button', { name: 'Choose File' });
        this.Currentaddress=page.getByRole('textbox', { name: 'Current Address' });
        // this.State=page.locator("state");
        // this.Statevalue=page.getByText('NCR',{exact:true});
        // this.City=page.locator("city");
        // this.Cityvalue=page.getByText('Delhi',{exact:true});
        this.Submit=page.getByRole("button",{name:"Submit",exact:true});
        this.Confirmationmsg=page.getByText("Thanks for submitting the form");
        this.Close=page.getByRole('button', { name: 'Close' });
        

    }
    

}
export default registration