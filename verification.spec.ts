import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000');
});

test('can add items to cart and submit order', async ({ page }) => {
  // Add first item to cart
  await page.locator('button').filter({ hasText: '+' }).first().click();

  // Open cart
  await page.locator('button').filter({ has: page.locator('svg path[d*="M15.75 10.5V6"]') }).click();

  // Verify item in cart
  await expect(page.getByText('لیست سفارشات')).toBeVisible();

  // Submit order
  await page.getByRole('button', { name: 'تأیید و ثبت سفارش نهایی' }).click();

  // Verify success message
  await expect(page.getByText('سفارش شما با موفقیت ثبت شد!')).toBeVisible();
});

test('admin can login and see orders', async ({ page }) => {
  // Add item and submit order first
  await page.locator('button').filter({ hasText: '+' }).first().click();
  await page.locator('button').filter({ has: page.locator('svg path[d*="M15.75 10.5V6"]') }).click();
  await page.getByRole('button', { name: 'تأیید و ثبت سفارش نهایی' }).click();

  // Go to admin login
  await page.getByRole('button', { name: 'پنل مدیریت' }).first().click();

  // Login
  await page.getByPlaceholder('نام کاربری...').fill('admin');
  await page.getByPlaceholder('••••••••').fill('admin');
  await page.getByRole('button', { name: 'ورود به پنل' }).click();

  // Verify dashboard
  await expect(page.getByText('داشبورد مدیریت')).toBeVisible();
  await expect(page.getByText(/ORD-/)).toBeVisible();
});
