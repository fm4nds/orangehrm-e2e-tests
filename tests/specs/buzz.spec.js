import { faker } from '@faker-js/faker';
import { expect, test } from '../fixtures/test.js';

// The demo site is shared, so every post needs a unique text.
const uniqueText = () =>
	`${faker.lorem.sentence()} ${faker.string.uuid()}`;

test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Buzz newsfeed', () => {
	test('opens from the menu', async ({ page, buzzPage }) => {
		await page.goto('/web/index.php/dashboard/index');
		await buzzPage.menuLink.click();

		await expect(page).toHaveURL(/buzz/);
		await expect(buzzPage.title).toBeVisible();
		await expect(buzzPage.postInput).toBeVisible();
	});

	test(
		'publishes a post',
		{ tag: '@smoke' },
		async ({ buzzPage }) => {
			const text = uniqueText();

			const response = await buzzPage.createPost(text);

			expect(response.status()).toBe(200);
			await expect(buzzPage.post(text)).toHaveCount(1);
			await buzzPage.deletePost(text);
		},
	);

	test('deletes a post', async ({ buzzPage }) => {
		const text = uniqueText();
		await buzzPage.createPost(text);
		await expect(buzzPage.post(text)).toHaveCount(1);

		await buzzPage.deletePost(text);

		await expect(buzzPage.deletedToast).toBeVisible();
		await expect(buzzPage.post(text)).toHaveCount(0);
	});
});
