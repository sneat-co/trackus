import { trackusSpaceRoutes } from './trackus-space.routing';

describe('trackusSpaceRoutes', () => {
  it('exposes the trackers overview route', () => {
    expect(trackusSpaceRoutes.some((r) => r.path === 'trackers')).toBe(true);
  });

  it('exposes the new-tracker and tracker detail routes', () => {
    expect(
      trackusSpaceRoutes.some((r) => r.path === 'trackers/new-tracker'),
    ).toBe(true);
    expect(
      trackusSpaceRoutes.some((r) => r.path === 'trackers/:trackerID'),
    ).toBe(true);
  });

  it('lazy-loads every route via loadComponent', () => {
    for (const route of trackusSpaceRoutes) {
      expect(typeof route.loadComponent).toBe('function');
    }
  });
});
