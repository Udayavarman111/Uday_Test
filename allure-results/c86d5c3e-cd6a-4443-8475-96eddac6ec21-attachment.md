# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Notes_API\Delete.spec.js >> Create Notes API Testing @sanity @smoke >> Delete Request - Delete Notes
- Location: tests\API_Test\Notes_API\Delete.spec.js:43:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 400
```

# Test source

```ts
  1  | const { test, expect }= require('@playwright/test')
  2  | 
  3  | test.describe('Create Notes API Testing @sanity @smoke', () => {
  4  |   const baseUrl = 'https://practice.expandtesting.com'
  5  |   var token
  6  |   var Id;
  7  | 
  8  |   test.beforeAll(async ({ request }) => {
  9  |     const response = await request.post(`${baseUrl}/notes/api/users/login`, {
  10 |         data: {
  11 |           "email": "uday1@abc.com",
  12 |           "password": "testing123"
  13 |         },
  14 |       })
  15 |       const responseBody = JSON.parse(await response.text())
  16 |       expect(response.status()).toBe(200)
  17 |       expect(responseBody.data.token).toBeTruthy()
  18 |       token = responseBody.data.token
  19 |       console.log(token)
  20 |   })
  21 |   test('POST Request - Create Notes', async ({ request }) => {
  22 |     const response = await request.post(`${baseUrl}/notes/api/notes`, {
  23 | 
  24 |         headers: {
  25 |           'x-auth-token': `${token}`,
  26 |         },
  27 |         data:
  28 |         {         
  29 |             title: "Playwright_Notes_API",
  30 |             description: "Done via API",
  31 |             category: "Work"
  32 |           },
  33 |     })
  34 |     expect(response.status()).toBe(200)
  35 |     const responseBody = JSON.parse(await response.text())
  36 |     console.log(responseBody)
  37 |     Id=responseBody.data.id
  38 |     expect(responseBody.message).toBe('Note successfully created')
  39 |     expect(responseBody.data.title).toBe('Playwright_Notes_API')
  40 |  
  41 |     })
  42 | 
  43 |     test('Delete Request - Delete Notes', async ({ request }) => {
  44 |       const response = await request.delete(`${baseUrl}/notes/api/notes/${Id}`, {
  45 |   
  46 |           headers: {
  47 |             'x-auth-token': `${token}`,
  48 |           },
  49 |          
  50 |       })
> 51 |       expect(response.status()).toBe(200)
     |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  52 |       const responseBody = JSON.parse(await response.text())
  53 |       console.log(responseBody)
  54 |       expect(responseBody.message).toBe('Note successfully deleted')
  55 |        
  56 |       })
  57 | })
```