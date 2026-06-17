const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

test.describe('Cart functionality', () => {
  let productsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    productsPage = new ProductsPage(page);
  });

  test('TC04 - Adding an item updates the cart badge', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartCount()).toBe(1);
  });

  test('TC05 - Removing an item updates the cart badge', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    expect(await productsPage.getCartCount()).toBe(1);
    await productsPage.removeItemFromCart('Sauce Labs Backpack');
    expect(await productsPage.getCartCount()).toBe(0);
  });

  test('TC06 - Adding multiple items reflects the correct count', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');
    expect(await productsPage.getCartCount()).toBe(2);
  });
});
