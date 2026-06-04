# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login_all_testcase_Calling_AbstractPage.spec.js >> Login / Logout Flow @smoke >> Execute all login scenarios from JSON
- Location: tests\ZeroBank_Test_PageObject\login_all_testcase_Calling_AbstractPage.spec.js:30:7

# Error details

```
Error: ENOENT: no such file or directory, open 'C:\PlayWright_Training\tests\ZeroBank_Test_PageObject\TestData\login_tcs.json'
```

# Test source

```ts
  1  |   import { page } from '@playwright/test';
  2  |   const fs = require('fs');
  3  |   const xlsx = require('xlsx');
  4  |   import { parse } from 'csv-parse/sync';
  5  | 
  6  | export class AbstractPage {
  7  |    page= page
  8  | 
  9  |   constructor(page= page) {
  10 |     this.page = page
  11 |   }
  12 | 
  13 |   async wait() {
  14 |     //await this.page.waitForTimeout(process.env.settime)
  15 |     await this.page.waitForTimeout(3000)
  16 |   }
  17 | // This is related to JSON
  18 |   async readDataFromJSONFile(fileName) {
  19 |     // Reads the JSON file and returns the parsed data
> 20 |     const data = fs.readFileSync(fileName)
     |                     ^ Error: ENOENT: no such file or directory, open 'C:\PlayWright_Training\tests\ZeroBank_Test_PageObject\TestData\login_tcs.json'
  21 |     return JSON.parse(data);
  22 |   }
  23 | 
  24 |   // This is related to Excel
  25 |   async readDataFromExcelFile(fileName, sheetName) {
  26 |     // Reads the Excel file and returns the parsed data
  27 |     const workbook = xlsx.readFile(fileName);
  28 |     const sheetNameList = workbook.SheetNames;
  29 |     return xlsx.utils.sheet_to_json(workbook.Sheets[sheetNameList[sheetName]]);
  30 |   }
  31 | 
  32 |   // This is related to CSV
  33 |   async readDataFromCSVFile(fileName) {
  34 |     // Reads the CSV file and returns the parsed data
  35 |     const records = parse(readFileSync(fileName), {
  36 |       columns: true,
  37 |       skip_empty_lines: true
  38 |     });
  39 |     return records;
  40 |   }
  41 | 
  42 | 
  43 | 
  44 | }
  45 | 
```