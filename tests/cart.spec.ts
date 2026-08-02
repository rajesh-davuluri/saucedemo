import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

test('add backpack to cart and proceed to checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();
    const isInCart = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(isInCart).toBe(true);

    await cartPage.clickCheckout();
    await expect(page).toHaveURL(/checkout-step-one.html/);
});