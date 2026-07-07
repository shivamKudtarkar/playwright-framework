// @ts-check
import { test, expect } from '@playwright/test';
const LogPage = require('../pages/LogPage');

test('+ve login', async ({ page }) => {
  const login = new LogPage(page);
  await page.goto('https://demowebshop.tricentis.com/login');
  await login.login("rahulsharmaxyz@gmail.com","123456")
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/');
  await expect(page.locator('.account').first()).toHaveText('rahulsharmaxyz@gmail.com');

});

test('-ve login', async ({ page }) => {
  const login = new LogPage(page);
  await page.goto('https://demowebshop.tricentis.com/login');
  await expect(
    page.locator('text=Login was unsuccessful. Please correct the errors and try again.')
).not.toBeVisible();
  await login.login("rahulsharmax2222yz@gmail.com","123456")
  await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
  await expect(
    login.loginError
 ).toBeVisible();
});


