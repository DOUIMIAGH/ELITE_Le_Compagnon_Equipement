import { test, expect } from '@playwright/test';

test('Compare two products and display comparison screen',async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /vélo/i }).click();
    await page.getByRole('button', { name: /enregistrer/i }).click();

    const productCards = page.locator('div.grid a');
    await expect(productCards.nth(0)).toBeVisible();
    await expect(productCards.nth(1)).toBeVisible();

    await productCards.nth(0).locator('button').click();
    await productCards.nth(1).locator('button').click();

    const compareButton = page.getByRole('button', { name: /comparer/i });
    await expect(compareButton).toBeVisible();
    await compareButton.click();

    const firstProductName = page.getByRole('heading', {
      level: 3,
      name: 'Chaussettes vélo 900 Hiver',
    });

    const secondProductName = page.getByRole('heading', {
      level: 3,
      name: 'Casque vélo Ville 100 Noir BTWIN',
    });

    await expect(firstProductName).toBeVisible();
    await expect(secondProductName).toBeVisible();
  }
);
