## Create a new project

```bash
npm init playwright@latest
```

When prompted:
- TypeScript/JavaScript (*default: TypeScript*),
- Tests folder name (*default: tests, or e2e if tests already exists*),
- Add a GitHub Actions workflow - *NO* for now.
- Install Playwright browser (*default: Yes*)


## Run tests/project:

```bash
npx playwright test auth.setup.ts --project=setup
npx playwright test
npx playwright test --ui # Run Playwright in UI Mode
npx playwright test --project=chromium # Run Playwright Tests only for Chromium
npx playwright test --grep @smoke # Run only Smoke tests
npx playwright test --grep-invert @smoke # Run regression tests excluding smoke tests
```

### Auth tests

For the tests that needs you to be authenticated:

1. Create a file called `auth.setup.ts` inside your `tests` folder (_Here you're doing your log in test_).
2. Create a file in root folder `playwright/.auth/user.json`
3. Update your `playwright.config.ts` configuration.
4. Before test ui, you'll have to run this command (_This fill create a user.json file with auth data, such as session_):
```bash
npx playwright test auth.setup.ts --project=setup
```

### Useful

Add this block to your `package.json`:

```json
"scripts": {
    "test": "npx playwright test",
    "test:ui": "npx playwright test --ui",
    "test:headed": "npx playwright test --headed",
    "test:debug": "npx playwright test --debug"
}
```

Installing `dotenv`:

```bash
npm install dotenv
```

Using .env file in class

```typescript
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
```