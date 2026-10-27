import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorLogger } from '@sneat/core';
import { SpaceNavService, SpaceServiceModule } from '@sneat/space-services';
import { TRACKUS_API_SERVICE } from '@sneat/extension-trackus-contract';
import { spacePageTestProviders } from '../../../testing/test-providers';
import { NewTrackerPageComponent } from './new-tracker-page.component';

describe('NewTrackerPageComponent', () => {
  let fixture: ReturnType<typeof TestBed.createComponent<NewTrackerPageComponent>> | undefined;

  afterEach(() => {
    try {
      vi.runOnlyPendingTimers();
      fixture?.destroy();
      TestBed.resetTestingModule();
    } finally {
      vi.useRealTimers();
      fixture = undefined;
    }
  });

  it('declares the SpaceService provider module required at route activation', () => {
    vi.useFakeTimers();
    const dependencies = (
      NewTrackerPageComponent as unknown as {
        ɵcmp: { dependencies: unknown[] };
      }
    ).ɵcmp.dependencies;

    expect(dependencies).toContain(SpaceServiceModule);
  });

  // Regression test for the `$defaultBackUrl + '/trackers'` signal-concat bug:
  // `$defaultBackUrl` is a computed Signal, so an un-called reference
  // stringifies the function itself instead of its current value. TypeScript
  // allows `Signal<string> + string` (functions coerce via toString), so
  // strictTemplates never caught it — only a rendered assertion does.
  it('renders a real back-button URL, not the stringified signal function', () => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [NewTrackerPageComponent],
      providers: [
        ...spacePageTestProviders(),
        { provide: TRACKUS_API_SERVICE, useValue: { createTracker: () => undefined } },
        { provide: SpaceNavService, useValue: { navigateForwardToSpacePage: () => Promise.resolve(true) } },
        { provide: ErrorLogger, useValue: { logError: () => undefined, logErrorHandler: () => () => undefined } },
      ],
    });

    fixture = TestBed.createComponent(NewTrackerPageComponent);
    // ngOnInit (triggered by the first detectChanges) subscribes to the route
    // and resets $spaceRef from the (empty, in this test) route state — so the
    // manual space must be set only after that first tick, then re-rendered.
    fixture.detectChanges();
    (
      fixture.componentInstance as unknown as {
        $spaceRef: { set(v: unknown): void };
      }
    ).$spaceRef.set({ id: 's1', type: 'family' });
    fixture.detectChanges();

    const backButton = fixture.nativeElement.querySelector('ion-back-button');
    expect(backButton).toBeTruthy();
    expect((backButton as { defaultHref?: string }).defaultHref).toBe(
      '/space/family/s1/trackers',
    );
  });
});
