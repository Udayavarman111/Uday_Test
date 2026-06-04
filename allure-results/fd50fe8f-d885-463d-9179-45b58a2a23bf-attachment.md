# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Create Note for Home
- Location: tests\Assignment\Excercise2.spec.js:27:13

# Error details

```
"afterAll" hook timeout of 80000ms exceeded.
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
    - insertion [ref=e33]:
      - generic [ref=e36]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=e38]: Discover more
        - link "Automation testing tools" [ref=e39] [cursor=pointer]:
          - generic "Automation testing tools" [ref=e40]
          - img [ref=e42]
        - link "Programming" [ref=e44] [cursor=pointer]:
          - generic "Programming" [ref=e45]
          - img [ref=e47]
        - link "Development Tools" [ref=e49] [cursor=pointer]:
          - generic "Development Tools" [ref=e50]
          - img [ref=e52]
    - paragraph [ref=e55]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e56] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e57]:
      - insertion [ref=e59]:
        - iframe [ref=e61]:
          - iframe [ref=f55e1]:
            - generic [active]:
              - generic [ref=f58e1]:
                - generic [ref=f58e2]:
                  - generic:
                    - img [ref=f58e6] [cursor=pointer]
                    - button [ref=f58e8] [cursor=pointer]:
                      - img [ref=f58e9]
                - insertion [ref=f58e16]:
                  - generic [ref=f58e17]:
                    - link "Click Here" [ref=f58e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CXjGpn6_xafPLFLHBpt8Pjv3S0QSX1IvLhgGLpav7gBXf5KK9wAEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEpQJP0NVtPZfEmazBlTBtw1X4lRmCkfunYD1CX-n9id9Ga6SN3FpB9-L9mqlHi_BUxH9T1SVOJju8dCpwppztSrfqSGfx74G9qqG8Aca87QG1conR7V5vrRUPXNW4UajZkrNNntjrqH__EnQHVYhn0WXfksGQi_UjTOR4ry6x4MkjOQuR2tDo9MU83qd7DmD1o5ZWI_qekWCfM1D99Vz0d5EmpNwsruF07Me42CLvRKm_vNajuWBAVkLjOx4DtQqxJAOmjNvwRSItLmOedhCV4aLiFHs6bBC-7gLMfWromZfhwlwslo4tGpIAaRQMtL5o_QRrfg1us_oh-FZ2ey4iU7JDXTcIW4_s_RsJ-svyjgiNd8dGM56u0wUuFRgRHgBmYVHj0MtZJ8AE7ZfW2pQF4AQDiAWr-I25U5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOliUyaKwwZKUA4AKAZgLAcgLAYAMAaoNAklO6g0TCOSepLDBkpQDFbGg6QUdjr40SvANAYgOCbATpLLoIdgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAqLwHQRIKMjQwNjMzNTc0MxgBshgFGE0iAQDQGQHYGQE&ae=1&num=1&cid=CAQS6QEABaugfcvzSYqhNBIkjREPPCsPNNEYsQ5xKv6WEKBTleTk8ntUI9Jio2kvHRx6vNJ87-lGZepgGs2OiE48T8L75dC8xchQ5I4j2hfQ2n8TLXiV2eTdy6UHQXwBjsnLMHroJXlF8dIZ6LHiONQoWOw19YmBathHr89KSwc_YTRyOcz8Ifmb9JS1LP2_0gI1vdhPaR1Jqi8-eZhhs0R79CPaSfLkXzGjhPt2Y5gDo70rMwz_pYsktyWhn1xsagxU-Wr1_yRDPuE3NX7Ad28spGZU16MpgboMC6HFK0Dkv1CvFPJsq781n6zb9BgB&sig=AOD64_37FsXxaY4hk14FMs3WMahJcghtGg&client=ca-pub-1056034821646296&dbm_c=AKAmf-Au_KvoZj_v7yW2LHl5ydchV0WDlqP8R0yBkIc6N7_XleO7Nb99gyH3C-dQIY1dJKxuD-7WMIJKRt9QZAf1PvsAgFFQaS0JjQCfUgGgvYgCqY6HELXUc3HmYEvRdcssmTkEP9MMQVcD5idHF4ywlW7EoszX0JsoBudx6jNesmINoADTuUPaMKy_o1hOPGrS_662H4EKpGL96DdFiSB9RntUhR1Gu0TNHhbaF_gSFwdQ1yvPx8_htWse8VsqW4fQkp1QxtahT1n1FsftfVCUuNdJvA5RTA&cry=1&dbm_d=AKAmf-Bru9T3Jtd1fJGNwP1H6SZJETumgfcUc0GBC17hyoKCeXtV4s8YQ0qE8V1s33xd6fa5SmrFigyTSI0KZsDK76dahj2pz3El6zBEp5W47lcWrxXojhiO6cb0cvnmjMChJ_bkScwULoUdxvnK3AWjHQFwb04RU7kdy0h6lis4t0y1WluihkCrvQ4j3pyv_El2S1bhPu6Anu6w71KNOcfUskAaH8eTks3yWz2Rmu0SAQiJTLvEBMWXH6A5gbV5ZKcWNxixSBFUcED1VASvmkhD1AWifcsmcNFPd_MQR67Bm-yVtGUwCACVOiG7r-F4rYVcA3gcAxELIBBrEm0hs5l_Z0rx31kkQMp0baOtKE1xjdzq6ix2gKtdVJLywC2dh9b6AxkUZ5SUsLFEmXtZ0a6B4bop6XbKjtiUShHJCqSqHk6-4eqfCl-xbXyepkVmUdaUAFe_kUWaPOHHOC3soO8-UGOUvfi2C8S0cvExfsh7Wfo2d9Rm8l8TmV7DM74EPJ1VQQ95BkwByemB-E_GgtINKmmz7c9DwSCGSfwurmMrPXmnVxhezhodKUeuLgPtkOFGl6s59aCZaQxJJqajMcRp2uuRgrBOojYRbogy3clDSf3UYOkb40JeinaSfc093lTW4x4oxjpkpi3o1TMMBOF50wgbvHTRJ7A1UWhja0g_pB984MGoDHceZdwWfdDwgeYRnXRv3mCQ-YjYh0-kTN80_3Cp6iGmBA&adurl=https://servedby.flashtalking.com/click/7/297960;10192714;5791334;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0hUWcHq4C9NV3b4sHu3Hi9K&ft_impID=8CA2E5A7-3D60-7287-EB0C-FE1B0BEAD74D&ft_section=22399908907&g=6693527442CED8&random=425639.48534952657&ft_width=160&ft_height=600&url=https://www.adobe.com/in/acrobat/campaign/do-that-with-acrobat.html?sdid=2K4PC2QC&mv=display&mv2=display
                      - img "Click Here" [ref=f58e19]
                    - link "AdChoices arrow" [ref=f58e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f58e22]
                    - link "Privacy Notification" [ref=f58e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f58e25]
                    - link "Privacy Notification" [ref=f58e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f58e28]
              - iframe
              - iframe [ref=f58e29]:
                
              - iframe [ref=f58e30]:
                
              - iframe [ref=f58e31]:
                
              - iframe [ref=f58e32]:
                
              - iframe [ref=f58e33]:
                
      - generic [ref=e64]:
        - navigation "breadcrumb mb-2" [ref=e65]:
          - list [ref=e66]:
            - listitem [ref=e67]:
              - link "Practice" [ref=e68] [cursor=pointer]:
                - /url: /
            - listitem [ref=e69]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e70] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e76]:
          - heading "Login" [level=1] [ref=e77]
          - generic [ref=e81]:
            - generic [ref=e82]:
              - text: Your session has expired. Please login again to continue.
              - link "Software" [ref=e83] [cursor=pointer]:
                - img [ref=e85]
                - text: Software
            - button [ref=e87] [cursor=pointer]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - generic [ref=e90]:
                - generic [ref=e91]: Email address
                - textbox "Email address" [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]: Password
                - link "Forgot password" [ref=e95] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e96]
            - button "Login" [ref=e98] [cursor=pointer]
          - generic [ref=e99]:
            - link "Login with Google" [ref=e100] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e101] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
            - link "Secure login solutions" [ref=e102] [cursor=pointer]:
              - img [ref=e104]
              - text: Secure login solutions
          - generic [ref=e106]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e107] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e109]:
        - iframe [ref=e111]:
          - iframe [ref=f56e1]:
            - generic [active]:
              - generic [ref=f60e1]:
                - generic [ref=f60e2]:
                  - generic:
                    - img [ref=f60e6] [cursor=pointer]
                    - button [ref=f60e8] [cursor=pointer]:
                      - img [ref=f60e9]
                - insertion [ref=f60e16]:
                  - generic [ref=f60e17]:
                    - link "Click Here" [ref=f60e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CbjNXn6_xaaDKFcmaid4PtOWQsA6X1IvLhgGLpav7gBXf5KK9wAEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEpQJP0E9hO1mJdgqjRd9d_UJ0ugYhE2yioKxpuaRQTzQeUz6ZCSWqBQZQRYrBe6wsg2itlrih5gRJQid8L-fkAxILSoGRCIjWIqvKeSEei1lVV_aDNORPrQx3b_OqKXD790PmGgnEyQyRZ_jpu3rNjPBGB9N7BIQv_ehO7MUx9uWHe9nNxz0rAz4yOAt6eCr_vpYlDxGZ5jzuzKEQaeTvN0LWVv-K5BOHdsMU3K7seA48-PAGyCdr8kCMTDEu4ZlDiqSLmZyJltX6QxRQoqjLnsMdSIMeQdc8J6015QMuL2sc1OeAypd45ICeAlZkQ2dX9Tlf73SXPJ8d7sJddEv6cjwxGZi_Aa5EPOsW9-68zFGxM2xHMkCMVQXvJ4zGm35tQDJKtaltNcAE7ZfW2pQF4AQDiAWr-I25U5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOljY3qOwwZKUA4AKAZgLAcgLAYAMAaoNAklO6g0TCNubpbDBkpQDFUlNwgUdtDIE5vANAYgOCbATpLLoIdgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAASD4FQRIKMjQwNjMzNTc0MxgBshgFGE0iAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIABaugfXXYoxiMHLVZfMUBxotjHbRpXLnOVeQJ0edwgzk_sMQWXELEGjsqrzF9DwMPn7TIVqQXYlFjYTTY77DbzHpGa4vxZjRgG-kZs9-BbG9wLQKysrNfKvJgNBPTfIxicVhd94TKJ2qEaB9zPK9eJ2r1C27amUE_R-eU3Zd6BUIjZZDYO7-tTkVx2mY0Rl-VMhe-JF-9ZUygR6epn8rMCNcJdbQVvlCH1G8E7-6FTRwk7vUpLFJDBnzVRsxvm50VkSxFFUj0ZN0rwJMe6nPw-x4UItMIsxrc2Am3Dif5xIunusAxufFy5WfTou4b-k64Leu1sebbawBju-kcoaoKE2V8bAf7ZPEvnS42GAE&sig=AOD64_023SlXUAbuDQ2we88f9SNXAlls2w&client=ca-pub-1056034821646296&dbm_c=AKAmf-Dhj45LWD5AmK0XhYna-lZBxZ_EGZlUtrYJOEQg755XZbg_bPSlEayte469BqUZam2myCkgQsETUp2WQ-KhMUeADiUyXB7B2RaXG4GmDvLBt5Tx9c69TTiiDX89KvzXY3P7M2O0V2JqxKzkZZb-7TMGnMMbfUpZBf_uKN6kA-8w7K4f_n-UqSrWVvGv7L_yN8Fvs62rK-3QXQsgVNqp9cFF3NAjfXvRJuJyWTwDS_AcQGR92iaDalrX6GU-r3TnTNl3iByPXoZ8QBTVTpY4sOVmaApN9g&cry=1&dbm_d=AKAmf-BoEJOmSv9zvBhBymWp8_3ilclPyDyRV-Gwdn49R2f2K2LC-UEZonhWUi8sR0vjJGLNwnlc0hAkl_G-Ysqf9oxeCeL5KMx1yzn3uNTy9ZyRJhRQRH3Ka75tFkjtCKZhXPU3RsrmBKK8cRX0Wtm9ns4kabin3G_nekHaMFCWCpk6TO1mZXNn_scLsheqNQrEpoQk9yHy86kS2rmnFeTSd6kgUE03aoMr19y7svyvD5drt8O9KBImJilK4NVv_-XrGLvrG4fguIWdq_Xh3L9ucBQ4MuhnRjbmfHPWAOfLrGs2_oSjNtb8aQHa7ejjX_f0iZ1Lw1GnXmQvlqgm-kkdLg0DH2ATwGYtJw1pzGczfQlL8EwMhjVwnWccjnFFj5g3g6gFAousdjjepAkTnN4QLcxIFb7Ji4fRmOc6T6gTV2L7hZjd_TqMu3aXbw6il0bWw8M_ZOBrXiAW37bf533Lt5nbDx2BSzRJGhmqhgEC-nx9GNCGJ4oGLLk_C4t5waKr2onuqUnQxHSaStb9uENQNvWa15dFP2k-6QRYSy7WDNUXS9vnyt4-eUrdDO7zXhlM88e5EO7obpwOrJmXwjdEnFCrmpI0AU73LeJnFU_fGv3wZLhCiysEEgOUttUkIAwy8N2hSygFJosHtZ_lX4D96GmmxEnLUxyNF81ODzRalrrEeegwhH5S2YOG-AlFn1Bt3l3bPK7-596JjhY_q82CFwSPGbRbKA&adurl=https://servedby.flashtalking.com/click/7/297960;10192714;5791334;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0i7LAxSn5Axa3JIpH2Xa09K&ft_impID=60CD9C62-03A3-6E80-60BC-30596C433CC1&ft_section=22399908907&g=6693527442CED8&random=425639.48534952657&ft_width=160&ft_height=600&url=https://www.adobe.com/in/acrobat/campaign/do-that-with-acrobat.html?sdid=2K4PC2QC&mv=display&mv2=display
                      - img "Click Here" [ref=f60e19]
                    - link "AdChoices arrow" [ref=f60e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f60e22]
                    - link "Privacy Notification" [ref=f60e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f60e25]
                    - link "Privacy Notification" [ref=f60e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f60e28]
              - iframe
              - iframe [ref=f60e29]:
                
              - iframe [ref=f60e30]:
                
              - iframe [ref=f60e31]:
                
              - iframe [ref=f60e32]:
                
              - iframe [ref=f60e33]:
                
  - contentinfo [ref=e112]:
    - generic [ref=e117]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e118]
      - paragraph [ref=e119]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e120] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e122] [cursor=pointer]
  - insertion [ref=e124]:
    - iframe [ref=e127]:
      - generic [ref=f66e3]:
        - button [ref=f66e4]:
          - img [ref=f66e5]
        - generic [ref=f66e7]:
          - generic [ref=f66e9]:
            - generic [ref=f66e13]:
              - button "Play video" [ref=f66e17] [cursor=pointer]:
                - img [ref=f66e18]
              - button "Unmute video" [ref=f66e23] [cursor=pointer]
            - button "Replay" [ref=f66e31]:
              - img [ref=f66e33] [cursor=pointer]
            - img [ref=f66e38]
          - button "Learn more" [ref=f66e45] [cursor=pointer]
  - generic [ref=e128]:
    - generic [ref=e129] [cursor=pointer]:
      - img [ref=e131]
      - link "Go to shopping options for Software" [ref=e133]: Software
    - button "Close shopping anchor" [ref=e134]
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
  39 |                                   
  40 |     }
  41 | 
> 42 | test.afterAll(async ({  }) => {
     |      ^ "afterAll" hook timeout of 80000ms exceeded.
  43 |             await page.getByTestId('logout').click();
  44 |         }); 
```