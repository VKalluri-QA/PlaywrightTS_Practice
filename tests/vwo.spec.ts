import { test, expect } from '@playwright/test';

test.only('VWO Free trial', async ({ page }) => {
   await page.goto('https://vwo.com/free-trial/', { waitUntil: 'load' });
   const pageV1Step1Email = page.locator('#page-v1-step1-email');
   await pageV1Step1Email.pressSequentially("sampletestdummydummymail16@gmail.com");
   const iAgreeToVwosPrivacyPolicyTermsElement = page.locator('[data-qa="page-free-trial-step1-gdpr-consent-checkbox"]');
   await iAgreeToVwosPrivacyPolicyTermsElement.check();
   const createAFreeTrialAccountButton = page.getByRole('button', { name: 'Create a Free Trial Account' });
   await createAFreeTrialAccountButton.click();
   const errorAlert = page.locator(`//div[text()="gmail.com doesn't look like a business domain. Please use your business email."]`)
   await expect(errorAlert).toContainText("gmail.com doesn't look like a business domain. Please use your business email.")
   const errorLabel = await errorAlert.textContent();
   console.log(`Exception Label is ---------> ${errorLabel}`);
   const vwoFreeTriallist = page.locator(`//div[contains(@class, "js-hide-free-trial-features submission")]//li`);
   console.log(await vwoFreeTriallist.count());
   console.log(`&#################################&`);
   const listElements = await vwoFreeTriallist.all();
   for (let vftList of listElements) {
      console.log(await vftList.textContent());
   }
})


