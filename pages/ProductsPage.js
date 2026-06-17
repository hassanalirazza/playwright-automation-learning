// Page Object for the Sauce Demo products (inventory) page
class ProductsPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemNames = page.locator('.inventory_item_name');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async isLoaded() {
    return this.title.textContent();
  }

  // Add an item to the cart by its visible name
  async addItemToCart(itemName) {
    const id = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${id}"]`).click();
  }

  async removeItemFromCart(itemName) {
    const id = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="remove-${id}"]`).click();
  }

  async getCartCount() {
    if (await this.cartBadge.isVisible()) {
      return parseInt(await this.cartBadge.textContent(), 10);
    }
    return 0;
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(value) {
    // value examples: 'lohi' (price low to high), 'az' (name A to Z)
    await this.sortDropdown.selectOption(value);
  }

  async getAllPrices() {
    const priceTexts = await this.itemPrices.allTextContents();
    return priceTexts.map((t) => parseFloat(t.replace('$', '')));
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { ProductsPage };
