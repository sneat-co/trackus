import { Component, input, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { SpaceServiceModule } from '@sneat/space-services';
import { ITracker } from '@sneat/extension-trackus-contract';
import { spacePageTestProviders } from '../../../testing/test-providers';
import { TrackerPageComponent } from './tracker-page.component';

// Stand-ins for the real tracker subtree (TrackerComponent /
// TrackerProviderComponent), which pull TRACKERS_SERVICE and further child
// components unrelated to this test — the header/back-button region.
@Component({ selector: 'trackus-tracker-provider', template: '' })
class StubTrackerProviderComponent {
  public readonly $spaceID = input<string | undefined>();
  public readonly $trackerID = input<string | undefined>();
  public readonly trackerChange = output<ITracker>();
}

@Component({ selector: 'trackus-tracker', template: '' })
class StubTrackerComponent {
  public readonly $tracker = input<ITracker | undefined>();
}

describe('TrackerPageComponent', () => {
  let fixture:
    | ReturnType<typeof TestBed.createComponent<TrackerPageComponent>>
    | undefined;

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

  // Regression test for the `$defaultBackUrl + '/trackers'` signal-concat bug
  // (see new-tracker-page.component.spec.ts for the full explanation).
  it('renders a real back-button URL, not the stringified signal function', () => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [TrackerPageComponent],
      providers: [...spacePageTestProviders()],
    });
    TestBed.overrideComponent(TrackerPageComponent, {
      set: {
        imports: [
          StubTrackerProviderComponent,
          StubTrackerComponent,
          IonHeader,
          IonToolbar,
          IonButtons,
          IonBackButton,
          IonTitle,
          IonMenuButton,
          IonContent,
          SpaceServiceModule,
        ],
      },
    });

    fixture = TestBed.createComponent(TrackerPageComponent);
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
