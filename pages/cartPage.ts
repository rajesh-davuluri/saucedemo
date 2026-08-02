import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartItemName: Locator;
    readonly checkoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItemName = page.getByTestId('inventory-item-name');
        this.checkoutBtn = page.getByTestId('checkout');
    }

    async isItemInCart(itemName: string): Promise<boolean> {
        const text = await this.cartItemName.textContent();
        return text === itemName;
    }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }
}