import { test, expect, Locator } from '@playwright/test';

test.skip('demoblaze homepage', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await expect(page).toHaveTitle("STORE");
  const phonesLink = page.getByRole('link', { name: 'Phones' });
  await phonesLink.click();

  const mobileLocator : Locator = page.locator("//a[@class='hrefch']");
  await expect(mobileLocator).toHaveCount(7);
 let allMobiles : string[] = await mobileLocator.allTextContents();
 console.log(allMobiles);
 console.log("----------------------------->"); 
 for(let am of allMobiles){
  console.log(am);
 }
  console.log("----------------------------->"); 
  console.log(await mobileLocator.first().textContent());
  console.log(await mobileLocator.last().textContent());
  console.log(await mobileLocator.nth(2).textContent());




});

