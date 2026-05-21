import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";
import { NavBar } from "./navBarPage";

export class SecureAreaPage extends BasePage {
    private pageHeading: Locator;
    private logoutButton: Locator;
    public navBar: NavBar;

    constructor(page: Page) {
        super(page);

        this.pageHeading = page.getByText('Welcome to the Secure Area');
        this.logoutButton = page.locator('a.button.secondary');
        this.navBar = new NavBar(page);
    }

    async goto() {
        await super.goto('/secure');
    }

    getPageHeading() {
        return this.pageHeading;
    }

    getLogoutButton(){
        return this.logoutButton;
    }

     async logout() {
        await this.logoutButton.click();
    }

}