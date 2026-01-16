const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { EmployeePage } = require('../pages/EmployeePage');
test.describe('OrangeHRM - Stable CRUD Employee Flow', () => {
  test.setTimeout(100000);
test('Full CRUD Employee (POM)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const employeePage = new EmployeePage(page);
    // Login
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/dashboard/);
    await expect(page).toHaveURL(/dashboard/);
    // Navigate to PIM
    await employeePage.navigateToPim();
    // Create Employee
    await employeePage.addEmployee('Agung', 'Automation');
    await employeePage.navigateToEmployeeList();
    await employeePage.searchEmployee('Agung Automation');
    const newEmployeeRow = page.locator('.oxd-table-row', {hasText: 'Agung Automation',});
    await expect(newEmployeeRow).toBeVisible();
    // Edit Employee
    await employeePage.searchEmployee('Agung Automation');
    await employeePage.editLastName('Automation Edited');
    await expect(page.getByPlaceholder('Last Name')).toHaveValue('Automation Edited');
    await employeePage.navigateToEmployeeList();
    // Search Employe
    await employeePage.searchEmployee('Agung Automation Edited');
    const employeeRow = page.locator('.oxd-table-row', {hasText: 'Agung Automation Edited',});
    await expect(employeeRow).toBeVisible();
    // Delete Employee
    await employeePage.deleteEmployee('Agung Automation Edited');
    await employeePage.searchEmployee('Agung Automation Edited');
    const noRecords = page.locator('.oxd-text.oxd-text--span').filter({ hasText: 'No Records Found' });
    await expect(noRecords).toBeVisible();
});
});
