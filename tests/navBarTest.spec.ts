import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { RegistrationPage } from "../pages/registrationPage";
import { NavBar } from "../pages/navBarPage";

test.describe('Nav Bar link from Reg page and Login page', () => {
    test('Nav Bar link test from Registraion page', async ({ page }) => {
        const regPage = new RegistrationPage(page);
        await regPage.goto();
        await expect(regPage.navBar.getNavBarLinkVisibility()).toBeVisible();
        await regPage.navBar.clickNavBarHomeLink();
        const NavHomepageTitle = await regPage.navBar.homeLinkTitle();
        console.log(NavHomepageTitle);
        expect(await regPage.navBar.homeLinkURL()).toBe("https://practice.expandtesting.com/");

    });
    test('Nav Bar link test from login page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login("practice", "SuperSecretPassword!");
        await loginPage.getFlashMessageText();
        await expect(loginPage.navBar.getNavBarLinkVisibility()).toBeVisible();
        await loginPage.navBar.clickNavBarHomeLink();
        const NavHomepageTitle = await loginPage.navBar.homeLinkTitle();
        console.log(NavHomepageTitle);
        expect(await loginPage.navBar.homeLinkURL()).toBe("https://practice.expandtesting.com/");

    });

})