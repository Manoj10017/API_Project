import { test, expect } from '../../fixtures/pom-fixtures';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

test("Global login", async ({ page, loginpage, dashboard }) => {
    const baseUrl = process.env.BASE_URL_WEB;
    const username = process.env.USER_NAME;
    const password = process.env.PASSWORD;
    if (!baseUrl || !username || !password) {
        throw new Error('BASE_URL_WEB, USER_NAME, and PASSWORD must be set in the selected environment file');
    }

    await loginpage.navigateToUrl(`${baseUrl}/web/index.php/auth/login`);
    await loginpage.login(username, password);

    await expect(page).toHaveURL(`${baseUrl}/web/index.php/dashboard/index`);
    await expect(dashboard.dashboadrtText).toHaveText('Dashboard');
    const authFile = path.resolve(__dirname, '../../playwright/.auth/auth.json');
    await mkdir(path.dirname(authFile), { recursive: true });
    await page.context().storageState({ path: authFile });

})