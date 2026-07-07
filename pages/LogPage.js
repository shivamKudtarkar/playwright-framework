class LogPage{
    constructor(page){
        this.page = page;
        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.locator('[class="button-1 login-button"]');
        this.loginError = page.locator('text=Login was unsuccessful. Please correct the errors and try again.');
    }

async login(email, password){
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
}
}
module.exports = LogPage;