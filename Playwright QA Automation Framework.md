# Playwright QA Automation Framework

A robust, scalable end-to-end testing framework built with Playwright for modern web applications. This framework follows industry best practices including Page Object Model, data-driven testing, and comprehensive reporting.

## Features

- **Cross-browser Testing**: Support for Chromium, Firefox, and WebKit
- **Page Object Model**: Clean, maintainable test architecture
- **Data-driven Testing**: Dynamic test data generation
- **API Testing**: REST API testing capabilities alongside UI tests
- **Visual Testing**: Screenshot comparison and visual regression testing
- **Custom Reporting**: HTML and JUnit reports
- **Enhanced Element Interaction**: Robust element handling with automatic retries and fallbacks

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/playwright-qa-framework.git
   cd playwright-qa-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Project Structure

```
playwright-qa-framework/
├── tests/                      # Test specs
│   ├── e2e/                    # End-to-end test specs
│   ├── api/                    # API test specs
│   └── visual/                 # Visual regression tests
├── pages/                      # Page Object Model classes
│   ├── base/                   # Base page class
│   ├── login/                  # Login page objects
│   └── dashboard/              # Dashboard page objects
├── utils/
│   ├── helpers/                # Test helper functions
│   │   └── ElementHelper.js    # Enhanced element interaction methods
│   ├── data/                   # Test data generators
│   └── fixtures/               # Test fixtures
├── config/                     # Configuration files
├── reports/                    # Generated test reports
├── screenshots/                # Test screenshots
├── playwright.config.js        # Main Playwright configuration
└── package.json
```

## Running Tests

### Command Line Options

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run specific test groups
npm run test:e2e
npm run test:api
npm run test:visual

# Run tests with specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run tests with debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Run tests and generate report
npm run test:report
```

## Viewing Reports

```bash
npx playwright show-report
```

## Enhanced Element Interaction

The framework includes an `ElementHelper` class that provides robust element interaction methods with automatic retries and fallback mechanisms:

### Key Features

- **Automatic Retry Logic**: Handles stale elements, timing issues, and DOM changes
- **JavaScript Fallbacks**: Uses JavaScript execution as fallback for clicks and inputs
- **Scrolling Support**: Automatic scrolling to elements before interaction
- **Enhanced Screenshots**: Full-page screenshots with custom naming
- **Detailed Logging**: Optional logging of all interactions for debugging

### Example Usage

```javascript
// In your page object:
async login(username, password) {
  // Enhanced type method with fallback mechanisms
  await this.typeText('#username', username, 'Entered username');
  await this.typeText('#password', password, 'Entered password');
  
  // Enhanced click with automatic retries
  await this.clickElement('#loginButton', 'Clicked login button');
}
```

## Best Practices

### Test Organization
- Group related tests using `test.describe()`
- Use descriptive test names that explain the expected behavior
- Keep tests independent and atomic

### Page Objects
- Create page objects for each major page/component
- Use data-testid attributes for reliable element selection
- Implement wait strategies for dynamic content

### Test Data
- Use fixtures for reusable test data
- Implement data generators for dynamic test data

## Debugging

```bash
# Run single test in debug mode
npx playwright test --debug tests/e2e/login.spec.js

# Pause execution at specific point
await page.pause();

# Run tests with browser UI
npx playwright test --headed
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
