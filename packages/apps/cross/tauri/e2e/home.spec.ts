import { test, expect } from '@playwright/test';

test('page has correct title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Grab Food Companion');
});

test('home lists the app tools', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Grab Food Companion' })
  ).toBeVisible();
  await expect(page.getByTestId('tool-card-foodswheel')).toBeVisible();
  await expect(page.getByTestId('tool-card-foodsrandomizer')).toBeVisible();
  await expect(page.getByTestId('tool-card-foodsdishes')).toBeVisible();
  await expect(page.getByTestId('tool-card-drinkswheel')).toBeVisible();
  await expect(page.getByTestId('tool-card-drinksrandomizer')).toBeVisible();
  await expect(page.getByTestId('tool-card-drinksdishes')).toBeVisible();
  await expect(page.getByTestId('tool-card-snackswheel')).toBeVisible();
  await expect(page.getByTestId('tool-card-snacksrandomizer')).toBeVisible();
  await expect(page.getByTestId('tool-card-snacksdishes')).toBeVisible();
  await expect(page.getByTestId('tool-card-schedulevietnam')).toBeVisible();
});

test('home exposes direct GrabFood Vietnam ordering', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('grab-home-cta')).toHaveAttribute(
    'href',
    'https://food.grab.com/vn/vi/'
  );
  await expect(page.getByTestId('nav-order-grab')).toHaveAttribute(
    'href',
    'https://food.grab.com/vn/vi/'
  );
  await expect(page.getByRole('link', { name: 'Phở' })).toHaveAttribute(
    'href',
    'https://food.grab.com/vn/vi/restaurants?search=Pho'
  );
});

test('navigating to food randomizer works', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('tool-card-foodsrandomizer').click();
  await expect(
    page.getByRole('heading', { name: 'Food Randomizer' })
  ).toBeVisible();
});

test('404 page for unknown routes', async ({ page }) => {
  await page.goto('/nonexistent');

  await expect(page.getByText('404')).toBeVisible();
});
