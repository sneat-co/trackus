import {
  getStandardTrackerTitle,
  isStandardTracker,
  standardTrackers,
} from './i-tracker-dbo';

describe('standardTrackers', () => {
  it('defines at least one standard tracker', () => {
    expect(standardTrackers.length).toBeGreaterThan(0);
  });

  it('every standard tracker has an id and a brief', () => {
    for (const tracker of standardTrackers) {
      expect(typeof tracker.id).toBe('string');
      expect(tracker.brief).toBeTruthy();
    }
  });

  it('recognises a standard tracker id via isStandardTracker', () => {
    const id = standardTrackers[0].id;
    expect(isStandardTracker(id)).toBe(true);
    expect(isStandardTracker('definitely-not-a-standard-tracker')).toBe(false);
  });

  it('returns a non-empty title for a standard tracker', () => {
    const id = standardTrackers[0].id;
    expect(getStandardTrackerTitle(id)).toBeTruthy();
  });
});
