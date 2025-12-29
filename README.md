# WebdriverIO Cucumber Web Automation Framework

A professional TypeScript-based web automation framework using WebdriverIO, Cucumber (BDD), and multiple browser support.

## 📋 Features

- ✅ TypeScript for type safety
- ✅ Cucumber (BDD) with Gherkin syntax
- ✅ WebdriverIO v9 for web automation
- ✅ Multi-browser support (Chrome, Firefox, Edge, Safari)
- ✅ Parallel execution
- ✅ Page Object Model (POM)
- ✅ Allure reporting with screenshots
- ✅ Winston logging
- ✅ Test data utilities
- ✅ Web-specific helpers
- ✅ Headless execution support
- ✅ CI/CD ready

## 🔧 Prerequisites

- Node.js (v18+)
- npm or yarn
- Chrome/Firefox/Edge/Safari browsers

## 📦 Installation

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration
```

## 🚀 Running Tests

### Quick Start

```bash
# Run tests on Chrome
npm run test:chrome

# Run tests on Firefox
npm run test:firefox

# Run tests on Edge
npm run test:edge

# Run tests on Safari (macOS only)
npm run test:safari

# Run in headless mode
npm run test:headless

# Run smoke tests only
npm run test:smoke

# Run regression tests
npm run test:regression

# Run on multiple browsers in parallel
npm run test:parallel
```

### Advanced Usage

```bash
# Run specific feature
npx wdio run config/wdio.chrome.conf.ts --spec=src/features/login.feature

# Run with specific tags
npx wdio run config/wdio.chrome.conf.ts --cucumberOpts.tagExpression='@smoke'

# Run with custom base URL
BASE_URL=https://example.com npx wdio run config/wdio.chrome.conf.ts

# Run with multiple workers
npx wdio run config/wdio.parallel.conf.ts --maxInstances=3
```

## 📁 Project Structure

```
wdio-cucumber-web-framework/
├── config/                          # WebdriverIO configurations
│   ├── wdio.shared.conf.ts         # Shared config
│   ├── wdio.chrome.conf.ts         # Chrome config
│   ├── wdio.firefox.conf.ts        # Firefox config
│   ├── wdio.edge.conf.ts           # Edge config
│   ├── wdio.safari.conf.ts         # Safari config
│   └── wdio.parallel.conf.ts       # Parallel config
├── src/
│   ├── features/                   # Cucumber feature files
│   │   └── login.feature           # Login scenarios
│   ├── pages/                      # Page Objects
│   │   ├── BasePage.ts             # Base page class
│   │   ├── LoginPage.ts            # Login page
│   │   └── InventoryPage.ts        # Inventory page
│   ├── step-definitions/           # Step definitions
│   │   ├── login.steps.ts          # Login steps
│   │   └── hooks.ts                # Before/After hooks
│   └── support/                    # Utilities
│       ├── Logger.ts               # Winston logger
│       ├── TestData.ts             # Test data generator
│       └── WebHelpers.ts           # Web helpers
├── reports/                        # Test reports
├── screenshots/                    # Screenshots
└── logs/                          # Execution logs
```

## 📝 Writing Tests

### Feature File Structure

```gherkin
@tag
Feature: Feature Name
  As a user
  I want to do something
  So that I can achieve a goal

  Background:
    Given I am on the page

  @smoke
  Scenario: Test scenario
    When I perform an action
    Then I should see the result
```

### Step Definition Example

```typescript
import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'chai';
import LoginPage from '../pages/LoginPage';

Given('I am on the login page', async function () {
  await LoginPage.openLoginPage();
});

When('I login with {string} and {string}', async function (username: string, password: string) {
  await LoginPage.login(username, password);
});

Then('I should see {string}', async function (expectedText: string) {
  const text = await LoginPage.getPageTitle();
  expect(text).to.equal(expectedText);
});
```

### Page Object Example

```typescript
import { BasePage } from './BasePage';

class MyPage extends BasePage {
  get element() { return $('#my-element'); }
  
  async doSomething(): Promise<void> {
    await this.element.click();
  }
}

export default new MyPage();
```

## 🎯 Cucumber Tags

### Available Tags

```bash
@smoke      # Smoke tests (critical path)
@regression # Regression tests (comprehensive)
@positive   # Positive test cases
@negative   # Negative test cases
@login      # Login related tests
```

### Running by Tags

```bash
# Run smoke tests
npm run test:smoke

# Run specific tag
npx wdio --cucumberOpts.tagExpression='@positive'

# Combine tags
npx wdio --cucumberOpts.tagExpression='@smoke and @login'

# Exclude tags
npx wdio --cucumberOpts.tagExpression='not @slow'
```

## 📊 Reporting

### Generate Allure Report

```bash
npm run report
```

### Report Features

- Test execution history
- Screenshots on failure
- Test duration metrics
- Detailed step-by-step execution
- Test categorization by tags
- Trend analysis

## 🛠️ Configuration

### Environment Variables (.env)

```env
BASE_URL=https://www.saucedemo.com
HEADLESS=false
LOG_LEVEL=info
BROWSER=chrome
DEFAULT_TIMEOUT=30000
```

### Browser Options

Update browser-specific configs in `config/` folder:

```typescript
'goog:chromeOptions': {
  args: ['--start-maximized', '--disable-infobars']
}
```

### Timeouts

Update in `wdio.shared.conf.ts`:

```typescript
waitforTimeout: 30000,
connectionRetryTimeout: 120000,
cucumberOpts: {
  timeout: 60000
}
```

## 🎯 Best Practices

1. **Use Gherkin syntax** - Write scenarios in Given-When-Then format
2. **Keep scenarios independent** - Each scenario should run standalone
3. **Use Background** for common setup steps
4. **Tag appropriately** - Use @smoke, @regression, etc.
5. **Use Page Objects** to separate test logic from page interactions
6. **Use meaningful scenario names** - Describe what the test does
7. **Use scenario outlines** for data-driven tests
8. **Keep steps reusable** - Write generic steps that can be reused
9. **Use Logger** for debugging and tracing
10. **Handle waits properly** - Use explicit waits instead of hard pauses

## 🔄 CI/CD Integration

### GitHub Actions

See `.github/workflows/web-tests.yml` (create this file for your repo)

### Jenkins

See `Jenkinsfile` (create this file for your repo)

## 🐛 Debugging

### Run with Debug Logging

```bash
LOG_LEVEL=debug npm run test:chrome
```

### Common Issues

**Browser not found:**
```bash
# Install browser drivers
npx @wdio/cli install chromedriver
npx @wdio/cli install geckodriver
```

**Timeout errors:**
- Increase timeout in `wdio.shared.conf.ts`
- Check network connectivity
- Verify element selectors

**Element not found:**
- Use Selenium IDE or browser DevTools to verify selectors
- Add proper waits before interactions
- Check if element is in iframe

## 📚 Resources

- [WebdriverIO Docs](https://webdriver.io/)
- [Cucumber Docs](https://cucumber.io/docs/cucumber/)
- [Chai Assertions](https://www.chaijs.com/)
- [Allure Reports](https://docs.qameta.io/allure/)

## 👤 Author

**Pravin**
- Senior QA Automation Engineer
- 5+ years of experience in test automation

## 📄 License

MIT

---

**Happy Testing! 🚀**
