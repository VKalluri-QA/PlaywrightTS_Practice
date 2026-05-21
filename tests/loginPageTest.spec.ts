import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';


test.describe('Login Page', () => {
    test('Login with Valid Credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login("practice", "SuperSecretPassword!");
        const successMessage = await loginPage.getFlashMessageText();
        console.log(`loggedIn with Valid Credentials=======>${successMessage}`);

    });

    test('Login with InValid UserName and Valid Password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login("practiceInvalid", "SuperSecretPassword!");
        const failMessage = await loginPage.getFlashMessageText();
        console.log(`loggedIn with Valid Credentials=======>${failMessage}`);
    });

    test('Login with Valid User Name and Invalid Password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login("practice", "InvalidSuperSecretPassword!");
        const failMessage = await loginPage.getFlashMessageText();
        console.log(`loggedIn with Valid Credentials=======>${failMessage}`);
    })

})