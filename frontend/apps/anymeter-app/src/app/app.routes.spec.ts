import { sneatAuthGuard } from '@sneat/auth-core';
import { appRoutes } from './app.routes';

describe('appRoutes', () => {
  it('redirects the root path to the trackers home', () => {
    // `/` on the origin is the marketing landing; the app root redirects to the
    // app home at /trackers (which itself resolves the active/family space).
    const root = appRoutes.find((r) => r.path === '');
    expect(root?.pathMatch).toBe('full');
    expect(root?.redirectTo).toBe('trackers');
  });

  it('guards the trackers home with auth + the space-home redirect', () => {
    const home = appRoutes.find((r) => r.path === 'trackers');
    expect(home).toBeDefined();
    expect(typeof home?.loadComponent).toBe('function');
    // Two guards: sneatAuthGuard (redirects an unauthenticated visitor to
    // /login) + spaceHomeRedirectGuard('trackers'), which sends a signed-in
    // user to /space/{type}/{id}/trackers (family space when none is active).
    expect(home?.canActivate?.length).toBe(2);
    expect(home?.canActivate?.[0]).toBe(sneatAuthGuard);
  });

  it('mounts the space-scoped routes lazily', () => {
    const space = appRoutes.find(
      (r) => r.path === 'space/:spaceType/:spaceID',
    );
    expect(space).toBeDefined();
    expect(typeof space?.loadChildren).toBe('function');
  });
});
