// Main entry point for trackus.app
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {
  getStandardSneatProviders,
  provideAppInfo,
  provideRolesByType,
} from '@sneat/app';
import { authRoutes } from '@sneat/auth-ui';
import { SneatApp } from '@sneat/core';
import { provideTrackusInternal } from '@sneat/extension-trackus-internal';
import { App } from './app/app';
import { appRoutes } from './app/app.routes';
import { trackusAppEnvironmentConfig } from './environments/environment';
import { registerIonicons } from './register-ionicons';

bootstrapApplication(App, {
  providers: [
    ...getStandardSneatProviders(trackusAppEnvironmentConfig),
    // Bind the trackus contract token (TRACKUS_SERVICE) to its concrete
    // implementation. The app is the composition root and may wire -internal.
    ...provideTrackusInternal(),
    // 'trackus' is not yet a member of @sneat/core's SneatApp union (the
    // published platform predates this niche app). Cast locally until 'trackus'
    // is added to SneatApp the next time the platform is touched — this
    // extraction must not modify platform packages.
    provideAppInfo({ appId: 'trackus' as SneatApp, appTitle: 'Trackus.app' }),
    provideRouter([...appRoutes, ...authRoutes]),
    provideRolesByType(undefined),
  ],
}).catch((err) => console.error(err));

registerIonicons();
