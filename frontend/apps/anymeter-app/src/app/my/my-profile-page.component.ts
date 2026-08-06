import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { UserAuthAccountsComponent } from '@sneat/auth-ui';
import { UserCountryComponent } from '@sneat/components';

// /my profile page for trackus. Reuses the shared, published profile pieces:
// the user's linked auth accounts (sneat-user-auth-accounts) and country
// (sneat-user-country). A lighter equivalent of sneat-app's UserMyProfilePage.
@Component({
  selector: 'trackus-my-profile-page',
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    UserAuthAccountsComponent,
    UserCountryComponent,
  ],
  // Angular v22's `nx migrate` schematic added this explicitly to preserve
  // this component's pre-v22 default (non-OnPush) change-detection behavior.
  // Switching to OnPush is a separate, unverified behavior change out of
  // scope for this dependency bump.
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ion-header>
      <ion-toolbar color="light">
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/" />
        </ion-buttons>
        <ion-title>My profile @ AnyMeter.app</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <sneat-user-country [doNotHide]="true" />
      <sneat-user-auth-accounts />
    </ion-content>
  `,
})
export class MyProfilePageComponent {}
