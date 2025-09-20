import { expect, type Locator, type Page } from '@playwright/test';

export class GenericFunctions {

    constructor(readonly page: Page) {}

    
    //Locators/Getters

    get form() {
        return {
            successPopup: this.page.locator("//*[@id = 'bar-notification']")
        }
    }


    //Methods

    async waitForPopup(){
        await expect(this.form.successPopup).toBeEnabled;
    }

    generateRandomString(length: number): string {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        return Array.from({ length: length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    }

    generateRandomEmail(length: number): string {
        return `${this.generateRandomString(length)}@gmail.com`
    }
}