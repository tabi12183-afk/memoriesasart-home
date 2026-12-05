import { expect, test } from '@playwright/test';
import { addSelectedComponent, chooseComponent, editableComponent, openEmptyPage } from './helpers';

for (const width of [1440, 390]) {
	test(`authors can add and edit a photography introduction at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 1000 });
		await openEmptyPage(page);
		await chooseComponent(page, 'Page introduction');
		await page.locator('input[name="heading"]').fill('Family portraits');
		await addSelectedComponent(page, 'PhotographyIntro');

		const editor = editableComponent(page, 'PhotographyIntro');
		const heading = editor.getByRole('heading', { level: 1 });
		await expect(heading).toHaveText('Family portraits');
		await editor.hover();
		await editor.locator(':scope > [data-cms-editor-control="toolbar"]').getByRole('button', { name: /Edit/ }).click();
		await page.locator('input[name="heading"]').fill('Our family story');
		await page.getByRole('button', { name: 'Update', exact: true }).click();
		await expect(heading).toHaveText('Our family story');
	});
}
