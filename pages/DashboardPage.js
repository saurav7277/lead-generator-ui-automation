// @ts-check

exports.DashboardPage = class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.createLeadButton = page.getByRole('button', { name: /create lead/i });
    this.searchInput = page.getByPlaceholder(/search/i);
    this.leadsTableBody = page.locator('tbody');
  }

  async clickCreateLead() {
    await this.createLeadButton.waitFor({ state: 'visible', timeout: 60000 });
    await this.createLeadButton.click();
  }

  /**
   * Searches for a lead using the dashboard search bar.
   * @param {string} text
   */
  async searchForLead(text) {
    await this.searchInput.fill(text);
  }

  /**
   * Returns the entire text content of the first row in the leads table.
   * Useful for basic verification.
   * @returns {Promise<string>}
   */
  async getFirstRowText() {
    // We get the first row inside the tbody
    const firstRow = this.leadsTableBody.locator('tr').first();
    await firstRow.waitFor({ state: 'visible' });
    const textContent = await firstRow.textContent();
    return textContent || '';
  }
};
