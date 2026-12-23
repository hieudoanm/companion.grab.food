import { test, expect } from '@playwright/test';
import path from 'path';

test('page has correct title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Grab Food Companion');
});

test('home presents the mobile app and download action', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: "Can't decide what to eat?" })
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Download the app' }).first()
  ).toHaveAttribute('href', '/downloads/');
});

test('downloads page is reachable', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Download the app' }).first().click();
  await expect(page).toHaveURL(/\/downloads\//);
  await expect(
    page.getByRole('heading', { name: 'Download Grab Food Companion' })
  ).toBeVisible();
});

test('404 page for unknown routes', async ({ page }) => {
  await page.goto('/nonexistent');

  await expect(page.getByText('404')).toBeVisible();
});

test('captures marketing screenshot (1280x720)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.locator('h1').first()).toBeVisible();
  await page.screenshot({
    path: path.join(__dirname, 'screenshots', 'home.png'),
  });
});
