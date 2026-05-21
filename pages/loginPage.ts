import { Page,Locator} from "@playwright/test";
import { BasePage } from "../pages/basePage";
import { NavBar } from "./navBarPage";
import { SecureAreaPage } from "./logoutPage";


export class LoginPage extends BasePage{
private userName: Locator;
    private password: Locator;
    private loginButton: Locator;
    public navBar : NavBar

    constructor(page : Page){
        super(page);
        this.userName = page.locator("#username");
        this.password = page.locator("#password");
        this.loginButton =page.locator("#submit-login")
        this.navBar = new NavBar(page);
    }

    async goto(){
        await super.goto('/login');
    }

    async login(userName: string, password: string) {
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async LoginAndGoToSecurePage(userName : string, password : string):Promise<SecureAreaPage>{
         await this.login(userName,password);
         
         return new SecureAreaPage(this.page);

    }
    
}