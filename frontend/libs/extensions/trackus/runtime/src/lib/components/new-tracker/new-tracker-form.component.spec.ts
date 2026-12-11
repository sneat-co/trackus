import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { of, Subject, throwError } from 'rxjs';
import { ErrorLogger } from '@sneat/core';
import { ISpaceContext } from '@sneat/space-models';
import { SpaceNavService } from '@sneat/space-services';
import { TRACKUS_API_SERVICE } from '@sneat/extension-trackus-contract';
import { NewTrackerFormComponent } from './new-tracker-form.component';

// Exposes the protected members exercised below without resorting to `any`.
type TestableComponent = {
  titleFormControl: { setValue(v: string): void };
  onValueTypeChange(value: string): void;
  onNumberTypeChange(value: string): void;
  onTrackByChange(trackBy: string, event: CustomEvent): void;
  numberTypes: readonly { id: string }[];
  submit(): void;
  $submitDisabled(): boolean;
};

describe('NewTrackerFormComponent', () => {
  const space = { id: 's1' } as ISpaceContext;

  const setup = (createTracker: ReturnType<typeof vi.fn>) => {
    const navigate = vi.fn<
      (space: unknown, page: string, opts?: unknown) => Promise<boolean>
    >(() => Promise.resolve(true));
    const logError = vi.fn();
    const logErrorHandler = vi.fn(() => vi.fn());

    TestBed.configureTestingModule({
      imports: [NewTrackerFormComponent],
      providers: [
        { provide: TRACKUS_API_SERVICE, useValue: { createTracker } },
        {
          provide: SpaceNavService,
          useValue: { navigateForwardToSpacePage: navigate },
        },
        { provide: ErrorLogger, useValue: { logError, logErrorHandler } },
      ],
    });

    const fixture = TestBed.createComponent(NewTrackerFormComponent);
    fixture.componentRef.setInput('space', space);
    fixture.componentRef.setInput('category', 'fitness');
    const component = fixture.componentInstance as unknown as TestableComponent;
    component.titleFormControl.setValue('My tracker');
    component.onValueTypeChange('float');

    return { component, navigate, logError, logErrorHandler };
  };

  it('redirects to the new tracker page (replaceUrl) on successful create', () => {
    const createTracker = vi.fn().mockReturnValue(of({ trackerID: 'trk1' }));
    const { component, navigate } = setup(createTracker);

    component.submit();

    expect(createTracker).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledOnce();
    expect(navigate.mock.calls[0][0]).toBe(space);
    expect(navigate.mock.calls[0][1]).toBe('trackers/trk1');
    expect(navigate.mock.calls[0][2]).toMatchObject({ replaceUrl: true });
  });

  it('submits the canonical lowercase summable UI option', () => {
    const createTracker = vi.fn().mockReturnValue(of({ trackerID: 'trk1' }));
    const { component } = setup(createTracker);
    const option = component.numberTypes.find((item) => item.id === 'summable');
    expect(option).toBeDefined();
    if (!option) throw new Error('Missing summable option');
    component.onNumberTypeChange(option.id);
    component.submit();
    expect(createTracker.mock.calls[0][0]).toMatchObject({
      numberKind: 'summable',
    });
  });

  it('tracks by contact unless changed: the tracker page records for my contact', () => {
    const createTracker = vi.fn().mockReturnValue(of({ trackerID: 'trk1' }));
    const { component } = setup(createTracker);
    component.submit();
    expect(createTracker.mock.calls[0][0]).toMatchObject({
      trackBy: ['contact'],
    });
  });

  it('cannot create a tracker that tracks by nothing (the API refuses it)', () => {
    const createTracker = vi.fn().mockReturnValue(of({ trackerID: 'trk1' }));
    const { component } = setup(createTracker);
    component.onNumberTypeChange('summable');
    expect(component.$submitDisabled()).toBe(false);
    const unticked = { target: { checked: false } } as unknown as CustomEvent;
    component.onTrackByChange('contact', unticked);
    expect(component.$submitDisabled()).toBe(true);
    component.onTrackByChange('asset', {
      target: { checked: true },
    } as unknown as CustomEvent);
    expect(component.$submitDisabled()).toBe(false);
  });

  it('logs the error and does not navigate when create fails', () => {
    const createTracker = vi
      .fn()
      .mockReturnValue(throwError(() => new Error('boom')));
    const { component, navigate, logError } = setup(createTracker);

    component.submit();

    expect(logError).toHaveBeenCalledOnce();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('sends one create while a request is in flight, and re-enables on error', () => {
    const response = new Subject<{ trackerID: string }>();
    const createTracker = vi
      .fn()
      .mockReturnValueOnce(response)
      .mockReturnValueOnce(new Subject<{ trackerID: string }>());
    const { component, navigate } = setup(createTracker);
    component.onNumberTypeChange('summable');
    expect(component.$submitDisabled()).toBe(false);

    component.submit();
    expect(component.$submitDisabled()).toBe(true);
    component.submit(); // a double tap
    expect(createTracker).toHaveBeenCalledOnce();

    response.error(new Error('boom'));
    expect(component.$submitDisabled()).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
    component.submit();
    expect(createTracker).toHaveBeenCalledTimes(2);
    // The retry is in flight again: still one request at a time.
    expect(component.$submitDisabled()).toBe(true);
  });
});
