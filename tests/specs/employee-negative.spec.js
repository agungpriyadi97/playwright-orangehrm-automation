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
    // Buka Add Employee dan simpan tanpa mengisi data
    await employeePage.navigateToPim();
    await employeePage.addButton.click();
    // Create Employee tanpa data
    await employeePage.saveButton.click();
    // Verifikasi pesan error 'Required' muncul
    const errorMessage = await employeePage.requiredFieldError.textContent();
    expect(errorMessage).toBe('Required');
    await expect(employeePage.requiredFieldError).toBeVisible();
    await page.screenshot({ path: 'screenshots/employee-add-failed.png' });
});
});
