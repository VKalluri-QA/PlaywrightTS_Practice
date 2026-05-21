import { Page, Locator } from "@playwright/test";

export class BasePage {

protected flashMessage : Locator
    constructor(protected page: Page) { 
        this.flashMessage = page.locator('#flash');
    }

    async goto(path: String) {
        await this.page.goto(`https://practice.expandtesting.com${path}`);
    }
    
    async getPageTitle(){
        return await this.page.title();
    }

     async getFlashMessageText(){
        
        return await this.flashMessage.textContent();
     }

     async waitForPageLoad(){
        await this.page.waitForLoadState('networkidle')
     }

}