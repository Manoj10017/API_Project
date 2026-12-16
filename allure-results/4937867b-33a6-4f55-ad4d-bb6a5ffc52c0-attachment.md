# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\creste-employee.spec.ts >> Employee creation
- Location: tests\web\creste-employee.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Successfully Saved')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Successfully Saved') with timeout 5000ms
  - waiting for getByText('Successfully Saved')
  - operation was aborted: Test timeout of 30000ms exceeded.

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: manda user
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Add Employee" [level=6]
- separator
- button "Choose File"
- img "profile picture"
- button ""
- paragraph: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
- text: Employee Full Name*
- textbox "First Name": fadm
- textbox "Middle Name": max
- textbox "Last Name": lastname
- text: Employee Id
- textbox: "0406"
- separator
- paragraph: Create Login Details
- checkbox
- separator
- paragraph: "* Required"
- button "Cancel"
- button "Save"
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | import { expect, test } from '../../fixtures/pom-fixtures'
  2  | import { LeftNavigationPage } from '../../pages/LeftNavigationPage';
  3  | import { PIMPage } from '../../pages/PIMPage';
  4  | import data from "../../test-Data/orane-hrm.json"
  5  | 
  6  | test('Employee creation', async ({ page }) => {
  7  |     console.log("env file used for this test run is : " , process.env.PARAMETER);
  8  |     const baseUrl = process.env.BASE_URL_WEB;
  9  |     if (!baseUrl) {
  10 |         throw new Error('BASE_URL_WEB must be set in the environment or .env file');
  11 |     }
  12 | 
  13 |     await page.goto(`${baseUrl}/web/index.php/dashboard/index`);
  14 |     const leftNavigation = new LeftNavigationPage(page);
  15 |     await leftNavigation.pimLink.click();
  16 | 
  17 |     const pimPage = new PIMPage(page);
  18 |     await pimPage.createNewEmployee(data.firstName, data.middlename, data.lastname);
> 19 |     await expect(page.getByText('Successfully Saved')).toBeVisible();
     |                                                        ^ Error: expect(locator).toBeVisible() failed
  20 | })
```