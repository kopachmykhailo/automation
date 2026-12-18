import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test('performance_glitch_user: каталог і кошик залишаються стабільними', async ({
  inventoryPage,
  page,
}) => {
  await inventoryPage.product('Sauce Labs Backpack').addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
  await inventoryPage.header.openCart();
  await expect(page).toHaveURL(/cart\.html/);
});

test('performance_glitch_user: оформлення завершується без збільшених таймаутів', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.product('Sauce Labs Bike Light').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(makeCustomer());
  await checkoutPage.continue();
  await checkoutPage.finish();
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
