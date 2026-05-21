import { test, expect } from '../fixtures'
import { RegistrationPage } from '../pages/registrationPage';

test('Register', async ({ registrationPage }) => {
    const uniqueUser = `vinayK${Date.now()}`;
        await registrationPage.registerAndGoToLoginPage(uniqueUser, 'VinayK@123');
});
test('Login and Logout',async ({securePage,page})=>{

    await expect(page).toHaveURL(/secure/)
   expect(await securePage.getPageTitle()).toBe('Secure Page page for Automation Testing Practice')
    console.log(await securePage.getPageTitle());

    await expect(securePage.getPageHeading()).toBeVisible();
    console.log(await securePage.getPageHeading().textContent());
    await expect(securePage.getLogoutButton()).toBeVisible();
    await securePage.logout();

});
// Test 3 — full journey using page chaining
test('full journey register to logout', async ({ page }) => {
  const regPage = new RegistrationPage(page);
  await regPage.goto();

  const uniqueUser = `vinayK${Date.now()}`;
  const loginPage = await regPage.registerAndGoToLoginPage(uniqueUser, 'VinayK@123');
  const secureAreaPage = await loginPage.LoginAndGoToSecurePage(uniqueUser, 'VinayK@123');

  await expect(secureAreaPage.getPageHeading()).toBeVisible();
  await expect(page).toHaveURL(/secure/);
  await secureAreaPage.logout();
  await expect(page).toHaveURL(/login/);
});