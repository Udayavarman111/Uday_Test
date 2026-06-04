import { test, expect } from '@playwright/test';
//@ts-check 
test.describe('Restful Booker API - DELETE Booking @smoke', () => {

  let token;
  let bookingId;
  const baseUrl = 'https://restful-booker.herokuapp.com';

  // 🔹 Step 1: Generate Token + Create Booking
  test.beforeAll(async ({ request }) => {

    // Get Token
    const authResponse = await request.post(`${baseUrl}/auth`, {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });

    expect(authResponse.status()).toBe(200);
    const authRes = await authResponse.json();
    token = authRes.token;

    // Create Booking
    const createResponse = await request.post(`${baseUrl}/booking`, {
      headers: {
        'Content-Type': 'application/json'
      },
      data: {
        firstname: "Delete",
        lastname: "Test",
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
          checkin: "2024-01-01",
          checkout: "2024-01-05"
        },
        additionalneeds: "Dinner"
      }
    });

    const createRes = await createResponse.json();
    bookingId = createRes.bookingid;

    console.log('Booking ID:', bookingId);
  });

  // 🔹 Step 2: DELETE Booking
  test('Delete Booking', async ({ request }) => {

    const deleteResponse = await request.delete(`${baseUrl}/booking/${bookingId}`, {
      headers: {
        'Cookie': `token=${token}`   // 🔥 Important
      }
    });

    // Verify Status Code
    expect(deleteResponse.status()).toBe(201); 
    // (Restful Booker returns 201 Created for delete success — weird but correct)

    console.log('Delete Response Status:', deleteResponse.status());

  });

});