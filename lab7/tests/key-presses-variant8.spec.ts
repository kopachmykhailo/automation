import { expect, test, type Page } from '@playwright/test';

async function openKeyPressesPage(page: Page): Promise<void> {
  await page.goto('/key_presses');
  await expect(page.getByRole('heading', { name: 'Key Presses' })).toBeVisible();
}

test.describe('Key Presses — варіант 8', () => {
  test('показує повідомлення для п’яти різних літерних клавіш', async ({ page }) => {
    await openKeyPressesPage(page);

    const keys = ['A', 'B', 'C', 'D', 'E'];

    for (const key of keys) {
      await page.keyboard.press(key);
      await expect(page.locator('#result')).toHaveText(`You entered: ${key}`);
    }
  });

  test('показує повідомлення для п’яти різних цифрових клавіш', async ({ page }) => {
    await openKeyPressesPage(page);

    const keys = ['1', '2', '3', '4', '5'];

    for (const key of keys) {
      await page.keyboard.press(key);
      await expect(page.locator('#result')).toHaveText(`You entered: ${key}`);
    }
  });
});
