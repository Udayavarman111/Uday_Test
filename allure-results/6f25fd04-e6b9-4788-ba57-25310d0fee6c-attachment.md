# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Create Note for Personal
- Location: tests\Assignment\Excercise2.spec.js:27:13

# Error details

```
"afterAll" hook timeout of 80000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Software" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Software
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
        - link "Software" [ref=e39] [cursor=pointer]:
          - generic "Software" [ref=e40]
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
          - iframe [ref=f65e1]:
            - generic [active]:
              - generic [ref=f67e1]:
                - generic [ref=f67e2]:
                  - generic:
                    - img [ref=f67e6] [cursor=pointer]
                    - button [ref=f67e8] [cursor=pointer]:
                      - img [ref=f67e9]
                - insertion [ref=f67e16]:
                  - generic [ref=f67e17]:
                    - link "Click Here" [ref=f67e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CK3csSL7waY6AIM6Qpt8PtKaZyQvlpKnehQGG8faqwhXd66uv3gEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0NGEnndxHS1DMIkgzz3nS92YuKcyuusRzfq1wkMr48cgKKb2mN2cld9tPWGE_K8aJ__Ctw8s9c_3rU21dYcWBv9eauNqH7oBfVRKDzxPwlh8IUfRP_To1nknID1D9GHI0Mwrq0wDR_5xJp4aGk9avzQMstb_R-diBsJX6UPNKT6suUJsUpE2RtgiO5VseelqBMr2ozy1fppm4h3oPZdY8wNwICb__XZqJC7IxegMr6Ffy3qGfVdKgoC89QVIHfxm5TkLelX6zrIJqLT7B_3jb1mIegsEUQ1keighO22_nwuz5y_Vx9l1rksaQDQv0h6H2DFuzu4dKNy0JKaU4XRvWiVmAIQVnHXpxgTaocnUNG456H87DdRIu3oCiLMh1sAEu9jgrdIF4AQDiAWglqL4V5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOliYkfeb25CUA4AKAZgLAcgLAYAMAaIMECoOCgyO37ECleKxApbisQKqDQJJTuoNEwjKyPib25CUAxVOiOkFHTRTJrnwDQGIDgmwE4-38CHQEwDYEw3YFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgoyNDA2MzM1NzQzUAaqGBcJAAAAAJAC-UASCjI0MDYzMzU3NDMYAbIYCRIC6FkYTSIBANAZAdgZAQ&ae=1&num=1&cid=CAQS0AEABaugfbfhON1XK_XimdZQG-Ak2YlO1Fx8n6G485_sm1MdjYz0ObaASB36ot3CvN0tMwOqfcSuG_N-eWOOlGas1aoEMmUpny2kSkzAKCeccu-FWwkb6kTKScsupnwSargzm_MVZaYqYrkjFzssi4Q2TVzneddJs0jlUN4-D_K9IK8EeSC-6d2TG20LQVTC4yzILD3eaLswLVBEgeumitbO68jT2r1AeCG6b3TID1KJVjpTNo6nTqU9wNY8ZmML9ssqdJGuhP9PU-Vf_PjXyUBLGAE&sig=AOD64_0jKRWF4YrX5VoT8pO8uht7fF2-dQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-CipxUfYEO6WytpR2Bqd9Pfi7D-kqNaGegn_JSwAIE8IeHvXn-qa-ZFe9s_FhOavMJsujJdv6-TN6xlQFLQVQt7c9kyVLHaCsy2Ldr6Colb7C8U0ZG8CPbTL6RC6-T6GdyENmB3K8VtXELewc8z0l_3IKv9FLe3R5oyL-KwOuCLNeGgwwvS_YIYXjl1Di9DIhdgu6hT0nrMEdh6iSJLXE8I5IYLhN53vlKu7FtpkMvS-KUtYJKNHhZ1C0qkbUzIvbMe1zjDHvzw9nvz1Z7HIQEApVt3SQ&cry=1&dbm_d=AKAmf-CZgvEM3p06ULs8_EuIOgUKpwAjgNC4SvhXyrsBDRiHUVuH9x69i2QOVEczu8hOwqrjen04crambDTWFV9_xtUC2yKk_meWv4A0yRSqu5uaAoX9pP7hRXNpqja22VnvQIFUKlvIaOWOM0X3peGKTg7LVMqT5ZxRLrJ9m5WjzqXTyCLP_0qGKPvg-A2A9fTl6fqHfhp5lIQnxFg5Eofihf7NLLGW6o3cgzptrO2QpfoCfsoVNf_nqrULce8yRhqZQRfRrQpBT0ISglTcdpd94VImijLqjN74byt2CVfYw8LN9jrnMPB_CAY1cvvYPPs1a3DqRZsUtJl57N6pygi4VW_c2Ogz-SkeEPZl7MhZjOtDpus0dQofOOudSif5pdyjKUMo7GC8sQdw590mAbZRFr5IpzbzFf1-cDxqBqoeZ8IGp1kCJtaPk852ekql7e8fDEZ8BHH1jFmEk94ODUjf_8JkNh6TpCNBwz3XFFmM7ZnIQ0iH9d7EzMt9wppBjJPp2x-RlI_hN1gWP4G519FEoYWFdjjspg8qdXEFyflINy58gz6pcNzNpdLZght-Tcj8hlbzCbqDZiEjxFuZMMX-_vNB58BygUXOop5pQvMSShdXmz22vtXyHghaanKdZ2QIhTKqVdJ3NgGPTFTlgtqQsF6mNJ_LJ1JTYF1l0Vel43wVIiSP4wxQ-aaFIDRONIRnYrf_RpHXjV7VAL8mCmwat7M4Grp9rA&adurl=https://servedby.flashtalking.com/click/7/309326;10625052;6019557;210;0/?us_privacy=!!US_PRIVACY!&ft_impID=51E0909A-E3B6-A056-76E4-78D1DC8233D5&ft_section=23606102816&g=66926328E51AB4&random=552939.7735832098&ft_width=160&ft_height=600&url=https://firefly.adobe.com/generate/image?sdid=RBS7N874&mv=display&mv2=display
                      - img "Click Here" [ref=f67e19]
                    - link "AdChoices arrow" [ref=f67e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f67e22]
                    - link "Privacy Notification" [ref=f67e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f67e25]
                    - link "Privacy Notification" [ref=f67e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f67e28]
              - iframe
              - iframe [ref=f67e29]:
                
              - iframe [ref=f67e30]:
                
              - iframe [ref=f67e31]:
                
              - iframe [ref=f67e32]:
                
              - iframe [ref=f67e33]:
                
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
            - generic [ref=e82]: Your session has expired. Please login again to continue.
            - button [ref=e83] [cursor=pointer]
          - generic [ref=e84]:
            - generic [ref=e85]:
              - generic [ref=e86]:
                - generic [ref=e87]: Email address
                - textbox "Email address" [ref=e88]
              - generic [ref=e89]:
                - generic [ref=e90]: Password
                - link "Forgot password" [ref=e91] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e92]
            - button "Login" [ref=e94] [cursor=pointer]
          - generic [ref=e95]:
            - link "Login with Google" [ref=e96] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e97] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
          - generic [ref=e98]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e99] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e101]:
        - iframe [ref=e103]:
          - iframe [ref=f66e1]:
            - generic [active]:
              - generic [ref=f69e1]:
                - generic [ref=f69e2]:
                  - generic:
                    - img [ref=f69e6] [cursor=pointer]
                    - button [ref=f69e8] [cursor=pointer]:
                      - img [ref=f69e9]
                - insertion [ref=f69e16]:
                  - generic [ref=f69e17]:
                    - link "Click Here" [ref=f69e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=ClzH4SL7waaqwIfOAkuEPyMnp-QzlpKnehQGG8faqwhXd66uv3gEQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0M-gmrX7VMBwScE_ca4gZYRr7CMwXyWiNkoPp1rzlKjzsVVOi8prC4_iWUHcsNWBw_OQpwZdvDmVW0xHE_WdVJl5m3HOPVmc2_Tl-cdId5Uks2RwILqBxRFj_lky0VldNUof8HH_y1os1BZwhXtjdWceBWY8bcuvmbLHge5VbVvXNb5PWvztXV5-AWUXiCLwm_n9vTLqSOvBxqgQTLokj-BB8KlTjBs4XaqLKKyGS7-hstLGolCXT8lEU-6LD1m3rqMT1GK1IngOLTYuOtAdbMZZeD6JOwVwo5BAvsRj2JDxqn1z9bgIAHoQ8V1l4PDi2iay1n2CRvjR5j5-6LXfu1uMKO-o8Go2TxdtfSqGOmPo_LFQQCmsUKc_LM2cDcAEu9jgrdIF4AQDiAWglqL4V5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOliAsvib25CUA4AKAZgLAcgLAYAMAaIMECoOCgyO37ECleKxApbisQKqDQJJTuoNEwjEg_qb25CUAxVzgCQGHchkOs_wDQGIDgmwE4-38CHQEwDYEw3YFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgoyNDA2MzM1NzQzUAaqGBcJAAAAADAA-0ASCjI0MDYzMzU3NDMYAbIYCRIC6FkYTSIBANAZAdgZAQ&ae=1&num=1&cid=CAQS0AEABaugfa1p9Tyv-FMLXlUZar1SesnRBAbotscKHBGxUaMVYdNdHGGmD-bS_oX3p9BfQ77T-wbNy3r2LlGQrWB2Qd_EXdHCTvEI8fOlSuRMN74XCUQi-cW7W7gDZEiYPhEJ3FvubEOOEOfCsfALLKWnMxnar7Emi6N-CJWyhr1Z7TEhvaqPsvx_lZs50nEksILYNCA5Jd3OprOhfydTmH7bKE57dTVchR3ZnoVzokqV-qmXO9t4nFCsUAab6Sc90nTqwprvuevegBbM9IZwS-iDGAE&sig=AOD64_1JHqWj2Kpqc_FkIPvOyqKFhdNrDg&client=ca-pub-1056034821646296&dbm_c=AKAmf-AF9zC5aGFoOBDCO1EKRhzi44gF2J2hHtPHaO_NkGz3yxcOirUp5eikbMRGgxhVT9xgz9LN_QQbvd2lUgGOKI810Fw01iwKbNjVJSp5y4gKRJoc0L348JVUnrAZoCstCTmJ7bzJWt5tevvMd2-RqbvCS144Yj9rZqAoXUJy-W5btfxLGdKQTs--sktxNFPQsUahlFnUDvJzsMYQwdh1gsQ7UeGFOlXAGyu_Es1WkMFPZlhb3XBNE8SEaIIAqWuHlA9P2W2F2sT-07iWInKgzH-RvvKTIg&cry=1&dbm_d=AKAmf-AbbEJuab4s__7xKGq3W2z6-WzqdSQsciuXpNUIo6zbcdFqW9RKE8Ie8Yo7i_uMN7YOleA9Y-2axyefZJcs0gz4arHDi_2rdkJNgPkgmMq9eUeuXZvriSpGR8X1kKv3nCRsTBFWqvtPDtdEojjXqgkGIPruKk-EdCel5BOYEUukMaeOhHNFQMqvmErzgKWRsA2Kr9_SE0RokDOevYX7I3LVBNIaCKhDcsHZgCo6MtNYf3_byHpnhkcQ0WlDvgJPMnR9hwxyxLRfEgBqi0dOowpf7UQZSir4X4Tnz-djyRbb_EyRQprpMYZzzkm4S9q2GC--W5lwww-pAfpPK3ayUJZed5brZOfG-tSd9YAhk8Tc2BhWP9050oCZW-UEtp-eYrVwuCIwmOAjIvAOme1gHZrw9O-Ki8-nGEp2HXjdsm-ZPUHn_OFXvIoKCRWoqSkJQe3fTc2rb_T0vMZ8HFdkzz000_QMLHIdhIpBBHaW3N3u8IfjgFwQYFYwi4qCulxWyCzUrv9mDdUc5n3WLTIO3ihDQVRr4rBJeO5Hgh7dhcOiEi_8H_99VjA9Uji9YEkzDMuKC3e1ziX_rt_XYflYpZ8Hnkl8PKKX8qzX54fyj8yyZcCuvPzgDtj25uFdU9sChuUt_TcyGl4WIJ4OU6LD7pN8F5B4ppSpEMO50sShrw2Z2DtusVEgQyufGASD4LLs5c3Cpq-NKo3k3PKP_ph92th4_h-toQ&adurl=https://servedby.flashtalking.com/click/7/309326;10625052;6019557;210;0/?us_privacy=!!US_PRIVACY!&ft_impID=B3A27E00-0350-C0F0-F0F7-EC92EC57C5B2&ft_section=23606102816&g=66926328E51AB4&random=552939.7735832098&ft_width=160&ft_height=600&url=https://firefly.adobe.com/generate/image?sdid=RBS7N874&mv=display&mv2=display
                      - img "Click Here" [ref=f69e19]
                    - link "AdChoices arrow" [ref=f69e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f69e22]
                    - link "Privacy Notification" [ref=f69e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f69e25]
                    - link "Privacy Notification" [ref=f69e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f69e28]
              - iframe
              - iframe [ref=f69e29]:
                
              - iframe [ref=f69e30]:
                
              - iframe [ref=f69e31]:
                
              - iframe [ref=f69e32]:
                
              - iframe [ref=f69e33]:
                
  - contentinfo [ref=e104]:
    - generic [ref=e109]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e110]
      - paragraph [ref=e111]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e112] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e114] [cursor=pointer]
  - insertion [ref=e116]:
    - iframe [ref=e119]:
      - generic [ref=f79e3]:
        - button [ref=f79e4]:
          - img [ref=f79e5]
        - generic [ref=f79e7]:
          - generic [ref=f79e9]:
            - generic [ref=f79e13]:
              - button "Play video" [ref=f79e17] [cursor=pointer]:
                - img [ref=f79e18]
              - button "Unmute video" [ref=f79e23] [cursor=pointer]
            - button "Replay" [ref=f79e30]:
              - img [ref=f79e32] [cursor=pointer]
            - img [ref=f79e37]
          - button "Learn more" [ref=f79e44] [cursor=pointer]
  - generic [ref=e120]:
    - generic [ref=e121] [cursor=pointer]:
      - img [ref=e123]
      - link "Go to shopping options for Software" [ref=e125]: Software
    - button "Close shopping anchor" [ref=e126]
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
  40 | }
  41 | 
> 42 | test.afterAll(async ({  }) => {
     |      ^ "afterAll" hook timeout of 80000ms exceeded.
  43 |             await page.getByTestId('logout').click();
  44 |         }); 
```