// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { CreateLeadModal } = require('../pages/CreateLeadModal');

test.describe('Lead Manager Core Flow', () => {

  test('should successfully login and create a new lead', async ({ page }) => {
    // Initialize Page Objects
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const createLeadModal = new CreateLeadModal(page);

    // Test Data
    const uniqueId = Date.now().toString().slice(-4);
    const leadName = `Automated Tester ${uniqueId}`;
    const leadEmail = `auto${uniqueId}@example.com`;

    // 1. Navigate and Login
    await loginPage.navigate();
    await loginPage.login('admin@company.com', 'Admin@123');

    // 2. Wait for Dashboard to load and Open Create Lead Modal
    await dashboardPage.clickCreateLead();

    // 3. Fill details and save
    await createLeadModal.fillRequiredFieldsAndSave(leadName, leadEmail);

    // 4. Verify new lead is listed at the top or searchable
    await dashboardPage.searchForLead(leadName);
    const firstRowText = await dashboardPage.getFirstRowText();

    // Assert that the newly created lead's name and email are present in the top row
    expect(firstRowText).toContain(leadName);
    expect(firstRowText).toContain(leadEmail);
  });

});
