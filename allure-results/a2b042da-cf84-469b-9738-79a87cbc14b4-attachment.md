# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Third_Excercise_Using_CSV.spec.js >> login to app: TC1 
- Location: tests\Assignment\Third_Excercise_Using_CSV.spec.js:19:13

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('notes-list')
Expected substring: "Personal Note"
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 80000ms
  - waiting for getByTestId('notes-list')
    - waiting for" https://practice.expandtesting.com/notes/app/login" navigation to finish...
    - navigated to "https://practice.expandtesting.com/notes/app/login"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Software Testing tutorials" [ref=e5] [cursor=pointer]:
      - generic [ref=e6]:
        - img [ref=e8]
        - text: Software
      - text: Testing tutorials
  - banner [ref=e11]:
    - navigation "Main navigation" [ref=e12]:
      - link "SUT" [ref=e13] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e14]'
        - text: Practice
      - generic [ref=e15]:
        - list [ref=e16]:
          - listitem [ref=e17]:
            - button "Demos" [ref=e18] [cursor=pointer]
          - listitem [ref=e19]:
            - link "Tools" [ref=e20] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e21]:
            - link "Tips" [ref=e22] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e23]:
            - link "Test Cases" [ref=e24] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e25]:
            - link "API Testing" [ref=e26] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e27]:
            - link "About" [ref=e28] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e29] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e30]:
    - paragraph [ref=e35]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e36] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e37]:
      - insertion [ref=e39]:
        - generic [ref=e42]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e44]: Discover more
          - link "React application development" [ref=e45] [cursor=pointer]:
            - generic "React application development" [ref=e46]
            - img [ref=e48]
          - link "Playwright automation guide" [ref=e50] [cursor=pointer]:
            - generic "Playwright automation guide" [ref=e51]
            - img [ref=e53]
          - link "Dictionaries & Encyclopedias" [ref=e55] [cursor=pointer]:
            - generic "Dictionaries & Encyclopedias" [ref=e56]
            - img [ref=e58]
          - link "Mobile Apps & Add-Ons" [ref=e60] [cursor=pointer]:
            - generic "Mobile Apps & Add-Ons" [ref=e61]
            - img [ref=e63]
          - link "Google login setup" [ref=e65] [cursor=pointer]:
            - generic "Google login setup" [ref=e66]
            - img [ref=e68]
          - link "OAuth integration services" [ref=e70] [cursor=pointer]:
            - generic "OAuth integration services" [ref=e71]
            - img [ref=e73]
          - link "React app development" [ref=e75] [cursor=pointer]:
            - generic "React app development" [ref=e76]
            - img [ref=e78]
          - link "Networking" [ref=e80] [cursor=pointer]:
            - generic "Networking" [ref=e81]
            - img [ref=e83]
      - generic [ref=e87]:
        - navigation "breadcrumb mb-2" [ref=e88]:
          - list [ref=e89]:
            - listitem [ref=e90]:
              - link "Practice" [ref=e91] [cursor=pointer]:
                - /url: /
            - listitem [ref=e92]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e93] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e99]:
          - heading "Login" [level=1] [ref=e100]
          - generic [ref=e104]:
            - generic [ref=e105]:
              - text: Your session has expired. Please login again to continue.
              - link "Application software demos" [ref=e106] [cursor=pointer]:
                - generic [ref=e107]:
                  - img [ref=e109]
                  - text: Application
                - text: software demos
            - button [ref=e111] [cursor=pointer]
          - generic [ref=e112]:
            - generic [ref=e113]:
              - generic [ref=e114]:
                - generic [ref=e115]: Email address
                - textbox "Email address" [ref=e116]
              - generic [ref=e117]:
                - generic [ref=e118]: Password
                - link "Forgot password" [ref=e119] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e120]
            - button "Login" [ref=e122] [cursor=pointer]
          - generic [ref=e123]:
            - link "Login with Google" [ref=e124] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e125] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
            - link "Secure login solutions" [ref=e126] [cursor=pointer]:
              - generic [ref=e127]:
                - img [ref=e129]
                - text: Secure
              - text: login solutions
          - generic [ref=e131]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e132] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e134]:
        - generic [ref=e137]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e139]: Discover more
          - link "Development Tools" [ref=e140] [cursor=pointer]:
            - generic "Development Tools" [ref=e141]
            - img [ref=e143]
          - link "Software" [ref=e145] [cursor=pointer]:
            - generic "Software" [ref=e146]
            - img [ref=e148]
          - link "Automation testing tools" [ref=e150] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e151]
            - img [ref=e153]
          - link "Programming" [ref=e155] [cursor=pointer]:
            - generic "Programming" [ref=e156]
            - img [ref=e158]
          - link "Software Testing tutorials" [ref=e160] [cursor=pointer]:
            - generic "Software Testing tutorials" [ref=e161]
            - img [ref=e163]
          - link "Selenium WebDriver course" [ref=e165] [cursor=pointer]:
            - generic "Selenium WebDriver course" [ref=e166]
            - img [ref=e168]
          - link "Computer Science" [ref=e170] [cursor=pointer]:
            - generic "Computer Science" [ref=e171]
            - img [ref=e173]
          - link "UI testing examples" [ref=e175] [cursor=pointer]:
            - generic "UI testing examples" [ref=e176]
            - img [ref=e178]
  - contentinfo [ref=e180]:
    - generic [ref=e185]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e186]
      - paragraph [ref=e187]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e188] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e190] [cursor=pointer]
  - generic [ref=e192]:
    - generic [ref=e193] [cursor=pointer]:
      - img [ref=e195]
      - link "Go to shopping options for Software" [ref=e197]: Software
    - button "Close shopping anchor" [ref=e198]
```

# Test source

```ts
  1  | //Run "npm install csv" to install the full csv module or run npm install csv-parse 
  2  | //if you are only interested by the CSV parser.
  3  | 
  4  | import { readFileSync } from 'fs';
  5  | import { join } from 'path';
  6  | import { test, expect } from '@playwright/test';
  7  | import { parse } from 'csv-parse/sync';
  8  | // parse is used to convert the csv format to json format which is easy for playwright to read
  9  | const records = parse(readFileSync(join('./tests/TestData', 'Third_Excercise.csv')), {
  10 |   columns: true,
  11 |   skip_empty_lines: true
  12 | });
  13 | 
  14 | //let page;
  15 | 
  16 | // 🔹 Parametrized tests
  17 |     for (const data of records) {   
  18 | 
  19 |         test(`login to app: ${data.test_case} `, async ({ page }) => {
  20 |         //Browser without cache and cookies to avoid any flakiness in test execution
  21 |         //const context = await browser.newContext();
  22 |         //const page = await context.newPage();
  23 |        // page = await browser.newPage();
  24 |         await page.goto('https://practice.expandtesting.com/notes/app/login');  
  25 |         await page.getByTestId('login-email').fill('uday1@abc.com');  
  26 |         await page.getByTestId('login-password').fill('testing123');
  27 |         await page.getByTestId('login-submit').click();  
  28 |        
  29 |         await page.getByTestId('add-new-note').click();
  30 |         await page.getByTestId('note-category').selectOption(data.category);
  31 |         await page.getByTestId('note-completed').check();  
  32 |         await page.getByTestId('note-title').fill(data.title); 
  33 |         await page.getByTestId('note-description').fill(data.desc);
  34 |         await page.getByTestId('note-submit').click(); 
> 35 |         await expect(page.getByTestId('notes-list')).toContainText(data.title);        
     |                                                      ^ Error: expect(locator).toContainText(expected) failed
  36 |         await page.getByTestId('logout').click();
  37 |         });                                  
  38 |     }
  39 | 
```