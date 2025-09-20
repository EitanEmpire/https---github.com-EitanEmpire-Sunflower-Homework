import { expect, type Locator, type Page } from '@playwright/test';

export class MainPage {

    constructor(readonly page: Page) {}

    
    //Locators/Getters

    get form() {
        return {
            registerButton: this.page.getByText("Register"),
        }
    }

    getAccountButton(email: string) {
        return this.page.locator(`//*[@class = 'account'][text() = '${email}']`);
    }
    
}