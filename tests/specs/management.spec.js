import { expect, test } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { ManagementPage } = require('../pages/ManagementPage');

test.describe('OrangeHRM - Stable CRUD Employee Flow', () => {
  test.setTimeout(100000);
test('Create Admin via POM', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const managementPage = new ManagementPage(page);
    // Login
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL(/dashboard/);
    await test.expect(page).toHaveURL(/dashboard/);

    // Navigate to Admin
    await managementPage.navigateToAdmin();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');

    // Create User
    await managementPage.addUser({
        username: 'AgungPriyadi87',
        password: 'admin1234'
    });
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    // Search User
    await managementPage.searchUser('AgungPriyadi97');
    const userRow = page.locator('.oxd-table-row', {hasText: 'AgungPriyadi97',});
    await expect(userRow).toBeVisible();
});
});
