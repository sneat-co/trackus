import { Provider } from '@angular/core';
import {
  TRACKERS_SERVICE,
  TRACKUS_API_SERVICE,
  TRACKUS_SPACE_SERVICE,
} from '@sneat/extension-trackus-contract';
import { TrackusSpaceService } from './trackus-space.service';
import { TrackersService } from './trackers-service';
import { TrackusApiService } from './trackus-api.service';

// Registers the concrete trackus services and binds them to the contract tokens
// so consumers (pages/components) depend only on the contract. Wired in at app
// bootstrap — consumers do not import this factory directly.
export function provideTrackusInternal(): Provider[] {
  return [
    TrackusSpaceService,
    { provide: TRACKUS_SPACE_SERVICE, useExisting: TrackusSpaceService },
    TrackersService,
    { provide: TRACKERS_SERVICE, useExisting: TrackersService },
    TrackusApiService,
    { provide: TRACKUS_API_SERVICE, useExisting: TrackusApiService },
  ];
}
