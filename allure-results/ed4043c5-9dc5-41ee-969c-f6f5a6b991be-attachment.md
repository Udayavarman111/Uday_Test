# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Notes_API\Create_Token.spec.js >> Create Token - API Testing @smoke >> Login as an existing user
- Location: tests\API_Test\Notes_API\Create_Token.spec.js:6:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('Create Token - API Testing @smoke', () => {
  4  |   const baseUrl = 'https://practice.expandtesting.com'
  5  | 
  6  |     test('Login as an existing user', async ({ request }) => {
  7  | 
  8  |     const response = await request.post(`${baseUrl}/notes/api/users/login`, {
  9  |       data: {
  10 |         "email": "uday1@abc.com",
  11 |         "password": "testing123!"
  12 |       },
  13 |     })
  14 |     const responseBody = JSON.parse(await response.text())
  15 |     console.log(responseBody)
> 16 |     expect(response.status()).toBe(200)
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  17 |     expect(responseBody.message).toBe('Login successful')
  18 |     expect(responseBody.data.token).toBeTruthy()
  19 |     expect(responseBody.data.email).toBe('uday1@abc.com')
  20 |     const token = responseBody.data.token
  21 |     console.log(token)
  22 |     
  23 |   })
  24 | })
```