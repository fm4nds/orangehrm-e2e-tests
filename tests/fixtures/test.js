import { test as base } from '@playwright/test';
import { BuzzPage } from '../pages/BuzzPage.js';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage.js';
import { LoginPage } from '../pages/LoginPage.js';

export { expect } from '@playwright/test';

export const test = base.extend({
	loginPage: async ({ page }, use) => {
		const loginPage = new LoginPage(page);
		await loginPage.goto();
		await use(loginPage);
	},
	forgotPasswordPage: async ({ page }, use) => {
		await use(new ForgotPasswordPage(page));
	},
	buzzPage: async ({ page }, use) => {
		const buzzPage = new BuzzPage(page);
		await buzzPage.goto();
		await use(buzzPage);
	},
});
