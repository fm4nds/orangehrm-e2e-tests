import { credentials } from '../config/env.js';
import { expect, test } from '../fixtures/test.js';

test.describe('Login', () => {
	test(
		'logs in with valid credentials',
		{ tag: '@smoke' },
		async ({ page, loginPage }) => {
			await loginPage.login(credentials);

			await expect(page).toHaveURL(/dashboard/);
			await expect(
				page.getByRole('heading', { name: 'Dashboard' }),
			).toBeVisible();
		},
	);

	test('requires the username', async ({ loginPage }) => {
		await loginPage.login({ password: credentials.password });

		await expect(loginPage.usernameError).toBeVisible();
		await expect(loginPage.passwordError).toBeHidden();
	});

	test('requires the password', async ({ loginPage }) => {
		await loginPage.login({ username: credentials.username });

		await expect(loginPage.passwordError).toBeVisible();
		await expect(loginPage.usernameError).toBeHidden();
	});

	test('requires both fields', async ({ loginPage }) => {
		await loginPage.login();

		await expect(loginPage.usernameError).toBeVisible();
		await expect(loginPage.passwordError).toBeVisible();
	});

	test('rejects invalid credentials', async ({ page, loginPage }) => {
		await loginPage.login({
			username: 'invalid',
			password: 'invalid',
		});

		await expect(loginPage.invalidCredentialsAlert).toHaveText(
			'Invalid credentials',
		);
		await expect(page).toHaveURL(/auth\/login/);
	});
});

test.describe('Forgot password', () => {
	test('opens from the login page', async ({ page, loginPage }) => {
		await loginPage.forgotPasswordLink.click();

		await expect(page).toHaveURL(/requestPasswordResetCode/);
	});

	test('requires the username', async ({ forgotPasswordPage }) => {
		await forgotPasswordPage.goto();
		await forgotPasswordPage.requestReset();

		await expect(forgotPasswordPage.requiredError).toBeVisible();
	});

	// The public demo has no mail server, so the final page depends on their
	// environment. What we own is the request: right endpoint, right user.
	test('sends the reset request for the given user', async ({
		page,
		forgotPasswordPage,
	}) => {
		await forgotPasswordPage.goto();
		const resetRequest = page.waitForRequest(
			(request) =>
				request.method() === 'POST' &&
				request.url().includes('/auth/requestResetPassword'),
		);

		await forgotPasswordPage.requestReset(credentials.username);

		const form = new URLSearchParams((await resetRequest).postData());
		expect(form.get('username')).toBe(credentials.username);
	});

	test('returns to login on cancel', async ({
		page,
		forgotPasswordPage,
	}) => {
		await forgotPasswordPage.goto();
		await forgotPasswordPage.cancelButton.click();

		await expect(page).toHaveURL(/auth\/login/);
	});
});
