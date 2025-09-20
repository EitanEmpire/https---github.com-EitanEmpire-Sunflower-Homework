import { test, expect } from '../fixtures';
import { MainPage } from '../pages/MainPage';
import { RegisterPage } from '../pages/RegisterPage';
import { DigitalDwnloadsPage } from '../pages/DigitalDownloadsPage';
import { TopMenuPage } from '../pages/TopMenuPage';
import { GenericFunctions } from '../utils/GenericFunctions';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';

test('registering new account', async ({ page }, testInfo) => {
    
    const mainPage = new MainPage(page);
    const registerPage = new RegisterPage(page);
    const digitalDownloadsPage = new DigitalDwnloadsPage(page);
    const topMenuPage = new TopMenuPage(page);
    const genericFunctions = new GenericFunctions(page);
    const shoppingCartPage = new ShoppingCartPage(page);


    const allData = require('../allData.json');
    const testData = allData.registerTest;

    const firstName = testData.firstName;
    const lastName = testData.lastName;
    const gender = testData.gender;
    const password = testData.password;
    const confirmPassword = testData.confirmPassword;

    const email = genericFunctions.generateRandomEmail(8);

   
    await mainPage.form.registerButton.click();

    await registerPage.fillPersonalInfo(gender, firstName, lastName, email);

    await registerPage.fillPasswords(password, confirmPassword);

    await registerPage.form.registerButton.click();

    await registerPage.form.continueButton.click();
    
    testInfo.attach("validating the registration succeeded by email on top");
    await expect(mainPage.getAccountButton(email)).toBeVisible(); 

    await topMenuPage.form.digitalDownloadsButtonList.nth(0).click();

    const productName =  await digitalDownloadsPage.addRandomToCart();

    testInfo.attach("waiting to product to be added to cart");
    await expect(genericFunctions.form.successPopup).toBeVisible();

    await topMenuPage.form.shoppingCartButton.click();

    testInfo.attach("validating the product is on the cart");
    await expect(shoppingCartPage.getProductByName(productName)).toBeVisible();
});