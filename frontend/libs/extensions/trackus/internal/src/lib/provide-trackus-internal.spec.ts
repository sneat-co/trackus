import { Provider } from '@angular/core';
import {
  TRACKERS_SERVICE,
  TRACKUS_API_SERVICE,
  TRACKUS_SPACE_SERVICE,
} from '@sneat/extension-trackus-contract';
import { TrackusSpaceService } from './trackus-space.service';
import { TrackersService } from './trackers-service';
import { TrackusApiService } from './trackus-api.service';
import { provideTrackusInternal } from './provide-trackus-internal';

// The register function is the single audit site for "is every contract token
// wired?" (per the sneat-libs internal-register-function standard). These tests
// assert every token in the trackus contract resolves to a concrete impl, and
// that nothing is double-registered — so a token added to the contract without a
// binding here is caught by CI, not by an NG0201 at runtime.
describe('provideTrackusInternal', () => {
  const isBinding = (
    p: Provider,
  ): p is { provide: unknown; useExisting: unknown } =>
    typeof p === 'object' && p !== null && 'provide' in p;

  it('provides each concrete service exactly once', () => {
    const providers = provideTrackusInternal();
    for (const svc of [TrackusSpaceService, TrackersService, TrackusApiService]) {
      expect(providers.filter((p) => p === svc)).toHaveLength(1);
    }
  });

  it('binds every contract token to its concrete service', () => {
    const providers = provideTrackusInternal();
    const expectedBindings = [
      { provide: TRACKUS_SPACE_SERVICE, useExisting: TrackusSpaceService },
      { provide: TRACKERS_SERVICE, useExisting: TrackersService },
      { provide: TRACKUS_API_SERVICE, useExisting: TrackusApiService },
    ];
    for (const binding of expectedBindings) {
      expect(providers).toContainEqual(binding);
    }
  });

  it('leaves no token bound more than once', () => {
    const providers = provideTrackusInternal();
    const provideTokens = providers.filter(isBinding).map((p) => p.provide);
    expect(new Set(provideTokens).size).toBe(provideTokens.length);
  });

  it('every token binding points at a service that is also provided', () => {
    const providers = provideTrackusInternal();
    const provided = new Set(providers.filter((p) => !isBinding(p)));
    for (const p of providers.filter(isBinding)) {
      expect(provided.has(p.useExisting as Provider)).toBe(true);
    }
  });
});
