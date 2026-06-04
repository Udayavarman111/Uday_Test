# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Create Note for Work
- Location: tests\Assignment\Excercise2.spec.js:27:13

# Error details

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByTestId('add-new-note')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - paragraph [ref=e3]:
    - link [ref=e187] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
      - text: PMP Practice
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link [ref=e188] [cursor=pointer]:
      - img [ref=e7]
      - text: Software Testing tutorials
  - banner [ref=e10]:
    - navigation [ref=e189]:
      - link [ref=e190] [cursor=pointer]:
        - /url: /
        - img [ref=e191]
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button [ref=e192] [cursor=pointer]: Demos
          - listitem [ref=e18]:
            - link [ref=e193] [cursor=pointer]:
              - /url: /#tools
              - text: Tools
          - listitem [ref=e20]:
            - link [ref=e194] [cursor=pointer]:
              - /url: /tips
              - text: Tips
          - listitem [ref=e22]:
            - link [ref=e195] [cursor=pointer]:
              - /url: /test-cases
              - text: Test Cases
          - listitem [ref=e24]:
            - link [ref=e196] [cursor=pointer]:
              - /url: /notes/api/api-docs/
              - text: API Testing
          - listitem [ref=e26]:
            - link [ref=e197] [cursor=pointer]:
              - /url: /about
              - text: About
        - link [ref=e198] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
          - text: Free ISTQB Mock Exams
  - main [ref=e29]:
    - insertion [ref=e33]:
      - iframe [ref=e35]:
        - generic [active] [ref=f3e1]:
          - generic [ref=f3e6]:
            - link [ref=f3e7] [cursor=pointer]:
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
              - img [ref=f3e8]
            - generic [ref=f3e10]:
              - generic [ref=f3e13]:
                - link "Text and images in seconds" [ref=f3e17] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                - link "Turn text and images into 3D models in minutes using AI. Fast, easy, and accurate results." [ref=f3e21] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                  - text: Turn text and images into 3D models in minutes using AI. Fast, easy, and
                  - text: accurate results.
              - generic [ref=f3e24]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                - link "Meshy.AI" [ref=f3e26] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                - link "Open" [ref=f3e28] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                - link [ref=f3e29] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CqYlfRbLxaaXiMOvNjuMP2ITN2AmD5OvYhgHjg_f--hWxx8KCkw4QASCVlJmjAWDlkuiD2A6gAYjL2Z4pyAEJqQL0zCmFEqKDPqgDAcgDywSqBJMCT9CXSk84FitA_K0-5jUOTFx1mxCEy76gJS2UQbxXlI2yfvJaeJRt_wD-Y7lA72EchuE3C1Ut8MSVZNGiTwyu0QCatO8A6WqxCZOg8dhA5TYw4ijNBfIOSNjJCVJMh5xqZmDQRcelOvof_aFzCgm_o_GFm1UkQ3XGy7QBLLjNwvgsO3d694Kq2Qhcvt_lHX3Os7iVX9k9aliPBwDP0fQzjOcHvqxSrOeVGG_dcyaFxEA7jRf6KKHh86ljHsx_SMkdoIRbVIWosW1iXhk7LC3BKcVrxOeSSYmr12239by1DxcL6pl7X0114_qP8TKdgNduUUQTtAviwYri5d7yyaxcq7K5GSNmgeJX-SRtf7nEmfTguVHABNy9iKXaBYgF9cvytFigBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYjuzl88OSlAOxCclxYZM12Oc7gAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIip7m88OSlAMV66ZjBh1YQhOb8A0CiA4JsA7Rkdn9GNgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAAAwYAdBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE&num=1&cid=CAQS_AEABaugfZdlJnH-2gEHtCkLiav3Tibj02TsuDPx-d4BYHWgaHSOW4WC8kDFnBKdgvL4TzwVLdJj2sKripe_2urnNK91oO1yyW3vZnxGB18ZEqKux1kyb9pgQnCvBJSAJYbtAlZCH267jyYfZirYRiFMFor92Nunmnz-_zBWf0z9OxtB3g3FT6oXKi3__7ihZHjGcETfb6oQO6A5tZ_Cmg81aAe1W3xzCKipDVM1_gHuhGhmSXkvziaTmoGDwseD4ZwszSSjznL_sV7nPTjpJDPTSulK_9r_BoQL07weFG68GA2gvl9H9Y3jHhiU4qsGVzqTNRvl0CsawnCo4DwYAQ&sig=AOD64_3jQICE5uCXLIg4OVfnX7WIhma6lw&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMI5Zjm88OSlAMV66ZjBh1YQhObEAEYASAAEgLzafD_BwE
                  - generic [ref=f3e31]:
                    - img [ref=f3e32]
                    - img [ref=f3e34]
          - img [ref=f3e42] [cursor=pointer]
          - button [ref=f3e44] [cursor=pointer]:
            - img [ref=f3e45]
          - iframe
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link [ref=e199] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
        - text: Buy us a coffee
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - iframe [ref=e43]:
          - iframe [ref=f4e1]:
            - generic [ref=f7e1]:
              - generic [ref=f7e2]:
                - generic:
                  - img [ref=f7e6] [cursor=pointer]
                  - button [ref=f7e8] [cursor=pointer]:
                    - img [ref=f7e9]
              - insertion [ref=f7e16]:
                - iframe [ref=f7e17]:
                  - link "Advertisement" [ref=f18e4] [cursor=pointer]:
                    - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstjpNFh5dUhOvmrYTkAwGfzvMSHl4j93QOwaLY_4IFv1xPpCgukl19CVBPKXPkEJSX-OIvttrQnSCQnY-hsi_LYjzTwLRr2wW9LtwMFVpP0xvsbyNtNZq_4NjzEhDf4JdN9Fy5P7BCOglgJCMVkfLTDj8OnPLBnbGfucgGS2uL99oH5l56dy1PmQXgeMPJISo8Il4teG3pBHm-nXQaKF7o0yLMFVAdU7FRJtl3838gXR4agIHMEGuYmOOkrf9wH_O8D8E-_0mVL20u_vhn861D6BG50ItSKM0z0dNE5BMh6WYm5y3J4jZd0P4nNvbnU-beQwQF7C_zKxmaBJ0L5kpPLiIzWeM55Q7eZlHQaTNvNm5rqpqoGwaTzxuNcT5C6-oA7Ul9z4f0jJGZ6pTBzZ87B01y8ItAt7mzunYUKjJ03F4SKWQqicGiyFsNkAWeKsBwR1cizr-SFyDCqnSo43lQGE7pbOMog7L5A-UNTzlMUETWVrTNXNweJOyrrcW8lB2nbHoVrl8jTF6oMvKo8eB2Ny1GFTWmeric7pd1YdeBzK4g&sai=AMfl-YRx0B-bnzrj5JxK-7H9PWhOZ8hlA3vCuim3EHIhk8oDx-Sz9uR-SjLjIKYoK1eUKo1ErFpYsGIOR0FMVkzfdA8j_URWriAFVR4Ho3-mp-1Mexy-_jlSpEAH-FgxelizZOL_E_SqQtSSVq1HUIDq3w-YIJt62NaZyWS8iWVqA-7w26Vd0_a91qYEv-_PtWR6JHgv-4VbcwI_wwzuyOTkj6ppl7EACN271gyj1riT66la18sw03vMRMc3i7lehAj93473v3B84a4BDdWxsKKZz_R7UU7hAOonzG0EnoRlUtZMaSFG&sig=Cg0ArKJSzNtGIOPlpu8b&cry=1&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://googleads.g.doubleclick.net/dbm/clk%3Fsa%3DL%26ai%3DCSFZ0RbLxaY6_Mbb7juMPz7PdkQbj8P3WhgHmivTv6xXwLhABIJWUmaMBYOWS6IPYDqAB7uXe4gHIAQmpAhZ71O1VqEY-qAMByAObBKoEpgJP0L0grWFqnUYCHNYq6wnJJQU047Befxpnvq4tm1CLuzKblBJWgPD0kaFYI6i0NLkTf8gkMnLKeKDsmeXcznaij73vTSly9GcPXVbqwsVQR2JpuElJKJApI5yvoVBGxe5SOf3zJLWB-3UjPzWu5f6Ylv_0L-B1GR4_cgLw9XmDSzldsE7cqH-llFF9te8aBhiXvEEKrxAjm_z7AQkVq1w-Vel-VOUBeMyviKgwVrzI4AHHptqcF-m7oN5z2ng38V4mSkoXaBfPXRYTCrmBeJE5d-GcyzmQuG4lpD1-b2kespHJjSZ_dFbxTsi7gF5bEVM0aendIIuF-Ytpjb9bmnZV96JUmNuY88LxZO8fSgSQZWZhrL0kaAY1t4BWAB-5Ihe1XaWy51_ABOi2-_eUBeAEA4gFjsvQrFOQBgGgBk2AB_qZoZ0CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpYvdLm88OSlAOACgGYCwHICwGADAGqDQJJTuoNEwik_ubzw5KUAxW2vWMGHc9ZN2LwDQGIDgmwE93J_iHYEw3YFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgoyNDA2MzM1NzQzUAaqGBcJAAAAAMBR8UASCjI0MDYzMzU3NDMYAbIYCRIC-lMYTSIBANAZAQ%26ae%3D1%26num%3D1%26cid%3DCAQS_AEABaugfWc4588-C7Cr8wMZPySgq8GeQHBpGu8Q5SnyVf7-9Mfhm_N2JkUQJ6T6kWFx8cPHMvBxBtorCRYLllmTpISMMasMQnGoIPWhDYf7uE8JPSaamGP_LD6JOWkSDpfWdPTJjUZZP2FGf_EHbJ-6tYgEYSxT4rrUcxfDQuMdq6Z37M1jnRxRhh6UDm9YedamYbvgkzd0oipU278C_y-Jq9z88IW2EJoAto5S7l5PBsJYLBfBiZcNVLjjkZRie4ogcOCql-tPH4XhFr9AK6_n1xhqot5p43GmQlUBB4RavfvuqzZClMhcE7VwSOobpa7sFocPP7QMS9PoPBIYAQ%26sig%3DAOD64_0wwOYuOtm_b28tH-VrNkQG1R645Q%26client%3Dca-pub-1056034821646296%26dbm_c%3DAKAmf-DCuxny5vKiZ8mibY8pj_fMlz4_qsD7VCrjuflTRFff8UBzCARdQ-q0VvOIr0v-ymdu7GBwpggzv3chCuUsxDoBZ_OC7pMCp-RLIUNA89ZvlADov4VUFUvy0b6n_9MpcE1ojbfN5AJ9wrkvketBlxc8QRh1eNE_jDGUl1JW5Ba0ARULG-xT7qBFJwhFHTo2IksxLRTvDJ95tN3-2J1uOxE61NGrNMmSwrZP5wi4PyTIb10nrEsZTHn_oEvXdLs-A02vSG7h4TV9ZT3tSr4CF0QaJhtKaw%26cry%3D1%26dbm_d%3DAKAmf-CpV2-0Zpxjw7_K-8W3RPkJ0lkF7M18sZ9XuTTjD6z9elpk6_IFzeMARLdfT9GuOOLM3nVOJkF6sum8Fb7XS-0UBMzWFSXCUNE6tfzkAb3jIJFCltAIUpF9Rsqb8BveYtna3loS1-DQeQCsHS213E2ObUmEC0XN1zcE3bFB8vNfx7GHU0Rlxv57mtWPeMSvrkc1VUNzz0QxOnVmG5JOdMbnIR4NsRSfJ-42eUJR1UVzfdfSBRqIEif8QeZQOfg9L0hAieJCJ9WmjoNeq93h9pK7ZawE8AJql4Uuvr4kvCXkvviYJNry_M698WpD8w8usXORypQ7lZ3OBPzHyCPmpXfnj1TnByu8gs5sdzL9ivXqHPiySipg92lxB58LHLg_5n0PYl-fblDwiwFrZb_ULlUVspgW_7zLVFSVQaSeLvkRsQ3U0C176pzaK507wMO1Ywbnun75fH_ZR8ltahWHCP6PVxw8sRPaKHcGXgxm8g3Dwq-EwEmzM5t7w5Et0P-rGEb0YCR5MGmNQ0rTBrljf5LQlQflQ0GdTgZv7XElU6B6gZc3rKt80X1DyrkYCUVnj0qLQ-HnaX7p5oxP73GF1QPnrjABK81a4QIrIpIVjHP9yfWzSiQ9OZ714Xqy0NYsBn0yNQXTOwwCMfRUcvPQ1wiexinYM-6gd7uU7Wupq4gfkXHkzffwm3iIcXoj41EaHVnuJT7h4vHokqP4IfnSSzSgQcSw3w%26adurl%3Dhttps://careers.unitedhealthgroup.com/search-jobs/%252523exetech/India/34088/1/2/1269750/22/79/50/2%253Fsrc%253DUNS-19965%2526utm_source%253Dyoptima.com%2526utm_medium%253Ddisplay%2526utm_campaign%253DIndia%2526utm_content%253Dniche_site%2526utm_term%253D437468331%2526ss%253Dpaid%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D23406083929
                    - img "Advertisement" [ref=f18e5]
      - generic [ref=e46]:
        - navigation [ref=e200]:
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link [ref=e201] [cursor=pointer]:
                - /url: /
                - text: Practice
            - listitem [ref=e51]:
              - text: /
              - link [ref=e202] [cursor=pointer]:
                - /url: /notes/app/
                - text: Home - My Notes - The App for Automation Testing Practice
        - generic [ref=e56]:
          - navigation [ref=e59]:
            - generic [ref=e60]:
              - link [ref=e203] [cursor=pointer]:
                - /url: /notes/app/
                - img [ref=e62]
                - text: MyNotes
              - list [ref=e71]:
                - listitem [ref=e72]:
                  - link [ref=e204] [cursor=pointer]:
                    - /url: /notes/app/profile
                    - text: Profile
                - listitem [ref=e74]:
                  - button [ref=e205] [cursor=pointer]: Logout
          - generic [ref=e77]:
            - generic [ref=e83]:
              - textbox [ref=e206]:
                - /placeholder: Search notes...
              - button [ref=e207] [cursor=pointer]: Search
            - generic [ref=e86]:
              - generic [ref=e88]:
                - button [ref=e208] [cursor=pointer]: All
                - button [ref=e209] [cursor=pointer]: Home•
                - button [ref=e210] [cursor=pointer]: Work•
                - button [ref=e211] [cursor=pointer]: Personal•
              - button [ref=e212] [cursor=pointer]: + Add Note
            - generic [ref=e97]: You have completed all notes
            - generic [ref=e98]:
              - generic [ref=e100]:
                - generic [ref=e101]: Personal Note
                - generic [ref=e102]:
                  - paragraph [ref=e103]: Personal Desc
                  - paragraph [ref=e104]: April 29, 2026 at 07:13:22
                - generic [ref=e105]:
                  - checkbox [checked] [ref=e106]
                  - generic [ref=e107]:
                    - link [ref=e213] [cursor=pointer]:
                      - /url: /notes/app/notes/69f1af9281124e029859a4fa
                      - text: View
                    - button [ref=e214] [cursor=pointer]: Edit
                    - button [ref=e215] [cursor=pointer]: Delete
              - generic [ref=e112]:
                - generic [ref=e113]: Home Note
                - generic [ref=e114]:
                  - paragraph [ref=e115]: Home Desc
                  - paragraph [ref=e116]: April 28, 2026 at 14:22:43
                - generic [ref=e117]:
                  - checkbox [checked] [ref=e118]
                  - generic [ref=e119]:
                    - link [ref=e216] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0c2b381124e02985980e3
                      - text: View
                    - button [ref=e217] [cursor=pointer]: Edit
                    - button [ref=e218] [cursor=pointer]: Delete
              - generic [ref=e124]:
                - generic [ref=e125]: Personal Note
                - generic [ref=e126]:
                  - paragraph [ref=e127]: Personal Desc
                  - paragraph [ref=e128]: April 28, 2026 at 14:22:22
                - generic [ref=e129]:
                  - checkbox [checked] [ref=e130]
                  - generic [ref=e131]:
                    - link [ref=e219] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0c29e81124e02985980d4
                      - text: View
                    - button [ref=e220] [cursor=pointer]: Edit
                    - button [ref=e221] [cursor=pointer]: Delete
              - generic [ref=e136]:
                - generic [ref=e137]: Home Note
                - generic [ref=e138]:
                  - paragraph [ref=e139]: Home Desc
                  - paragraph [ref=e140]: April 28, 2026 at 14:03:43
                - generic [ref=e141]:
                  - checkbox [checked] [ref=e142]
                  - generic [ref=e143]:
                    - link [ref=e222] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0be3f81124e0298597f16
                      - text: View
                    - button [ref=e223] [cursor=pointer]: Edit
                    - button [ref=e224] [cursor=pointer]: Delete
              - generic [ref=e148]:
                - generic [ref=e149]: Work Note
                - generic [ref=e150]:
                  - paragraph [ref=e151]: Work Desc
                  - paragraph [ref=e152]: April 28, 2026 at 14:00:05
                - generic [ref=e153]:
                  - checkbox [checked] [ref=e154]
                  - generic [ref=e155]:
                    - link [ref=e225] [cursor=pointer]:
                      - /url: /notes/app/notes/69f0bd6581124e0298597edf
                      - text: View
                    - button [ref=e226] [cursor=pointer]: Edit
                    - button [ref=e227] [cursor=pointer]: Delete
      - insertion [ref=e160]:
        - iframe [ref=e162]:
          - iframe [ref=f5e1]:
            - generic [active]:
              - generic [ref=f8e1]:
                - generic [ref=f8e2]:
                  - generic:
                    - img [ref=f8e6] [cursor=pointer]
                    - button [ref=f8e8] [cursor=pointer]:
                      - img [ref=f8e9]
                - insertion [ref=f8e16]:
                  - generic [ref=f8e17]:
                    - link "Click Here" [ref=f8e18] [cursor=pointer]:
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CZgmNRbLxaeO-MJnbjuMP4PycoAbIgvjchgGducGVzxSMy5yhkEcQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEpQJP0FEMGhidrmAUP3HNhCUZorgGP4H8D8E3CO1nHOakfvjBzJJaXdke9UNfOZNwFd7ESimckfHNjSM46-qntaTeai0yKaJMRbtxmq185TOxvLlfDiA-dvy9sUpHgHAknG_-u1H0w07Mpmjk4pATrTiLafdxf5REZ7GB6ze8PdxMLEDW-O2iNtnddxdURZF9yTwr1Amz4djqsramRReDjOC1CliX5lvaYXGclrZ6R6AJXSW5Pv85eQiBxNhVx068eatz7h1ellBXc4CWD0gVcEqVHoNcBJsSmkNqi3ig7Gfmw98JYEVwr42pCTtnkM5CqKV8wR4jDSwdI2qx41YH7G1EnN1OY6Tr4JImbEhMdwt-KwOE9ZaM9tEKJbQycBfyd7Zr5IPVcsAEq8aU3ZoF4AQDiAWIyr7VU5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOlilyuXzw5KUA4AKAZgLAcgLAYAMAaoNAklO6g0TCPf75fPDkpQDFZmtYwYdYD4HZPANAYgOCbATmsX0IdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAYrsnQRIKMjQwNjMzNTc0MxgBshgJEgLoWRhNIgEA0BkB2BkB&ae=1&num=1&cid=CAQS_QEABaugfe9FNVABJBlgxF3Z8dlYrRduFAaYwy9Ap0f8rj2K9JQaLba-oQH8sLfL3psxEkl6G5lxIxO7WBQOZ5slEAv6_cfn3R1Nlai141ZmDm9y_qBiN4d9UEW5xKJsV-Ej4o73RBGk-Zta4Rp8Y04l624-UwnM3LVZ-zCDOBPjY0qzcdkWhzB2cwsqgfAE7DwM5mq0MHNAe-4ahzQ8-xWEk-cXVVSlsFf4Mp3kdq1DzUVtDPFfG9w6UE_xcdbQKSHiN_ecKQwaFgWf_R16-n_mHYesYjkhQOT6aGwfTgBq1wtxZiNxroR1RJ5OAT5rIpslJN6IyLu3PbVEYGe3GAE&sig=AOD64_02WB3PG7wO4jU6bfx5Bfz-6Wn4vg&client=ca-pub-1056034821646296&dbm_c=AKAmf-CIW5LTItqlZ-fNAWzKBnkpP7gcQIDu0u3IQoJGMBHnRZcTVcSgIgaHso7DXb5JUtSWPRuW-t1uHIfT2ph003RYHLykLK8zznsl2Z-xzw6ZLLs-KvwpdZUIGMXHPCcyMEZNgZ8Emz5CMi2EuVR4ng3Shzrbc1n4YfS8RNwKuBCWM0jg9Bqoc-b-7zevIgquGbPg7KLQW_WuPnf2GORyl5kGmXCGMrY6XwLpBXXbYMM3ar__KDmMpQy4VaHSM-zkxewGFZbl-4rwvxr4gRg1_bJ4REcylw&cry=1&dbm_d=AKAmf-CCLTnSk_Ezkf60W8TeS9-uIWI_U43rjNN7Spt3WtzTFQ84EMixNV4OibokRnBL1vsZ3Fp1NEADxHL9VOZ5tqjv-o4TNaY21uX4Tgbjtfze0nNT9FcujXgPNAITfcu1zY8P5gkWvguqe8P9VtRVa98nQtbkWVEKrWHBZ3MMflcO_WsOPI6pSzAF1ssyiHBN1ECmhykc9Cs_NH8CnG0FzKK0J9PSJT_xIsc3ALBfKmoQsQSzqAv8il2SgyCJNbnXEVi5Fzcyu2Y0-mHT1nlQwVggVgLlT_rdAFYC5yPwvXZBjZTwnA2ggUYBFpiIzzAX2N_0D2DHND8GKIP8zZzTmHd89ZlK6FJ1s7VrXot1k3XBgJuT87vDrK6o5aOLf2x9_M1Deo0xX5cdrI50d7AFvWib5nDCM1hxHm2nFD44Ksbqp6pzByGGHNDAofEmB6Puf8SZJPHezDLncJ6w4GHVIq0NjdpVhbgtdEslnlGniEHGgr5Nrx3DNFe62Io49XDUX_A5lii8I5KwPPJoRtrdcsxTIGPx8d5TJfgPFPGKzL1swl6q96Bq2LFRb43CvIKrAqg4f5l4q5DQCO2TTPZCKdLBo3fiMdULt8wyFvJM3xH7l1IgFSuXvOOPjpXQ73naPj4ZXQ3HgnLXXyFFQbA2kE_mkfZKUBloB8PQWzrDBLxbAJDBa1oV02dt6Tio12n0UknBi2Cpuwo5D2HwcI3_60xG8V-UfQ&adurl=https://servedby.flashtalking.com/click/7/281072;9880859;5573282;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0jKZFYVvVdKgCxeC2hDHPid&ft_impID=E61B67A4-B027-9115-113B-24F6E1308AF0&ft_section=22459426056&g=66931C85D937CE&random=404710.9197590173&ft_width=160&ft_height=600&url=https://www.adobe.com/in/creativecloud.html?sdid=5JRH83JK&mv=display&mv2=display
                      - img "Click Here" [ref=f8e19]
                    - link "AdChoices arrow" [ref=f8e21] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img "AdChoices arrow" [ref=f8e22]
                    - link "Privacy Notification" [ref=f8e24] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f8e25]
                    - link "Privacy Notification" [ref=f8e27] [cursor=pointer]:
                      - /url: https://www.flashtalking.com/consumer-privacy
                      - img [ref=f8e28]
              - iframe
              - iframe [ref=f8e29]:
                
              - iframe [ref=f8e30]:
                
              - iframe [ref=f8e31]:
                
              - iframe [ref=f8e32]:
                
              - iframe [ref=f8e33]:
                
  - contentinfo [ref=e163]:
    - generic [ref=e168]:
      - heading [level=4] [ref=e228]: Practice Test Automation WebSite for Web UI and Rest API
      - paragraph [ref=e170]:
        - text: "Version: e64cd80e | Copyright"
        - link [ref=e229] [cursor=pointer]:
          - /url: https://expandtesting.com/
          - text: Expand Testing
        - text: "2026"
  - img [ref=e173] [cursor=pointer]
  - insertion [ref=e175]:
    - iframe [ref=e178]:
      - iframe [ref=f15e1]:
        - generic [active]:
          - insertion [ref=f22e2]:
            - generic [ref=f22e3]:
              - link "Click Here" [ref=f22e4] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CAL2XRbLxae6yMK_l4-EPnOP10ATIgvjchgH4-8WjoBSMy5yhkEcQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEpgJP0DDG4MseheSk2-C4QpUtI7mp5AFYMPbvktTSSdDXsYt49iLlAEBrZFGlRqtqJFTvj_flRSJ5l7mCcYL6iHjNa5iodgXmqPwPyCZmU8-KgCaBQUo4eyRYcLj8gzfBZltNHE6dZaQoOkBXdWZ7Jh6PHt4GOgwMGxsyFz93Mq6FGR6sXsRmKNPgdGvSrWsFTV6DtTVf-Pl2_ISpOoMfCK8IApDOa1p1Bd53naCAaMofmTfPtpU1b-gQ8-x9JHv3aEPmC-oAtZM-81xifbVqC3Cg0JN0UPgryRgBc1CKOXTuCMBYUMT6V5T2Tp7IBPKMUi8EYUNKqqFXUGeUkIGZzDMMIjW9ebUSa9OUYjTwXY1M0kCc-FuQv2aqSQL4tqc_QBhfNNSl_xbABKvGlN2aBeAEA4gFiMq-1VOQBgGgBk2AB92d9d8CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggvCIBhEAEYnwMyCIqCgICAgIAIOg2AQIDAgICAgKiAAqgDSL39wTpY1cXl88OSlAOACgGYCwHICwGADAGqDQJJTuoNEwiS8OXzw5KUAxWv8jgGHZxxHUrwDQGIDgmwE5rF9CHQEwDYEw3YFAHQFQHKFgIKAPgWAYAXAbIXBBgCUAayGAkSAuhZGE0iAQDQGQHYGQE&ae=1&num=1&cid=CAQSoAIABaugfQKp-99FovQ8MP2MZazp2rqdrUxpt9a0Jmt86vngkUktOIi7ctEGQQjwRcHygDAOlQcdx1hFLHpYM44ez8ZHQLlaSztOGN8cFAjPvdK_u9uHGsOFGpbldkKeWtz77Zy3oEiYFeUw0TNMnlz7JPD53-3_9X5EAbD5jhKLqLlPle5UabKyLlf0MnixdBCHoj438jnPeuTm-zAFRKiZypIvfUapRBkuTmuC14z5k7EnPz0FSPPfKo_jmAcWrJsv1v3nmashdFBr5fCDepfJUW9Rm5N_3kYlAfVOA4gGYJRZG6_Ibmknrjr0nKUyMEnvzeSH6CnljXDm7lDrJ_DLjxssJJ2gKM0nw4IDjpFo09bB8Rvg2Jm-igZ-B3qo_TMYAQ&sig=AOD64_34bmL9QmQi0K6Tx7U_KI3IvDWg-Q&client=ca-pub-1056034821646296&dbm_c=AKAmf-Aj18keb8S2rQ3irrZ2MI_6sKju0mD-xV18Og_x3NMjcdnpVeBO7YFiLhmagUPy8Y0Di6tZnNG7bp2coxJh_dka3AqfciE8zmt8AcHycqmidVRKxcZpKGu7wGN2AXl4Fl9DMW3cnzcOvmNnaG2Z0RZOPvphJFQTUtM4C-oLGi5DMfNFPqsE9E6CWBJXuoA9mueNacwZ3-HfyvxnkT7CPQJfN8Hqg4-ieh5CigbMIlUpDQwK5Roj6mCg8Fr993JqroO3ymt823afuRzXESlxm64cdMhAow&cry=1&dbm_d=AKAmf-CKqgZGlD69UN_RMzA-eV95SQGWZEN9YIY9aa5zYKZFLZDh3MuDm5ZVp9IssmE9xsadEZG4JZajCgcGTxzHmQZPbupvkKk06Ets70NguFFK1tdZep4o5yP-ZVo0NORxQvRIabJUY_YIuPUHGW6afzl7RJMp2BwjkMehb3TWcC4gr0l5gawmJ1kkPJOFO7FDK8SASP6qgfl3eq9tNHebK857niaDGXtCGCEboxi_14rx36H833QTJBKECk_VcShnljKy-rQGqOJrUzsWnAB2Xqhja1MaOYqyxY3tErud49OMbWVFmUMU9GT5CJj6cUaPz5dJ6fHj03bml5E2iD46eOyvniUZnOMLwFx310mwdlRU_O4JPJVsMRT4hHrTnqMliE512__AeY-GWtOND5zWx3tXvy8ZnG6sVRQP9NKNeKA3Vdixm6d6UN5QTaeUwNQm0pBbiwlGwb8YFcftpZJFqSkMijzDOaPfRrAlhdvnfgbazZ5lp2PHQw2a5CJXcy21BcSySIsbxGnTPjDOWPpXBisuVGKFyLAivOeEWrusqjWiDOMDHfDm_J209RD3CkUWwOs6QDtYGbZcGHvqqn_6vPcvcNpu_J-ltUvIKQPwojnSsG9kkcLLfC7orEDUjUfRVnucePmePpy6LRz0hqfOEPU1JeLHis-mqWSWli1DGGV_JYBUqWMfZINjCRbf9l0Xyo-PR2yupnjeAEtAmSQRRZZZ06sEww&adurl=https://servedby.flashtalking.com/click/7/281072;9753373;5479520;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0gPsUAn6mtJeQNgeLxgljPk&ft_impID=F244A0E3-A3EE-0807-B7D6-84D1E975DD3D&ft_section=22459426056&g=66931C85D937CE&random=131848.37943379418&ft_width=728&ft_height=90&url=https://www.adobe.com/in/creativecloud.html?sdid=R726NFXX&mv=display&mv2=display
                - img "Click Here" [ref=f22e5]
              - link "AdChoices arrow" [ref=f22e7] [cursor=pointer]:
                - /url: https://www.flashtalking.com/consumer-privacy
                - img "AdChoices arrow" [ref=f22e8]
              - link "Privacy Notification" [ref=f22e10] [cursor=pointer]:
                - /url: https://www.flashtalking.com/consumer-privacy
                - img [ref=f22e11]
              - link "Privacy Notification" [ref=f22e13] [cursor=pointer]:
                - /url: https://www.flashtalking.com/consumer-privacy
                - img [ref=f22e14]
          - iframe
  - generic [ref=e179]:
    - generic [ref=e180] [cursor=pointer]:
      - img [ref=e182]
      - link [ref=e230]: Development Tools
    - button [ref=e231]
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