import { expect, test } from '../../fixtures/pom-fixtures'
import { LeftNavigationPage } from '../../pages/LeftNavigationPage';
import { PIMPage } from '../../pages/PIMPage';
import data from "../../test-Data/orane-hrm.json"
import { config } from 'dotenv';

config();

test('Employee creation', async ({ page }) => {
    const baseUrl = process.env.BASE_URL_WEB;
    if (!baseUrl) {
        throw new Error('BASE_URL_WEB must be set in the environment or .env file');
    }

    await page.goto(`${baseUrl}/web/index.php/dashboard/index`);
    const leftNavigation = new LeftNavigationPage(page);
    await leftNavigation.pimLink.click();

    const pimPage = new PIMPage(page);
    await pimPage.createNewEmployee(data.firstName, data.middlename, data.lastname);
    await expect(page.getByText('Successfully Saved')).toBeVisible();
})