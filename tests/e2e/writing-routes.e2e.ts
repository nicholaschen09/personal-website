import { expect, test } from '@playwright/test';

test('old blog URL redirects to the writing article', async ({ page }) => {
  await page.goto('/blogs/melius-summer-internship');

  await expect(page).toHaveURL(/\/writing\/melius-summer-internship$/);
  await expect(page.locator('h1')).toContainText('My Summer Internship with Melius');
});
