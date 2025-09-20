import { expect, type Locator, type Page } from '@playwright/test';


export class DigitalDwnloadsPage {

    constructor(readonly page: Page) {}

    
    //Locators/Getters

    get form() {
        return {
            addToCartButtonList: this.page.locator("//*[@value = 'Add to cart']"),
            productNameList: this.page.locator("//*[@class = 'product-title']")
        }
    }

    async addRandomToCart() {
        const productAmount = await this.form.addToCartButtonList.count();
        const randomIndex = await  Math.floor(Math.random() * productAmount);
        const productName: string = await this.form.productNameList.nth(randomIndex).innerText();
        await this.form.addToCartButtonList.nth(randomIndex).click();
        
        return productName;
    }
    
}