import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { NEVER, Subject } from 'rxjs';
import { SneatAuthStateService } from '@sneat/auth-core';
import { ErrorLogger } from '@sneat/core';
import { TRACKUS_API_SERVICE } from '@sneat/extension-trackus-contract';
import { TrackerFormComponent } from './tracker-form.component';

type TestableForm = {
  onValueInput(event: Event): void;
  addTrackerRecord(): void;
};

const tracker = {
  id: 't1',
  space: { id: 's1' },
  brief: { title: 'Push-ups' },
  dbo: { valueType: 'int' },
};

describe('TrackerFormComponent (zoneless)', () => {
  const setup = (addTrackerPoint: ReturnType<typeof vi.fn>) => {
    TestBed.configureTestingModule({
      imports: [TrackerFormComponent],
      providers: [
        provideZonelessChangeDetection(),
        { provide: TRACKUS_API_SERVICE, useValue: { addTrackerPoint } },
        { provide: SneatAuthStateService, useValue: { authState: NEVER } },
        {
          provide: ErrorLogger,
          useValue: { logError: vi.fn(), logErrorHandler: () => vi.fn() },
        },
      ],
    });
    const fixture = TestBed.createComponent(TrackerFormComponent);
    fixture.componentRef.setInput('$tracker', tracker);
    fixture.detectChanges();
    const component = fixture.componentInstance as unknown as TestableForm;
    const button = () =>
      (fixture.nativeElement as HTMLElement).querySelector(
        'ion-button',
      ) as HTMLElement & { disabled?: boolean };
    const typed = (value: string) =>
      component.onValueInput(
        new CustomEvent('ionInput', { detail: { value } }),
      );
    return { fixture, component, button, typed };
  };

  it('enables "Add entry" as soon as a value is typed, without a manual tick', async () => {
    const { fixture, button, typed } = setup(vi.fn(() => NEVER));
    expect(button().disabled).toBe(true);
    typed('12');
    await fixture.whenStable(); // the zoneless scheduler re-renders
    expect(button().disabled).toBe(false);
  });

  it('adds one entry while a request is in flight (Enter pressed twice)', async () => {
    const response = new Subject<void>();
    const addTrackerPoint = vi.fn(() => response);
    const { fixture, component, button, typed } = setup(addTrackerPoint);
    typed('12');
    component.addTrackerRecord();
    component.addTrackerRecord();
    expect(addTrackerPoint).toHaveBeenCalledOnce();
    expect(addTrackerPoint.mock.calls[0]).toEqual([
      expect.objectContaining({ trackerID: 't1', i: 12 }),
    ]);

    response.next();
    await fixture.whenStable();
    // Cleared for the next entry, so the button is disabled again.
    expect(button().disabled).toBe(true);
  });
});
