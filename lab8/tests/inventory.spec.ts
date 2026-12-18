import { test, expect } from './fixtures';

test('додавання товару оновлює лічильник кошика', async ({
  inventoryPage,
}) => {
  await inventoryPage.product('Sauce Labs Backpack').addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});

test('сортування за зростанням ціни впорядковує список', async ({
  inventoryPage,
}) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
