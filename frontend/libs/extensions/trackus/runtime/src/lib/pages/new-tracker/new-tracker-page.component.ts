import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  IonBackButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import {
  SpaceBaseComponent,
  SpaceComponentBaseParams,
} from '@sneat/space-components';
import { SpaceServiceModule } from '@sneat/space-services';
import { NewTrackerFormComponent } from '../../components/new-tracker/new-tracker-form.component';
import { ClassName } from '@sneat/ui';

@Component({
  selector: 'trackus-new-tracker',
  templateUrl: './new-tracker-page.component.html',
  imports: [
    NewTrackerFormComponent,
    SpaceServiceModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonMenuButton,
    IonContent,
    IonCard,
  ],
  providers: [
    {
      provide: ClassName,
      useValue: 'NewTrackerPageComponent',
    },
    SpaceComponentBaseParams,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewTrackerPageComponent extends SpaceBaseComponent {
  protected readonly $category = signal<string>('');

  constructor() {
    super();
    this.route.queryParamMap
      .pipe(this.takeUntilDestroyed())
      .subscribe((paramMap) => {
        const category = paramMap.get('category');
        if (category) {
          this.$category.set(category);
        }
      });
  }
}
