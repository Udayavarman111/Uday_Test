# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Create Note for Personal
- Location: tests\Assignment\Excercise2.spec.js:27:13

# Error details

```
Test timeout of 80000ms exceeded while running "afterEach" hook.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "API testing services" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: API testing services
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
          - link "Google Cloud certifications" [ref=e44] [cursor=pointer]:
            - generic "Google Cloud certifications" [ref=e45]
            - img [ref=e47]
          - link "API testing courses" [ref=e49] [cursor=pointer]:
            - generic "API testing courses" [ref=e50]
            - img [ref=e52]
          - link "REST API examples" [ref=e54] [cursor=pointer]:
            - generic "REST API examples" [ref=e55]
            - img [ref=e57]
          - link "API testing practice" [ref=e59] [cursor=pointer]:
            - generic "API testing practice" [ref=e60]
            - img [ref=e62]
          - link "Web development bootcamps" [ref=e64] [cursor=pointer]:
            - generic "Web development bootcamps" [ref=e65]
            - img [ref=e67]
          - link "Networking" [ref=e69] [cursor=pointer]:
            - generic "Networking" [ref=e70]
            - img [ref=e72]
          - link "Automation tools subscriptions" [ref=e74] [cursor=pointer]:
            - generic "Automation tools subscriptions" [ref=e75]
            - img [ref=e77]
          - link "Testing courses" [ref=e79] [cursor=pointer]:
            - generic "Testing courses" [ref=e80]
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
        - generic [ref=e96]:
          - navigation [ref=e99]:
            - generic [ref=e100]:
              - link "MyNotes" [ref=e101] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e102]
                - text: MyNotes
              - list [ref=e111]:
                - listitem [ref=e112]:
                  - link "Profile" [ref=e113] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e114]:
                  - button "Logout" [ref=e115] [cursor=pointer]
          - generic [ref=e117]:
            - generic [ref=e123]:
              - textbox "Search notes..." [ref=e124]
              - button "Search" [ref=e125] [cursor=pointer]
            - generic [ref=e126]:
              - generic [ref=e128]:
                - button "All" [ref=e129] [cursor=pointer]
                - button "Home•" [ref=e130] [cursor=pointer]
                - button "Work•" [ref=e131] [cursor=pointer]
                - button "Personal•" [ref=e132] [cursor=pointer]
              - button "+ Add Note" [ref=e134] [cursor=pointer]
            - generic [ref=e137]:
              - text: You have 5/8 notes completed in the all categories
              - link "JavaScript development course" [ref=e138] [cursor=pointer]:
                - img [ref=e140]
                - text: JavaScript development course
            - generic [ref=e142]:
              - generic [ref=e144]:
                - generic [ref=e145]: Playwright_Notes_API
                - generic [ref=e146]:
                  - paragraph [ref=e147]: Done via API
                  - paragraph [ref=e148]: April 27, 2026 at 06:46:47
                - generic [ref=e149]:
                  - checkbox [ref=e150]
                  - generic [ref=e151]:
                    - link "View" [ref=e152] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef065781124e029858f679
                    - button "Edit" [ref=e153] [cursor=pointer]
                    - button "Delete" [ref=e154] [cursor=pointer]
              - generic [ref=e156]:
                - generic [ref=e157]: Playwright_Notes_API
                - generic [ref=e158]:
                  - paragraph [ref=e159]: Done via API
                  - paragraph [ref=e160]: April 27, 2026 at 06:44:05
                - generic [ref=e161]:
                  - checkbox [ref=e162]
                  - generic [ref=e163]:
                    - link "View" [ref=e164] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef05b581124e029858f63c
                    - button "Edit" [ref=e165] [cursor=pointer]
                    - button "Delete" [ref=e166] [cursor=pointer]
              - generic [ref=e168]:
                - generic [ref=e169]: Playwright_Notes_API
                - generic [ref=e170]:
                  - paragraph [ref=e171]: Done via API
                  - paragraph [ref=e172]: April 27, 2026 at 06:43:44
                - generic [ref=e173]:
                  - checkbox [ref=e174]
                  - generic [ref=e175]:
                    - link "View" [ref=e176] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef05a081124e029858f61a
                    - button "Edit" [ref=e177] [cursor=pointer]
                    - button "Delete" [ref=e178] [cursor=pointer]
              - generic [ref=e180]:
                - generic [ref=e181]: Personal Note
                - generic [ref=e182]:
                  - paragraph [ref=e183]: Personal Desc
                  - paragraph [ref=e184]:
                    - text: April 28, 2026 at 13:54:23
                    - link "Web UI testing" [ref=e185] [cursor=pointer]:
                      - img [ref=e187]
                      - text: Web UI testing
                - generic [ref=e189]:
                  - checkbox [checked] [ref=e190]
                  - generic [ref=e191]:
                    - link "View" [ref=e192] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0bc0f81124e0298597dea
                    - button "Edit" [ref=e193] [cursor=pointer]
                    - button "Delete" [ref=e194] [cursor=pointer]
              - generic [ref=e196]:
                - generic [ref=e197]: Work Note
                - generic [ref=e198]:
                  - paragraph [ref=e199]: Work Desc
                  - paragraph [ref=e200]: April 28, 2026 at 13:54:07
                - generic [ref=e201]:
                  - checkbox [checked] [ref=e202]
                  - generic [ref=e203]:
                    - link "View" [ref=e204] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0bbff81124e0298597de4
                    - button "Edit" [ref=e205] [cursor=pointer]
                    - button "Delete" [ref=e206] [cursor=pointer]
              - generic [ref=e208]:
                - generic [ref=e209]: Check
                - generic [ref=e210]:
                  - paragraph [ref=e211]: Description
                  - paragraph [ref=e212]: April 28, 2026 at 11:43:00
                - generic [ref=e213]:
                  - checkbox [checked] [ref=e214]
                  - generic [ref=e215]:
                    - link "View" [ref=e216] [cursor=pointer]:
                      - /url: /notes/app/notes/69f09d4481124e0298595838
                    - button "Edit" [ref=e217] [cursor=pointer]
                    - button "Delete" [ref=e218] [cursor=pointer]
              - generic [ref=e220]:
                - generic [ref=e221]: status
                - generic [ref=e222]:
                  - paragraph [ref=e223]: status
                  - paragraph [ref=e224]: April 28, 2026 at 11:27:29
                - generic [ref=e225]:
                  - checkbox [checked] [ref=e226]
                  - generic [ref=e227]:
                    - link "View" [ref=e228] [cursor=pointer]:
                      - /url: /notes/app/notes/69f099a181124e0298595779
                    - button "Edit" [ref=e229] [cursor=pointer]
                    - button "Delete" [ref=e230] [cursor=pointer]
              - generic [ref=e232]:
                - generic [ref=e233]: Check
                - generic [ref=e234]:
                  - paragraph [ref=e235]: Description
                  - paragraph [ref=e236]: April 28, 2026 at 11:15:36
                - generic [ref=e237]:
                  - checkbox [checked] [ref=e238]
                  - generic [ref=e239]:
                    - link "View" [ref=e240] [cursor=pointer]:
                      - /url: /notes/app/notes/69f096d881124e029859570a
                    - button "Edit" [ref=e241] [cursor=pointer]
                    - button "Delete" [ref=e242] [cursor=pointer]
      - insertion [ref=e244]:
        - generic [ref=e247]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e249]: Discover more
          - link "Software" [ref=e250] [cursor=pointer]:
            - generic "Software" [ref=e251]
            - img [ref=e253]
          - link "Programming" [ref=e255] [cursor=pointer]:
            - generic "Programming" [ref=e256]
            - img [ref=e258]
          - link "Development Tools" [ref=e260] [cursor=pointer]:
            - generic "Development Tools" [ref=e261]
            - img [ref=e263]
          - link "Noise cancelling headphones" [ref=e265] [cursor=pointer]:
            - generic "Noise cancelling headphones" [ref=e266]
            - img [ref=e268]
          - link "Writers Resources" [ref=e270] [cursor=pointer]:
            - generic "Writers Resources" [ref=e271]
            - img [ref=e273]
          - link "Computer Science" [ref=e275] [cursor=pointer]:
            - generic "Computer Science" [ref=e276]
            - img [ref=e278]
          - link "Software testing tips" [ref=e280] [cursor=pointer]:
            - generic "Software testing tips" [ref=e281]
            - img [ref=e283]
          - link "Project management software" [ref=e285] [cursor=pointer]:
            - generic "Project management software" [ref=e286]
            - img [ref=e288]
  - contentinfo [ref=e290]:
    - generic [ref=e295]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e296]
      - paragraph [ref=e297]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e298] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e300] [cursor=pointer]
  - insertion [ref=e302]:
    - iframe [ref=e305]:
      - generic [ref=f86e3]:
        - button [ref=f86e4]:
          - img [ref=f86e5]
        - generic [ref=f86e7]:
          - button "Replay" [ref=f86e15]:
            - img [ref=f86e17] [cursor=pointer]
          - button "Learn more" [ref=f86e24] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | let page;
  4  | 
  5  | // 🔹 Test Data (same JS file)
  6  | const testData = [
  7  |   { category: 'Personal', title: 'Personal Note', desc: 'Personal Desc' },
  8  |   { category: 'Work', title: 'Work Note', desc: 'Work Desc' },
  9  |   { category: 'Home', title: 'Home Note', desc: 'Home Desc' }
  10 | ];
  11 | 
  12 | test.beforeAll(async ({ browser }) => {
  13 |     //Browser without cache and cookies to avoid any flakiness in test execution
  14 |     //const context = await browser.newContext();
  15 |     //const page = await context.newPage();
  16 |     page = await browser.newPage();
  17 |     await page.goto('https://practice.expandtesting.com/notes/app/login');  
  18 |     await page.getByTestId('login-email').fill('uday1@abc.com');  
  19 |     await page.getByTestId('login-password').fill('testing123');
  20 |     await page.getByTestId('login-submit').click();  
  21 |     });
  22 | 
  23 | // 🔹 Parametrized tests
  24 |     for (const data of testData) {   
  25 | 
  26 |         //test('tests', async ({ page }) => {   
  27 |         test(`Create Note for ${data.category}`, async () => { 
  28 |         await page.getByTestId('add-new-note').click();
  29 |         await page.getByTestId('note-category').selectOption(data.category);
  30 |         await page.getByTestId('note-completed').check();  
  31 |         await page.getByTestId('note-title').fill(data.title); 
  32 |         await page.getByTestId('note-description').fill(data.desc);
  33 |         await page.getByTestId('note-submit').click(); 
  34 |         //await expect(page.getByTestId('notes-list')).toContainText('Playwright_Notes_API'); 
  35 |         //await expect(page.getByTestId('notes-list')).toContainText('Done via API');
  36 |         
  37 |         });
  38 | 
> 39 |         test.afterEach(async ({ page }) => {
     |              ^ Test timeout of 80000ms exceeded while running "afterEach" hook.
  40 |             await page.getByTestId('logout').click();
  41 |         });                           
  42 | }
  43 | 
  44 | 
```