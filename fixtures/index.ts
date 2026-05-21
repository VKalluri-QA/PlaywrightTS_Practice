import { test as base, expect } from '@playwright/test'
import { RegistrationPage } from '../pages/registrationPage'
import { LoginPage } from '../pages/loginPage'
import { SecureAreaPage } from '../pages/logoutPage'

type MyFixture = {
    registrationPage: RegistrationPage;
    loginPage: LoginPage;
    securePage: SecureAreaPage;
};
export const test = base.extend<MyFixture>({
 registrationPage : async({page},use)=>{
    const regPage = new RegistrationPage(page);
    await regPage.goto();
    await use(regPage);
 },

 loginPage : async({page},use)=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
 },

 securePage : async({page},use)=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('practice','SuperSecretPassword!');

    const securepage = new SecureAreaPage(page);
    await use(securepage);

 }
})

export {expect} from '@playwright/test';