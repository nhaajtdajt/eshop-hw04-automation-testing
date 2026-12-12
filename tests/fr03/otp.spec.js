import { test, expect, cases } from '../fixtures.js';
import { emailField, otpField, otpMessage, requestButton, requestOtp, resetButton } from './forms.js';

for (const item of cases('fr03', 'otp')) {
  test(`${item.id} ${item.title}`, async ({ page }, info) => {
    const customer = await requestOtp(page);
    if (item.id === 'A05') {
      await expect(otpField(page)).toBeEditable();
      await expect(requestButton(page)).toHaveCount(0);
    } else if (item.id === 'A06') {
      const digitCount = (await otpMessage(page).innerText()).split(':').at(-1).trim().match(/^\d+$/)?.[0].length ?? 0;
      await info.attach('otp-digit-count', { body: `Observed: ${digitCount} digits`, contentType: 'text/plain' });
      expect(digitCount).toBe(6);
    } else if (item.id === 'A07') {
      await expect(page.getByText(/bước\s*2\s*(?:\/|trên)\s*2/i)).toBeVisible();
    } else {
      await page.getByRole('button', { name: /quay lại/i }).click();
      await expect(emailField(page)).toHaveValue(customer.email);
      await expect(resetButton(page)).toHaveCount(0);
    }
  });
}
