import { randomUUID } from 'node:crypto';
import { expect, openAdminArea } from '../fixtures.js';

export const header = ['name', 'price', 'description', 'imageUrl', 'category_id'];
export const importCard = page => page.getByRole('heading', { name: /import sản phẩm từ csv/i }).locator('../..');
export const importButton = page => page.getByRole('button', { name: /^Import \d+ sản phẩm$/ });
export const preview = page => page.getByText(/^Xem trước \(\d+ dòng\):$/);
export const productTable = page => page.getByRole('table').filter({
  has: page.getByRole('columnheader', { name: 'Tên SP', exact: true }),
});
export const productRows = page => productTable(page).locator('tbody tr');
export const product = (page, name) => productRows(page).filter({
  has: page.getByRole('cell', { name, exact: true }),
});

const csvCell = value => {
  const text = String(value);
  return /[,"\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

export async function selectFile(page, item) {
  const prefix = `HW04 ${item.id} ${randomUUID().slice(0, 8)}`;
  const rows = item.rows.map(([name, ...fields]) => [name ? `${prefix} ${name}` : '', ...fields]);
  const csv = [header, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n');
  await page.locator('input[type=file]').setInputFiles({
    name: item.file ?? 'products.csv', mimeType: item.file ? 'text/plain' : 'text/csv', buffer: Buffer.from(csv),
  });
  return rows;
}

export async function waitForPreview(page, count) {
  await expect(preview(page)).toHaveText(`Xem trước (${count} dòng):`);
}

export async function waitForProductTable(page) {
  await expect(productTable(page).getByRole('button', { name: 'Sửa', exact: true }).first()).toBeVisible();
}

export async function afterReload(page) {
  await page.reload();
  await openAdminArea(page, 'Sản phẩm');
  await waitForProductTable(page);
}
