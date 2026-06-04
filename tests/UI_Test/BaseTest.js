import { test, expect } from '@playwright/test';
export class Login_LogoutPage {

    constructor(page) {
        this.page = page;
        this.InputUserName = this.page.getByLabel("Username:");
        this.InputPassword = this.page.getByLabel("Password:");
        this.LoginButton = this.page.locator("//input[@id='ctl00_MainContent_login_button']");
        this.InputUserName_O = this.page.getByPlaceholder('Username');
        this.InputPassword_O = this.page.getByPlaceholder('Password');
        this.LoginButton_O = this.page.getByRole('button', { name: 'Login' });
        this.Logout_O = this.page.getByRole('menuitem', { name: 'Logout' });
        this.Logout = this.page.locator("//a[text()='Logout']");
        this.icon = this.page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']");

    }

    async verifyURL(url) {
        await expect(this.page).toHaveURL(url);
        }

    async gotoAPPURL(url) {
        await this.page.goto(url);
        }

    async gotoURL() {
        await this.page.goto('http://secure.smartbearsoftware.com/samples/testcomplete11/WebOrders/login.aspx');
        }

    async LoginToApp(uname,pass) {
        await this.InputUserName.fill(uname);
        await this.InputPassword.fill(pass);
        await this.LoginButton.click(); 
        }

    async LoginToAppOrangHRM(uname,pass) {
        await this.InputUserName_O.fill(uname);
        await this.InputPassword_O.fill(pass);
        await this.LoginButton_O.click(); 
        }

    async LogoutFromApp() {
        //await this.icon.click()
        await this.Logout.click();
        }

    async LogoutFromAppOrangHRM() {
        await this.icon.click();
        await this.Logout_O.click();
        }  
  }

// DemoWorkShopPage class 
  export class DemoWorkShopPage{
    constructor(page) {
            this.page = page;    
            this.RegisterLink = this.page.getByRole('link', { name: 'Register' });
            this.Gender= this.page.getByRole('radio', { name: 'Male', exact: true });  
            this.FirstName= this.page.getByRole('textbox', { name: 'First name:' });  
            this.LastName = this.page.getByRole('textbox', { name: 'Last name:' });   
            this.Email = this.page.getByRole('textbox', { name: 'Email:' });  
            this.Pwd= this.page.getByRole('textbox', { name: 'Password:', exact: true });  
            this.ConfirmPwd= this.page.getByRole('textbox', { name: 'Confirm password:' });
            this.RegisterBtn= this.page.getByRole('button', { name: 'Register' });
            this.LogoutWebDemoBtn= this.page.getByRole('link', { name: 'Log out' });
            this.LoginWebDemoLnk = this.page.getByRole('link', { name: 'Log in' });
            this.LoginWebDemoBtn = this.page.getByRole('button', { name: 'Log in' });
        
            }
        async gotoDemoWebShopAPPURL(url) {
            await this.page.goto(url);
            }
        async RegisterDemoWebShop(fname,lname){
            await this.RegisterLink.click();
            await this.Gender.click();
            await this.FirstName.fill(fname);
            await this.LastName.fill(lname);
            this.email = "Uday" + Math.random()+"@abc.com"; // e.g., uday123@abc.com
            await this.Email.fill(this.email);
            await this.Pwd.fill("demo123");
            await this.ConfirmPwd.fill("demo123");
            await this.RegisterBtn.click();    

            }
        async LoginDemoWebShop(){
            await this.LoginWebDemoLnk.click();
            await this.Email.fill(this.email);
            await this.Pwd.fill("demo123");
            await this.LoginWebDemoBtn.click();  
            }

        async LogoutDemoWebShop(){
            await this.LogoutWebDemoBtn.click();
            }

  }
  