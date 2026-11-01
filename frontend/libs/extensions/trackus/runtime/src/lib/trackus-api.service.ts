import { Injectable, inject } from '@angular/core';
import { SneatApiService } from '@sneat/api';
import { map, Observable } from 'rxjs';
import {
  IAddTrackerPointRequest,
  IAddTrackerPointResponse,
  ICreateTrackerRequest,
  ICreateTrackerResponse,
  IDeleteTrackerPointsRequest,
  ITrackerRequest,
  ITrackusApiService,
} from '@sneat/extension-trackus-contract';

@Injectable()
export class TrackusApiService implements ITrackusApiService {
  private readonly sneatApiService = inject(SneatApiService);

  public addTracker(
    request: ICreateTrackerRequest,
  ): Observable<ICreateTrackerResponse> {
    return this.sneatApiService.post('trackus/add_tracker', request);
  }

  public createTracker(
    request: ICreateTrackerRequest,
  ): Observable<ICreateTrackerResponse> {
    const normalizedRequest: ICreateTrackerRequest = {
      ...request,
      valueType: request.valueType === 'bool' ? 'boolean' : request.valueType,
      ...(request.numberKind === 'cumulative'
        ? { numberKind: 'summable' }
        : {}),
    };
    return this.sneatApiService.post(
      'trackus/create_tracker',
      normalizedRequest,
    );
  }

  public archiveTracker(request: ITrackerRequest): Observable<void> {
    return this.sneatApiService.post('trackus/archive_tracker', request);
  }

  public addTrackerPoint(
    request: IAddTrackerPointRequest,
  ): Observable<IAddTrackerPointResponse> {
    return this.sneatApiService
      .post<unknown>('trackus/add_tracker_point', request)
      .pipe(
        map((response) => {
          const normalized = normalizePointResponse(response);
          // The Go facade retains every nonempty caller-supplied entryID.
          if (request.entryID && normalized.entryID !== request.entryID) {
            throw new Error(
              'Tracker point response identifier does not match request',
            );
          }
          return normalized;
        }),
      );
  }

  public deleteTrackerPoints(
    request: IDeleteTrackerPointsRequest,
  ): Observable<void> {
    return this.sneatApiService.post('trackus/delete_tracker_points', request);
  }
}

/** The Go wire response uses ID; existing frontend consumers expect entryID. */
function normalizePointResponse(response: unknown): IAddTrackerPointResponse {
  if (
    typeof response !== 'object' ||
    response === null ||
    Array.isArray(response)
  ) {
    throw new Error('Invalid tracker point response');
  }
  const record = response as Record<string, unknown>;
  const hasID = Object.prototype.hasOwnProperty.call(record, 'ID');
  const hasEntryID = Object.prototype.hasOwnProperty.call(record, 'entryID');
  const validID = (value: unknown): value is string =>
    typeof value === 'string' &&
    value.length > 0 &&
    !/^\p{White_Space}|\p{White_Space}$/u.test(value) &&
    !/\p{Cc}/u.test(value) &&
    new TextEncoder().encode(value).length <= 200;
  if (
    (!hasID && !hasEntryID) ||
    (hasID && !validID(record['ID'])) ||
    (hasEntryID && !validID(record['entryID'])) ||
    (hasID && hasEntryID && record['ID'] !== record['entryID'])
  ) {
    throw new Error('Invalid tracker point response identifier');
  }
  return { entryID: (hasEntryID ? record['entryID'] : record['ID']) as string };
}
