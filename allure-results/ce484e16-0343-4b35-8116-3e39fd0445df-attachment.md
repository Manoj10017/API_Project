# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\global.setup.ts >> Global login
- Location: tests\web\global.setup.ts:5:5

# Error details

```
Error: BASE_URL_WEB, USER_NAME, and PASSWORD must be set in the selected environment file
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pom-fixtures';
  2  | import { mkdir } from 'node:fs/promises';
  3  | import path from 'node:path';
  4  | 
  5  | test("Global login", async ({ page, loginpage, dashboard }) => {
  6  |     const baseUrl = process.env.BASE_URL_WEB;
  7  |     const username = process.env.USER_NAME;
  8  |     const password = process.env.PASSWORD;
  9  |     if (!baseUrl || !username || !password) {
> 10 |         throw new Error('BASE_URL_WEB, USER_NAME, and PASSWORD must be set in the selected environment file');
     |               ^ Error: BASE_URL_WEB, USER_NAME, and PASSWORD must be set in the selected environment file
  11 |     }
  12 | 
  13 |     await loginpage.navigateToUrl(`${baseUrl}/web/index.php/auth/login`);
  14 |     await loginpage.login(username, password);
  15 | 
  16 |     await expect(page).toHaveURL(`${baseUrl}/web/index.php/dashboard/index`);
  17 |     await expect(dashboard.dashboadrtText).toHaveText('Dashboard');
  18 |     const authFile = path.resolve(__dirname, '../../playwright/.auth/auth.json');
  19 |     await mkdir(path.dirname(authFile), { recursive: true });
  20 |     await page.context().storageState({ path: authFile });
  21 | 
  22 | })
```