class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.geterrorMessage = page.getByText('Invalid credentials');
    }

    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/');
        await this.usernameInput.waitFor({ state: 'visible' });
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async getErrorMessage() {
        return await this.geterrorMessage.textContent();
    }
}

module.exports = { LoginPage };
