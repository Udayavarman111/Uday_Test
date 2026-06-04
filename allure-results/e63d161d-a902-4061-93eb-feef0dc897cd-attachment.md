# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Third_Excercise_Using_CSV.spec.js >> login to app: TC3 
- Location: tests\Assignment\Third_Excercise_Using_CSV.spec.js:19:13

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: locator.click: Test timeout of 80000ms exceeded.
Call log:
  - waiting for getByTestId('logout')
    - locator resolved to <button data-testid="logout" class="btn btn-outline-danger">Logout</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div role="dialog" tabindex="-1" aria-modal="true" class="modal modal-background fade show bg-black bg-opacity-75">…</div> from <div class="row mt-3">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for navigation to finish...
    - navigated to "https://practice.expandtesting.com/notes/app/login"
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Software Testing tutorials" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Software Testing tutorials
  - banner [ref=e10]:
    - navigation "Main navigation" [ref=e11]:
      - link "SUT" [ref=e12] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e13]'
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button "Demos" [ref=e17] [cursor=pointer]
          - listitem [ref=e18]:
            - link "Tools" [ref=e19] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e20]:
            - link "Tips" [ref=e21] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e22]:
            - link "Test Cases" [ref=e23] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e24]:
            - link "API Testing" [ref=e25] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e26]:
            - link "About" [ref=e27] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e28] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e29]:
    - paragraph [ref=e34]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e35] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e36]:
      - insertion [ref=e38]:
        - generic [ref=e41]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e43]: Discover more
          - link "Computer Science" [ref=e44] [cursor=pointer]:
            - generic "Computer Science" [ref=e45]
            - img [ref=e47]
          - link "React app development" [ref=e49] [cursor=pointer]:
            - generic "React app development" [ref=e50]
            - img [ref=e52]
          - link "REST API training" [ref=e54] [cursor=pointer]:
            - generic "REST API training" [ref=e55]
            - img [ref=e57]
          - link "Web Apps & Online Tools" [ref=e59] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e60]
            - img [ref=e62]
          - link "API testing services" [ref=e64] [cursor=pointer]:
            - generic "API testing services" [ref=e65]
            - img [ref=e67]
          - link "Email" [ref=e69] [cursor=pointer]:
            - generic "Email" [ref=e70]
            - img [ref=e72]
          - link "Email & Messaging" [ref=e74] [cursor=pointer]:
            - generic "Email & Messaging" [ref=e75]
            - img [ref=e77]
          - link "Test case templates" [ref=e79] [cursor=pointer]:
            - generic "Test case templates" [ref=e80]
            - img [ref=e82]
      - generic [ref=e86]:
        - navigation "breadcrumb mb-2" [ref=e87]:
          - list [ref=e88]:
            - listitem [ref=e89]:
              - link "Practice" [ref=e90] [cursor=pointer]:
                - /url: /
            - listitem [ref=e91]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e92] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e98]:
          - heading "Login" [level=1] [ref=e99]
          - generic [ref=e103]:
            - generic [ref=e104]:
              - text: Your session has expired. Please login again to continue.
              - link "Application software demos" [ref=e105] [cursor=pointer]:
                - img [ref=e107]
                - text: Application software demos
            - button [ref=e109] [cursor=pointer]
          - generic [ref=e110]:
            - generic [ref=e111]:
              - generic [ref=e112]:
                - generic [ref=e113]: Email address
                - textbox "Email address" [ref=e114]
              - generic [ref=e115]:
                - generic [ref=e116]: Password
                - link "Forgot password" [ref=e117] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e118]
            - button "Login" [ref=e120] [cursor=pointer]
          - generic [ref=e121]:
            - link "Login with Google" [ref=e122] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e123] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
            - link "Secure login solutions" [ref=e124] [cursor=pointer]:
              - img [ref=e126]
              - text: Secure login solutions
          - generic [ref=e128]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e129] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e131]:
        - generic [ref=e134]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e136]: Discover more
          - link "Programming" [ref=e137] [cursor=pointer]:
            - generic "Programming" [ref=e138]
            - img [ref=e140]
          - link "Software" [ref=e142] [cursor=pointer]:
            - generic "Software" [ref=e143]
            - img [ref=e145]
          - link "Automation testing tools" [ref=e147] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e148]
            - img [ref=e150]
          - link "Development Tools" [ref=e152] [cursor=pointer]:
            - generic "Development Tools" [ref=e153]
            - img [ref=e155]
          - link "Search Engines" [ref=e157] [cursor=pointer]:
            - generic "Search Engines" [ref=e158]
            - img [ref=e160]
          - link "Automation practice platform" [ref=e162] [cursor=pointer]:
            - generic "Automation practice platform" [ref=e163]
            - img [ref=e165]
          - link "UI testing examples" [ref=e167] [cursor=pointer]:
            - generic "UI testing examples" [ref=e168]
            - img [ref=e170]
          - link "AI Tools, Chatbots & Virtual Assistants" [ref=e172] [cursor=pointer]:
            - generic "AI Tools, Chatbots & Virtual Assistants" [ref=e173]
            - img [ref=e175]
  - contentinfo [ref=e177]:
    - generic [ref=e182]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e183]
      - paragraph [ref=e184]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e185] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e187] [cursor=pointer]
  - insertion [ref=e189]:
    - iframe [ref=e192]:
      - generic [ref=f89e3]:
        - button [ref=f89e4]:
          - img [ref=f89e5]
        - generic [ref=f89e7]:
          - generic [ref=f89e9]:
            - generic [ref=f89e13]:
              - button "Play video" [ref=f89e17] [cursor=pointer]:
                - img [ref=f89e18]
              - button "Unmute video" [ref=f89e23] [cursor=pointer]
            - button "Replay" [ref=f89e31]:
              - img [ref=f89e33] [cursor=pointer]
            - img [ref=f89e38]
          - button "Learn more" [ref=f89e45] [cursor=pointer]
  - generic [ref=e193]:
    - generic [ref=e194] [cursor=pointer]:
      - img [ref=e196]
      - link "Go to shopping options for Programming" [ref=e198]: Programming
    - button "Close shopping anchor" [ref=e199]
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
  35 |         await expect(page.getByTestId('notes-list')).toContainText(data.title);        
> 36 |         await page.getByTestId('logout').click();
     |                                          ^ Error: locator.click: Test timeout of 80000ms exceeded.
  37 |         });                                  
  38 |     }
  39 | 
```