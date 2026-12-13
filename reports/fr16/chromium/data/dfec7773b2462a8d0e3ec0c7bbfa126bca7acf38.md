# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr16\invalid.spec.js >> C12 File khác đuôi .csv không bật được import
- Location: tests\fr16\invalid.spec.js:7:3

# Error details

```
Error: expect(locator).toBeDisabled() failed

Locator:  getByRole('button', { name: /^Import \d+ sản phẩm$/ })
Expected: disabled
Received: enabled
Timeout:  2200ms

Call log:
  - Expect "toBeDisabled" getByRole('button', { name: /^Import \d+ sản phẩm$/ }) with timeout 2200ms
  - waiting for getByRole('button', { name: /^Import \d+ sản phẩm$/ })
    21 × locator resolved to <button class="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 whitespace-nowrap">Import 1 sản phẩm</button>
       - unexpected value "enabled"

```

```yaml
- button "Import 1 sản phẩm"
```

# Test source

```ts
  1  | import { test, expect, cases, adminLogin } from '../fixtures.js';
  2  | import {
  3  |   afterReload, importButton, importCard, preview, product, productRows, selectFile, waitForPreview, waitForProductTable,
  4  | } from './csv.js';
  5  | 
  6  | for (const item of cases('fr16', 'invalid')) {
  7  |   test(`${item.id} ${item.title}`, async ({ page }, info) => {
  8  |     await adminLogin(page, 'Sản phẩm');
  9  |     await waitForProductTable(page);
  10 |     const beforeCount = await productRows(page).count();
  11 |     const rows = await selectFile(page, item);
  12 |     if (item.id === 'C12') {
  13 |       // Wait for the UI to settle after FileReader when a preview appears.
  14 |       await expect.poll(async () => (
  15 |         await preview(page).count() ? 'preview' :
  16 |           await page.getByText(/chỉ.*\.csv|không.*\.csv/i).count() ? 'rejected' : 'awaiting'
  17 |       )).not.toBe('awaiting');
> 18 |       await expect(importButton(page)).toBeDisabled();
     |                                        ^ Error: expect(locator).toBeDisabled() failed
  19 |       return;
  20 |     }
  21 |     await waitForPreview(page, rows.length);
  22 |     await importButton(page).click();
  23 |     const card = importCard(page);
  24 |     const report = card.getByText(/import hoàn tất:/i);
  25 |     await expect(report.or(card.getByText(/^❌/))).toBeVisible();
  26 |     if (item.reason) await expect(card.getByText(item.reason, { exact: false })).toBeVisible();
  27 |     if (item.id === 'C10' || item.id === 'C11') {
  28 |       await info.attach('import-result', { body: await card.screenshot(), contentType: 'image/png' });
  29 |     }
  30 |     if (await report.count()) await expect.soft(report).toContainText(`${item.inserted}/${rows.length}`);
  31 |     else await expect(card.getByText(/❌/)).toBeVisible();
  32 |     await afterReload(page);
  33 |     await expect.soft(productRows(page)).toHaveCount(beforeCount);
  34 |     for (const name of rows.filter(row => row[0]).map(row => row[0])) {
  35 |       await expect(product(page, name)).toHaveCount(0);
  36 |     }
  37 |   });
  38 | }
  39 | 
```