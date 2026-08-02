import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryContainer: Locator;
    readonly inventoryItems: Locator;
    readonly inventoryItemName: Locator;
    readonly backpackAddToCartBtn: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryContainer = page.getByTestId('inventory-container');
        this.inventoryItems = page.getByTestId('inventory-item');
        this.inventoryItemName = page.getByTestId('inventory-item-name');
        this.backpackAddToCartBtn = page.getByTestId('add-to-cart-sauce-labs-backpack');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.cartLink = page.getByTestId('shopping-cart-link');
    }

    async addBackpackToCart() {
        await this.backpackAddToCartBtn.click();
    }

    async getCartBadgeCount(): Promise<string | null> {
        return this.cartBadge.textContent();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}