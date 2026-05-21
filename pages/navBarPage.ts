import { Page, Locator } from "@playwright/test";



export class NavBar {

    protected homeLink: Locator;


    constructor(private page: Page) {
        this.homeLink = page.locator('a.navbar-brand');
        
    }

 getNavBarLinkVisibility(){
        return this.homeLink;
    }

    async clickNavBarHomeLink() {
        await this.homeLink.click();
    }

    async homeLinkTitle() {
       return await this.page.title();
    }

    async homeLinkURL(){
        return this.page.url()
    }
   


}