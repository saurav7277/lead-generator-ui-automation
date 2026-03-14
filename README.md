# Lead Generator UI Automation

This project contains the automated UI tests for the Lead Generator application. The test suite is built using the Page Object Model (POM) design pattern for maintainable, scalable, and robust test automation.

## 🛠 Tools and Frameworks Used

*   **[Playwright Test](https://playwright.dev/)**: Fast and reliable end-to-end testing framework for modern web apps.
*   **[Node.js](https://nodejs.org/)**: JavaScript runtime environment.
*   **JavaScript**: The primary programming language used for scripting tests and page objects.

---

## ⚙️ Setup Instructions

### Prerequisites
Make sure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/en/download/) (v18 or higher recommended)
*   npm (comes bundled with Node.js)

### Installation Steps

1.  **Clone the repository** (or navigate to the project directory):
    ```bash
    cd lead-generator-ui-automation
    ```

2.  **Install Node dependencies**:
    This will install `@playwright/test` and any other required packages defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Install Playwright Browsers**:
    Playwright requires specific browser binaries to run tests. Download them by running:
    ```bash
    npx playwright install --with-deps
    ```

---

## 🚀 How to Execute Automated Tests

Playwright offers several flexible ways to run  tests from the terminal.

### Run all tests (Headless Mode)
This is the default mode. Tests will run in the background without opening a browser UI.
```bash
npx playwright test
```

### Run tests with a visible browser (Headed Mode)
If you want to watch the tests execute in real-time in the browser window:
```bash
npx playwright test --headed
```

### Run tests interactively (UI Mode)
Playwright's UI mode provides a great visual interface to run, debug, and inspect tests with a time-travel trace viewer.
```bash
npx playwright test --ui
```

### View Test Report
After test execution completes, Playwright generates a detailed HTML report. You can view the latest report by running:
```bash
npx playwright show-report
```
