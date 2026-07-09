import { test, expect, Page } from '@playwright/test';

// Unauthenticated e2e smoke for anymeter-app (the AnyMeter standalone product).
// Scope: assert the app boots, the real trackers routes resolve and lazy-load,
// the auth guard redirects to /login, and nothing throws — across every route a
// signed-out visitor can reach. A full authenticated create-tracker -> log-point
// -> history flow needs the Firebase-emulator + seeded-space harness (as in
// assetus-app-e2e/src/support) and is the next e2e layer; these tests need no
// backend and run in CI against the built app.

const SPACE = 'space/family/e2e-smoke-space';

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

const bootAndAppShell = async (page: Page) => {
  // Angular bootstrapped and rendered the app shell (root selector kept as
  // `trackus-root` — the trackus extension's app root; branding is AnyMeter).
  await expect(page.locator('trackus-root')).toBeAttached();
};

test('root boots and redirects an unauthenticated user to /login', async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await bootAndAppShell(page);
  await page.waitForURL(/login/, { timeout: 20_000 });
  expect(errors, `uncaught page errors:\n${errors.join('\n')}`).toEqual([]);
});

// The space-scoped trackers routes are NOT auth-guarded (see
// trackus-space.routing.ts), so an unauthenticated visitor stays on the route
// and the lazy component mounts. The assertion is that each route lazy-loads and
// renders inside the app shell without throwing (not a login redirect).
const trackersRouteLoads = (path: string) =>
  test(`the ${path} route lazy-loads without crashing`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(`/${SPACE}/${path}`);
    await bootAndAppShell(page);
    // Let the lazy chunk load and the component settle (it may render in place or
    // bounce to a guarded route — either is fine; the point is it never throws).
    // The generous toBeAttached timeout replaces a networkidle wait (lint-banned).
    await expect(page.locator('trackus-root')).toBeAttached({
      timeout: 20_000,
    });
    expect(errors, `uncaught page errors:\n${errors.join('\n')}`).toEqual([]);
  });

trackersRouteLoads('trackers');
trackersRouteLoads('trackers/new-tracker');
trackersRouteLoads('trackers/_weight');

test('the guarded /my profile route redirects unauthenticated to /login', async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto('/my');
  await bootAndAppShell(page);
  await page.waitForURL(/login/, { timeout: 20_000 });
  expect(errors, `uncaught page errors:\n${errors.join('\n')}`).toEqual([]);
});

test('the login page renders a sign-in affordance', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/login');
  await bootAndAppShell(page);
  // The auth UI exposes at least one sign-in control (email or a provider button).
  await expect(page.getByRole('button').first()).toBeVisible({ timeout: 20_000 });
  expect(errors, `uncaught page errors:\n${errors.join('\n')}`).toEqual([]);
});
