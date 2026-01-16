const { start } = require("node:repl");

class EmployeePage {
    constructor(page) {
        this.page = page;
        this.menuPim = page.getByText('PIM');
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.employeeListLink = page.getByRole('link', { name: 'Employee List' });
        this.searchInput = page.locator('[placeholder="Type for hints..."]').first();
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.deleteSelectedButton = page.getByRole('button', { name: /Delete Selected/ });
        this.confirmDeleteButton = page.getByRole('button', { name: /Yes, Delete/ });
        this.saveEditBtn = page.locator('[class="oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space"]').first();
        this.editBtn = page.getByRole('button').first();
        this.requiredFieldError = page.locator('[class="oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message"]').first().last();
    }

    async navigateToPim() {
        await this.menuPim.click();
    }
    async addEmployee(firstName, lastName) {
        await this.addButton.click();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();
        await this.requiredFieldError.waitFor({ state: 'visible' });
    }
    async editLastName(newLastName) {
        await this.editBtn.click();
        await this.lastNameInput.click();
        await this.lastNameInput.clear();
        await this.lastNameInput.fill(newLastName);
        await this.saveEditBtn.click();
    }
    async searchEmployee(fullName) {
        await this.searchInput.fill(fullName);
        await this.searchButton.click();
    }
    async deleteEmployee(fullName) {
        const deleteRow = this.page.locator('.oxd-table-row', {hasText: fullName,});
        await deleteRow.locator('.oxd-checkbox-input').click();
        await this.deleteSelectedButton.click();
        await this.confirmDeleteButton.click();
    }
    async navigateToEmployeeList() {
        await this.employeeListLink.click();
    }
}

module.exports = { EmployeePage };