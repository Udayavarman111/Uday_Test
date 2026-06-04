import { test, expect } from '@playwright/test';

test.describe('Restful Booker API Flow @smoke', () => {

  let token;
  let bookingId;
  const baseUrl = 'https://restful-booker.herokuapp.com';

  // 🔹 Step 1: Get Token
  test.beforeAll(async ({ request }) => {
    const response = await request.post(`${baseUrl}/auth`, {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });

    expect(response.status()).toBe(200);

    const res = await response.json();
    token = res.token;

    console.log('Token:', token);
  });

  // 🔹 Step 2: Create Booking
  test('Create Booking - POST', async ({ request }) => {

    const response = await request.post(`${baseUrl}/booking`, {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `token=${token}`   // 🔥 Important
      },
      data: {
        firstname: "Test",
        lastname: "API",
        totalprice: 200,
        depositpaid: true,
        bookingdates: {
          checkin: "2018-01-01",
          checkout: "2019-01-01"
        },
        additionalneeds: "Lunch"
      }
    });

    expect(response.status()).toBe(200);

    const res = await response.json();

    // 🔹 Store bookingId (Global Variable)
    bookingId = res.bookingid;

    console.log('Booking ID:', bookingId);

    // 🔹 Assertions
    expect(res.booking.firstname).toBe('Test');
    expect(res.booking.lastname).toBe('API');

  });

});