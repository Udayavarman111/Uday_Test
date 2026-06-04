# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Third_Excercise_Using_CSV.spec.js >> login to app: TC2 
- Location: tests\Assignment\Third_Excercise_Using_CSV.spec.js:19:13

# Error details

```
Test timeout of 80000ms exceeded.
```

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
        - link "Development Tools" [ref=e44] [cursor=pointer]:
          - generic "Development Tools" [ref=e45]
          - img [ref=e47]
        - link "Programming" [ref=e49] [cursor=pointer]:
          - generic "Programming" [ref=e50]
          - img [ref=e52]
    - paragraph [ref=e55]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e56] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e57]:
      - insertion [ref=e59]:
        - iframe [ref=e61]:
          - iframe [ref=f79e1]:
            - generic [active]:
              - generic [ref=f82e1]:
                - generic [ref=f82e2]:
                  - generic:
                    - img [ref=f82e6] [cursor=pointer]
                    - button [ref=f82e8] [cursor=pointer]:
                      - img [ref=f82e9]
                - insertion [ref=f82e16]:
                  - generic [ref=f82e17]:
                    - link "Click Here" [ref=f82e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CnjDdMrnxaaqLI7-s9fwP_dK16AjlpKnehQGG8faqwhWW0cjP4AEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0I4QhPCiEPLk32ww48YqvwvUi-X8Z8LBTAv0CmPUrNbhSFEo7Rol6z1WUo5xak2WmEaG3torDHZL7bInYstUH_2ve_dSWpHBdWoDED7QLczwy-XDu5oMnsB4tykUQVLDFR1djDtPVdHwmQsc1u6Ht4uVRCmroLlDsHxcoH7yS8HiZINWme9HS8cwxfQtfy6sYXoAoUWHz5gDdh1gVOUBG9NYgCTMazoxKKG3NKG3J2hT5etTtU4FrZu8LB5LwxGVhKbkKcY7rSmdAR_RnIVEngQbqb_e9lrY6Jrzx8CuKY2C_3TatJZKzXf_K7SIX8Mi-EBv1NC8fa-UhU6NGr0dcC1dI1y56I3zvojZs9a6ooEkvH0lUVX4ro2LdncAccAEu9jgrdIF4AQDiAWglqL4V5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOlivwI_BypKUA4AKAZgLAcgLAYAMAaoNAklO6g0TCPzzj8HKkpQDFT9WnQkdfWkNjfANAYgOCbATj7fwIdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAIOgDQRIKMjQwNjMzNTc0MxgBshgJEgLoWRhNIgEA0BkB2BkB&ae=1&num=1&cid=CAQS6gEABaugfRzLUUkLORRh3q0CCSFn8L7iiL4XQq6cNfIajPtSR1C6Stn5-SgyHMAYyi8dkPRmDxd2es61xnW1x5akeCkJgQc3LN9Bv6qrA-NO2SnuoeM8aNSb4jkkMdEVfYAVkGpBaa2reD0pCKMxS0khrStzoSC06NWkhLmMbYsi7a7XKSfmSZtPVVo1gTtLoiZmHc-TZaR3nmaZkorguA6K7gn-MDSGaFrLxpreQVlQX2qdMQRqV9JpHrrqISfNyHfy_biEm5343Dc6guUfmuMuzqilRLkcjAauKMnc-bYgZRolUUTd7zGyHAIYAQ&sig=AOD64_20KlWH0ymuXIv0aoCd88NWFAkNrQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-DogpK_v-p08a00NoG9XiQUb4vY9QjIh3Bkry3ZgBW0X692AUS0mCxrCP61BoU6I-X5cX9hbQEnlzm6Zzx5kacJdpM_wjEy8hw2Oj5O06IRIah-nV5U_xtsQKdeJKjECjEy3VKsFJTDMSbEMIA4rmhQ1dZNkjn5iwfhoEnETr_R9Mvb08VhRbbDf09ABWoA51LuG0xaQXRQmSaLz9ORpOpgwGoj-XroQTh6TBf7slxVgYwcWbomxxaHLGPlBvnZFpKVu5609Kiq4Hyb0Xkr1CQmIhgnCw&cry=1&dbm_d=AKAmf-A9u0iZYIghJyc2TaDPBRKqCR2tUIDz0OthFZ96nRd3LlbcZfsG1Gzeya4JuzOVyHApv_6nWfvLB4f5Do9Qi3GQbdM_XJRaGN5vq51_rWXadu3yfQXCwxLLMHU5hfT3GwGEF-Qxu2w4w2sEArYuSWSgi21Sxcsq4YAaNqzB0nz5m396y-ElCIQDutdXy3PxquhtRezVjcFJisC66ZD2DuiRaGgmm_UL6qFWdQIdpqurQScg1AJCc-BDSv1rp5Z13Ox9GovVUn-K-wkkcXksx2NY00N-_p3kB571YOah_zrF8UA7IwO3hVmv4m3y2lXJFyLHpbw-yhWYeMEjPz6R1YWBPeHaTKdT14TfR7F6kIh9NhpQJ1vgUSA8DIeT1xeKvyOshj1EfNGMsTOPEr3aweCRPA-T_dXOkQhqNdtMByD85MsA4FouQV5N55LgR6jBhteWqs-1yRZeaXPBNi0PI-qEI55f2OsY4FOZpVnb6Lp28iknwDwgQsm5cKq62LIJK5Nm2Xaz8Wkc5XVP6l4Ql2XEGGAkiiRPjAJgLcwHi-CXTR5V1NJy1VGv2OhE9_-w84_LWARt1ltjvAU3midr0wEbtSoheW658VLeW6tyJShSwn8PWlEbO-1S1pAKwUiwwjFMViNUTJ2vM2B9VXRce9Gu-L7p3v3WBxsQaLvnw2KDC2OZtygM22Dx0N7EkIxx1ogeHkK4sutNmLqtAegwJdgeaoX6Ug&adurl=https://servedby.flashtalking.com/click/7/309326;10625052;6019557;210;0/?us_privacy=!!US_PRIVACY!&ft_impID=D74A6BE9-F5C9-0991-6851-674D8BA3BE83&ft_section=23606102816&g=6693A2A3EA8F40&random=552939.7735832098&ft_width=160&ft_height=600&url=https://firefly.adobe.com/generate/image?sdid=RBS7N874&mv=display&mv2=display
                      - img "Click Here" [ref=f82e19]
                    - link "AdChoices arrow" [ref=f82e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f82e22]
                    - link "Privacy Notification" [ref=f82e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f82e25]
                    - link "Privacy Notification" [ref=f82e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f82e28]
              - iframe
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
              - link "Application software demos" [ref=e83] [cursor=pointer]:
                - img [ref=e85]
                - text: Application software demos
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
          - generic [ref=e102]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e103] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e105]:
        - iframe [ref=e107]:
          - iframe [ref=f80e1]:
            - generic [active]:
              - generic [ref=f84e1]:
                - generic [ref=f84e2]:
                  - generic:
                    - img [ref=f84e6] [cursor=pointer]
                    - button [ref=f84e8] [cursor=pointer]:
                      - img [ref=f84e9]
                - insertion [ref=f84e16]:
                  - generic [ref=f84e17]:
                    - link "Click Here" [ref=f84e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CLtbTMrnxacq6JZbn9fwP3ZqR6QblpKnehQGG8faqwhWW0cjP4AEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0IowGlLXMcSVVXPQy1pXc62mvg52vguem7AxECSAYl2kjdLHspDGq4wxE9omr8SCd9VzjwmCyrVM2dghjlo9cQAyONEW3zYh7xBineyN5dtpvQb4k3grLINN3sPO_igg2BstN6Fr7sjWHxGqdMZbKqgPAI-QocDecT4NVNzIMi1LsbVqMf-2Sv_0wLutJY19XIUs9XCIrKUWYImTMgyrFmV2TFs-VroamLEUOwyVWIuAzsA3Thn2U2zg-XyZHL5N2g6jeyfuwU-gbM7oL1Er9BlrhcIWaKBoi9a7aovql7VlkD1w-W4ig2wqkpfop1BgggryJke_G1Rl6vudtGyZJQfdtJbGTXROScCfWQAr02-YuCM5nIprH1KgT7NhIsAEu9jgrdIF4AQDiAWglqL4V5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOlip-ZHBypKUA4AKAZgLAcgLAYAMAaoNAklO6g0TCPegksHKkpQDFZZznQkdXU0kbfANAYgOCbATj7fwIdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAkKwDQRIKMjQwNjMzNTc0MxgBshgJEgLoWRhNIgEA0BkB2BkB&ae=1&num=1&cid=CAQSjQIABaugfYW-KMjvNidqygMtjW1Or4dmMckjMg_irJ3tMTeCV8CLNNrxFvx2LP6AJf872nVmevOZ-svMae9BMwvbPEdmqdAth6oh5l6C3Ot4sOk4oDc7MS6JDKXXdQCyCUtZXB2Jjx1JdoXrwB_GdW9pBKTRSqC9fpuH4uiDh4I1t9bXj7Q9mrexbBDUO8ULcTPn11zEYeAiKcxxLG2PAev91ipNP-r2ZElov073rvCZMlBmrGrLHplL5hfG1qHUkwmo3GuVta2XCJztC6ySMPwsnWGuqOVG_fUtKUmrdyIjEcgfoy82WO2p0UPq9x-K5CgJSL-O1Uphzk6mU9tO6Uy5_aY1-dvkT09u7Yb2aRgB&sig=AOD64_1TKjwi5qphpB857AQeVeHK5gKsLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-CDxMjCk1aRrYuSbCreSxWgRdaQVJu_OVkfLxsJeFwli7i8rbFDOSosnOu8G8hrlXL_KWB2GyGu3WI55OLKWuUpGJikfkRx75FT3AUwhbB8EOH7uuc5NB8IOaJ2pOQAbGztrFZ2On74gIQR0ozn2QMG8zrK_rTg3piCAPd_ThRrfwO2XhD9fD5pgAhOPn1JuPiGgTX0572VzmAG7pB11-kW6QQO_VJiBYvxQ0Wqamta8F7A1m3gK2vlVtQEdOcdoRsC6L264tAFX5JnD_DM86FAPjnycA&cry=1&dbm_d=AKAmf-DyNvydcSDfdpROICDFLG4xngKtB5yqxiWtqFhGY6gcZLKn790ofDPaCM56OI0TtKmbsCLS2n0sKOoXDEB10BFfLjJ5W1cxF7ht2oRs62LsM5ArPaTJAIvykZ00GRh1b7x68_fK_JdchQWdmniG4_ij640pFQepxmNNZlRE1ASeshYXBxgHWrop4Kq0OQlyN2lHCew13Pj0lPv867qdLcUbzmgxSHX1UIQBS9GheRyz4zY4VbrIlsLWebaErD2I_Ve9nGzZRo0AMyh7e-eTcQqlg-m1rVhomUUyAV7s94FLNNFK8tmj8ECMuKNi1YkKo1G7bsli8Z-2A-kv--vkERqLM8YSPtBEwHwIgiMR8FQK0bNSkXz8CxNoAMJ0Es5qlYhLGYg51nQMiyXLWY-5bRbaTrZKi4nRXcKWGRSonh8RheiwWzQ9qg-sIwUo46qSefS1HsfCifqQAJtkPTbgQCPxWfF93KhVvc33kfhNonk1Bc2UvXBoqVMd-frzps8j4HdTNXpVmrtKiNjUJWKeef5Dlu4nM9mWWk3YFvEZ4R1Txc_7mQLbd8xGOpZtmUfDW-Z7B-75iyk3105n50WYMPcIvaUKeIJRGPnK5xCGL55m1E2PjljWAfGJsRLiNAKzSSMcCtCpX-uXyvDXWNtL_sYDCBQjABIdMH2JVKGYhlInC6-PcDkhAtgfZjxp5GtClQVj3RFgcSMKAAXBYy_dHOItLk2tkQ&adurl=https://servedby.flashtalking.com/click/7/309326;10625052;6019557;210;0/?us_privacy=!!US_PRIVACY!&ft_impID=7BF3F581-E15D-CEDF-BE59-4D1017E1D1CB&ft_section=23606102816&g=6693A2A3EA8F40&random=552939.7735832098&ft_width=160&ft_height=600&url=https://firefly.adobe.com/generate/image?sdid=RBS7N874&mv=display&mv2=display
                      - img "Click Here" [ref=f84e19]
                    - link "AdChoices arrow" [ref=f84e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f84e22]
                    - link "Privacy Notification" [ref=f84e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f84e25]
                    - link "Privacy Notification" [ref=f84e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f84e28]
              - iframe
  - contentinfo [ref=e108]:
    - generic [ref=e113]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e114]
      - paragraph [ref=e115]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e116] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e118] [cursor=pointer]
  - insertion [ref=e120]:
    - iframe [ref=e123]:
      - generic [ref=f89e3]:
        - button [ref=f89e4]:
          - img [ref=f89e5]
        - generic [ref=f89e7]:
          - button "Replay" [ref=f89e15]:
            - img [ref=f89e17] [cursor=pointer]
          - button "Learn more" [ref=f89e24] [cursor=pointer]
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
  14 | let page;
  15 | 
  16 | // 🔹 Parametrized tests
  17 |     for (const data of records) {   
  18 | 
  19 |         test(`login to app: ${data.test_case} `, async ({ browser }) => {
  20 |         //Browser without cache and cookies to avoid any flakiness in test execution
  21 |         //const context = await browser.newContext();
  22 |         //const page = await context.newPage();
  23 |         page = await browser.newPage();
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
  36 |         await page.getByTestId('logout').click();
  37 |         });                                  
  38 |     }
  39 | 
     |      ^ "afterAll" hook timeout of 80000ms exceeded.
```