// Main entry point for trackus.app
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {
  getStandardSneatProviders,
  provideAppInfo,
  provideRolesByType,
} from '@sneat/app';
import { authRoutes } from '@sneat/auth-ui';
import { provideContactus } from '@sneat/extension-contactus';
import { provideTrackus } from '@sneat/extension-trackus';
import { App } from './app/app';
import { appRoutes } from './app/app.routes';
import { trackusAppEnvironmentConfig } from './environments/environment';
import { registerIonicons } from './register-ionicons';

bootstrapApplication(App, {
  providers: [
    ...getStandardSneatProviders(trackusAppEnvironmentConfig),
    ...provideContactus(),
    ...provideTrackus(),
    provideAppInfo({ appId: 'trackus', appTitle: 'AnyMeter.app' }),
    provideRouter([...appRoutes, ...authRoutes]),
    provideRolesByType(undefined),
  ],
}).catch((err) => console.error(err));

registerIonicons();
