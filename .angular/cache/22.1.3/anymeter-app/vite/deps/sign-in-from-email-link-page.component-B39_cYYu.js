import { Bi as signal, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Gt as ChangeDetectionStrategy, Jt as Component, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, Wo as ɵɵproperty, Yi as ɵɵadvance, ao as ɵɵelementStart, eo as ɵɵelement, io as ɵɵelementEnd, la as ɵɵconditionalCreate, sa as ɵɵconditional, za as ɵɵdefineComponent } from "./core-IEeiALod.js";
import { E as IonContent, F as IonIcon, H as IonItem, J as IonLabel, P as IonHeader, Vt as IonTitle, Wt as IonToolbar, dn as NavController, g as IonButton, v as IonCard, z as IonInput } from "./ionic-angular-standalone-It7wO93k.js";
import { n as ErrorLogger } from "./sneat-core-BJS6YnLH.js";
import { p as SneatAuthStateService } from "./sneat-auth-core-CdGyliH7.js";
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/sign-in-from-email-link/sign-in-from-email-link-page.component.js
function SignInFromEmailLinkPageComponent_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "p");
		ɵɵtext(1, " Welcome to our app! For your safety please re-type your email address to sign-in. ");
		ɵɵelementEnd();
	}
}
function SignInFromEmailLinkPageComponent_Conditional_12_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Signing in... ");
}
function SignInFromEmailLinkPageComponent_Conditional_13_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Sign in ");
}
var SignInFromEmailLinkPageComponent = class SignInFromEmailLinkPageComponent {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.authStateService = inject(SneatAuthStateService);
		this.navController = inject(NavController);
		this.email = signal("", ...ngDevMode ? [{ debugName: "email" }] : []);
		this.emailFromStorage = signal(false, ...ngDevMode ? [{ debugName: "emailFromStorage" }] : []);
		this.isSigning = signal(false, ...ngDevMode ? [{ debugName: "isSigning" }] : []);
		const email = localStorage.getItem("emailForSignIn") || "";
		this.email.set(email);
		this.emailFromStorage.set(!!email);
		if (email) this.signIn();
	}
	signIn() {
		this.isSigning.set(true);
		this.authStateService.signInWithEmailLink(this.email()).subscribe({
			next: () => {
				this.navController.navigateRoot("/").catch(this.errorLogger.logErrorHandler("Failed to navigate to root page after signing in with email link"));
			},
			error: (err) => {
				this.isSigning.set(false);
				this.emailFromStorage.set(false);
				this.errorLogger.logError(err, "Failed to sign in with email link");
			}
		});
	}
	static {
		this.ɵfac = function SignInFromEmailLinkPageComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SignInFromEmailLinkPageComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SignInFromEmailLinkPageComponent,
			selectors: [["sneat-sign-in-from-email-link-page"]],
			decls: 14,
			vars: 7,
			consts: [
				["color", "light"],
				[
					"name",
					"mail-outline",
					"slot",
					"start"
				],
				[
					"label",
					"Email",
					3,
					"required",
					"readonly",
					"value",
					"disabled"
				],
				[
					3,
					"click",
					"disabled"
				]
			],
			template: function SignInFromEmailLinkPageComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title");
					ɵɵtext(3, "Signing in with email link");
					ɵɵelementEnd()()();
					ɵɵelementStart(4, "ion-content")(5, "ion-card");
					ɵɵconditionalCreate(6, SignInFromEmailLinkPageComponent_Conditional_6_Template, 2, 0, "p");
					ɵɵelementStart(7, "ion-item");
					ɵɵelement(8, "ion-icon", 1)(9, "ion-input", 2);
					ɵɵelementEnd();
					ɵɵelementStart(10, "ion-button", 3);
					ɵɵlistener("click", function SignInFromEmailLinkPageComponent_Template_ion_button_click_10_listener() {
						return ctx.signIn();
					});
					ɵɵelementStart(11, "ion-label");
					ɵɵconditionalCreate(12, SignInFromEmailLinkPageComponent_Conditional_12_Template, 1, 0)(13, SignInFromEmailLinkPageComponent_Conditional_13_Template, 1, 0);
					ɵɵelementEnd()()()();
				}
				if (rf & 2) {
					ɵɵadvance(6);
					ɵɵconditional(!ctx.emailFromStorage() ? 6 : -1);
					ɵɵadvance(3);
					ɵɵproperty("required", true)("readonly", ctx.isSigning())("value", ctx.email())("disabled", ctx.emailFromStorage() || ctx.isSigning());
					ɵɵadvance();
					ɵɵproperty("disabled", ctx.isSigning());
					ɵɵadvance(2);
					ɵɵconditional(ctx.isSigning() ? 12 : 13);
				}
			},
			dependencies: [
				IonHeader,
				IonToolbar,
				IonTitle,
				IonContent,
				IonCard,
				IonItem,
				IonIcon,
				IonInput,
				IonButton,
				IonLabel
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignInFromEmailLinkPageComponent, [{
		type: Component,
		args: [{
			selector: "sneat-sign-in-from-email-link-page",
			changeDetection: ChangeDetectionStrategy.OnPush,
			imports: [
				IonHeader,
				IonToolbar,
				IonTitle,
				IonContent,
				IonCard,
				IonItem,
				IonIcon,
				IonInput,
				IonButton,
				IonLabel
			],
			template: "<ion-header>\n  <ion-toolbar color=\"light\">\n    <ion-title>Signing in with email link</ion-title>\n  </ion-toolbar>\n</ion-header>\n<ion-content>\n  <ion-card>\n    @if (!emailFromStorage()) {\n      <p>\n        Welcome to our app! For your safety please re-type your email address to\n        sign-in.\n      </p>\n    }\n    <ion-item>\n      <ion-icon name=\"mail-outline\" slot=\"start\" />\n      <ion-input\n        label=\"Email\"\n        [required]=\"true\"\n        [readonly]=\"isSigning()\"\n        [value]=\"email()\"\n        [disabled]=\"emailFromStorage() || isSigning()\"\n      />\n    </ion-item>\n\n    <ion-button [disabled]=\"isSigning()\" (click)=\"signIn()\">\n      <ion-label>\n        @if (isSigning()) {\n          Signing in...\n        } @else {\n          Sign in\n        }\n      </ion-label>\n    </ion-button>\n  </ion-card>\n</ion-content>\n"
		}]
	}], () => [], null);
})();
//#endregion
export { SignInFromEmailLinkPageComponent };
