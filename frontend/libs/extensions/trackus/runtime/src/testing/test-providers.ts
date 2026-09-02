import { EnvironmentProviders, Provider } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appEnvironmentConfig, getStandardSneatProviders } from '@sneat/app';
import { APP_INFO } from '@sneat/core';
import { SneatUserService } from '@sneat/auth-core';
import { SpaceService } from '@sneat/space-services';
import { BehaviorSubject, NEVER } from 'rxjs';

// Shared TestBed providers for trackus pages that extend SpaceBaseComponent /
// SpacePageBaseComponent (or otherwise pull the standard Sneat DI chain).
// Ported from assetus's identically-named helper: the standard providers + a
// router + a stub user service so every injected dependency resolves without
// hitting Firebase.

const testEnvironmentConfig = appEnvironmentConfig({
  production: false,
  agents: {},
  firebaseConfig: {
    projectId: 'test',
    appId: 'test',
    apiKey: 'test',
    messagingSenderId: 'test',
  },
  signInMethod: 'redirect',
});

const userState$ = new BehaviorSubject<unknown>({
  status: 'authenticated',
  user: { uid: 'u1', isAnonymous: false, emailVerified: true, providerData: [] },
  record: { title: 'Test User', spaces: {} },
});

export function spacePageTestProviders(): (Provider | EnvironmentProviders)[] {
  return [
    ...getStandardSneatProviders(testEnvironmentConfig),
    provideRouter([]),
    {
      provide: APP_INFO,
      useValue: { appId: 'sneat', appTitle: 'Trackus' },
    },
    {
      provide: SneatUserService,
      useValue: { userState: userState$, currentUserID: 'u1' },
    },
    // SpaceService pulls a Firestore/Auth chain that is irrelevant to a static
    // page render; a stub whose watchSpace never emits keeps the page inert.
    {
      provide: SpaceService,
      useValue: { watchSpace: () => NEVER, onSpaceUpdated: () => undefined },
    },
  ];
}
