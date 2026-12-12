import { test, expect, cases, adminLogin } from '../fixtures.js';
import { afterReload, importButton, preview, product, selectFile, waitForPreview } from './csv.js';

for (const item of cases('fr16', 'invalid')) {
  test(`${item.id} ${item.title}`, async ({ page }, info) => {
    await adminLogin(page, 'Sản phẩm');
    const rows = await selectFile(page, item);
    if (item.id === 'C12') {
      // Wait for the UI to settle after FileReader when a preview appears.
      await expect.poll(async () => (
        await preview(page).count() ? 'preview' :
          await page.getByText(/chỉ.*\.csv|không.*\.csv/i).count() ? 'rejected' : 'awaiting'
      )).not.toBe('awaiting');
      await expect(importButton(page)).toBeDisabled();
      return;
    }
    await waitForPreview(page, rows.length);
    await importButton(page).click();
    if (item.reason) await expect(page.getByText(item.reason, { exact: false })).toBeVisible();
    const report = page.getByText(/import hoàn tất:/i);
    await expect(report.or(page.getByText(/^❌/))).toBeVisible();
    if (item.id === 'C10' || item.id === 'C11') {
      const card = page.getByRole('heading', { name: /import sản phẩm từ csv/i }).locator('../..');
      await info.attach('import-result', { body: await card.screenshot(), contentType: 'image/png' });
    }
    if (await report.count()) await expect.soft(report).toContainText(`${item.inserted}/${rows.length}`);
    else await expect(page.getByText(/❌/)).toBeVisible();
    const names = rows.filter(row => row[0]).map(row => row[0]);
    if (names.length) {
      await afterReload(page);
      for (const name of names) await expect(product(page, name)).toHaveCount(0);
    }
  });
}
