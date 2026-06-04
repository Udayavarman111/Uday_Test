# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Fifth_Excercise_API_Token.spec.js >> Create Token - API Testing @smoke >> Login as an existing user
- Location: tests\Assignment\Fifth_Excercise_API_Token.spec.js:6:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Login successful"
Received: undefined
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('Create Token - API Testing @smoke', () => {
  4  |   const baseUrl = 'https://restful-booker.herokuapp.com'
  5  | 
  6  |     test('Login as an existing user', async ({ request }) => {
  7  | 
  8  |     const response = await request.post(`${baseUrl}/auth`, {
  9  |       data: {
  10 |         "username": "admin",
  11 |         "password": "password123"
  12 |       },
  13 |     })
  14 |     const responseBody = JSON.parse(await response.text())
  15 |     console.log(responseBody)
  16 |     expect(response.status()).toBe(200)
> 17 |     expect(responseBody.message).toBe('Login successful')
     |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  18 |     expect(responseBody.data.token).toBeTruthy()
  19 |     expect(responseBody.data.username).toBe('admin')
  20 |     const token = responseBody.data.token
  21 |     console.log(token)
  22 |     
  23 |   })
  24 | })
```