import { expect, type Locator, type Page } from '@playwright/test';

export class ShoppingCartPage {

    constructor(readonly page: Page) {}

    
    //Locators/Getters

    getProductByName(productName: string) {
        return this.page.locator(`//*[@class = 'product-name'][text() = '${productName}']`);
    }
}