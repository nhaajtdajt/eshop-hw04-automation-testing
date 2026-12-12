import { expect, seedCustomer, shop } from '../fixtures.js';

export const requestButton = page => page.getByRole('button', { name: 'Lấy mã OTP' });
export const resetButton = page => page.getByRole('button', { name: 'Đặt lại mật khẩu' });
export const emailField = page => page.locator('form input').first();
export const otpField = page => page.locator('form input[type=text]');
export const newPassword = page => page.locator('form input[type=password]').first();
export const otpMessage = page => page.getByText(/^Mã OTP của bạn là:/);

export async function requestOtp(page) {
  const customer = seedCustomer();
  await page.goto(`${shop}/forgot-password`);
  await emailField(page).fill(customer.email);
  await requestButton(page).click();
  await expect(resetButton(page)).toBeVisible();
  return customer;
}
