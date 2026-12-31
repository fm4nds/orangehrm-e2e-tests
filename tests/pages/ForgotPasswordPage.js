export class ForgotPasswordPage {
	constructor(page) {
		this.page = page;
		this.usernameInput = page.getByPlaceholder('Username');
		this.resetButton = page.getByRole('button', {
			name: 'Reset Password',
		});
		this.cancelButton = page.getByRole('button', { name: 'Cancel' });
		this.requiredError = page.getByText('Required');
	}

	async goto() {
		await this.page.goto(
			'/web/index.php/auth/requestPasswordResetCode',
			{
				waitUntil: 'domcontentloaded',
			},
		);
	}

	async requestReset(username = '') {
		await this.usernameInput.fill(username);
		await this.resetButton.click();
	}
}
