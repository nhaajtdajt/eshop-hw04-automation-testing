import { test, cases } from '../fixtures.js';
import { openOrder, transition } from './orders.js';

for (const item of cases('fr10', 'transitions')) {
  test(`${item.id} ${item.title}`, async ({ page }) => {
    const row = await openOrder(page, item);
    await transition(page, row, item);
  });
}
