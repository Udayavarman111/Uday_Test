# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Login / Logout Flow @smoke >> test
- Location: tests\Assignment\Excercise2.spec.js:16:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByTestId('logout')

```

```
Error: locator.click: Target page, context or browser has been closed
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
      - img [ref=e7]
      - text: Free PMP Mock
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
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
              - img [ref=f3e8]
            - generic [ref=f3e10]:
              - generic [ref=f3e13]:
                - link "Text and images in seconds" [ref=f3e16] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
                - link "Turn text and images into 3D models in minutes using AI. Fast, easy, and accurate results" [ref=f3e19] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
                  - text: Turn text and images into 3D models in minutes using AI. Fast, easy, and
                  - text: accurate results
              - generic [ref=f3e22]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
                - link "Meshy.AI" [ref=f3e24] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
                - link "Learn More" [ref=f3e26] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
                - link [ref=f3e27] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CQeGGarTwaaL9FJvs4dkPy8KlGYPk69iGAby2rsaVFsqS3_WWDhABIJWUmaMBYOWS6IPYDqABiMvZninIAQmpAuKTdlclooM-qAMByAPLBKoEkwJP0HIIKlrb9lG0YRqOHx5GQroMT9RbtVjpsawTbsWvT7O8Ckeg9RvNIruRtVz80lXwnb1J4Xy4ZpWhWBFgn8WE5hu6fQ0YfGoO5zRf00eLqD-swbhH5ELrubcBs7ocumzeQjCCZPGBricfYW9i87ckp4mdc9Zq8F4V0T7AyjwKMggyJndJpSx6e4lKyc2k6JRjyRtTO0VRc4BFjqJ2ntZKjz96bslt1wdoJIyaIzxl5MXU95DHqoVPVKPAmcPYwn9g6BKItyhcN-9cKSbWi_EEKjxGlICqklwyhE7JTOeEZWFtHvndzGRdDQELvvke0cbWYQPoDaVG3RnctGiwI6fYoA6NrbYn7GN35yhjlyJ7N6kZBMAEnZ2AtNcFiAX1y_K0WKAGLoAHiIOq_gOoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDEIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOqfrefRkJQDsQnJcWGTNdjnO4AKAZgLAcgLAYAMAaoNAklOyA0B6g0TCOnfrufRkJQDFRt2OAUdS2EpA_ANAogOCbAOkO3--RjYEwzQFQHKFgIKAPgWAYAXAbIXEBgBKgo0OTcwMjEyMjIxUAa6FwI4AaoYFwkAAAAALk0hQRIKNDk3MDIxMjIyMRgBshgJEgLoWBguIgEA0BgB6BgBwhkCCAE&ae=1&gclid=EAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE&num=1&cid=CAQShgIABaugfbzwhUQ4ZYaXG0fTGnH0RshCKc8hKDx4V7NlBi2pnx2O_pgW4qyDTOLlnOmhJdFJe6rlNpn4Ka-d0z-kOGHALFo4sYmrmQVksfUIwCZDqj9RdjLoCAevNLJze6VTV8fVvVoneUUOv1I_8fGRG302Xk0pyHngx9f5HT-6kTTUVtCvGOcNNU54EtljkLcngWgqZCgvR84XRgCpH50cOMShg0VH5w1k5LLHZ54kzURNUtCIl-m-2j7lAKlcLeYueMZlzNU1lmJkZxgZ14VYDa-XldbEneIYiT_fQBFSGIISlGeFpfLKVWWDNd1JxHNdLRQLSlSECDpVHSZYs8tpIP512GaSGAE&sig=AOD64_2kO1WSy1Tg0u0Gll1XzMFGSGkRuQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai/%3Futm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_content%3DROW%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DPerformance-Max-ROW-Traffic%26utm_term%3D%26gad_source%3D5%26gad_campaignid%3D23733249525%26gclid%3DEAIaIQobChMIotqu59GQlAMVG3Y4BR1LYSkDEAEYASAAEgJbBvD_BwE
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
                      - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=COfX2arTwaZnJE6qgssUP2-yH4AXsr8PchgHJgb_L4BSHsL3ko0YQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEnwJP0Cz7I5N9T_-cazgASpt3ANP6C1_zXuAhHcKHYS4HeMQj2a8uzkhAKhY7jBy4mCW7Q6CWhSxrXVWMOKuqi6i2q3De9rg2uK6nTdNpUUvgXajKjzYRG5bANctb1ZO_Jq_1JbwRgUntWRY1UWNehMnxjfsne-0LWNpUpbT6eei9zkZbsOMF7kwEBKMv2KA399A0WSRwd3M7ZtoIq0wyzzfMqveE_D8rdaCnbgoOnWBmqipNfAS0JNNd4zab6ULeXin94dho7LCV476H3pUYrdJ3OKXZwOzqRrU4EeCy56tQ4JWUWrFI-dki8zKgUyU6B9jKaO-PVEMy9vZhEjyO8HinpfIXWsgDxUWuHBphtcX7nmgzS8hxyK-Ph4g0DFBFucAEnNa_tJgF4AQDiAXc1Z_aU5AGAaAGTYAH3Z313wKoB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQKoB-fXsQLYBwDSCC8IgGEQARifAzIIioKAgICAgAg6DYBAgMCAgICAqIACqANIvf3BOlipjK3n0ZCUA4AKAZgLAcgLAYAMAaoNAklO6g0TCKqsrefRkJQDFSqQrAIdW_YBXPANAYgOCbATmsX0IdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAAKUrQRIKMjQwNjMzNTc0MxgBshgJEgLoWRhNIgEA0BkB2BkB&ae=1&num=1&cid=CAQS4wEABaugfdzdManmA623yfW7n9M0_Z-KVz4BQe4SzgWZduhmhdTLnqlbbXirYRlg0fmHYqxgP44-aizkLTbr2bC4cuQR8gS7xd1DlCwTJZ1Nuh5ST3vsqfkRtPDE-yWQIdkOn5SDkgyURDZaKZKktQPuVAGug3R4cRYKE6bCweoLuCLKHkksqR6nEH-Qrvu4xDo4riycS1fs_xp1e22H0W9gUsPMKmMZ1fl2bi_AVAjWPcsoB0GEJy9QUMswsHjYlCXKe_X9wGO0hAH-duS3unKx5HdlgWDBWtybdQCcuSz1nQch1RgB&sig=AOD64_1fgRsLD0IqFi8Io3y8h1haBFsGiw&client=ca-pub-1056034821646296&dbm_c=AKAmf-DtDdU8pKkjGwll4FWSvAHrHR2msNQ1uBrKY3K1H9TquGYff6UvC-MPGmVapTXnbtVnqsNPBuQH6RzaFPQ4fpZir77BH6z5V5fgOVAgO8SY2d9Odv84s29u59WXEWx7vuC14AZcFbEFJM0l6YDypksXepBrpMY-ISXHYCdx0EtoJxn3-eNxeQ-9Y1NTEnV7jsPr1E6-3-xlmKOyNL8oqpd4H5r3ng2j7ffZ-F1ufnlKgHX8vU4S4cEMhCBo4eBYXPqbjeE__-cEEml7E6BAgHhuWXywBg&cry=1&dbm_d=AKAmf-DJhnyhqLdtPR8dWR36L-FV4hmTQw3bul7nXtaZvE7pbRuocMcPwi95pKVa8wbYO3Pgp6fSbPDlEh1O6aiAJ3LIXkD62DQ3lFtFgEb4w3Dz4aUYtMiRInubrGMJ6cjzhpdlgHBWxcvQtxU2KG3dli9bipuSc3GEzQy20twFftoPPvxuyKqUwFY12jHKiGcMqN8mRt0eZwODwORErWyBxE35WQZIj4eAto8unweRf5f-bI3p-xSnavuGrCFWfvKvETafBH_JuFYDUILFdBIMiG1jStxvZcR6lq9zIAT7oBWjLwR7R-hT7u9M52iDUwAlkO0Q3s1v0iV54T3nab2W2QadmNqcuOOAeCUfqlNlYRu2Pc1Af7Qg4NRsp_1-7uEE1M699U9EQK4JXPI952pEya9bhqcLQIgW9ATC783j1WfK9ireUw6e01-hYfmKVS56MkTx0ch1tcd4o-YDnixdG-HXawwOZ6VmrwwI2HRWHrlHMnIheKcEAKbqQ2bP8w2vdKMmPzZtAfhHQjpMSUv1YYxTBM5Q3apI1t16ctcfKVMYiHlDIpbpVu6cJV_OcaFFxftvlT0KtqrkeitQMPBNoQjYRKIlg-vLZFPSqbvrCMR5I7TgHl08KyPeX9yvikgsrQAAwVsfkPBPOyXhrOJopBtUo9H-BV_MeHFtbg_QOGIvJLsjn8e8GLSoA7N7AJNZp52aAzXLIdPILPIBcz4SoNBMVqzUhA&adurl=https://servedby.flashtalking.com/click/7/281072;9753393;5479640;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0he46nX0eEYOw96Xw8oXSt-&ft_impID=6B9CB5D4-1A6D-6E2D-EFB2-B78E8A224C66&ft_section=22469405404&g=6692B55C104FDD&random=13334.734304197516&ft_width=160&ft_height=600&url=https://www.adobe.com/in/creativecloud.html?sdid=XXTQGQ5D&mv=display&mv2=display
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
          - link "Development Tools" [ref=e178] [cursor=pointer]:
            - generic "Development Tools" [ref=e179]
            - img [ref=e181]
          - link "Software" [ref=e183] [cursor=pointer]:
            - generic "Software" [ref=e184]
            - img [ref=e186]
          - link "Programming" [ref=e188] [cursor=pointer]:
            - generic "Programming" [ref=e189]
            - img [ref=e191]
          - link "Automation testing tools" [ref=e193] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e194]
            - img [ref=e196]
          - link "Web Apps & Online Tools" [ref=e198] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e199]
            - img [ref=e201]
          - link "Google login setup" [ref=e203] [cursor=pointer]:
            - generic "Google login setup" [ref=e204]
            - img [ref=e206]
          - link "Mobile Apps & Add-Ons" [ref=e208] [cursor=pointer]:
            - generic "Mobile Apps & Add-Ons" [ref=e209]
            - img [ref=e211]
          - link "Networking" [ref=e213] [cursor=pointer]:
            - generic "Networking" [ref=e214]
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
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CKXxwarTwaeHdFLuF4dkPsr61gQzsr8PchgH735Gi2xSHsL3ko0YQASCVlJmjAWDlkuiD2A6gAYviiqAByAEJqAMByAObBKoEpgJP0GD93VM5g1ldv1Ljlk5HZihSB1MzbZGrHkiEiiTpMu3kkLmk9BWIqEHDgxKy4ByIjBJz1F4D4scgbvUHxFyCT5uROeJa-u6JD80uZd4MiObRyy9ga2GixEGy6TyhbCn7cNo7yLDAD8yCaa71-3mUYAQCzw5kezGcfNsJCboHQo7KJ9QyP5gLyT03uHv3OR5P3XdKDHaXXOQehgtGGPNUmOdU8qSuqhcRTHrINTLYi77jx8Onx54BnEbGik4lQU-D3afEtuYLBCSxuOjnvPw3CRiBsKAYXEO8COQos5Iguc5BUedAGsbBV-OCkGMTLiT3YmBgLtuwgN98xJukn46C2Q88EHjjMLfQsuIRLq_N7KCwCH0aA1Wnu50hEFaCx1Jj9laY7tDABJzWv7SYBeAEA4gF3NWf2lOQBgGgBk2AB92d9d8CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggxCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljjhK3n0ZCUA4AKAZgLAcgLAYAMAaoNAklO6g0TCJ7ArufRkJQDFbtCOAUdMl8twPANAYgOCbATmsX0IdATANgTDdgUAdAVAcoWAgoA-BYBgBcBshcEGAJQBrIYCRIC6FkYTSIBANAZAdgZAQ&ae=1&num=1&cid=CAQS5AEABaugfdG-3Llson77U6Esm6JjPxxH_uMCi4-1Pi9YrhXGEt_V52M-OL5kMQBR1Ljir4qjGrt6qSzE0SwvqqWh8nRqwYptuQNYdLM425Fa1s96Rk3vWMugDP3C1T1E8BnzKFMHQqze_ffUmmWvpi4P1axlbqj-nCOFWApBLT7npCSc03zYre2-WijJHxKh2L8DfgkKdLPbQUnPNrWBrJGuZGstNcPJQsAkddOwAIvU0gJrQkaAsWDibYxoOSOfUNmTe9-xzzQI4rQrHIE7xtnl6_xxHP9hTl48a4ZRkPAjAhq_rhYYAQ&sig=AOD64_0I_A63HfPoOj6Z12DcON9WpmwXzg&client=ca-pub-1056034821646296&dbm_c=AKAmf-Coac-ENtyl0BFIlTSZsDdnCK73fNi2EnmsIfUPHGxcUOaFzVbHZ_h0wkW-aMy8WCPaknF3DAy2RHoQJ86egFqdKgcL5VOF9mdu7rmqUWUDup7QSShSdbzh-av2EOTDKDLFOFq-fHxxiA9bjPaeSBfuxyqudUZpvXLR9ojOWxF0o-WiR4_Wkpr0XtaRvuhSgMamSE_l2iu6Rv8DROdrAiiAxMJhh_UTjH-a-Tx-0Bkp47nLEH-6Y_65zWCskgtRfRzrLKpQ0vWoHVIFSy-5nOFieJeryA&cry=1&dbm_d=AKAmf-A26-G4fafDSAVMI7bYzVHqEdsbjiLm3BMPPmVpZ9yIDR4GuRxbNZMMddACeYhwUOEuIsVAAh_aR82r8VDxK7BrMYvEEJQ1xE_hdj7EdutXr9zOM87wGik-FNkWDIomft9Er9WWkDbFoeL1_HDGsEhDqmkY-llUcbGDmbKgnj-eHtl-rnVDl3_IqrSb4TsQHf8Uji2NsTKlrtR2oJYGXcNWGr2QQEAvfGqOBO93AmAf3td5mUYU2jW-2QJe86zQ0aSSHsGebMFx3mLw_g8cLbRSrNmRNa1XtiBKiwSDIVm8Lo9HYv7Mq99BL3L86m5m5msc5GvapXO_49ofbkS8ZkgLN1S2LFS19CpXNapXnZff-GQdOfj9ZwXjnxVb9EzT75rjwrVuC5sCcmKbJA3G0SClHNvn6I_3R4fMlG9qH_mc-Vg16Vtkk1bAZR0e_9-au30uuxshq9HETp5dhQ8QSRyT3IW91Yxklkd9oBcam-I1YPpzrOO9L4tO8cmBTDrdA_C2tmWdiE0JW6RGU8oa0p7B7cZSGortigUiSoDSNVjGcC9ENd61B8ef9-AMyAW3NEARhPFKyOVDtQjckvjDUPZDpdiQzn_LV8fy29LU-ZMSOpa6Yj-Kd1ymUki3lKkdGayddURWzpWHTi_y1lD3jarh2UjPKM84iSnU993jFChv06onhcTUACj1Dw1Y3FSMYmyKryI-MJyEEUOM25h3gPyYRU8gcw&adurl=https://servedby.flashtalking.com/click/7/281072;9880713;5573223;210;0/?us_privacy=!!US_PRIVACY!&ft_partnerimpid=ABAjH0gr6RUa-bsfpHZ-7DrZh-fO&ft_impID=A4EE12CA-C09C-CD12-D250-038C721F0D1C&ft_section=22469405404&g=6692B55C104FDD&random=980042.3710224505&ft_width=728&ft_height=90&url=https://www.adobe.com/in/creativecloud.html?sdid=C12Y2M73&mv=display&mv2=display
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
  - generic [ref=e234]:
    - generic [ref=e235] [cursor=pointer]:
      - img [ref=e237]
      - link "Go to shopping options for Programming" [ref=e239]: Programming
    - button "Close shopping anchor" [ref=e240]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | let page;
  4  | test.beforeAll(async ({ browser }) => {
  5  |   //Browser without cache and cookies to avoid any flakiness in test execution
  6  |   //const context = await browser.newContext();
  7  |   //const page = await context.newPage();
  8  |   page = await browser.newPage();
  9  |   await page.goto('https://practice.expandtesting.com/notes/app/login');  
  10 |   await page.getByTestId('login-email').fill('uday1@abc.com');  
  11 |   await page.getByTestId('login-password').fill('testing123');
  12 |   await page.getByTestId('login-submit').click();  
  13 | });
  14 | 
  15 | test.describe('Login / Logout Flow @smoke', () => {
  16 |     test('test', async ({ page }) => {    
> 17 |     await page.getByTestId('add-new-note').click();
     |                                            ^ Error: locator.click: Target page, context or browser has been closed
  18 |     await page.getByTestId('note-category').selectOption('Work');
  19 |     await page.getByTestId('note-completed').check();  
  20 |     await page.getByTestId('note-title').fill('Check'); 
  21 |     await page.getByTestId('note-description').fill('Description');
  22 |     await page.getByTestId('note-submit').click(); 
  23 |     await expect(page.getByTestId('notes-list')).toContainText('Playwright_Notes_API'); 
  24 |     await expect(page.getByTestId('notes-list')).toContainText('Done via API');
  25 |     
  26 |     });
  27 | 
  28 |     test.afterEach(async ({ page }) => {
  29 |         await page.getByTestId('logout').click();
  30 |       });
  31 | });
  32 | 
  33 | 
```