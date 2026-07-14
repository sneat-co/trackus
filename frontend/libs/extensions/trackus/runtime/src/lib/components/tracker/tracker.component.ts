import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonIcon,
  IonItem,
  IonLabel,
} from '@ionic/angular/standalone';
import { ClassName, SneatBaseComponent } from '@sneat/ui';
import { ITracker } from '@sneat/extension-trackus-contract';
import { TrackerFormComponent } from './tracker-form.component';
import { TrackerHistoryComponent } from './tracker-history.component';

@Component({
  selector: 'trackus-tracker',
  imports: [
    TrackerFormComponent,
    TrackerHistoryComponent,
    IonItem,
    IonLabel,
    IonButtons,
    IonButton,
    IonIcon,
  ],
  providers: [
    {
      provide: ClassName,
      useValue: 'TrackerComponent',
    },
  ],
  templateUrl: './tracker.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackerComponent extends SneatBaseComponent {
  public readonly $tracker = input.required<ITracker | undefined>();

  protected share(): void {
    alert('Tracker sharing is not implemented yet');
  }
}
