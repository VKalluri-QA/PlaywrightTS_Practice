// pages/RegistrationPage.ts

import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";
import { NavBar } from "./navBarPage";
import { LoginPage } from "./loginPage";

export class RegistrationPage extends BasePage{

    private userName: Locator;
    private password: Locator;
    private confirmPassword: Locator;
    private registerButton: Locator;
    // private successMessage: Locator;
    // private errorMessage: Locator;
    public navBar : NavBar ;

    constructor( page: Page) {
        super(page);
        this.userName = page.locator("#username");
        this.password = page.locator("#password");
        this.confirmPassword = page.locator("#confirmPassword");
        this.registerButton = page.getByRole('button', { name: 'Register' });
        //  this.successMessage = page.locator('#flash').filter({ hasText: 'Successfully registered' });
        // this.errorMessage = page.locator('.alert-danger');
        this.navBar = new NavBar(page);
    }

    async goto() {
        await super.goto('/register');
    }

    async enterUserName(userName: string) {
        await this.userName.fill(userName);
    }

    async enterPassword(password: string) {
        await this.password.fill(password);
    }

    async enterConfirmPassword(confirmPassword: string) {
        await this.confirmPassword.fill(confirmPassword);
    }

    async clickRegisterButton() {
        await this.registerButton.click();
    }

    async userRegistration(userName: string, password: string, confirmPassword: string) {
        await this.enterUserName(userName);
        await this.enterPassword(password);
        await this.enterConfirmPassword(confirmPassword);
        await this.clickRegisterButton();
    }

    async registerAndGoToLoginPage(userName : string , password : string): Promise<LoginPage>{
        await this.userRegistration(userName , password, password);
        await this.flashMessage.waitFor();
        await super.goto('/login');
        return new LoginPage(this.page);
    }

    // Getters — for assertions in tests
//     getSuccessMessage() { return this.successMessage; }
//     getErrorMessage() { return this.errorMessage; }
 }