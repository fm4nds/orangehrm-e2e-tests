import { credentials } from './config/env.js';
import { expect, test as setup } from './fixtures/test.js';

// Logs in once. The other specs reuse the saved session.
setup('authenticate', async ({ page, loginPage }) => {
	await loginPage.login(credentials);
	await expect(page).toHaveURL(/dashboard/);
	await page
		.context()
		.storageState({ path: 'playwright/.auth/user.json' });
});
