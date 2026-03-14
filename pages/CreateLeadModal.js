// @ts-check

exports.CreateLeadModal = class CreateLeadModal {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.nameInput = page.getByRole('textbox', { name: /name/i })
    this.emailInput = page.getByTestId('create-form-email-input')
    this.saveButton = page.getByTestId('create-form-submit-btn')
  }

  /**
   * Fills the required fields and saves the new lead.
   * @param {string} name 
   * @param {string} email 
   */
  async fillRequiredFieldsAndSave(name, email) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.saveButton.click();
    // Assuming the modal closes and we return to the dashboard, we wait for a dashboard element as a signal
    const dashboardCreateLeadButton = this.page.getByRole('button', { name: /create lead/i });
    await dashboardCreateLeadButton.waitFor({ state: 'visible' });
  }
};
