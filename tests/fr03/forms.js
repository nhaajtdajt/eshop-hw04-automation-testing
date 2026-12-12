import { expect, seedCustomer, shop } from '../fixtures.js';

export const requestButton = page => page.getByRole('button', { name: 'Lấy mã OTP' });
export const resetButton = page => page.getByRole('button', { name: 'Đặt lại mật khẩu' });
export const emailField = page => page.locator('form input').first();
export const otpField = page => page.locator('form input[type=text]');
export const newPassword = page => page.getByText('Mật khẩu mới', { exact: true }).locator('..').locator('input');
export const otpMessage = page => page.getByText(/^Mã OTP của bạn là:/);

export async function requestOtp(page) {
  const customer = seedCustomer();
  await page.goto(`${shop}/forgot-password`);
  await emailField(page).fill(customer.email);
  const requested = page.waitForResponse(response => new URL(response.url()).pathname === '/api/forgot-password'
    && response.request().method() === 'POST', { timeout: 8000 });
  await requestButton(page).click();
  expect((await requested).ok()).toBe(true);
  await expect(resetButton(page)).toBeVisible({ timeout: 6000 });
  return customer;
}
