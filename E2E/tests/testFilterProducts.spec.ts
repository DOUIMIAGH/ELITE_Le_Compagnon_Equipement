import { test, expect } from '@playwright/test';

test('Select a sport, save it, then products list is displayed', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /vélo/i }).click();

  const saveButton = page.locator('button[type="submit"]', { hasText: /enregistrer/i });
  await expect(saveButton).toBeVisible();

  await saveButton.click();

  const productCards = page.locator('a:has(h4)');
  await expect(productCards.first()).toBeVisible({ timeout: 15000 });

  const count = await productCards.count();
  expect(count).toBeGreaterThan(0);
});
