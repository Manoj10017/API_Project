# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\global.setup.ts >> Global login
- Location: tests\web\global.setup.ts:8:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Username' })

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Connexion" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Nom d'utilisateur
            - textbox "Nom d'utilisateur" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Mot de passe
            - textbox "Mot de passe" [ref=e30]
          - button "Connexion" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Vous avez oublié votre mot de passe?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test'
  2  | export class LoginPage {
  3  |     readonly page: Page;
  4  |     readonly userNameInput: Locator;
  5  |     readonly passwordInput: Locator;
  6  |     readonly loginButton: Locator;
  7  | 
  8  | 
  9  |     constructor(page: Page) {
  10 |         this.page = page;
  11 |         this.userNameInput = page.getByRole('textbox', { name: 'Username' });
  12 |         this.passwordInput = page.getByRole('textbox', { name: 'Password' });
  13 |         this.loginButton = page.getByRole('button', { name: 'Login' });
  14 |     }
  15 | 
  16 |     /**
  17 |      * Navigate to the web URL
  18 |      * @param url 
  19 |      */
  20 |     async navigateToUrl(url: string) {
  21 |         this.page.goto(url);
  22 |     }
  23 |     /**
  24 |      * Filling the username and password navigate to the dashboard page.
  25 |      * @param Username 
  26 |      * @param Password 
  27 |      */
  28 |     async login(Username: string, Password: string) {
> 29 |         await this.userNameInput.fill(Username);
     |                                  ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  30 |         await this.passwordInput.fill(Password);
  31 |         await this.loginButton.click();
  32 |     }
  33 | 
  34 | 
  35 | 
  36 | }
```