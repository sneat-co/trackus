import {
  ChangeDetectionStrategy,
  Component,
  signal,
  viewChild,
  AfterViewInit,
  inject,
  input,
} from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonText,
} from '@ionic/angular';
import { SneatAuthStateService } from '@sneat/auth-core';
import { ClassName, SneatBaseComponent } from '@sneat/ui';
import { distinctUntilChanged, map } from 'rxjs';
import {
  IAddTrackerPointRequest,
  ITracker,
  TRACKUS_API_SERVICE,
} from '@sneat/extension-trackus-contract';

@Component({
  selector: 'trackus-tracker-form',
  templateUrl: './tracker-form.component.html',
  imports: [
    IonCard,
    IonItem,
    IonLabel,
    IonText,
    IonInput,
    IonButtons,
    IonButton,
    IonIcon,
  ],
  providers: [
    {
      provide: ClassName,
      useValue: 'TrackerFormComponent',
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackerFormComponent
  extends SneatBaseComponent
  implements AfterViewInit
{
  public readonly $tracker = input.required<ITracker | undefined>();
  // private readonly $trackerID = computed(() => this.$tracker()?.id);

  private trackBy: 'contact' | 'space' = 'contact';
  protected $trackByID = signal<string>('');
  readonly numberInput = viewChild<IonInput>('numberInput');

  protected readonly $isSubmitting = signal<boolean>(false);

  // The typed value, as a signal: the template reads it to enable "Add
  // entry", which a plain read of the input's value would never re-render
  // under zoneless OnPush change detection.
  protected readonly $value = signal<string>('');

  protected onValueInput(event: Event): void {
    const value = (event as CustomEvent<{ value?: string | null }>).detail
      ?.value;
    this.$value.set(value ?? '');
  }

  private readonly trackusApiService = inject(TRACKUS_API_SERVICE);

  public constructor() {
    super();
    const userService = inject(SneatAuthStateService);

    userService.authState
      .pipe(
        this.takeUntilDestroyed(),
        map((authState) => authState.user?.uid),
        distinctUntilChanged(),
      )
      .subscribe((uid) => {
        if (uid) {
          this.$trackByID.set(uid);
        }
      });
  }

  public ngAfterViewInit(): void {
    this.setFocusToInput(this.numberInput());
  }

  protected addTrackerRecord(): void {
    if (this.$isSubmitting()) {
      return; // one request at a time: Enter pressed twice adds one entry
    }
    const tracker = this.$tracker();
    const numberInput = this.numberInput();
    let value: unknown = this.$value();
    if (!tracker || value === '') {
      return;
    }
    if (
      tracker?.dbo?.valueType === 'int' ||
      tracker?.dbo?.valueType === 'float'
    ) {
      value = Number(value);
    }
    const request: IAddTrackerPointRequest = {
      spaceID: tracker.space.id,
      trackerID: tracker.id,
      trackByKind: this.trackBy,
      trackByID: this.$trackByID(),
      i: Number(value),
    };
    this.$isSubmitting.set(true);
    this.trackusApiService
      .addTrackerPoint(request)
      .pipe(this.takeUntilDestroyed())
      .subscribe({
        next: () => {
          this.$isSubmitting.set(false);
          this.$value.set('');
          if (numberInput) {
            numberInput.value = '';
            this.setFocusToInput(numberInput);
          }
        },
        error: (err) => {
          this.$isSubmitting.set(false);
          this.errorLogger.logError(err, 'Failed to add tracker record');
        },
      });
  }
}
