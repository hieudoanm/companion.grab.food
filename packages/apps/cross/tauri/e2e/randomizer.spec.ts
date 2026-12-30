import { test, expect } from '@playwright/test';

test('food randomizer spin exposes a localized GrabFood order action', async ({
  page,
}) => {
  await page.goto('/foods/randomizer/');

  await expect(
    page.getByRole('heading', { name: 'Food Randomizer' })
  ).toBeVisible();
  await page.getByTestId('spin-button').click();
  await expect(page.getByTestId('order-result-grab')).toBeVisible({
    timeout: 5000,
  });

  const suggestion = (
    await page.getByTestId('reel-display').textContent()
  )?.trim();
  expect(suggestion).toBeTruthy();
  await expect(page.getByTestId('order-result-grab')).toHaveAttribute(
    'href',
    `https://food.grab.com/vn/vi/restaurants?search=${encodeURIComponent(suggestion ?? '')}`
  );
});
