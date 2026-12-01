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
npx playwright test
npx playwright test --ui # Run Playwright in UI Mode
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