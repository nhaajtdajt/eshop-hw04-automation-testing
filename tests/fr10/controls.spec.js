import { test, cases } from '../fixtures.js';
import { assertControls, openOrder } from './orders.js';

for (const item of cases('fr10', 'controls')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    await assertControls(await openOrder(page, item), item);
  });
}
