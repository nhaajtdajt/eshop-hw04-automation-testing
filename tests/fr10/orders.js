import { expect, adminLogin, openAdminArea, orderRow, seedCustomer, shop, shopLogin } from '../fixtures.js';

export async function openOrder(page, item, asCustomer = false) {
  const customer = seedCustomer(item.state);
  if (asCustomer) {
    await shopLogin(page, customer);
    await page.goto(`${shop}/profile`);
  } else {
    await adminLogin(page, 'Đơn hàng');
  }
  const row = orderRow(page, customer.orderId);
  await expect(row).toBeVisible();
  await row.scrollIntoViewIfNeeded();
  return row;
}

export async function assertControls(row, item) {
  await expect(row.getByText(item.label, { exact: true })).toBeVisible();
  const buttons = row.getByRole('button');
  if (item.buttons.length === 0) await expect(buttons).toHaveCount(0);
  else await expect(buttons).toHaveText(item.buttons);
}

export async function transition(page, row, item, asCustomer = false) {
  if (asCustomer) page.once('dialog', dialog => dialog.accept());
  await row.getByRole('button', { name: item.action, exact: true }).click();
  await expect(row.getByText(item.next, { exact: true })).toBeVisible();
  await page.reload();
  if (!asCustomer) await openAdminArea(page, 'Đơn hàng');
  await expect(row.getByText(item.next, { exact: true })).toBeVisible();
}
