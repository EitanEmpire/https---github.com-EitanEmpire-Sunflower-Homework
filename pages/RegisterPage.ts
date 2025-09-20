import test, { expect, type Locator, type Page } from '@playwright/test';
import { throws } from 'assert';

export class RegisterPage {

    constructor(readonly page: Page){}


    //Locators/Getters

    get form() {
        return {
            genderMale: this.page.locator("//*[@id = 'gender-male']"),
            genderFemale: this.page.locator("//*[@id = 'gender-female']"),
            firstName: this.page.locator("//*[@id = 'FirstName']"),
            lastName: this.page.locator("//*[@id = 'LastName']"),
            email: this.page.locator("//*[@id = 'Email']"),
            password: this.page.locator("//*[@id = 'Password']"),
            confirmPassword: this.page.locator("//*[@id = 'ConfirmPassword']"),
            registerButton: this.page.locator("//*[@id = 'register-button']"),
            continueButton: this.page.getByText("continue")
        }
    };


    //Methods

    async fillPersonalInfo(gender: string, firstName: string, lastName: string, email: string) {
        if(gender === "male") 
            await this.form.genderMale.click();
        
        else if(gender === "female")
            await this.form.genderFemale.click();
        else
            throw new Error('wrong gender input');

        await this.form.firstName.fill(firstName);

        await this.form.lastName.fill(lastName);

        await this.form.email.fill(email);
    }

    async fillPasswords(password: string, confirmPassword: string) {
        await this.form.password.fill(password);
        await this.form.confirmPassword.fill(confirmPassword);
    }

}