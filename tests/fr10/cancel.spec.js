import { test, cases } from '../fixtures.js';
import { assertControls, openOrder, transition } from './orders.js';

for (const item of cases('fr10', 'cancel')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    const asCustomer = ['B11', 'B12'].includes(item.id);
    const row = await openOrder(page, item, asCustomer);
    if (item.action) await transition(page, row, item, asCustomer);
    else await assertControls(row, item);
  });
}
