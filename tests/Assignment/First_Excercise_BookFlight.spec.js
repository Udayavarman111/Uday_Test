import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
// Reads the JSON file and saves it  
const objects = readFileSync('./tests/TestData/Ex1_BlazeDemo_Login.json', 'utf8');
const users = JSON.parse(objects);

for (const record of users) {
    test(`Excersie_Blazedemo_Flight: ${record.testcase}`, async ({ page }) => {
        await page.goto('https://blazedemo.com/index.php');
        await page.locator('select[name="fromPort"]').selectOption('Boston');
        await page.locator('select[name="toPort"]').selectOption('London');
        await page.getByRole('button', { name: 'Find Flights' }).click();
        await page.getByRole('row', { name: 'Choose This Flight 4346' }).getByRole('button').click();
        await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Uday');
        await page.getByRole('textbox', { name: 'Address' }).fill('123 address');
        await page.getByRole('textbox', { name: 'City' }).fill('Chennai');
        await page.getByRole('textbox', { name: 'State' }).fill('Tamilnadu');
        await page.getByRole('textbox', { name: 'Zip Code' }).fill('12345');
        await page.locator('#cardType').selectOption(record.card_type);
        await page.getByRole('textbox', { name: 'Credit Card Number' }).fill('12345678900');
        await page.getByRole('textbox', { name: 'Month' }).fill('10');
        await page.getByRole('textbox', { name: 'Year' }).fill('2026');
        await page.getByRole('textbox', { name: 'Name on Card' }).fill('uday');
        await page.getByRole('button', { name: 'Purchase Flight' }).click();
        await expect(page.getByRole('heading', { name: 'Thank you for your purchase' })).toBeVisible();
    });
    }
