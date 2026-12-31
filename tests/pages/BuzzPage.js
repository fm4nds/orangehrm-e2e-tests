export class BuzzPage {
	constructor(page) {
		this.page = page;
		this.menuLink = page.getByRole('link', { name: 'Buzz' });
		this.title = page.getByRole('heading', {
			name: 'Buzz',
			exact: true,
		});
		this.postInput = page.getByPlaceholder("What's on your mind?");
		this.postButton = page.getByRole('button', {
			name: 'Post',
			exact: true,
		});
		this.deletedToast = page.getByText('Successfully Deleted');
	}

	async goto() {
		await this.page.goto('/web/index.php/buzz/viewBuzz', {
			waitUntil: 'domcontentloaded',
		});
		// The form resets when the feed loads. Typing earlier loses the text.
		await this.page.locator('.orangehrm-buzz').first().waitFor();
	}

	/** The post card that holds the given text. */
	post(text) {
		return this.page
			.locator('.orangehrm-buzz')
			.filter({ has: this.page.getByText(text, { exact: true }) });
	}

	async createPost(text) {
		const created = this.page.waitForResponse(
			(response) =>
				response.request().method() === 'POST' &&
				response.url().includes('/api/v2/buzz/posts'),
		);
		await this.postInput.fill(text);
		await this.postButton.click();
		return created;
	}

	async deletePost(text) {
		await this.post(text)
			.locator('.orangehrm-buzz-post-header-config')
			.getByRole('button')
			.click();
		await this.page.getByText('Delete Post').click();
		await this.page
			.getByRole('button', { name: 'Yes, Delete' })
			.click();
	}
}
