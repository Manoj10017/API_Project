# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\creste-employee.spec.ts >> Employee creation
- Location: tests\web\creste-employee.spec.ts:9:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index", waiting until "load"

```

# Test source

```ts
  1  | import { expect, test } from '../../fixtures/pom-fixtures'
  2  | import { LeftNavigationPage } from '../../pages/LeftNavigationPage';
  3  | import { PIMPage } from '../../pages/PIMPage';
  4  | import data from "../../test-Data/orane-hrm.json"
  5  | import { config } from 'dotenv';
  6  | 
  7  | config();
  8  | 
  9  | test('Employee creation', async ({ page }) => {
  10 |     console.log("Data from the DIT environment variable: ", process.env.PATH);   
  11 |     const baseUrl = process.env.BASE_URL_WEB;
  12 |     if (!baseUrl) {
  13 |         throw new Error('BASE_URL_WEB must be set in the environment or .env file');
  14 |     }
  15 | 
> 16 |     await page.goto(`${baseUrl}/web/index.php/dashboard/index`);
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  17 |     const leftNavigation = new LeftNavigationPage(page);
  18 |     await leftNavigation.pimLink.click();
  19 | 
  20 |     const pimPage = new PIMPage(page);
  21 |     await pimPage.createNewEmployee(data.firstName, data.middlename, data.lastname);
  22 |     await expect(page.getByText('Successfully Saved')).toBeVisible();
  23 | })
```