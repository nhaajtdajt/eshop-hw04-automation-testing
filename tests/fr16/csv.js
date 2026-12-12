import { randomUUID } from 'node:crypto';
import { expect, openAdminArea } from '../fixtures.js';

export const header = ['name', 'price', 'description', 'imageUrl', 'category_id'];
export const importButton = page => page.getByRole('button', { name: /^Import \d+ sản phẩm$/ });
export const preview = page => page.getByText(/^Xem trước \(\d+ dòng\):$/);
export const product = (page, name) => page.getByRole('row').filter({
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

export async function afterReload(page) {
  await page.reload();
  await openAdminArea(page, 'Sản phẩm');
  await expect(page.getByRole('button', { name: 'Sửa', exact: true }).first()).toBeVisible();
}
