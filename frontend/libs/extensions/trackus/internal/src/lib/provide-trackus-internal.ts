import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import { TrackusSpaceServiceModule } from './trackus-space.service';
import { TrackersServiceModule } from './trackers-service';
import { TrackusApiServiceModule } from './trackus-api.service';

export function provideTrackusInternal(): EnvironmentProviders {
  return importProvidersFrom(
    TrackusSpaceServiceModule,
    TrackersServiceModule,
    TrackusApiServiceModule,
  );
}
