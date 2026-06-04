import { expect } from '@playwright/test'

async function AccessToken(email, password, request) {
  const baseUrl = 'https://practice.expandtesting.com'
  console.log("Getting Access Token....")
  
  const response = await request.post(`${baseUrl}/notes/api/users/login`, {
    data: {
      email: email,
      password: password
    },
  })
  
  const responseBody = JSON.parse(await response.text())
  expect(response.status()).toBe(200)
  expect(responseBody.data.token).toBeTruthy()
  
  const token = responseBody.data.token
  console.log(token)
  return token
}


export { AccessToken }