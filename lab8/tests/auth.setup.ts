import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';

setup('authentication: standard_user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: '.auth/standard.json' });
});

setup('authentication: performance_glitch_user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('performance_glitch_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: '.auth/performance-glitch.json' });
});
