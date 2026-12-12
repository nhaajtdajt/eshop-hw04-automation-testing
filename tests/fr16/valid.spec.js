import { test, expect, cases, adminLogin } from '../fixtures.js';
import { afterReload, importButton, product, selectFile, waitForPreview } from './csv.js';

for (const item of cases('fr16', 'valid')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    await adminLogin(page, 'Sản phẩm');
    const rows = await selectFile(page, item);
    await waitForPreview(page, rows.length);
    if (item.id === 'C08') {
      await expect(page.getByRole('cell', { name: rows[0][2], exact: true })).toBeVisible();
      return;
    }
    await importButton(page).click();
    await expect(page.getByText(`Import hoàn tất: ${rows.length}/${rows.length} sản phẩm được thêm`)).toBeVisible();
    await afterReload(page);
    for (const [name, price] of rows) {
      const row = product(page, name);
      await expect(row).toBeVisible();
      if (item.id === 'C07') await expect(row.getByText(/^1\s*₫$/)).toBeVisible();
    }
  });
}
