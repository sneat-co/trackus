import { Route } from '@angular/router';
import { trackusSpaceRoutes as trackusExtensionRoutes } from '@sneat/extension-trackus-shared';
import { SpaceComponentBaseParams } from '@sneat/space-components';

// Thin, trackus-only space shell. It provides SpaceComponentBaseParams (which
// resolves the active space from the :spaceType/:spaceID route params) to all
// children, then mounts ONLY the trackus routes — unlike sneat-app's
// @sneat/space-pages, which bundles every extension. This keeps trackus.app
// decoupled while reusing the published @sneat/space-components context wiring.
export const trackusSpaceRoutes: Route[] = [
  {
    path: '',
    providers: [SpaceComponentBaseParams],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'trackers',
      },
      ...trackusExtensionRoutes,
    ],
  },
];
