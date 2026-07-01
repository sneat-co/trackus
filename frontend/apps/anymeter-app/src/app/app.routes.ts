import { Route } from '@angular/router';
import { AuthGuard } from '@angular/fire/auth-guard';
import { redirectToLoginIfNotSignedIn } from '@sneat/auth-core';
import { spaceHomeRedirectGuard } from './space-home-redirect.guard';

export const appRoutes: Route[] = [
  {
    // The app is mounted at the site root, but `/` itself is served by the
    // marketing landing (see landings/worker.js). So the app's home lives at a
    // real path — `/trackers` — giving it a stable, reloadable URL. `''` (reached
    // e.g. by @sneat/auth-ui's post-login navigateRoot('/')) redirects there
    // client-side, so signed-in users land in the app instead of the landing.
    path: '',
    pathMatch: 'full',
    redirectTo: 'trackers',
  },
  {
    // The app "home". Unauthenticated visitors -> /login (AuthGuard). Signed-in
    // visitors are redirected to their active space's trackers (or their family
    // space's trackers) by spaceHomeRedirectGuard('trackers'); the spaces-list
    // component here only renders as a fallback for users with no space yet.
    path: 'trackers',
    pathMatch: 'full',
    loadComponent: () =>
      import('./home/trackus-home-page.component').then(
        (m) => m.TrackusHomePageComponent,
      ),
    canActivate: [AuthGuard, spaceHomeRedirectGuard('trackers')],
    data: {
      title: 'My trackers',
      authGuardPipe: () => redirectToLoginIfNotSignedIn,
    },
  },
  {
    // Space-scoped routes host the trackus pages, mirroring sneat-app's
    // space/:spaceType/:spaceID mount point.
    path: 'space/:spaceType/:spaceID',
    loadChildren: () =>
      import('./space/trackus-space.routes').then((m) => m.trackusSpaceRoutes),
  },
  {
    // sneat-auth-menu-item navigates here on sign-out; mirror sneat-app and
    // redirect to the login page (where the sign-in form is shown).
    path: 'signed-out',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    // User profile (linked auth accounts, country). Linked from the side menu's
    // sneat-auth-menu-item "signed in as" row. Guarded like the home page.
    path: 'my',
    loadComponent: () =>
      import('./my/my-profile-page.component').then(
        (m) => m.MyProfilePageComponent,
      ),
    canActivate: [AuthGuard],
    data: { title: 'My profile', authGuardPipe: () => redirectToLoginIfNotSignedIn },
  },
];
