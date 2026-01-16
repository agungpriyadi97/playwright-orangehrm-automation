class ManagementPage {
    constructor(page) {
        this.page = page;
        this.menuAdmin = page.getByText('Admin');
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.userRoleDropdown = page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first();
        this.userRoleOption = page.getByRole('option', { name: 'Admin' });
        this.statusDropdown = page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').last();
        this.statusOption = page.getByRole('option', { name: 'Enabled' });
        this.employeeNameInput = page.getByRole('textbox', { name: 'Type for hints...' });
        this.employeeNameOption = page.getByText('Joseph Evans');
        this.usernameInput = page.locator('[class="oxd-input oxd-input--active"]').last();
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.form = page.locator('form');
        // Username
        this.usernameInput = page.locator('.oxd-input-group').filter({ has: page.locator('label:has-text("Username")') }).locator('input');
        // Password (first password input)
        this.passwordInput = page.locator('.oxd-input-group').filter({ has: page.locator('label:has-text("Password")') }).locator('input').first();
        // Confirm Password (second password input)
        this.confirmPasswordInput = page.locator('.oxd-input-group').filter({ has: page.locator('label:has-text("Password")') }).locator('input').nth(1);
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async navigateToAdmin() {
        await this.menuAdmin.click();
    }

    async addUser({ username, password, employeeName = 'Joseph Evans' }) {
        await this.addButton.click();

        await this.userRoleDropdown.click();
        await this.userRoleOption.click();

        await this.statusDropdown.click();
        await this.statusOption.click();

        await this.employeeNameInput.fill('p');
        await this.employeeNameOption.click();

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);

        await this.saveButton.click();
    }
    async searchUser(username) {
        await this.usernameInput.fill(username);
        await this.searchButton.click();
    }
}

module.exports = { ManagementPage };
