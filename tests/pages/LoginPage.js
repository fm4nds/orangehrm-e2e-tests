export class LoginPage {
	constructor(page) {
		this.page = page;
		this.usernameInput = page.getByPlaceholder('Username');
		this.passwordInput = page.getByPlaceholder('Password');
		this.loginButton = page.getByRole('button', { name: 'Login' });
		this.forgotPasswordLink = page.getByText('Forgot your password?');
		this.invalidCredentialsAlert = page.getByRole('alert');
		this.usernameError = this.#requiredErrorFor(this.usernameInput);
		this.passwordError = this.#requiredErrorFor(this.passwordInput);
	}

	#requiredErrorFor(input) {
		return this.page
			.locator('.oxd-input-group')
			.filter({ has: input })
			.getByText('Required');
	}

	async goto() {
		await this.page.goto('/web/index.php/auth/login', {
			waitUntil: 'domcontentloaded',
		});
	}

	async login({ username = '', password = '' } = {}) {
		await this.usernameInput.fill(username);
		await this.passwordInput.fill(password);
		await this.loginButton.click();
	}
}
