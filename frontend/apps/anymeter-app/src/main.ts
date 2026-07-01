// Main entry point for trackus.app
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {
  getStandardSneatProviders,
  provideAppInfo,
  provideRolesByType,
} from '@sneat/app';
import { authRoutes } from '@sneat/auth-ui';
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
    provideAppInfo({ appId: 'trackus', appTitle: 'AnyMeter.app' }),
    provideRouter([...appRoutes, ...authRoutes]),
    provideRolesByType(undefined),
  ],
}).catch((err) => console.error(err));

registerIonicons();
