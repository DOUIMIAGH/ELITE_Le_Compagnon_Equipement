import { test, expect } from '@playwright/test';

test('Home page displays the "Profil sportif" title', async ({ page }) => {
  await page.goto('/');

  const title = page.locator('h2', { hasText: 'Profil sportif' });
  await expect(title).toBeVisible();
});

