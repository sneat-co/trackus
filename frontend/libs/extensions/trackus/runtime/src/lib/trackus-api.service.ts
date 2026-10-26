import { Injectable, inject } from '@angular/core';
import { SneatApiService } from '@sneat/api';
import { Observable } from 'rxjs';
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
    return this.sneatApiService.post<ICreateTrackerResponse>(
      'trackus/add_tracker',
      request,
    );
  }

  public createTracker(
    request: ICreateTrackerRequest,
  ): Observable<ICreateTrackerResponse> {
    return this.sneatApiService.post<ICreateTrackerResponse>(
      'trackus/create_tracker',
      request,
    );
  }

  public archiveTracker(request: ITrackerRequest): Observable<void> {
    return this.sneatApiService.post<void>('trackus/archive_tracker', request);
  }

  public addTrackerPoint(
    request: IAddTrackerPointRequest,
  ): Observable<IAddTrackerPointResponse> {
    return this.sneatApiService.post<IAddTrackerPointResponse>(
      'trackus/add_tracker_point',
      request,
    );
  }

  public deleteTrackerPoints(
    request: IDeleteTrackerPointsRequest,
  ): Observable<void> {
    return this.sneatApiService.post<void>(
      'trackus/delete_tracker_points',
      request,
    );
  }
}
