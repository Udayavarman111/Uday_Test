# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Login / Logout Flow @smoke >> test
- Location: tests\Assignment\Excercise2.spec.js:14:9

# Error details

```
Test timeout of 80000ms exceeded.
```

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
      - iframe [ref=e35]:
        - generic [active] [ref=f3e1]:
          - generic [ref=f3e6]:
            - link [ref=f3e7] [cursor=pointer]:
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
              - img [ref=f3e8]
            - generic [ref=f3e10]:
              - generic [ref=f3e13]:
                - link "Text and images in seconds" [ref=f3e16] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                - link "Turn text and images into 3D models in minutes using AI. Fast, easy, and accurate results." [ref=f3e19] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                  - text: Turn text and images into 3D models in minutes using AI. Fast, easy, and
                  - text: accurate results.
              - generic [ref=f3e22]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                - link "Meshy.AI" [ref=f3e24] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                - link "Open" [ref=f3e26] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                - link [ref=f3e27] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=C24IdbKnwac6UMKSys8IPyNiTuAuD5OvYhgHjg_f--hXQqIDckQ4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL2q-cpOKKDPqgDAcgDywSqBJMCT9BAEuSwHO1JgzETFt7f43l1cmqPRpobQvtZhDeyyeUeN4Uv3GTlg42ZTGamHI0dRzM8DssJumDX36xvl3FAb9gFTdDNLs--2vBCIs_f8MTjRDIJ-uDOS715xADaKQaS67qhAQaYl7jK4cQR3TlK-kMzKm4xHh4w2IcrUCHjxVEMuoAIcl1nkO2Wk2XUHHM5skcrm4iwIEI9cILXu4uz_2grMB_xAqiJ1qDfZ5o4WB0QsAf-Gsms0L2LoM7kmNHsbJgpbK-9deoSzmCwgSh2XOXr6t9oB4L4SwacObebpLtBjSNWTrTia2lcSbpc0h5h2BToWFJsyRWEhwrfgryFjqjw3y4U5FiZy2OfsGPm1CeJLrHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYkrnfqceQlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7IDQHqDRMI6oDhqceQlAMVJNlMAh1I7AS38A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAEpxdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE&num=1&cid=CAQShgIABaugfRibR997w-elmUKoaXJZjJEJhSI3sAha7rJHmhhR6Tj-QD75Z1A8N3ttt6KCpUOUtwpJjCcCjuKDI7ElBLezpZDmUnOSddeGwustnzH9GQgCaKqQpsYZApAi8-Ml9Cez1pAhe-2nfzML2gSehtZfDwcEfVe_5UjeUYpW-TYaV99-rfLeEBUOWYgl_h7L6V_AGV3oQpIcVgamYdzQM5KI_pxjGX_QS10WnbcCE-f0Ng-Q-feqH7tPYKrZ0p3qXvfQPC6ARdR8Kknl4PNye_B-4uRHVO96rpuvvZeY1bkU0uf1YdHL-RfR4nT3fBp8bcUUyt4vfL3K7cz_ShnudV_fCVzMGAE&sig=AOD64_3EatgkChJC_-woOPsYMieCKR4Vzw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIzvrgqceQlAMVJNlMAh1I7AS3EAEYASAAEgIf1PD_BwE
                  - generic [ref=f3e29]:
                    - img [ref=f3e30]
                    - img [ref=f3e32]
          - img [ref=f3e40] [cursor=pointer]
          - button [ref=f3e42] [cursor=pointer]:
            - img [ref=f3e43]
          - iframe
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - iframe [ref=e43]:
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
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CEYtBbKnwaa-aMJTv9fwPhsvNiQ_sr8PchgHJgb_L4BSHsL3ko0YQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0CGbByuthkPJGEXiPQALks0GMGoaoTYk8OdLnQ7vbKOe6uzwZ6Dn9qc_ywQAO4MYHpl3LiDcC_g-JyRKj70KkKdfqGEi0PYddATc75419IE8RjiuJ_KagIeY36JFZwi_tIyOyi_d8ZHoE0mmJsxzKYLh-hqhvOxt0dGacouscQ3_3HyKIZhp4hvJDNYBoaXQ5LLa8mh6NC5dj4JXBUxDK_gXa_qIg8_01zxqwiQULmIhwTo8ZXVSdpApBv_tOQ4iW9gpRVt6dN7EH9Lht2G4mpioQt-ybIQXuc2_sEwGBYAObVTJc8Gv1ff1efDi3qeL49ulJHwXw3Pup-994wwc-BM66sjriEzn4bG7BTt2pcg6ZBd4QQvyB0Zs5YdyM8AEnNa_tJgF4AQDiAXc1Z_aU5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOlit2eCpx5CUA4AKAZgLAcgLAYAMAaoNAklO6g0TCNWN4anHkJQDFZR3nQkdhmUz8fANAYgOCbATmsX0IdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAAKUrQRIKMjQwNjMzNTc0MxgBshgJEgLoWRhNIgEA0BkB2BkB&ae=1&num=1&cid=CAQS5AEABaugfQnQl71qD2pB2DWyagmmVMrzoX_48QPsyuzhCNsVeLKZ22oDFMNA9fj5KUFYg7EtsxGwuVZy4-EC_z3HHB9YgX-PGBDXCG9lvyfumIoAkLeKyC1xb9iJiJiGJ1HpVpv0R7x0hDBIe0c5yXvvA3RMvHJhWr4XCXHj_YMPHs01OqksZrfLEk7xn7rFkP573bEEUgKy7NtrYeJPlkFq9J8AnH0o0kEEplNEUEHyhRm4a3yIHom4GXX-acLWgLj-KIEP4CyzbfIDXSZGKip7kvfO7761LuRnQdtVGHCAYHmN5KkYAQ&sig=AOD64_3CbjHS3o1qfQffPchertJ6nKWULA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AnbEaQRJIOMLF1cH5pXdqoMs5gdi3jSirRFPPZxlODK_jYkQzRD_bzIfgfEGbtxPe_vUnvYrU7H1qGKdGdRfaafpzyzcsisBgJFkUi0Dx4K2HyNaXkLXmPyZoI0WgF3yzaUF8k-bPrJZ--uaXOQKGH2xGzhDHYCpr1x966RK3745YeU_rqb2eGHscmYt64t6npfkhzmgxjR4xuXWW42Fl5elL10Zqxal6uLJv6caZCiHxBcuILtoOsONsErKLJok5PxbuZoMNQHmvuU9k9y2nFRR57Qg&cry=1&dbm_d=AKAmf-CkpWTUyf9henut6e5w10hJFvCIAA8Ej3DchyQnXuWHM5Ivia4-fdOzlzH2S2DBd6mdvWnF6UytoCykXSVaicKusUk3oGkn4BnIvwIj8qPi8RFV8zxb0eIE4OqNShcvwwe_Lxf3RCTDHfgxrFlinTe-_LqgYY0JPNoNxXuqA5ZYeEv_y6ra7eVDA-iENC6vG-dapMTS18K18bzNJyxraL8KYGuJYmG3y9pMsVv-3q9Y-i_RUy4VST3AbnqK4pA25FlF9R4kFG0oWIlw58U-UjUxtsukJVTUjN5bZGGbaoyUglNQBvzvxHBg9XIybR3SkjNjyNf6bzJNNL1jP1GWB7FF2NOesizq_oqSr2RYUfBowU8SP_HLzAEPnV07DbTwwCK-BReC6_uGvVMiHO8P3NsD90h27mL-EDA8CjB1sfB2xbIaFEetKrvSKGoGSnCQt1Fw2PLndzwbIUBZ6CMsVW6SWHt8myJWBaak1v42K_5icV3ApT-_Vj9iYZZMMz43Zl2QTtmeYBmb9I3SYPCMX0tQpHnkLc3jUWoW7fvqTG0sHHB9tft9zzA5KJhy4Fmw0G3qX8InKRpwEWoS9M1QruLU-pxAe8FEsV5FR189xDL47TFQ0JNQsC6YFZ1Ca5kIsq80NMFSGCcUfJc0Ccut0Xr0iBWdo64Ex_ZOFqqL_d3980MjA_oHpqhIcwYgbJTJfN-a5wW7xjOHV8ZTCfx-cZAHVxflcw&adurl=https://servedby.flashtalking.com/click/7/281072;9753393;5479640;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0irFvaLu4PldBVvudfcZhcU&ft_impID=C01D0ECA-D87B-8585-6CCC-C4BF79FE10BC&ft_section=22469405404&g=6692E1B6F6F5A2&random=13334.734304197516&ft_width=160&ft_height=600&url=https://www.adobe.com/in/creativecloud.html?sdid=XXTQGQ5D&mv=display&mv2=display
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
                
      - generic [ref=e46]:
        - navigation "breadcrumb mb-2" [ref=e47]:
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link "Practice" [ref=e50] [cursor=pointer]:
                - /url: /
            - listitem [ref=e51]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e52] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e56]:
          - navigation [ref=e59]:
            - generic [ref=e60]:
              - link "MyNotes" [ref=e61] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e62]
                - text: MyNotes
              - list [ref=e71]:
                - listitem [ref=e72]:
                  - link "Profile" [ref=e73] [cursor=pointer]:
                    - /url: /notes/app/profile
                - listitem [ref=e74]:
                  - button "Logout" [ref=e75] [cursor=pointer]
          - generic [ref=e77]:
            - generic [ref=e83]:
              - textbox "Search notes..." [ref=e84]
              - button "Search" [ref=e85] [cursor=pointer]
            - generic [ref=e86]:
              - generic [ref=e88]:
                - button "All" [ref=e89] [cursor=pointer]
                - button "Home•" [ref=e90] [cursor=pointer]
                - button "Work•" [ref=e91] [cursor=pointer]
                - button "Personal•" [ref=e92] [cursor=pointer]
              - button "+ Add Note" [ref=e94] [cursor=pointer]
            - generic [ref=e97]: You have 3/6 notes completed in the all categories
            - generic [ref=e98]:
              - generic [ref=e100]:
                - generic [ref=e101]: Playwright_Notes_API
                - generic [ref=e102]:
                  - paragraph [ref=e103]: Done via API
                  - paragraph [ref=e104]: April 27, 2026 at 06:46:47
                - generic [ref=e105]:
                  - checkbox [ref=e106]
                  - generic [ref=e107]:
                    - link "View" [ref=e108] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef065781124e029858f679
                    - button "Edit" [ref=e109] [cursor=pointer]
                    - button "Delete" [ref=e110] [cursor=pointer]
              - generic [ref=e112]:
                - generic [ref=e113]: Playwright_Notes_API
                - generic [ref=e114]:
                  - paragraph [ref=e115]: Done via API
                  - paragraph [ref=e116]: April 27, 2026 at 06:44:05
                - generic [ref=e117]:
                  - checkbox [ref=e118]
                  - generic [ref=e119]:
                    - link "View" [ref=e120] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef05b581124e029858f63c
                    - button "Edit" [ref=e121] [cursor=pointer]
                    - button "Delete" [ref=e122] [cursor=pointer]
              - generic [ref=e124]:
                - generic [ref=e125]: Playwright_Notes_API
                - generic [ref=e126]:
                  - paragraph [ref=e127]: Done via API
                  - paragraph [ref=e128]: April 27, 2026 at 06:43:44
                - generic [ref=e129]:
                  - checkbox [ref=e130]
                  - generic [ref=e131]:
                    - link "View" [ref=e132] [cursor=pointer]:
                      - /url: /notes/app/notes/69ef05a081124e029858f61a
                    - button "Edit" [ref=e133] [cursor=pointer]
                    - button "Delete" [ref=e134] [cursor=pointer]
              - generic [ref=e136]:
                - generic [ref=e137]: Check
                - generic [ref=e138]:
                  - paragraph [ref=e139]: Description
                  - paragraph [ref=e140]: April 28, 2026 at 11:43:00
                - generic [ref=e141]:
                  - checkbox [checked] [ref=e142]
                  - generic [ref=e143]:
                    - link "View" [ref=e144] [cursor=pointer]:
                      - /url: /notes/app/notes/69f09d4481124e0298595838
                    - button "Edit" [ref=e145] [cursor=pointer]
                    - button "Delete" [ref=e146] [cursor=pointer]
              - generic [ref=e148]:
                - generic [ref=e149]: status
                - generic [ref=e150]:
                  - paragraph [ref=e151]: status
                  - paragraph [ref=e152]: April 28, 2026 at 11:27:29
                - generic [ref=e153]:
                  - checkbox [checked] [ref=e154]
                  - generic [ref=e155]:
                    - link "View" [ref=e156] [cursor=pointer]:
                      - /url: /notes/app/notes/69f099a181124e0298595779
                    - button "Edit" [ref=e157] [cursor=pointer]
                    - button "Delete" [ref=e158] [cursor=pointer]
              - generic [ref=e160]:
                - generic [ref=e161]: Check
                - generic [ref=e162]:
                  - paragraph [ref=e163]: Description
                  - paragraph [ref=e164]: April 28, 2026 at 11:15:36
                - generic [ref=e165]:
                  - checkbox [checked] [ref=e166]
                  - generic [ref=e167]:
                    - link "View" [ref=e168] [cursor=pointer]:
                      - /url: /notes/app/notes/69f096d881124e029859570a
                    - button "Edit" [ref=e169] [cursor=pointer]
                    - button "Delete" [ref=e170] [cursor=pointer]
      - insertion [ref=e172]:
        - generic [ref=e175]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e177]: Discover more
          - link "Automation testing tools" [ref=e178] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e179]
            - img [ref=e181]
          - link "Programming" [ref=e183] [cursor=pointer]:
            - generic "Programming" [ref=e184]
            - img [ref=e186]
          - link "Development Tools" [ref=e188] [cursor=pointer]:
            - generic "Development Tools" [ref=e189]
            - img [ref=e191]
          - link "Software" [ref=e193] [cursor=pointer]:
            - generic "Software" [ref=e194]
            - img [ref=e196]
          - link "Password management tools" [ref=e198] [cursor=pointer]:
            - generic "Password management tools" [ref=e199]
            - img [ref=e201]
          - link "OAuth integration services" [ref=e203] [cursor=pointer]:
            - generic "OAuth integration services" [ref=e204]
            - img [ref=e206]
          - link "Computers & Electronics" [ref=e208] [cursor=pointer]:
            - generic "Computers & Electronics" [ref=e209]
            - img [ref=e211]
          - link "Test case templates" [ref=e213] [cursor=pointer]:
            - generic "Test case templates" [ref=e214]
            - img [ref=e216]
  - contentinfo [ref=e218]:
    - generic [ref=e223]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e224]
      - paragraph [ref=e225]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e226] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e228] [cursor=pointer]
  - insertion [ref=e230]:
    - iframe [ref=e233]:
      - generic [ref=f13e3]:
        - button [ref=f13e4]:
          - img [ref=f13e5]
        - generic [ref=f13e7]:
          - generic [ref=f13e9]:
            - generic [ref=f13e13]:
              - button "Play video" [ref=f13e17] [cursor=pointer]:
                - img [ref=f13e18]
              - button "Unmute video" [ref=f13e23] [cursor=pointer]
            - button "Replay" [ref=f13e31]:
              - img [ref=f13e33] [cursor=pointer]
            - img [ref=f13e38]
          - button "Learn more" [ref=f13e45] [cursor=pointer]
  - generic [ref=e234]:
    - generic [ref=e235] [cursor=pointer]:
      - img [ref=e237]
      - link "Go to shopping options for Development Tools" [ref=e239]: Development Tools
    - button "Close shopping anchor" [ref=e240]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.beforeAll(async ({ browser }) => {
  4  |   //Browser without cache and cookies to avoid any flakiness in test execution
  5  |   const context = await browser.newContext();
  6  |   const page = await context.newPage();
  7  |   await page.goto('https://practice.expandtesting.com/notes/app/login');  
  8  |   await page.getByTestId('login-email').fill('uday1@abc.com');  
  9  |   await page.getByTestId('login-password').fill('testing123');
  10 |   await page.getByTestId('login-submit').click();  
  11 | });
  12 | 
  13 | test.describe('Login / Logout Flow @smoke', () => {
  14 |     test('test', async ({ page }) => {    
  15 |     await page.getByTestId('add-new-note').click();
  16 |     await page.getByTestId('note-category').selectOption('Work');
  17 |     await page.getByTestId('note-completed').check();  
  18 |     await page.getByTestId('note-title').fill('Check'); 
  19 |     await page.getByTestId('note-description').fill('Description');
  20 |     await page.getByTestId('note-submit').click(); 
  21 |     await expect(page.getByTestId('notes-list')).toContainText('Playwright_Notes_API'); 
  22 |     await expect(page.getByTestId('notes-list')).toContainText('Done via API');
  23 |     
  24 |     });
  25 | 
> 26 |     test.afterEach(async ({ page }) => {
     |          ^ Test timeout of 80000ms exceeded while running "afterEach" hook.
  27 |         await page.getByTestId('logout').click();
  28 |       });
  29 | });
  30 | 
  31 | 
```