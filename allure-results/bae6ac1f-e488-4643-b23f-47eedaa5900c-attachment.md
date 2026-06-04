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
"afterAll" hook timeout of 80000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Development Tools" [ref=e5] [cursor=pointer]:
      - generic [ref=e6]:
        - img [ref=e8]
        - text: Development
      - text: Tools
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
    - insertion [ref=e34]:
      - iframe [ref=e36]:
        - generic [active] [ref=f62e1]:
          - generic [ref=f62e6]:
            - link [ref=f62e7] [cursor=pointer]:
              - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
              - img [ref=f62e8]
            - generic [ref=f62e10]:
              - generic [ref=f62e13]:
                - link "Payment partner for education" [ref=f62e16] [cursor=pointer]:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                - link "A payment solution designed for universities, coaching centers, and EdTech platforms." [ref=f62e19] [cursor=pointer]:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                  - text: A payment solution designed for universities, coaching centers, and EdTech
                  - text: platforms.
              - generic [ref=f62e22]:
                - link:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                - link "Zoho" [ref=f62e24] [cursor=pointer]:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                - link "Open" [ref=f62e26] [cursor=pointer]:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                - link [ref=f62e27] [cursor=pointer]:
                  - /url: https://www.googleadservices.com/pagead/aclk?sa=L&ai=CZvy4QLnxaaPDC8Gmid4PlZm40AWx5YCdhgGdhJ7nshXa2R4QASCVlJmjAWDlkuiD2A6gAYWw1ck_yAEJqQKqtKEGcrZGPqgDAcgDywSqBJACT9B1NGplXVZFl9b0cmkWfYaYCUAccdVipNKiiCclICtUw3uB4MGrmy3EJRn7MWH-pCrPYGi9zNqf_cwmvjdMBSRgnEUBQrD-_-J-z_l8Jyam1OY-2a4vxw3d9CQYbajH_JlQGmAHULgCPNyIXVeSV-XqLaYMPAj09eAxF43ACGHQak7qfaWPtbpAIrxhKlJmMvGKWHGV1MruPmf0fZmo_A8reEMr6rqnqOwc1s1YJoU3X8CQa-yQF05RY0iVurE-qxQ3UvW7xVgHzNLuubeq6t3tQtFOdVm7f_AkoUXyqV3BGsucemF5iLiJpxuZUVj9Q2Mk0ETu0eVc_EewART0t0MFMFX-Ulpg5fEoFi6xXu3ABJrQ0dzfBYgF1vWIlVigBi6AB4XopakaqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYr53Nx8qSlAOxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI1-nOx8qSlAMVQVPCBR2VDA5a8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAHQ3EkESCjQ5NzAyMTIyMjEYAbIYCRIC7U4YLiIBANAYAcIZAggB&ae=1&gclid=EAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE&num=1&cid=CAQS6gEABaugfVnbyjyXbkETtVRmRdu0g4cgpFHvYnJ2AMmmX3EKJJ7PDk2xiFiq_zuRayotg03uJzsIuutC-EBn2bVDQfJCAR3ogyPzfYLViafhhJ_gZJmN-e89PDFghKHp1GapbIs1mwCfPejtRmF7e4zX33NoLbcEaLrsDV0KgTR99_hYFk7sOGixsnuG2h6dfb1ugMfIgOU_MuxTsa4VzUoOAlgzJn32mhyigKBubFYchYxKuamihr2LR9s7cdEjbSmh4fRVP9vX1_09plrKB95iSmjO-EK6LBMPqTZMIyyTmC1gwKPa_S0DRtUYAQ&sig=AOD64_0oKJRF47HdYUba0eLTCy2ytwVnfg&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dpractice.expandtesting.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMIo-POx8qSlAMVQVPCBR2VDA5aEAEYASAAEgLtvfD_BwE
                  - generic [ref=f62e29]:
                    - img [ref=f62e30]
                    - img [ref=f62e32]
          - img [ref=f62e40] [cursor=pointer]
          - button [ref=f62e42] [cursor=pointer]:
            - img [ref=f62e43]
          - iframe
    - paragraph [ref=e38]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e39] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e40]:
      - insertion [ref=e42]:
        - generic [ref=e45]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e47]: Discover more
          - link "Programming" [ref=e48] [cursor=pointer]:
            - generic "Programming" [ref=e49]
            - img [ref=e51]
          - link "Automation testing tools" [ref=e53] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e54]
            - img [ref=e56]
          - link "Development Tools" [ref=e58] [cursor=pointer]:
            - generic "Development Tools" [ref=e59]
            - img [ref=e61]
          - link "Software" [ref=e63] [cursor=pointer]:
            - generic "Software" [ref=e64]
            - img [ref=e66]
          - link "OAuth integration services" [ref=e68] [cursor=pointer]:
            - generic "OAuth integration services" [ref=e69]
            - img [ref=e71]
          - link "Computer Science" [ref=e73] [cursor=pointer]:
            - generic "Computer Science" [ref=e74]
            - img [ref=e76]
          - link "Selenium WebDriver course" [ref=e78] [cursor=pointer]:
            - generic "Selenium WebDriver course" [ref=e79]
            - img [ref=e81]
          - link "Playwright automation guide" [ref=e83] [cursor=pointer]:
            - generic "Playwright automation guide" [ref=e84]
            - img [ref=e86]
      - generic [ref=e90]:
        - navigation "breadcrumb mb-2" [ref=e91]:
          - list [ref=e92]:
            - listitem [ref=e93]:
              - link "Practice" [ref=e94] [cursor=pointer]:
                - /url: /
            - listitem [ref=e95]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e96] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e102]:
          - heading "Login" [level=1] [ref=e103]
          - generic [ref=e107]:
            - generic [ref=e108]:
              - text: Your session has expired. Please login again to continue.
              - link "Software" [ref=e109] [cursor=pointer]:
                - generic [ref=e110]:
                  - img [ref=e112]
                  - text: Software
            - button [ref=e114] [cursor=pointer]
          - generic [ref=e115]:
            - generic [ref=e116]:
              - generic [ref=e117]:
                - generic [ref=e118]: Email address
                - textbox "Email address" [ref=e119]
              - generic [ref=e120]:
                - generic [ref=e121]: Password
                - link "Forgot password" [ref=e122] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
                - textbox "Password" [ref=e123]
            - button "Login" [ref=e125] [cursor=pointer]
          - generic [ref=e126]:
            - link "Login with Google" [ref=e127] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/google
            - link "Login with LinkedIn" [ref=e128] [cursor=pointer]:
              - /url: https://practice.expandtesting.com/notes/app/auth/linkedin
            - link "Secure login solutions" [ref=e129] [cursor=pointer]:
              - generic [ref=e130]:
                - img [ref=e132]
                - text: Secure
              - text: login solutions
          - generic [ref=e134]:
            - text: Don't have an account?
            - link "Create a free account!" [ref=e135] [cursor=pointer]:
              - /url: /notes/app/register
      - insertion [ref=e137]:
        - generic [ref=e140]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e142]: Discover more
          - link "Networking" [ref=e143] [cursor=pointer]:
            - generic "Networking" [ref=e144]
            - img [ref=e146]
          - link "Google login setup" [ref=e148] [cursor=pointer]:
            - generic "Google login setup" [ref=e149]
            - img [ref=e151]
          - link "Search Engines" [ref=e153] [cursor=pointer]:
            - generic "Search Engines" [ref=e154]
            - img [ref=e156]
          - link "React app development" [ref=e158] [cursor=pointer]:
            - generic "React app development" [ref=e159]
            - img [ref=e161]
          - link "Application software demos" [ref=e163] [cursor=pointer]:
            - generic "Application software demos" [ref=e164]
            - img [ref=e166]
          - link "Automation practice platform" [ref=e168] [cursor=pointer]:
            - generic "Automation practice platform" [ref=e169]
            - img [ref=e171]
          - link "REST API training" [ref=e173] [cursor=pointer]:
            - generic "REST API training" [ref=e174]
            - img [ref=e176]
          - link "Web Apps & Online Tools" [ref=e178] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e179]
            - img [ref=e181]
  - contentinfo [ref=e183]:
    - generic [ref=e188]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e189]
      - paragraph [ref=e190]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e191] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e193] [cursor=pointer]
  - insertion [ref=e195]:
    - iframe [ref=e198]:
      - generic [ref=f72e3]:
        - button [ref=f72e4]:
          - img [ref=f72e5]
        - generic [ref=f72e7]:
          - button "Replay" [ref=f72e15]:
            - img [ref=f72e17] [cursor=pointer]
          - button "Learn more" [ref=f72e24] [cursor=pointer]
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