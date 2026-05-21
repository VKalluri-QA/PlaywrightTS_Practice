import { test ,expect} from "@playwright/test";
import { RegistrationPage } from "../pages/registrationPage";
import { LoginPage } from "../pages/loginPage";


test.describe('User Flow from Registration to Logout',()=>{
    test("Navigation from Registarion page to Login Page to Logout page",async({page})=>{
        const regPage = new RegistrationPage(page);
        await regPage.goto();
        const uniqueUser = `vinay${Date.now()}`
        const loginPage = await regPage.registerAndGoToLoginPage(uniqueUser,"VinayK@123");
        //navigated to Login Page
        const secureAreapPage = await loginPage.LoginAndGoToSecurePage(uniqueUser,"VinayK@123");
        await expect(secureAreapPage.getPageHeading()).toBeVisible();
        await expect(page).toHaveURL(/secure/);
        await expect(secureAreapPage.getLogoutButton()).toBeVisible();
        await expect(secureAreapPage.getLogoutButton()).toBeEnabled();
        await secureAreapPage.logout();
        await expect(page).toHaveURL(/login/)



    });

    test('Login only — with known credentials', async ({ page }) => {

    // Sometimes you just need to test from login onward
    // Use the practice site's built-in test account
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const secureAreaPage = await loginPage.LoginAndGoToSecurePage(
      'practice',
      'SuperSecretPassword!'
    );

    await expect(secureAreaPage.getPageHeading()).toBeVisible();
    await expect(page).toHaveURL(/secure/);
  });


})