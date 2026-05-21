// tests/register.spec.ts

import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/registrationPage';

test.describe('Registration Page', () => {

  test('successful registration with valid details', async ({ page }) => {
    const regPage = new RegistrationPage(page);
    await regPage.goto();

    const title = await regPage.getPageTitle();
    console.log(title)

    const usrName: string = `vinay${Date.now()}`
    await regPage.userRegistration(usrName, 'Vkalluri@123', 'Vkalluri@123');

   // await expect(regPage.getFlashMessageText()).toBeVisible();

    const successMessage = await regPage.getFlashMessageText();
    console.log(`Successful Register message ------>${successMessage}`);
  });

  test('mismatched passwords shows error', async ({ page }) => {
    const regPage = new RegistrationPage(page);
    await regPage.goto();

    const title = await regPage.getPageTitle();
    console.log(title)

    await regPage.userRegistration('vinay_k', 'Vkalluri@123', 'WrongPass@99');

    //await expect(regPage.getFlashMessageText()).toBeVisible();
    const errorMessage = await regPage.getFlashMessageText();
    console.log(`Password mismatch error message ------>${errorMessage}`)
  });

  test('empty form shows error', async ({ page }) => {
    const regPage = new RegistrationPage(page);
    await regPage.goto();
    
    const title = await regPage.getPageTitle();
    console.log(title)

    await regPage.clickRegisterButton();

    //await expect(regPage.getFlashMessageText()).toBeVisible();
    const errorMessage = await regPage.getFlashMessageText();
    console.log(`Empty form submit error -------->${errorMessage}`)

  });

});