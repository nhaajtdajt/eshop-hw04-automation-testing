import { test, expect, cases, adminLogin } from '../fixtures.js';
import {
  afterReload, importButton, importCard, preview, product, productRows, selectFile, waitForPreview, waitForProductTable,
} from './csv.js';

for (const item of cases('fr16', 'invalid')) {
  test(`${item.id} ${item.title}`, async ({ page }, info) => {
    await adminLogin(page, 'Sản phẩm');
    await waitForProductTable(page);
    const beforeCount = await productRows(page).count();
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
    const card = importCard(page);
    const report = card.getByText(/import hoàn tất:/i);
    await expect(report.or(card.getByText(/^❌/))).toBeVisible();
    if (item.reason) await expect(card.getByText(item.reason, { exact: false })).toBeVisible();
    if (item.id === 'C10' || item.id === 'C11') {
      await info.attach('import-result', { body: await card.screenshot(), contentType: 'image/png' });
    }
    if (await report.count()) await expect.soft(report).toContainText(`${item.inserted}/${rows.length}`);
    else await expect(card.getByText(/❌/)).toBeVisible();
    await afterReload(page);
    await expect.soft(productRows(page)).toHaveCount(beforeCount);
    for (const name of rows.filter(row => row[0]).map(row => row[0])) {
      await expect(product(page, name)).toHaveCount(0);
    }
  });
}
