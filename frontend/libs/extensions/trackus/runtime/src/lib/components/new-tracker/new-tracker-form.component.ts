import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  DestroyRef,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonButton,
  IonCheckbox,
  IonInput,
  IonItem,
  IonItemDivider,
  IonLabel,
} from '@ionic/angular';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ISelectItem, SelectFromListComponent } from '@sneat/ui';
import { ErrorLogger } from '@sneat/core';
import { ISpaceContext } from '@sneat/space-models';
import { SpaceNavService } from '@sneat/space-services';
import {
  ICreateTrackerRequest,
  NumberKind,
  TrackBy,
  TrackerValueType,
  TRACKUS_API_SERVICE,
} from '@sneat/extension-trackus-contract';

@Component({
  selector: 'trackus-new-tracker-form',
  templateUrl: './new-tracker-form.component.html',
  imports: [
    IonLabel,
    IonItem,
    IonInput,
    SelectFromListComponent,
    ReactiveFormsModule,
    IonItemDivider,
    IonButton,
    IonCheckbox,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewTrackerFormComponent {
  public readonly space = input.required<ISpaceContext>();
  public readonly category = input.required<string>();
  protected readonly $category = signal<string | undefined>(undefined);
  protected readonly $categoryState = computed(() => {
    const category = this.$category();
    return category === undefined ? this.category() : category;
  });
  protected readonly $valueType = signal<TrackerValueType | ''>('');
  protected readonly $askNumberKind = computed<boolean>(() => {
    const valueType = this.$valueType();
    return (
      valueType === 'int' || valueType === 'float' || valueType === 'money'
    );
  });
  protected readonly $numberKind = signal<NumberKind | ''>('');

  // One create request at a time: a double tap must not create two trackers.
  protected readonly $isSubmitting = signal(false);

  protected readonly $submitDisabled = computed<boolean>(() => {
    return (
      this.$isSubmitting() ||
      !this.$valueType() ||
      !this.$categoryState() ||
      (this.$askNumberKind() && !this.$numberKind()) ||
      !this.$trackBy().length
    );
  });

  protected readonly $showTrackBy = computed<boolean>(() => {
    return (
      (this.$valueType() && !this.$askNumberKind()) || !!this.$numberKind()
    );
  });

  // Starts as Contact: the tracker page records entries for the member's own
  // contact ("Record for: myself"), and the backend refuses an entry whose
  // kind is not one of the tracker's trackBy. An empty trackBy is refused at
  // create (400), so a tracker always tracks by at least one kind.
  protected readonly $trackBy = signal<TrackBy[]>(['contact']);

  protected readonly titleFormControl = new FormControl(
    '',
    Validators.required,
  );

  private readonly $title = signal<string>('');

  protected readonly form = new FormGroup([this.titleFormControl]);

  private readonly errorLogger = inject(ErrorLogger);
  private readonly trackusApiService = inject(TRACKUS_API_SERVICE);
  private readonly spaceNavService = inject(SpaceNavService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly trackByOptions: readonly ISelectItem[] = [
    {
      id: 'contact',
      title: 'Contact',
    },
    {
      id: 'asset',
      title: 'Asset',
    },
  ];

  protected readonly typeOptions: readonly ISelectItem[] = [
    {
      id: 'int',
      title: 'Integer number',
    },
    {
      id: 'float',
      title: 'Float number',
    },
    {
      id: 'money',
      title: 'Money',
    },
  ];

  protected readonly numberTypes: readonly ISelectItem[] = [
    {
      id: 'absolute',
      title: 'Absolute current value',
      description1:
        'Records absolute current values that is not summed up over time',
      description2: '(e.g., mileage, odometer readings, etc.)',
    },
    {
      id: 'summable',
      title: 'Summable value',
      description1: 'Records values that can be summed over time',
      description2: '(e.g., distance, expenses, etc.)',
    },
  ];

  protected readonly categories: readonly ISelectItem[] = [
    {
      id: 'fitness',
      title: 'Fitness',
      emoji: '🏋',
    },
    {
      id: 'health',
      title: 'Health',
      emoji: '⚕️',
    },
  ];

  protected onValueTypeChange = (value: string) => {
    this.$valueType.set(value as TrackerValueType);
  };
  protected onNumberTypeChange = (value: string) => {
    this.$numberKind.set(value as NumberKind);
  };

  protected onTitleChange = (event: CustomEvent) => {
    this.$title.set((event.detail.value as string) || '');
  };

  protected onTrackByChange = (trackBy: TrackBy, event: CustomEvent) => {
    const checked = (event.target as HTMLInputElement).checked;
    const trackByState = this.$trackBy();
    if (checked) {
      if (!trackByState.includes(trackBy)) {
        this.$trackBy.set([...trackByState, trackBy]);
      }
    } else {
      this.$trackBy.set(trackByState.filter((v) => v !== trackBy));
    }
  };

  protected submit(): void {
    if (!this.form.valid || this.$isSubmitting()) {
      return;
    }

    const valueType = this.$valueType();
    if (!valueType) {
      return;
    }
    const request: ICreateTrackerRequest = {
      spaceID: this.space().id,
      trackBy: this.$trackBy(),
      categories: [this.$categoryState()],
      title: this.titleFormControl.value || '',
      valueType,
      numberKind: this.$numberKind() || undefined,
    };
    this.$isSubmitting.set(true);
    this.trackusApiService
      .createTracker(request)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resp) => {
          this.spaceNavService
            .navigateForwardToSpacePage(
              this.space(),
              'trackers/' + resp.trackerID,
              { replaceUrl: true },
            )
            .catch(
              this.errorLogger.logErrorHandler(
                'failed to navigate to new tracker page',
              ),
            );
        },
        error: (err) => {
          this.$isSubmitting.set(false);
          this.errorLogger.logError(err, 'Failed to create tracker');
        },
      });
  }
}
