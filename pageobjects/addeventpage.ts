import{Page,Locator}from "@playwright/test"
class addeventpage{
page:Page;
event:Locator;
button:Locator;
customizedmovie:Locator;
describeevent:Locator;
select:Locator;
city:Locator;
venue:Locator;
date:Locator;
Price:Locator;
totalseats:Locator;
addevent:Locator;

    constructor(page:Page){
this.page=page;
this.event=page.locator("//a[text()='Events']");
this.button=page.locator("//button[@type='button']");
this.customizedmovie=page.locator("//input[@id='event-title-input']");
this.describeevent=page.locator("//textarea[@placeholder='Describe the event…']");
this.select=page.locator("//select[@id='category']");
this.city=page.getByLabel("City");
this.venue=page.getByLabel("Venue");
this.date=page.getByLabel("Event Date & Time");
this.Price=page.getByLabel("Price");
this.totalseats=page.getByLabel("Total Seats");
this.addevent=page.getByRole("button",{name:"Add Event"});
    }

    async addevents(){
        await this.event.click();
        await this.page.pause();
        await this.button.click();
        await this.customizedmovie.fill("Customized movie");
        await this.describeevent.fill("Im doing my assingement for end to end testing");
        await this.select.selectOption("Conference");
        await this.city.fill("Chennai");
        await this.venue.fill("No 12/32 first street");
        await this.date.fill("2026-10-06T22:37");
        await this.Price.fill("12");
        await this.totalseats.fill("34");
        await this.addevent.click();


    }
}

export default addeventpage;
