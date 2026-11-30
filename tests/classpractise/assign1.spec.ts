// Create 5 different test cases for an e-commerce application.

// Use a different annotation for each test:

// 1. Login Test – Run only this test for debugging using test.only().
// 2. Search Test – Skip this test because the search feature is temporarily unavailable using test.skip().
// 3. Payment Test – Mark this test as expected to fail because of a known bug using http://test.fail().
// 4. Order History Test – Mark this test as needing a fix using test.fixme().
// 5. Report Generation Test – Mark this test as slow because it takes more time to execute using test.slow().

import {test} from '@playwright/test';

test.skip("logintest",async({})=>{
console.log("Login test executed");

});

test.fail("Searchtest",async({})=>{
console.log("Search test executed");

});

test.fixme("Payment Test",async({})=>{
    console.log("Payment test executed");
    
});

test.slow("Orderhistorytest",async({})=>{
    console.log("Order history executed");
    
});
test("Reportgeneration",async({})=>{
    console.log("Report generation executed");
    
});



// Requirements
// Use these 5 annotations:

// test.only()
// test.skip()
// http://test.fail()
// test.fixme()
// test.slow()

// For each test, simply print a message such as:

// "Login test executed"
// "Search test executed"
// "Payment test executed"
// "Order history executed"
// "Report generation executed"

// Task: Run the script and observe how each annotation affects test execution. 