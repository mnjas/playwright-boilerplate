# Playwright Boilerplate

A ready-to-use boilerplate for **UI, API, and performance testing** with [Playwright](https://playwright.dev/) and Node.js. This project includes example tests, npm scripts, and a GitHub Actions CI/CD workflow.

---

## Features

- **UI Tests** – Simulate user flows on a sample e-commerce site (select variant, add to cart).  
- **API Tests** – Example of REST API testing using Playwright request.  
- **Performance Tests** – Measure page load times.  
- **CI/CD Ready** – GitHub Actions workflow with HTML reports.  
- **Easy to Use** – Clone and start testing immediately.

---

## Project Structure

```
playwright-boilerplate/
│
├─ tests/
│  ├─ ui/             # UI test examples
│  ├─ api/            # API test examples
│  └─ perf/           # Performance test examples
│
├─ config/
│  └─ settings.json   # Base URLs and settings
│
├─ playwright.config.ts
├─ package.json
└─ .github/workflows/playwright.yml
```

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/mnjas/playwright-boilerplate.git
cd playwright-boilerplate
```

2. Install dependencies:

```bash
npm install
npx playwright install
```

---

## Running Tests

### Run all tests:

```bash
npm run test
```

### Run UI tests only:

```bash
npm run test:ui
```

### Run API tests only:

```bash
npm run test:api
```

### Run performance tests only:

```bash
npm run test:perf
```

### Open the last HTML report:

```bash
npm run report
```

---

## CI/CD

The repository includes a **GitHub Actions workflow** that runs tests automatically on **push** and **pull requests**.

- Installs Node.js and dependencies  
- Installs Playwright browsers  
- Runs all tests and generates HTML reports  
- Uploads the report as an artifact

> Reports can be downloaded from the **Actions tab** on GitHub.

---

## Best Practices

- Keep selectors robust using `getByRole`, `aria-label`, or `data-testid`.  
- Use `waitFor` or `force: true` for React/Next.js dynamic elements.  
- Separate tests into UI, API, and performance for clarity.  
- Add `.gitignore` to exclude `node_modules`, `playwright-report`, logs, and local environment files.

---

## References

- [Playwright Documentation](https://playwright.dev/)  
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) – used in API tests

---

## Notes

- Ready-to-use boilerplate for personal projects, demos, or test automation learning.  
- Easily extendable with more tests, environments, or CI/CD integrations.

