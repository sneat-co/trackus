import { Injector, runInInjectionContext } from '@angular/core';
import { SneatApiService } from '@sneat/api';
import type {
  IAddTrackerPointRequest,
  ICreateTrackerRequest,
} from '@sneat/extension-trackus-contract';
import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { TrackusApiService } from './trackus-api.service';

vi.mock('@sneat/api', () => ({ SneatApiService: class SneatApiService {} }));

function setup(response: unknown = { ID: 'point-1' }) {
  const post = vi.fn().mockReturnValue(of(response));
  const injector = Injector.create({
    providers: [{ provide: SneatApiService, useValue: { post } }],
  });
  const service = runInInjectionContext(
    injector,
    () => new TrackusApiService(),
  );
  return { service, post };
}

const point: IAddTrackerPointRequest = Object.freeze({
  spaceID: 'space-1',
  trackerID: '_push_ups',
  trackByKind: 'contact',
  trackByID: 'contact-1',
  entryID: 'point-1',
  ts: '2026-11-01T08:30:00Z',
  i: 20,
  n: 'Morning',
});

describe('TrackusApiService', () => {
  it.each([
    { i: 20 },
    { f: 72.5 },
    { b: false },
    { s: 'B1' },
    { m: 100 },
    { I: [10, 20] },
    { F: [1.5, 2.5] },
  ])(
    'passes stable identity, event time and typed values unchanged: %j',
    async (value) => {
      const request = Object.freeze({ ...point, ...value });
      const { service, post } = setup();
      await firstValueFrom(service.addTrackerPoint(request));
      expect(post).toHaveBeenCalledExactlyOnceWith(
        'trackus/add_tracker_point',
        request,
      );
      expect(post.mock.calls[0][1]).toBe(request);
      expect(request).toEqual({ ...point, ...value });
    },
  );

  it.each([
    { ID: 'point-1' },
    { entryID: 'point-1' },
    { ID: 'point-1', entryID: 'point-1' },
  ])('normalizes actual and legacy response IDs: %j', async (response) => {
    const { service } = setup(response);
    expect(await firstValueFrom(service.addTrackerPoint(point))).toEqual({
      entryID: 'point-1',
    });
  });

  it.each([
    null,
    [],
    'point-1',
    {},
    { ID: '' },
    { ID: '  ' },
    { ID: 1 },
    { entryID: null },
    { entryID: '' },
    { ID: 'point-1', entryID: 'other' },
    { ID: 'point-1', entryID: undefined },
    { ID: false, entryID: 'point-1' },
    { ID: ' point-1' },
    { ID: 'point-1 ' },
    { ID: 'point\u0000one' },
    { ID: 'x'.repeat(201) },
    { ID: 'é'.repeat(101) },
  ])(
    'rejects malformed or conflicting response IDs instead of manufacturing success: %j',
    async (response) => {
      const { service } = setup(response);
      await expect(
        firstValueFrom(service.addTrackerPoint(point)),
      ).rejects.toThrow('Invalid tracker point response');
      expect(point.entryID).toBe('point-1');
    },
  );

  it('rejects a different acknowledged ID for a caller-supplied stable point ID', async () => {
    const { service } = setup({ ID: 'other-point' });
    await expect(
      firstValueFrom(service.addTrackerPoint(point)),
    ).rejects.toThrow('does not match request');
    expect(point.entryID).toBe('point-1');
  });

  it('accepts a generated ID for legacy requests without a stable point ID', async () => {
    const legacy = { ...point, entryID: undefined };
    const { service } = setup({ ID: 'generated-point' });
    expect(await firstValueFrom(service.addTrackerPoint(legacy))).toEqual({
      entryID: 'generated-point',
    });
  });

  it('normalizes copied legacy create values without mutating a frozen draft', async () => {
    const request = Object.freeze<ICreateTrackerRequest>({
      spaceID: 'space-1',
      title: 'My tracker',
      categories: ['fitness'],
      trackBy: ['contact'],
      valueType: 'bool',
      numberKind: 'cumulative',
      emoji: '✨',
    });
    const { service, post } = setup({ trackerID: 'tracker-1' });
    await firstValueFrom(service.createTracker(request));
    expect(post).toHaveBeenCalledExactlyOnceWith('trackus/create_tracker', {
      ...request,
      valueType: 'boolean',
      numberKind: 'summable',
    });
    expect(post.mock.calls[0][1]).not.toBe(request);
    expect(request.valueType).toBe('bool');
    expect(request.numberKind).toBe('cumulative');
  });

  it.each(['summable', 'absolute', undefined] as const)(
    'preserves canonical create fields: %s',
    async (numberKind) => {
      const request: ICreateTrackerRequest = {
        spaceID: 'space-1',
        title: 'My tracker',
        categories: ['fitness'],
        trackBy: ['contact'],
        valueType: 'boolean',
        ...(numberKind ? { numberKind } : {}),
      };
      const { service, post } = setup({ trackerID: 'tracker-1' });
      await firstValueFrom(service.createTracker(request));
      expect(post).toHaveBeenCalledExactlyOnceWith(
        'trackus/create_tracker',
        request,
      );
    },
  );

  it('retains exact deletion selectors for existing commands', async () => {
    const request = {
      spaceID: 'space-1',
      trackerID: '_push_ups',
      entityRef: 'contact:contact-1',
      pointIDs: ['point-1'],
    };
    const { service, post } = setup(undefined);
    await firstValueFrom(service.deleteTrackerPoints(request));
    expect(post).toHaveBeenCalledExactlyOnceWith(
      'trackus/delete_tracker_points',
      request,
    );
  });
});
