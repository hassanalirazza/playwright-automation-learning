# Playwright Automation — Sauce Demo

UI test automation suite for the public [Sauce Demo](https://www.saucedemo.com) e-commerce site, built with **Playwright** and the **Page Object Model (POM)** design pattern.

This repository demonstrates my hands-on automation skills using a public practice site — no proprietary or company data is involved.

---

## What This Covers

| # | Test | Type |
|---|---|---|
| TC01 | Valid login redirects to products page | Positive |
| TC02 | Invalid login shows an error message | Negative |
| TC03 | Locked-out user is blocked | Negative |
| TC04 | Adding an item updates the cart badge | Functional |
| TC05 | Removing an item updates the cart badge | Functional |
| TC06 | Multiple items reflect the correct count | Functional |
| TC07 | Complete checkout shows confirmation | End-to-end |
| TC08 | Sorting by price (low to high) is correct | Functional |
| TC09 | Logout returns the user to the login page | Functional |

All 9 tests run against the live site.

---

## Tech Stack

- **Playwright** (`@playwright/test`)
- **JavaScript** (Node.js)
- **Page Object Model** for maintainable, reusable code
- **GitHub Actions** for continuous integration

---

## Project Structure

```
.
├── pages/                 # Page Object Model classes
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── CartPage.js
├── tests/                 # Test specifications
│   ├── login.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── .github/workflows/     # CI pipeline
│   └── playwright.yml
├── playwright.config.js
└── package.json
```

---

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Install the Chromium browser
npx playwright install chromium

# 3. Run all tests
npm test

# 4. Run with a visible browser
npm run test:headed

# 5. View the HTML report
npm run report
```

---

## Why the Page Object Model?

Locators and page actions live in dedicated page classes (`pages/`), separated from the test logic (`tests/`). If the UI changes, only the page class is updated — the tests stay clean and readable. This is the standard pattern for maintainable automation suites.

---

## Continuous Integration

A GitHub Actions workflow (`.github/workflows/playwright.yml`) runs the full suite automatically on every push and pull request to `main`, and uploads the test report as an artifact.

---

## About Me

QA Engineer with 5 years of experience across web, mobile, blockchain, and cloud applications. Currently deepening my test automation skills with Playwright.

Profile: [github.com/hassanalirazza](https://github.com/hassanalirazza)
