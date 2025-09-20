import { expect, type Locator, type Page } from '@playwright/test';

export class TopMenuPage {

    constructor(readonly page: Page) {}

    
    //Locators/Getters


    get form() {
        return {
            digitalDownloadsButtonList: this.page.locator("//a[normalize-space(text())='Digital downloads']"),
            shoppingCartButton: this.page.locator("//*[@id = 'topcartlink']")
        };
    }


}