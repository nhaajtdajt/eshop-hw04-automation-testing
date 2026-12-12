import { readFile } from 'node:fs/promises';
import { test, expect, cases, adminLogin } from '../fixtures.js';
import { header, importButton, preview, selectFile, waitForPreview } from './csv.js';

for (const item of cases('fr16', 'preview')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    await adminLogin(page, 'Sản phẩm');
    if (item.id === 'C01') {
      const downloadEvent = page.waitForEvent('download');
      await page.getByRole('link', { name: /tải file mẫu/i }).click();
      const download = await downloadEvent;
      expect(download.suggestedFilename()).toMatch(/\.csv$/);
      const data = await readFile(await download.path(), 'utf8');
      expect(data.split(/\r?\n/)[0].split(',')).toEqual(header);
    } else if (item.id === 'C02') {
      await expect(importButton(page)).toBeDisabled();
      await expect(preview(page)).toHaveCount(0);
    } else if (item.id === 'C03') {
      await selectFile(page, item);
      await expect(importButton(page)).toBeDisabled();
      await expect(preview(page)).toHaveCount(0);
    } else {
      const rows = await selectFile(page, item);
      await waitForPreview(page, rows.length);
      const firstColumn = page.getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'name', exact: true }) })
        .locator('tbody tr td:first-child');
      await expect(firstColumn).toHaveText(rows.map(row => row[0]));
    }
  });
}
