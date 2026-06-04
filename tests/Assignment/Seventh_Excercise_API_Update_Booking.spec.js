import { test, expect } from '@playwright/test';

test.describe('Restful Booker API - Update Booking @smoke', () => {

  let token;
  let bookingId;
  const baseUrl = 'https://restful-booker.herokuapp.com';

  // 🔹 Step 1: Get Token
  test.beforeAll(async ({ request }) => {

    const authResponse = await request.post(`${baseUrl}/auth`, {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });

    expect(authResponse.status()).toBe(200);
    const authRes = await authResponse.json();
    token = authRes.token;

    // 🔹 Create Booking (so we have bookingId)
    const createResponse = await request.post(`${baseUrl}/booking`, {
      headers: {
        'Content-Type': 'application/json'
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

    const createRes = await createResponse.json();
    bookingId = createRes.bookingid;

    console.log('Booking ID:', bookingId);
  });

  // 🔹 Step 2: Update Booking (PUT)
  test('Update Booking - PUT', async ({ request }) => {

    const updateResponse = await request.put(`${baseUrl}/booking/${bookingId}`, {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `token=${token}`   // 🔥 Required
      },
      data: {
        firstname: "James",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
          checkin: "2018-01-01",
          checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
      }
    });

    expect(updateResponse.status()).toBe(200);

    const updateRes = await updateResponse.json();

    // 🔹 Assertions (Validation)
    expect(updateRes.firstname).toBe('James');
    expect(updateRes.lastname).toBe('Brown');

    console.log('Updated Booking:', updateRes);

  });

});