import { test, expect, cases, shop } from '../fixtures.js';
import { emailField, requestButton, resetButton } from './forms.js';

for (const item of cases('fr03', 'entry')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    if (item.id === 'A01') {
      await page.goto(`${shop}/login`);
      await page.getByRole('link', { name: 'Quên mật khẩu?' }).click();
      await expect(page).toHaveURL(`${shop}/forgot-password`);
      await expect(page.getByRole('heading', { name: 'Quên Mật Khẩu' })).toBeVisible();
      await expect(requestButton(page)).toBeEnabled();
      return;
    }
    await page.goto(`${shop}/forgot-password`);
    if (item.id === 'A02') {
      await requestButton(page).click();
      await expect(emailField(page)).toBeFocused();
      await expect(page.locator('form input:invalid')).toHaveCount(1);
      await expect(resetButton(page)).toHaveCount(0);
    } else if (item.id === 'A03') {
      await expect(page.getByText(/bước\s*1\s*(?:\/|trên)\s*2/i)).toBeVisible();
    } else {
      const back = page.getByRole('link', { name: /quay lại đăng nhập/i })
        .or(page.getByRole('button', { name: /quay lại đăng nhập/i }));
      await expect(back).toBeVisible();
      await back.click();
      await expect(page).toHaveURL(`${shop}/login`);
    }
  });
}
