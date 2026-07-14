import { SpaceServiceModule } from '@sneat/space-services';
import { NewTrackerPageComponent } from './new-tracker-page.component';

describe('NewTrackerPageComponent', () => {
  it('declares the SpaceService provider module required at route activation', () => {
    const dependencies = (
      NewTrackerPageComponent as unknown as {
        ɵcmp: { dependencies: unknown[] };
      }
    ).ɵcmp.dependencies;

    expect(dependencies).toContain(SpaceServiceModule);
  });
});
