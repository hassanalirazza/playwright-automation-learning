const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');

test.describe('Checkout and product sorting', () => {
  let productsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    productsPage = new ProductsPage(page);
  });

  test('TC07 - Complete checkout shows the confirmation message', async ({ page }) => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    const cartPage = new CartPage(page);
    expect(await cartPage.getItemCount()).toBe(1);

    await cartPage.checkout('Hassan', 'Raza', '44000');
    const message = await cartPage.getConfirmationMessage();
    expect(message).toContain('Thank you for your order');
  });

  test('TC08 - Sorting by price (low to high) orders items correctly', async () => {
    await productsPage.sortBy('lohi');
    const prices = await productsPage.getAllPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('TC09 - Logout returns the user to the login page', async ({ page }) => {
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
  });
});
