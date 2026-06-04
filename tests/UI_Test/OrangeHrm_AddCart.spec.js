import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('listitem').filter({ hasText: 'Computers' }).nth(1).click();
  await page.getByRole('listitem').filter({ hasText: 'Computers' }).nth(1).click();
  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await page.getByRole('link', { name: 'Desktops' }).first().click();
  await page.getByRole('button', { name: 'Add to cart' }).nth(3).click();
  await page.locator('#add-to-cart-button-75').click();
  await page.locator('#add-to-cart-button-75').click();
});