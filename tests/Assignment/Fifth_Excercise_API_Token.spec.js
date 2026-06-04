import { test, expect } from '@playwright/test'

test.describe('Create Token - API Testing @smoke', () => {
  let token;
  const baseUrl = 'https://restful-booker.herokuapp.com'

    test('Login as an existing user', async ({ request }) => {

    const response = await request.post(`${baseUrl}/auth`, {
      data: {
        "username": "admin",
        "password": "password123"
      },
    })
    const responseBody = JSON.parse(await response.text())
    console.log(responseBody)
    expect(response.status()).toBe(200)
    //expect(responseBody.message).toBe('Login successful')
    //expect(responseBody.data.token).toBeTruthy()
    //expect(responseBody.data.username).toBe('admin')
    token = responseBody.token
    console.log(token)
    
  })
})