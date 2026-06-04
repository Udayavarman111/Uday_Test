# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Create Note for Home
- Location: tests\Assignment\Excercise2.spec.js:27:13

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByTestId('add-new-note')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Free PMP Mock" [ref=e5] [cursor=pointer]:
      - generic [ref=e6]:
        - img [ref=e8]
        - text: Free
      - text: PMP Mock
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
        - iframe [ref=e41]:
          - iframe [ref=f4e1]:
            - generic [active]:
              - generic [ref=f6e1]:
                - generic [ref=f6e2]:
                  - generic:
                    - img [ref=f6e6] [cursor=pointer]
                    - button [ref=f6e8] [cursor=pointer]:
                      - img [ref=f6e9]
                - insertion [ref=f6e16]:
                  - generic [ref=f6e17]:
                    - link "Click Here" [ref=f6e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CqnylRbLxaeOxMdWiid4P-afkcMiC-NyGAZ25wZXPFIzLnKGQRxABIJWUmaMBYOWS6IPYDqABi-KKoAHIAQmoAwHIA5sEqgSlAk_QeuzchsCiKdpcT7AXnsihq8DY15QInKrmEG9zmGcdqAoX1s2gtNo3OOhskS8nj2vJhcvn_h6a1gKq8FKtpPpBD9qFZ4Ll9sPaSh_3h7Bh8fykSMWK5na6sOFqMDesIYFIj0Y9hVbFUro9Vfvv5GZ1NRHCouojQy0uE5UO0vHVfCdr__fVTXNeTBaGo8PsIKvJFeWWBdbpTXDFlwvPrwpOknwKpiyg6kISyKMXdQSApOKIJNiR-8M1nkoWUWnkDvFC8cTjog2gcOP5ohCxhpwIvl-Qf0dMtgL2qyZs2SSoJPDwAjPeM_5YQmVmKVawDaFkWnN0Sgx1rm0KH4J1LZWjkeeSLt9GB1oFMno9Zh4lzJNx195egWy3zh3dC_Z9PA0NhVsCwASrxpTdmgXgBAOIBYjKvtVTkAYBoAZNgAfdnfXfAqgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAqgH59exAtgHANIILwiAYRABGJ8DMgiKgoCAgICACDoNgECAwICAgICogAKoA0i9_cE6WPmv5fPDkpQDgAoBmAsByAsBgAwBqg0CSU7qDRMImPHm88OSlAMVVVHCBR35ExkO8A0BiA4JsBOaxfQh0BMA2BMN2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKMjQwNjMzNTc0M1AGqhgXCQAAAABcKihBEgoyNDA2MzM1NzQzGAGyGAkSAuhZGE0iAQDQGQHYGQE&ae=1&num=1&cid=CAQS_AEABaugfZkf--LwvwSVNR6acOeNlmeg7rrx8F6Xd7MFcAXrN0Rr4GqGeIPsljfTC4UHF2fDDix5k0s57NdzIVN8UkkG1qAN829mpbYYDhWfAluU1LdGYgQAoeS7L0P0XRGi_O-utyVDdzRl99phS3UpLHuLFXRAD4npB3tVKaMKzSBrQmnCOdlSPBTOCq9pwJi2CHn79pD9zDV6SfRVRoPq5U3BUgaTuZUm07xyp12KgCyjDMKSiNLDiVKJQvmmGAIYFoX21Oe2-o5R3CweqTBgPsmV6IlF68kOys1i6qZlJQ1TZvpvFoMOnHWfNYrkI06xv40wOpVnY3AR1M0YAQ&sig=AOD64_2P1qXTXW_Y7pS4dvYqpIIKRNTfjA&client=ca-pub-1056034821646296&dbm_c=AKAmf-BBQOJz-EuhiEVm69c1vxGju8fINIT0Lg1qmoliPBQbU5GH0uOW78-jkorzSmHLxDvWxdjoAViu0z3K4wDXccjERjt_cac7TW5C9ebLhO0Z_XUBWHprOasvubL0pbwtqUl8n23y_pjJgfr8jfslH7gvFPV8EnrSvP8QGZ99oIJi1934pl46c7EOBsGnAl5PAsasVAYnMKexKxj3l5u9rLfQIfG_tGi4K0vXS90Fz1DnydCw3giCluVLNYfB_-NOYOOdRBGeBh33Km2ZHWabbs6qRgurdQ&cry=1&dbm_d=AKAmf-DW_4yMeUbUp7bchG3nWdHi5hIaMOc9BlauWNEeIlJ0Bq-hYxZvyHUpTwiSZ08VyqEm7wERkEZBxZehvcpgkmhyM3dHP7rBCVa_Hho3T6D-P4zZgOWwoPbkQOcBMhKdTa3Xprw9vLRrmVYjFx42owRsImdTfgyADfIEwCd4V5FzovtYp23UDdcYR6MYid-SXgH4la5J8IPrt65YUsPmt4N8bE2W8q5JPGNsIRQYWBNkWBAJX914B-A1vzMBrUHHXg_udQYNQtkasVWZFiZINHUtSp9LRSyxlU0g3vFD7-D1-6_cdGYbL_qp-PCPZlbc9rHTtrvoLaHXFlTAOgPeLtXiTUXRGmX0RHYFY95M7JYGH6U12pFMzZBP9ArUyUKbgg6l2a_ln2Fw4zTVuU3zmGMIVdQOvKwwO_lfzFrMH8g1llTlEOnMUqkGa2jByLg9kzyzD9pjWTSfm6ONE0_v0QWmpvvFJbEJ_OmW6FDrS-qrMkBW0qSdpqaMrXQCKId7swonqRSKpxFmq18lE1GhKFnQgL9gfD9ixQvIqGT_ahi-I-pCecr3_flTALEKIKgE_XThkM-q17hJQk1uIcpboY56ikrGNCjd0Y5OjOSwhXD9HzIdcshtbxx86NiZ1STbVqATmIOn8D2Ixiz5To_gL0gjrFiTZzsoLmTXTn2TFXD1mftsAhk4tcWdDFKXH9ZqhFDUzG-I7jtwFnKm3Ddxvuz49Gk6dg&adurl=https://servedby.flashtalking.com/click/7/281072;9880859;5573282;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0ij0YuJftPAoMkmIKEj7GHJ&ft_impID=D572C2A1-A862-D259-8EA4-DFB62D68398B&ft_section=22459426056&g=669311C235016C&random=404710.9197590173&ft_width=160&ft_height=600&url=https://www.adobe.com/in/creativecloud.html?sdid=5JRH83JK&mv=display&mv2=display
                      - img "Click Here" [ref=f6e19]
                    - link "AdChoices arrow" [ref=f6e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f6e22]
                    - link "Privacy Notification" [ref=f6e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f6e25]
                    - link "Privacy Notification" [ref=f6e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f6e28]
              - iframe
              - iframe [ref=f6e29]:
                
              - iframe [ref=f6e30]:
                
              - iframe [ref=f6e31]:
                
              - iframe [ref=f6e32]:
                
              - iframe [ref=f6e33]:
                
      - generic [ref=e44]:
        - navigation "breadcrumb mb-2" [ref=e45]:
          - list [ref=e46]:
            - listitem [ref=e47]:
              - link "Practice" [ref=e48] [cursor=pointer]:
                - /url: /
            - listitem [ref=e49]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e50] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e228]:
          - generic [ref=e229]:
            - heading "Welcome to Notes App" [level=1] [ref=e230]
            - heading "A Better Way To Track Your Tasks" [level=3] [ref=e231]
            - paragraph [ref=e232]:
              - text: Stay productive and organized with our notes app.
              - text: Create an account to get started and then easily create, edit, categorize, filter, search, and toggle your notes. Plus, update your profile and reset your password anytime.
              - text: Simplify your life with our notes app today!
            - generic [ref=e233]:
              - link "Login" [ref=e234] [cursor=pointer]:
                - /url: /notes/app/login
              - link "Create an account" [ref=e235] [cursor=pointer]:
                - /url: /notes/app/register
            - generic [ref=e236]:
              - paragraph [ref=e237]:
                - text: Connect with your
                - link "Google account" [ref=e238] [cursor=pointer]:
                  - /url: https://practice.expandtesting.com/notes/app/auth/google
                - text: quickly.
              - paragraph [ref=e239]:
                - link "Forgot your password?" [ref=e240] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
          - img "Practice" [ref=e242]
      - insertion [ref=e158]:
        - generic [ref=e161]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e163]: Discover more
          - link "Programming" [ref=e164] [cursor=pointer]:
            - generic "Programming" [ref=e165]
            - img [ref=e167]
          - link "Development Tools" [ref=e169] [cursor=pointer]:
            - generic "Development Tools" [ref=e170]
            - img [ref=e172]
          - link "Software" [ref=e174] [cursor=pointer]:
            - generic "Software" [ref=e175]
            - img [ref=e177]
          - link "Automation testing tools" [ref=e179] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e180]
            - img [ref=e182]
          - link "WebdriverIO tutorials" [ref=e184] [cursor=pointer]:
            - generic "WebdriverIO tutorials" [ref=e185]
            - img [ref=e187]
          - link "REST API examples" [ref=e189] [cursor=pointer]:
            - generic "REST API examples" [ref=e190]
            - img [ref=e192]
          - link "Test case templates" [ref=e194] [cursor=pointer]:
            - generic "Test case templates" [ref=e195]
            - img [ref=e197]
          - link "JavaScript programming books" [ref=e199] [cursor=pointer]:
            - generic "JavaScript programming books" [ref=e200]
            - img [ref=e202]
  - contentinfo [ref=e204]:
    - generic [ref=e209]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e210]
      - paragraph [ref=e211]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e212] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e214] [cursor=pointer]
  - insertion [ref=e216]:
    - iframe [ref=e219]:
      - iframe [ref=f13e1]:
        - generic [active]:
          - generic [ref=f16e1]:
            - generic [ref=f16e2]:
              - generic:
                - img [ref=f16e6] [cursor=pointer]
                - button [ref=f16e8] [cursor=pointer]:
                  - img [ref=f16e9]
            - insertion [ref=f16e16]:
              - generic [ref=f16e17]:
                - link "Click Here" [ref=f16e18] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=ClAzYRbLxafrsMfCIid4Phc3m8Q3sr8PchgH735Gi2xSHsL3ko0YQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoErAJP0JXfLFzVq49CjRNNkY4l24HnttNFHDSAQaANy2wQuptHcvkm1_3ejxQvUKYksbcLra6rAwmGokVHTVLhu5ovuhk_T1qxTGzCRKNMNc9x24NtvsoSGkEKw_2cYHJveA4X-5HwNwJGOu9OtmXfaiShJV5A8Yv9hJpZ5es4duV9pWoNCg4i2C20Y4snRXtTWK6Nsv-z6C1rJdb86OyHNWe-bbA9VjspuvHCi_3SmUttwva7n63XGWLS3D8ekskO9EDMk3NUpY1-bEcKsF3Km_ReqBP8A-1mrgLj_-R3-O3GqwmuSMPbNpkHUW7A3mrMTVhwwat6PioOfX7kdkEGPzXKkSWTiAovyGuxdDq4KORn30LfBT0TvN3j-KZNBqHbjUz4QL0uE3v4lD_9AybABJzWv7SYBeAEA4gF3NWf2lOQBgGgBk2AB92d9d8CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYzrTl88OSlAOACgGYCwHICwGADAGqDQJJTuoNEwjzqOfzw5KUAxVwRMIFHYWmOd7wDQGIDgmwE5rF9CHQEwDYEw3YFAHQFQHKFgIKAPgWAYAXAbIXBBgCUAayGAkSAuhZGE0iAQDQGQHYGQE&ae=1&num=1&cid=CAQSoAIABaugfXns6VZiYxqovHBMXILS2qC_x2W-PZIrqG7vywqP5M-_fj_PMO8S5CdFJi6mmF9ReMGh9Gq6a_opaso-9irQOqapbtvLHHFBtSmJgODMRtRVfNDj02xfQJyW4Qkv61EVRT_gf-ZUGg7urv7N7hlpJOTxAg3wuR8WAY6wf4-Qx-WngTC27w0pHbhV3JilKM1wqLdxwXvak8zEIOK_7zkjCguQT6vDeUJW5_gGTwLgU9vfKsSNrcYlpSKiaXZQwlfBY8_FqX_Zda2uqvyH_Zwzr8b2jiS1k5ORHpuDauWFc5nDAkLaXgQnr7l-p3bRF7OuF7jm9sP5iXxxmWuV2XHNXz6J9DhMMJ1YRgra6gColXGr68XUlehIRkU8O00YAQ&sig=AOD64_1rcSoTqpMAIULK9ukGrYU-hs2B6A&client=ca-pub-1056034821646296&dbm_c=AKAmf-B4LbAMDFqXYIqfzmpqU31zemWVZShg7MxOiovadGo5NdrLU-Htb_6RGmTpweMRj7FoIt57wH2U1udfduxEU_KVycJLSkFcq7UKPY-k0tpcdsR2cqC2GGAIJTRfoDSDXgPrv2a5MnE0kW57ih8h3BYR3pbotwZjuUuZW1wKOHWtCb98uoqCAWzw9qfajXMIUUQl0x-fzNAQyn1SBDh6HQ5kFXIB6fHAKy8Vmde7suUr_7BTTm3VwTwgh0Tln8IZNSEGW5CuPa6jssm0FLcFbPMpUlvX5g&cry=1&dbm_d=AKAmf-DYCb0P95pax7m5egy6TadrhdBSUGTOzS4CkMz81i-a-RuWE1ryClfSAp1mTk3HQNvs9RDcVXxQVOYj6Zba9pr-g8W98ve4Pv-MB3-a6nY-od6RSmepzBgSFIpKk1D84oPMQww68EqRNO_ywIn64wdqpu4NVWSMS1Jc8gyyC_pzo95CGg7iybj8l8lUgGStgW5eu7BT0Jm4VJYxHVsEW_BJ4-pfZFzY43ItlXVZ1sTDmJOvyhG4QquplJVm2i2ufQT5gt8zTDbWupjFECtulEWeYAZc4bKFyU1mmdmPmOGNh7eIGIyTkGdJpbHyFTdNKz-UySai12EV-Tu3svUelEkybJpk4cdugz_v5P5w_sgQ52jlVYcofZf1pdX0mOUUfIcs1n82O2V6qybMhHY_su7la1AIyA7oSPLGqNGfdBp-pe2g9Z-p9Bto2Lk2u-hircS0YU4Qp7RER3gKwXayaaE7tOvqERpPYEk_8LiSq905pUKE7YDnIOIQcE-2TLRHQhVIbyzasn_JpNB7bsV5d_NQIUlztdCs1gxXaCEzNVb1EZl80KOeCmnHuWclPW5eUlpZ3r1WmrDYkTen7kTPWILwdGvBCggajCR0TKq0hAziXGxeMIrGe7d6gmJvLdcOCs1WNs-Ar480koVgyB32yRAr8b73XUzgZvvuBzdEyxze8uEK94CgnPX-bUUxhMV3kMkc9a5XazlvgtY_8sgHN6fzHXxRHg&adurl=https://servedby.flashtalking.com/click/7/281072;9880713;5573223;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0iP4V4d3X11nKPSpZvjh5W_&ft_impID=0A16993B-7AA3-A01F-6497-2CCEE9F5ABC1&ft_section=22469405404&g=669311C235016C&random=980042.3710224505&ft_width=728&ft_height=90&url=https://www.adobe.com/in/creativecloud.html?sdid=C12Y2M73&mv=display&mv2=display
                  - img "Click Here" [ref=f16e19]
                - link "AdChoices arrow" [ref=f16e21] [cursor=pointer]:
                  - /url: https://www.flashtalking.com/consumer-privacy
                  - img "AdChoices arrow" [ref=f16e22]
                - link "Privacy Notification" [ref=f16e24] [cursor=pointer]:
                  - /url: https://www.flashtalking.com/consumer-privacy
                  - img [ref=f16e25]
                - link "Privacy Notification" [ref=f16e27] [cursor=pointer]:
                  - /url: https://www.flashtalking.com/consumer-privacy
                  - img [ref=f16e28]
          - iframe
          - iframe [ref=f16e29]:
            
          - iframe [ref=f16e30]:
            
          - iframe [ref=f16e31]:
            
          - iframe [ref=f16e32]:
            
          - iframe [ref=f16e33]:
            
  - generic [ref=e220]:
    - generic [ref=e221] [cursor=pointer]:
      - img [ref=e223]
      - link "Go to shopping options for Development Tools" [ref=e243]: Development Tools
    - button "Close shopping anchor" [ref=e226]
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
> 28 |         await page.getByTestId('add-new-note').click();
     |                                                ^ Error: locator.click: Test ended.
  29 |         await page.getByTestId('note-category').selectOption(data.category);
  30 |         await page.getByTestId('note-completed').check();  
  31 |         await page.getByTestId('note-title').fill(data.title); 
  32 |         await page.getByTestId('note-description').fill(data.desc);
  33 |         await page.getByTestId('note-submit').click(); 
  34 |         await expect(page.getByTestId('notes-list')).toContainText(data.title);        
  35 |         
  36 |         });                                  
  37 |     }
  38 | 
  39 | test.afterAll(async ({  }) => {
  40 |             await page.getByTestId('logout').click();
  41 |         }); 
```