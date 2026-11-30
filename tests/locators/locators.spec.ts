import {test} from '@playwright/test'

test('login',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
    await page.getByPlaceholder('Enter your name').fill("Yuvashree");
    await page.getByLabel('Email Id').fill('yuvashree@infy.com');
    await page.getByPlaceholder()
})