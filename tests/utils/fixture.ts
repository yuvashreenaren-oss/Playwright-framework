import {test as base,expect} from "@playwright/test";

type MyFixtures = {
  authenticatedPage: import('@playwright/test').Page;
};

export const customtest = base.extend<MyFixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("susi@123.com");
    await page.locator("#userPassword").fill("Wiki#123456");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    

    // Make the logged-in page available to tests
    await use(page);

    // Cleanup after the test
    await context.close();
  },
});

export { expect };