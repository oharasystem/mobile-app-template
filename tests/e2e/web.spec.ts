import { expect, test } from '@playwright/test';

const JA_ROUTES = ['/', '/guide', '/privacy', '/terms', '/support', '/account-deletion'];
const EN_ROUTES = [
  '/en/',
  '/en/guide',
  '/en/privacy',
  '/en/terms',
  '/en/support',
  '/en/account-deletion',
];
const STATIC_FILES = [
  '/robots.txt',
  '/app-ads.txt',
  '/.well-known/apple-app-site-association',
  '/.well-known/assetlinks.json',
];

test.describe('Astro bilingual web smoke tests', () => {
  for (const route of JA_ROUTES) {
    test(`JA route ${route} renders cleanly`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });

      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
      await expect(page.locator('h1')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  for (const route of EN_ROUTES) {
    test(`EN route ${route} renders cleanly`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });

      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('h1')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('language switcher navigates between JA and EN routes', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('/privacy');
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/en\/privacy\/?$/);
    await page.getByTestId('lang-switch').click();
    await expect(page).toHaveURL(/\/privacy\/?$/);
  });

  test('store verification and SEO static files return HTTP 200', async ({ request }) => {
    for (const file of STATIC_FILES) {
      const res = await request.get(file);
      expect(res.status(), `${file} should return 200`).toBe(200);
    }
  });
});
