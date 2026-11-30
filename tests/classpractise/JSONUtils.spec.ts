import{test} from "@playwright/test"

import { readJson } from "../utils/JSONUtils"

let data = readJson("C:/Users/yuvas/OneDrive/Desktop/Playwright/DDT/jsondatawithPOM.json")

test("json",async()=>{
    console.log(data.valid)
})

