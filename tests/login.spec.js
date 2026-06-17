const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

test.describe('Login functionality', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC01 - Valid login redirects to products page', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    const productsPage = new ProductsPage(page);
    await expect(page).toHaveURL(/inventory.html/);
    expect(await productsPage.isLoaded()).toBe('Products');
  });

  test('TC02 - Invalid login shows an error message', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('TC03 - Locked out user is blocked with an error', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });
});
