import { test, expect, cases, shop, shopLogin } from '../fixtures.js';
import { newPassword, otpField, otpMessage, requestOtp, resetButton } from './forms.js';

for (const item of cases('fr03', 'reset')) {
  test(`${item.id} ${item.title}`, async ({ page }, info) => {
    const customer = await requestOtp(page);
    if (item.id === 'A09') {
      await expect(newPassword(page)).toHaveAttribute('type', 'password');
    } else if (item.id === 'A10') {
      await expect(page.locator('form input[type=password]')).toHaveCount(2);
    } else if (item.id === 'A11') {
      await expect(otpField(page)).toHaveAttribute('required', '');
      await expect(newPassword(page)).toHaveAttribute('required', '');
      await resetButton(page).click();
      await expect(otpField(page)).toBeFocused();
    } else {
      const otp = (await otpMessage(page).innerText()).split(':').at(-1).trim();
      await otpField(page).fill(otp);
      await newPassword(page).fill(item.newPassword);
      const confirm = page.locator('form input[type=password]').nth(1);
      if (await confirm.isVisible()) await confirm.fill(item.newPassword);
      const dialog = page.waitForEvent('dialog', { timeout: 4000 }).then(async prompt => {
        const message = prompt.message();
        await prompt.accept();
        return message;
      }).catch(() => '');
      await resetButton(page).click();
      const message = await dialog;
      await info.attach('reset-feedback', { body: message, contentType: 'text/plain' });
      expect(message).not.toMatch(/mật khẩu quá yếu/i);
      await expect(page).toHaveURL(`${shop}/login`);
      await shopLogin(page, { email: customer.email, password: item.newPassword });
    }
  });
}
