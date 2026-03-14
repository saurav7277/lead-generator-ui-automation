// @ts-check

exports.LoginPage = class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: /email/i }).or(page.getByPlaceholder('admin@company.com')).or(page.locator('input[type="email"]'));
    this.passwordInput = page.locator('input[type="password"]');
    this.signInButton = page.getByRole('button', { name: /sign in/i });
  }

  async navigate() {
    await this.page.goto('/login');
  }

  /**
   * Performs the login action with the given credentials.
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
};
