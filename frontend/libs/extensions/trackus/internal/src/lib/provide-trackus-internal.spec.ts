import {
  TRACKERS_SERVICE,
  TRACKUS_API_SERVICE,
  TRACKUS_SPACE_SERVICE,
} from '@sneat/extension-trackus-contract';
import { TrackusSpaceService } from './trackus-space.service';
import { TrackersService } from './trackers-service';
import { TrackusApiService } from './trackus-api.service';
import { provideTrackusInternal } from './provide-trackus-internal';

describe('provideTrackusInternal', () => {
  it('provides the concrete services and binds them to their tokens', () => {
    const providers = provideTrackusInternal();
    expect(providers).toContain(TrackusSpaceService);
    expect(providers).toContain(TrackersService);
    expect(providers).toContain(TrackusApiService);
    expect(providers).toContainEqual({
      provide: TRACKUS_SPACE_SERVICE,
      useExisting: TrackusSpaceService,
    });
    expect(providers).toContainEqual({
      provide: TRACKERS_SERVICE,
      useExisting: TrackersService,
    });
    expect(providers).toContainEqual({
      provide: TRACKUS_API_SERVICE,
      useExisting: TrackusApiService,
    });
  });
});
