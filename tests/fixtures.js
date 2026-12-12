import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const shop = 'http://localhost:5173';
export const admin = 'http://localhost:5174';
export { expect };
export const test = base.extend({
  failureScreenshot: [async ({ page }, use, info) => {
    await use();
    if (info.status === info.expectedStatus || page.isClosed()) return;
    const otp = page.getByText(/^Mã OTP của bạn là:/);
    const masked = otp.or(page.locator('form input'));
    await info.attach('ui-failure', {
      body: await page.screenshot({ mask: [masked], animations: 'disabled', timeout: 3000 }),
      contentType: 'image/png',
    });
    // Playwright collects the accessibility snapshot as the context closes.
    await otp.evaluateAll(elements => {
      for (const element of elements) element.textContent = 'Mã OTP của bạn là: [đã ẩn]';
    });
    await page.locator('form input').evaluateAll(elements => {
      for (const element of elements) element.value = '';
    });
  }, { auto: true }],
});

export function cases(feature, group) {
  const path = new URL(`../test-data/${feature}.json`, import.meta.url);
  return JSON.parse(readFileSync(path, 'utf8')).filter(item => item.group === group);
}

export function seedCustomer(state) {
  const email = `hw04-${randomUUID()}@example.test`;
  const password = 'Hw04Only!1';
  const db = new DatabaseSync(resolve('.runtime/sut/backend/database.sqlite'), { timeout: 1000 });
  try {
    const user = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)')
      .run('HW04 Test Customer', email, password, 'user');
    const order = state && db.prepare('INSERT INTO orders (user_id, total_amount, status, shipping_address) VALUES (?, ?, ?, ?)')
      .run(Number(user.lastInsertRowid), 120000, state, '12 Fixture Street');
    return { email, password, orderId: order?.lastInsertRowid };
  } finally {
    db.close();
  }
}

export async function adminLogin(page, area) {
  await page.goto(admin);
  await page.getByPlaceholder('Email', { exact: true }).fill('admin@eshop.com');
  await page.getByPlaceholder('Password', { exact: true }).fill('Admin123!');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await openAdminArea(page, area);
}

export async function openAdminArea(page, area) {
  await expect(page.getByRole('heading', { name: 'EShop Admin' })).toBeVisible();
  await page.getByText(area, { exact: true }).click();
}

export function orderRow(page, id) {
  return page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${id}`, exact: true }) });
}

export async function shopLogin(page, { email, password }) {
  await page.goto(`${shop}/login`);
  await page.locator('form input').nth(0).fill(email);
  await page.locator('form input').nth(1).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(`${shop}/`);
}
