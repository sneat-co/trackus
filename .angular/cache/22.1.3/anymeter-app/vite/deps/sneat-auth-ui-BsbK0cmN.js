import { Bi as signal, I as EventEmitter, c as computed, ga as ɵɵrestoreView, ha as ɵɵresetView, oa as ɵɵdefineInjectable, sa as ɵɵdefineInjector, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { As as ɵɵtextInterpolate1, Bn as Pipe, Co as ɵɵinterpolate1, Fo as ɵɵnextContext, Gt as ChangeDetectionStrategy, Ha as ɵɵdefinePipe, Io as ɵɵpipe, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Lo as ɵɵpipeBind1, Nn as NgModule, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, Sn as Input, Va as ɵɵdefineNgModule, Wo as ɵɵproperty, X as input, Yi as ɵɵadvance, _s as ɵɵsanitizeUrl, ao as ɵɵelementStart, do as ɵɵgetCurrentView, eo as ɵɵelement, fa as ɵɵcontrol, io as ɵɵelementEnd, ks as ɵɵtextInterpolate, la as ɵɵconditionalCreate, pa as ɵɵcontrolCreate, sa as ɵɵconditional, xn as Injectable, za as ɵɵdefineComponent, zn as Output } from "./core-IEeiALod.js";
import { Qn as Subject, g as takeUntil } from "./esm5-qvI8PXzX.js";
import { P as JsonPipe } from "./common-BP9C8LX3.js";
import { f as RouterLink, m as RouterModule } from "./router-C2cUJRl8.js";
import { FormControl, FormControlDirective, FormGroup, FormGroupDirective, FormsModule, NgControlStatus, NgControlStatusGroup, ReactiveFormsModule, RequiredValidator, Validators, ɵNgNoValidate } from "./@angular_forms.js";
import { E as IonContent, F as IonIcon, H as IonItem, J as IonLabel, Kt as MenuController, M as IonFooter, Mt as IonSpinner, P as IonHeader, Rt as IonText, U as IonItemDivider, Vt as IonTitle, Wt as IonToolbar, Y as IonList, _ as IonButtons, dn as NavController, g as IonButton, qt as ModalController, v as IonCard, y as IonCardContent, z as IonInput } from "./ionic-angular-standalone-It7wO93k.js";
import { n as ErrorLogger } from "./sneat-core-BJS6YnLH.js";
import { SneatApiService } from "./@sneat_api.js";
import { n as UserRecordService, p as SneatAuthStateService, t as SneatUserService } from "./sneat-auth-core-CdGyliH7.js";
import { t as LoginWithTelegramComponent } from "./login-with-telegram.component-DEyQJvkX.js";
import { ClassName, SelectFromListComponent, SneatBaseComponent } from "./@sneat_ui.js";
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/sneat-auth-routing.module.js
var authRoutes = [{
	path: "login",
	loadComponent: () => import("./login-page.component-BXXm8Rkg.js").then((m) => m.LoginPageComponent)
}, {
	path: "sign-in-from-email-link",
	loadComponent: () => import("./sign-in-from-email-link-page.component-B39_cYYu.js").then((m) => m.SignInFromEmailLinkPageComponent)
}];
var SneatAuthRoutingModule = class SneatAuthRoutingModule {
	static {
		this.ɵfac = function SneatAuthRoutingModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatAuthRoutingModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: SneatAuthRoutingModule,
			imports: [RouterModule],
			exports: [RouterModule]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ imports: [RouterModule.forChild(authRoutes), RouterModule] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatAuthRoutingModule, [{
		type: NgModule,
		args: [{
			imports: [RouterModule.forChild(authRoutes)],
			exports: [RouterModule]
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/components/user-required-fields/user-required-fields-modal.component.js
function UserRequiredFieldsModalComponent_Conditional_13_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item-divider")(1, "ion-label");
		ɵɵtext(2, "Gender");
		ɵɵelementEnd()();
	}
}
function UserRequiredFieldsModalComponent_Conditional_15_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item-divider")(1, "ion-label");
		ɵɵtext(2, "Age group");
		ɵɵelementEnd()();
	}
}
function UserRequiredFieldsModalComponent_Conditional_15_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵconditionalCreate(0, UserRequiredFieldsModalComponent_Conditional_15_Conditional_0_Template, 3, 0, "ion-item-divider");
		ɵɵelement(1, "sneat-select-from-list", 9);
		ɵɵcontrolCreate();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵconditional(!ctx_r0.ageGroup.value ? 0 : -1);
		ɵɵadvance();
		ɵɵproperty("items", ctx_r0.ageGroups)("formControl", ctx_r0.ageGroup);
		ɵɵcontrol();
	}
}
var UserRequiredFieldsModalComponent = class UserRequiredFieldsModalComponent extends SneatBaseComponent {
	constructor() {
		super();
		this.modalController = inject(ModalController);
		this.userRecordService = inject(UserRecordService);
		this.sneatUserService = inject(SneatUserService);
		this.space = { id: "" };
		this.genders = [
			{
				id: "male",
				emoji: "♂️",
				title: "Male"
			},
			{
				id: "female",
				emoji: "♀️",
				title: "Female"
			},
			{
				id: "other",
				emoji: "⚥",
				title: "Other"
			},
			{
				id: "undisclosed",
				iconName: "body",
				title: "Undisclosed"
			}
		];
		this.ageGroups = [{
			id: "adult",
			emoji: "🧓",
			title: "Adult"
		}, {
			id: "child",
			emoji: "🧒",
			title: "Child"
		}];
		this.firstName = new FormControl("", Validators.required);
		this.lastName = new FormControl("", Validators.required);
		this.gender = new FormControl("", Validators.required);
		this.ageGroup = new FormControl("", Validators.required);
		this.form = new FormGroup({
			firstName: this.firstName,
			lastName: this.lastName,
			gender: this.gender,
			ageGroup: this.ageGroup
		});
		this.submitting = false;
		this.sneatUserService.userState.pipe(takeUntil(this.destroyed$)).subscribe({ next: (userState) => this.userState = userState });
	}
	save() {
		this.submitting = true;
		if (!this.form.valid) {
			setTimeout(() => {
				alert("Please fill in all fields.");
				this.submitting = false;
			});
			return;
		}
		const gender = this.gender.value;
		const ageGroup = this.ageGroup.value;
		const request = {
			names: {
				firstName: this.firstName.value || void 0,
				lastName: this.lastName.value || void 0
			},
			gender,
			ageGroup
		};
		this.userRecordService.initUserRecord(request).subscribe({
			next: () => this.modalController.dismiss(true).catch(console.error),
			error: (err) => {
				this.errorLogger.logError("Failed to init user record:", err);
				alert("Failed to init user record");
				this.submitting = false;
			}
		});
	}
	close() {
		this.modalController.dismiss(false).catch(this.errorLogger.logErrorHandler("Failed to close modal"));
	}
	static {
		this.ɵfac = function UserRequiredFieldsModalComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserRequiredFieldsModalComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: UserRequiredFieldsModalComponent,
			selectors: [["sneat-user-required-fields-form"]],
			inputs: { space: "space" },
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "UserRequiredFieldsModalComponent"
			}]), ɵɵInheritDefinitionFeature],
			decls: 21,
			vars: 8,
			consts: [
				["color", "primary"],
				["slot", "end"],
				[3, "click"],
				["name", "close-outline"],
				[
					3,
					"ngSubmit",
					"formGroup"
				],
				[
					"label",
					"First name",
					"name",
					"first_name",
					"type",
					"text",
					"required",
					"",
					"max",
					"20",
					3,
					"formControl"
				],
				[
					"label",
					"Last name",
					"name",
					"last_name",
					"type",
					"text",
					"required",
					"",
					"max",
					"20",
					3,
					"formControl"
				],
				[
					"label",
					"Gender",
					3,
					"items",
					"formControl"
				],
				[
					3,
					"click",
					"disabled"
				],
				[
					"label",
					"Age group",
					3,
					"items",
					"formControl"
				]
			],
			template: function UserRequiredFieldsModalComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title");
					ɵɵtext(3, "About me");
					ɵɵelementEnd();
					ɵɵelementStart(4, "ion-buttons", 1)(5, "ion-button", 2);
					ɵɵlistener("click", function UserRequiredFieldsModalComponent_Template_ion_button_click_5_listener() {
						return ctx.close();
					});
					ɵɵelement(6, "ion-icon", 3);
					ɵɵelementEnd()()()();
					ɵɵelementStart(7, "ion-content")(8, "form", 4);
					ɵɵlistener("ngSubmit", function UserRequiredFieldsModalComponent_Template_form_ngSubmit_8_listener() {
						return ctx.save();
					});
					ɵɵelementStart(9, "ion-item");
					ɵɵelement(10, "ion-input", 5);
					ɵɵcontrolCreate();
					ɵɵelementEnd();
					ɵɵelementStart(11, "ion-item");
					ɵɵelement(12, "ion-input", 6);
					ɵɵcontrolCreate();
					ɵɵelementEnd();
					ɵɵconditionalCreate(13, UserRequiredFieldsModalComponent_Conditional_13_Template, 3, 0, "ion-item-divider");
					ɵɵelement(14, "sneat-select-from-list", 7);
					ɵɵcontrolCreate();
					ɵɵconditionalCreate(15, UserRequiredFieldsModalComponent_Conditional_15_Template, 2, 3);
					ɵɵelementEnd()();
					ɵɵelementStart(16, "ion-footer")(17, "ion-toolbar")(18, "ion-buttons", 1)(19, "ion-button", 8);
					ɵɵlistener("click", function UserRequiredFieldsModalComponent_Template_ion_button_click_19_listener() {
						return ctx.save();
					});
					ɵɵtext(20, "Save");
					ɵɵelementEnd()()()();
				}
				if (rf & 2) {
					ɵɵadvance(8);
					ɵɵproperty("formGroup", ctx.form);
					ɵɵadvance(2);
					ɵɵproperty("formControl", ctx.firstName);
					ɵɵcontrol();
					ɵɵadvance(2);
					ɵɵproperty("formControl", ctx.lastName);
					ɵɵcontrol();
					ɵɵadvance();
					ɵɵconditional(!ctx.gender.value ? 13 : -1);
					ɵɵadvance();
					ɵɵproperty("items", ctx.genders)("formControl", ctx.gender);
					ɵɵcontrol();
					ɵɵadvance();
					ɵɵconditional(ctx.gender.value || ctx.ageGroup.value ? 15 : -1);
					ɵɵadvance(4);
					ɵɵproperty("disabled", ctx.submitting);
				}
			},
			dependencies: [
				FormsModule,
				ɵNgNoValidate,
				NgControlStatus,
				NgControlStatusGroup,
				RequiredValidator,
				ReactiveFormsModule,
				FormControlDirective,
				FormGroupDirective,
				SelectFromListComponent,
				IonHeader,
				IonToolbar,
				IonTitle,
				IonButtons,
				IonButton,
				IonIcon,
				IonContent,
				IonItem,
				IonInput,
				IonItemDivider,
				IonLabel,
				IonFooter
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserRequiredFieldsModalComponent, [{
		type: Component,
		args: [{
			selector: "sneat-user-required-fields-form",
			imports: [
				FormsModule,
				ReactiveFormsModule,
				SelectFromListComponent,
				IonHeader,
				IonToolbar,
				IonTitle,
				IonButtons,
				IonButton,
				IonIcon,
				IonContent,
				IonItem,
				IonInput,
				IonItemDivider,
				IonLabel,
				IonFooter
			],
			providers: [{
				provide: ClassName,
				useValue: "UserRequiredFieldsModalComponent"
			}],
			template: "<ion-header>\n  <ion-toolbar color=\"primary\">\n    <ion-title>About me</ion-title>\n    <ion-buttons slot=\"end\">\n      <ion-button (click)=\"close()\">\n        <ion-icon name=\"close-outline\" />\n      </ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n<ion-content>\n  <form (ngSubmit)=\"save()\" [formGroup]=\"form\">\n    <ion-item>\n      <ion-input\n        label=\"First name\"\n        name=\"first_name\"\n        type=\"text\"\n        required\n        max=\"20\"\n        [formControl]=\"firstName\"\n      />\n    </ion-item>\n    <ion-item>\n      <ion-input\n        label=\"Last name\"\n        name=\"last_name\"\n        type=\"text\"\n        required\n        max=\"20\"\n        [formControl]=\"lastName\"\n      />\n    </ion-item>\n    @if (!gender.value) {\n      <ion-item-divider>\n        <ion-label>Gender</ion-label>\n      </ion-item-divider>\n    }\n    <sneat-select-from-list\n      label=\"Gender\"\n      [items]=\"genders\"\n      [formControl]=\"gender\"\n    />\n\n    @if (gender.value || ageGroup.value) {\n      @if (!ageGroup.value) {\n        <ion-item-divider>\n          <ion-label>Age group</ion-label>\n        </ion-item-divider>\n      }\n      <sneat-select-from-list\n        label=\"Age group\"\n        [items]=\"ageGroups\"\n        [formControl]=\"ageGroup\"\n      />\n    }\n  </form>\n</ion-content>\n<ion-footer>\n  <ion-toolbar>\n    <ion-buttons slot=\"end\">\n      <ion-button [disabled]=\"submitting\" (click)=\"save()\">Save</ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-footer>\n"
		}]
	}], () => [], { space: [{
		type: Input,
		args: [{ required: true }]
	}] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/components/user-required-fields/user-required-fields.service.js
var UserRequiredFieldsService = class UserRequiredFieldsService {
	constructor() {
		this.modalController = inject(ModalController);
	}
	async open() {
		const modal = await this.modalController.create({ component: UserRequiredFieldsModalComponent });
		await modal.present();
		return new Promise((resolve, reject) => {
			modal.onDidDismiss().then((value) => {
				resolve(!!value);
			}).catch(reject);
		});
	}
	static {
		this.ɵfac = function UserRequiredFieldsService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserRequiredFieldsService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: UserRequiredFieldsService,
			factory: UserRequiredFieldsService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserRequiredFieldsService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/components/user-auth-providers/user-auth-provider-status.js
function UserAuthAProviderStatusComponent_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵtext(0, " Connected as ");
		ɵɵelementStart(1, "b");
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵtext(3, " \xA0‐\xA0 ");
		ɵɵelementStart(4, "a", 4);
		ɵɵtext(5);
		ɵɵelementEnd();
		ɵɵtext(6, ". ");
	}
	if (rf & 2) {
		let tmp_1_0;
		let tmp_2_0;
		let tmp_3_0;
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(2);
		ɵɵtextInterpolate((tmp_1_0 = ctx_r0.authProviderUserInfo()) == null ? null : tmp_1_0.displayName);
		ɵɵadvance(2);
		ɵɵproperty("href", ɵɵinterpolate1("mailto:", (tmp_2_0 = ctx_r0.authProviderUserInfo()) == null ? null : tmp_2_0.email), ɵɵsanitizeUrl);
		ɵɵadvance();
		ɵɵtextInterpolate((tmp_3_0 = ctx_r0.authProviderUserInfo()) == null ? null : tmp_3_0.email);
	}
}
function UserAuthAProviderStatusComponent_Conditional_7_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Not connected yet. ");
}
function UserAuthAProviderStatusComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Disconnecting... ");
}
function UserAuthAProviderStatusComponent_Conditional_9_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Disconnect ");
}
function UserAuthAProviderStatusComponent_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r2 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 5);
		ɵɵlistener("click", function UserAuthAProviderStatusComponent_Conditional_9_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().disconnect());
		});
		ɵɵelement(1, "ion-icon", 6);
		ɵɵelementStart(2, "ion-label");
		ɵɵconditionalCreate(3, UserAuthAProviderStatusComponent_Conditional_9_Conditional_3_Template, 1, 0)(4, UserAuthAProviderStatusComponent_Conditional_9_Conditional_4_Template, 1, 0);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵconditional(ctx_r0.isSigningIn() ? 3 : 4);
	}
}
function UserAuthAProviderStatusComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 8);
}
function UserAuthAProviderStatusComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 9);
	if (rf & 2) ɵɵproperty("name", ɵɵnextContext(2).provider().icon);
}
function UserAuthAProviderStatusComponent_Conditional_10_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Signing in... ");
}
function UserAuthAProviderStatusComponent_Conditional_10_Conditional_5_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Connect ");
}
function UserAuthAProviderStatusComponent_Conditional_10_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 7);
		ɵɵlistener("click", function UserAuthAProviderStatusComponent_Conditional_10_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().connect());
		});
		ɵɵconditionalCreate(1, UserAuthAProviderStatusComponent_Conditional_10_Conditional_1_Template, 1, 0, "ion-spinner", 8)(2, UserAuthAProviderStatusComponent_Conditional_10_Conditional_2_Template, 1, 1, "ion-icon", 9);
		ɵɵelementStart(3, "ion-label");
		ɵɵconditionalCreate(4, UserAuthAProviderStatusComponent_Conditional_10_Conditional_4_Template, 1, 0)(5, UserAuthAProviderStatusComponent_Conditional_10_Conditional_5_Template, 1, 0);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵproperty("disabled", ctx_r0.isDisabled())("color", ctx_r0.provider().color)("fill", "solid");
		ɵɵadvance();
		ɵɵconditional(ctx_r0.isSigningIn() ? 1 : 2);
		ɵɵadvance(3);
		ɵɵconditional(ctx_r0.signingInWith() === ctx_r0.providerID() ? 4 : 5);
	}
}
var UserAuthAProviderStatusComponent = class UserAuthAProviderStatusComponent {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.authStateService = inject(SneatAuthStateService);
		this.$destroyed = new Subject();
		this.providerID = input.required(...ngDevMode ? [{ debugName: "providerID" }] : []);
		this.provider = computed(() => {
			const id = this.providerID();
			switch (id) {
				case "facebook.com": return {
					id,
					title: "Facebook",
					icon: "logo-facebook",
					color: "primary"
				};
				case "google.com": return {
					id,
					title: "Google",
					icon: "logo-google",
					color: "danger"
				};
				case "apple.com": return {
					id,
					title: "Apple",
					icon: "logo-apple",
					color: "dark"
				};
				case "microsoft.com": return {
					id,
					title: "Microsoft",
					icon: "logo-windows",
					color: "secondary"
				};
				case void 0: throw new Error("Undefined provider ID");
				default: return {
					id,
					title: id,
					icon: "help-circle",
					color: "medium"
				};
			}
		}, ...ngDevMode ? [{ debugName: "provider" }] : []);
		this.signingInWith = input.required(...ngDevMode ? [{ debugName: "signingInWith" }] : []);
		this.signingInWithChange = new EventEmitter();
		this.currentUser = signal(void 0, ...ngDevMode ? [{ debugName: "currentUser" }] : []);
		this.isSigningIn = computed(() => this.signingInWith() === this.providerID(), ...ngDevMode ? [{ debugName: "isSigningIn" }] : []);
		this.isDisabled = computed(() => {
			return !!this.signingInWith();
		}, ...ngDevMode ? [{ debugName: "isDisabled" }] : []);
		this.authProviderUserInfo = computed(() => {
			const providerID = this.providerID();
			return this.currentUser()?.providerData?.find((pd) => pd.providerId == providerID);
		}, ...ngDevMode ? [{ debugName: "authProviderUserInfo" }] : []);
		this.isConnected = computed(() => !!this.authProviderUserInfo(), ...ngDevMode ? [{ debugName: "isConnected" }] : []);
		this.authStateService.authUser.pipe(takeUntil(this.$destroyed)).subscribe((authUser) => {
			this.currentUser.set(authUser);
		});
	}
	connect() {
		const providerID = this.providerID();
		if (!providerID) throw new Error("auth providerID is not set");
		this.signingInWithChange.emit(providerID);
		this.authStateService.linkWith(providerID).then(() => {
			this.signingInWithChange.emit(void 0);
		}).catch((e) => {
			console.error("Failed to connect", e);
			this.signingInWithChange.emit(void 0);
		});
	}
	disconnect() {
		const providerID = this.providerID();
		if (!providerID) {
			this.errorLogger.logError("auth providerID is not set");
			return;
		}
		this.authStateService.unlinkAuthProvider(providerID).then(() => this.signingInWithChange.emit(void 0)).catch((err) => {
			this.signingInWithChange.emit(void 0);
			this.errorLogger.logError(err);
		});
		this.signingInWithChange.emit(providerID);
	}
	ngOnDestroy() {
		this.$destroyed.next();
		this.$destroyed.complete();
	}
	static {
		this.ɵfac = function UserAuthAProviderStatusComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserAuthAProviderStatusComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: UserAuthAProviderStatusComponent,
			selectors: [["sneat-user-auth-provider-status"]],
			inputs: {
				providerID: [1, "providerID"],
				signingInWith: [1, "signingInWith"]
			},
			outputs: { signingInWithChange: "signingInWithChange" },
			decls: 11,
			vars: 5,
			consts: [
				[
					"slot",
					"start",
					3,
					"color",
					"name"
				],
				["slot", "end"],
				[
					"color",
					"medium",
					"fill",
					"outline"
				],
				[
					3,
					"disabled",
					"color",
					"fill"
				],
				[3, "href"],
				[
					"color",
					"medium",
					"fill",
					"outline",
					3,
					"click"
				],
				[
					"name",
					"close-circle-outline",
					"slot",
					"start"
				],
				[
					3,
					"click",
					"disabled",
					"color",
					"fill"
				],
				[
					"slot",
					"start",
					"name",
					"lines-small"
				],
				[
					"slot",
					"start",
					3,
					"name"
				]
			],
			template: function UserAuthAProviderStatusComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item");
					ɵɵelement(1, "ion-icon", 0);
					ɵɵelementStart(2, "ion-label")(3, "h3");
					ɵɵtext(4);
					ɵɵelementEnd();
					ɵɵelementStart(5, "p");
					ɵɵconditionalCreate(6, UserAuthAProviderStatusComponent_Conditional_6_Template, 7, 4)(7, UserAuthAProviderStatusComponent_Conditional_7_Template, 1, 0);
					ɵɵelementEnd()();
					ɵɵelementStart(8, "ion-buttons", 1);
					ɵɵconditionalCreate(9, UserAuthAProviderStatusComponent_Conditional_9_Template, 5, 1, "ion-button", 2)(10, UserAuthAProviderStatusComponent_Conditional_10_Template, 6, 5, "ion-button", 3);
					ɵɵelementEnd()();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵproperty("color", ctx.provider().color)("name", ctx.provider().icon);
					ɵɵadvance(3);
					ɵɵtextInterpolate(ctx.provider().title || ctx.providerID());
					ɵɵadvance(2);
					ɵɵconditional(ctx.isConnected() ? 6 : 7);
					ɵɵadvance(3);
					ɵɵconditional(ctx.isConnected() ? 9 : 10);
				}
			},
			dependencies: [
				IonItem,
				IonIcon,
				IonLabel,
				IonButtons,
				IonButton,
				IonSpinner
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserAuthAProviderStatusComponent, [{
		type: Component,
		args: [{
			selector: "sneat-user-auth-provider-status",
			imports: [
				IonItem,
				IonIcon,
				IonLabel,
				IonButtons,
				IonButton,
				IonSpinner
			],
			template: "<ion-item>\n  <ion-icon [color]=\"provider().color\" [name]=\"provider().icon\" slot=\"start\" />\n  <ion-label>\n    <h3>{{ provider().title || providerID() }}</h3>\n    <p>\n      @if(isConnected()) { Connected as\n      <b>{{authProviderUserInfo()?.displayName}}</b>\n      &nbsp;&dash;&nbsp;\n      <a href=\"mailto:{{authProviderUserInfo()?.email}}\"\n        >{{authProviderUserInfo()?.email}}</a\n      >. } @else { Not connected yet. }\n    </p>\n  </ion-label>\n  <ion-buttons slot=\"end\">\n    @if (isConnected()) {\n    <ion-button color=\"medium\" fill=\"outline\" (click)=\"disconnect()\">\n      <ion-icon name=\"close-circle-outline\" slot=\"start\"></ion-icon>\n      <ion-label>\n        @if (isSigningIn()) { Disconnecting... } @else { Disconnect }\n      </ion-label>\n    </ion-button>\n    } @else {\n    <ion-button\n      [disabled]=\"isDisabled()\"\n      [color]=\"provider().color\"\n      [fill]=\"'solid'\"\n      (click)=\"connect()\"\n    >\n      @if (isSigningIn()) {\n      <ion-spinner slot=\"start\" name=\"lines-small\" />\n      } @else {\n      <ion-icon slot=\"start\" [name]=\"provider().icon\" />\n      }\n\n      <ion-label>\n        @if (signingInWith() === providerID()) { Signing in... } @else { Connect\n        }\n      </ion-label>\n    </ion-button>\n    }\n  </ion-buttons>\n</ion-item>\n"
		}]
	}], () => [], {
		providerID: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "providerID",
				required: true
			}]
		}],
		signingInWith: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "signingInWith",
				required: true
			}]
		}],
		signingInWithChange: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/components/user-auth-providers/user-auth-accounts.component.js
function UserAuthAccountsComponent_Conditional_14_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label")(1, "h3");
		ɵɵtext(2, "Telegram");
		ɵɵelementEnd();
		ɵɵelementStart(3, "p");
		ɵɵtext(4, "Checking....");
		ɵɵelementEnd()();
	}
}
function UserAuthAccountsComponent_Conditional_15_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-label")(1, "h3", 8);
		ɵɵtext(2, "Telegram");
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-text", 9);
		ɵɵtext(4, "Connected! ");
		ɵɵelementEnd()();
		ɵɵelementStart(5, "ion-buttons", 10)(6, "ion-button", 11);
		ɵɵlistener("click", function UserAuthAccountsComponent_Conditional_15_Template_ion_button_click_6_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().disconnect("telegram"));
		});
		ɵɵelement(7, "ion-icon", 12);
		ɵɵelementStart(8, "ion-label");
		ɵɵtext(9, "Disconnect");
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵproperty("title", ctx_r1.getAccountID("telegram"));
		ɵɵadvance(3);
		ɵɵproperty("disabled", ctx_r1.disconnecting());
	}
}
function UserAuthAccountsComponent_Conditional_16_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label")(1, "h3");
		ɵɵtext(2, "Telegram");
		ɵɵelementEnd();
		ɵɵelementStart(3, "p");
		ɵɵtext(4, "Not connected yet.");
		ɵɵelementEnd()();
		ɵɵelementStart(5, "ion-buttons", 10);
		ɵɵelement(6, "sneat-login-with-telegram", 13);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		ɵɵadvance(6);
		ɵɵproperty("isUserAuthenticated", true);
	}
}
var UserAuthAccountsComponent = class UserAuthAccountsComponent extends SneatBaseComponent {
	constructor() {
		super();
		this.sneatUserService = inject(SneatUserService);
		this.sneatApiService = inject(SneatApiService);
		this.$userRecord = signal(void 0, ...ngDevMode ? [{ debugName: "$userRecord" }] : []);
		this.signingInWith = signal(void 0, ...ngDevMode ? [{ debugName: "signingInWith" }] : []);
		this.disconnecting = signal(void 0, ...ngDevMode ? [{ debugName: "disconnecting" }] : []);
		this.sneatUserService.userState.pipe(this.takeUntilDestroyed()).subscribe({ next: (user) => {
			this.$userRecord.set(user.record || void 0);
		} });
	}
	hasAccount(provider) {
		provider = provider + ":";
		for (const account of this.$userRecord()?.accounts || []) if (account.startsWith(provider)) return true;
		return false;
	}
	getAccountID(provider) {
		const prefix = provider + "::";
		return (this.$userRecord()?.accounts?.find((a) => a.startsWith(prefix)))?.replace(prefix, "") || "";
	}
	disconnect(provider) {
		if (!confirm("Are you sure you want to disconnect Telegram login from your account?")) return;
		this.disconnecting.set(provider);
		this.sneatApiService.delete("auth/disconnect?provider=" + provider).subscribe({
			next: () => {
				this.disconnecting.set(void 0);
				alert("Disconnected!");
			},
			error: this.errorLogger.logErrorHandler("Failed to disconnect")
		});
	}
	static {
		this.ɵfac = function UserAuthAccountsComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserAuthAccountsComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: UserAuthAccountsComponent,
			selectors: [["sneat-user-auth-accounts"]],
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "UserAuthAccountsComponent"
			}]), ɵɵInheritDefinitionFeature],
			decls: 43,
			vars: 4,
			consts: [
				["color", "light"],
				[
					"color",
					"medium",
					2,
					"font-weight",
					"bold"
				],
				[
					"providerID",
					"google.com",
					3,
					"signingInWithChange",
					"signingInWith"
				],
				[
					"providerID",
					"apple.com",
					3,
					"signingInWithChange",
					"signingInWith"
				],
				[
					"providerID",
					"microsoft.com",
					3,
					"signingInWithChange",
					"signingInWith"
				],
				[
					"slot",
					"start",
					"name",
					"paper-plane",
					"color",
					"primary"
				],
				[
					"slot",
					"start",
					"name",
					"logo-whatsapp"
				],
				["color", "medium"],
				[
					2,
					"font-weight",
					"bold"
				],
				[
					"color",
					"success",
					3,
					"title"
				],
				["slot", "end"],
				[
					"color",
					"warning",
					"fill",
					"solid",
					3,
					"click",
					"disabled"
				],
				[
					"name",
					"close-outline",
					"slot",
					"start"
				],
				[3, "isUserAuthenticated"]
			],
			template: function UserAuthAccountsComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-card")(1, "ion-list")(2, "ion-item-divider", 0)(3, "ion-label", 1);
					ɵɵtext(4, "Quick logins");
					ɵɵelementEnd()();
					ɵɵelementStart(5, "sneat-user-auth-provider-status", 2);
					ɵɵlistener("signingInWithChange", function UserAuthAccountsComponent_Template_sneat_user_auth_provider_status_signingInWithChange_5_listener($event) {
						return ctx.signingInWith.set($event);
					});
					ɵɵelementEnd();
					ɵɵelementStart(6, "sneat-user-auth-provider-status", 3);
					ɵɵlistener("signingInWithChange", function UserAuthAccountsComponent_Template_sneat_user_auth_provider_status_signingInWithChange_6_listener($event) {
						return ctx.signingInWith.set($event);
					});
					ɵɵelementEnd();
					ɵɵelementStart(7, "sneat-user-auth-provider-status", 4);
					ɵɵlistener("signingInWithChange", function UserAuthAccountsComponent_Template_sneat_user_auth_provider_status_signingInWithChange_7_listener($event) {
						return ctx.signingInWith.set($event);
					});
					ɵɵelementEnd()();
					ɵɵelementStart(8, "ion-list")(9, "ion-item-divider", 0)(10, "ion-label", 1);
					ɵɵtext(11, "Messaging apps");
					ɵɵelementEnd()();
					ɵɵelementStart(12, "ion-item");
					ɵɵelement(13, "ion-icon", 5);
					ɵɵconditionalCreate(14, UserAuthAccountsComponent_Conditional_14_Template, 5, 0, "ion-label")(15, UserAuthAccountsComponent_Conditional_15_Template, 10, 2)(16, UserAuthAccountsComponent_Conditional_16_Template, 7, 1);
					ɵɵelementEnd();
					ɵɵelementStart(17, "ion-item");
					ɵɵelement(18, "ion-icon", 6);
					ɵɵelementStart(19, "ion-label", 7)(20, "h3", 8);
					ɵɵtext(21, "WhatsApp");
					ɵɵelementEnd();
					ɵɵelementStart(22, "p");
					ɵɵtext(23, "Not implemented yet - coming soon!");
					ɵɵelementEnd()()();
					ɵɵelementStart(24, "ion-item");
					ɵɵelement(25, "ion-icon", 6);
					ɵɵelementStart(26, "ion-label", 7)(27, "h3", 8);
					ɵɵtext(28, "Viber");
					ɵɵelementEnd();
					ɵɵelementStart(29, "p");
					ɵɵtext(30, "Not implemented yet - coming soon!");
					ɵɵelementEnd()()()();
					ɵɵelementStart(31, "ion-card-content")(32, "p");
					ɵɵtext(33, " You'll get much more out of Sneat.app if you integrate it with messaging apps you use. Benefits: ");
					ɵɵelementEnd();
					ɵɵelementStart(34, "ul")(35, "li");
					ɵɵtext(36, "Easily add contacts");
					ɵɵelementEnd();
					ɵɵelementStart(37, "li");
					ɵɵtext(38, "Get reminders");
					ɵɵelementEnd();
					ɵɵelementStart(39, "li");
					ɵɵtext(40, "Add todo/to_buy from your messenger");
					ɵɵelementEnd();
					ɵɵelementStart(41, "li");
					ɵɵtext(42, "etc.");
					ɵɵelementEnd()()()();
				}
				if (rf & 2) {
					ɵɵadvance(5);
					ɵɵproperty("signingInWith", ctx.signingInWith());
					ɵɵadvance();
					ɵɵproperty("signingInWith", ctx.signingInWith());
					ɵɵadvance();
					ɵɵproperty("signingInWith", ctx.signingInWith());
					ɵɵadvance(7);
					ɵɵconditional(!ctx.$userRecord() ? 14 : ctx.hasAccount("telegram") ? 15 : 16);
				}
			},
			dependencies: [
				LoginWithTelegramComponent,
				FormsModule,
				UserAuthAProviderStatusComponent,
				IonCard,
				IonList,
				IonItemDivider,
				IonLabel,
				IonItem,
				IonIcon,
				IonText,
				IonButtons,
				IonButton,
				IonCardContent
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserAuthAccountsComponent, [{
		type: Component,
		args: [{
			selector: "sneat-user-auth-accounts",
			changeDetection: ChangeDetectionStrategy.OnPush,
			imports: [
				LoginWithTelegramComponent,
				FormsModule,
				UserAuthAProviderStatusComponent,
				IonCard,
				IonList,
				IonItemDivider,
				IonLabel,
				IonItem,
				IonIcon,
				IonText,
				IonButtons,
				IonButton,
				IonCardContent
			],
			providers: [{
				provide: ClassName,
				useValue: "UserAuthAccountsComponent"
			}],
			template: "<ion-card>\n  <!--	<ion-item color=\"light\" lines=\"full\">-->\n  <!--		<ion-label color=\"medium\"-->\n  <!--			><h2 style=\"font-weight: bold\">Authentication</h2></ion-label-->\n  <!--		>-->\n  <!--	</ion-item>-->\n  <!--	<ion-accordion-group [value]=\"integrations\">-->\n  <!--		<ion-accordion value=\"messaging-apps\">-->\n  <!--			<ion-item slot=\"header\" color=\"light\">-->\n  <!--				<ion-label>First Accordion</ion-label>-->\n  <!--			</ion-item>-->\n  <!--			<div class=\"ion-padding\" slot=\"content\">First Content</div>-->\n  <!--		</ion-accordion>-->\n  <!--		<ion-accordion value=\"quick-logins\">-->\n  <!--			<ion-item slot=\"header\" color=\"light\">-->\n  <!--				<ion-label>Second Accordion</ion-label>-->\n  <!--			</ion-item>-->\n  <!--			<div class=\"ion-padding\" slot=\"content\">Second Content</div>-->\n  <!--		</ion-accordion>-->\n  <!--	</ion-accordion-group>-->\n  <!--	<ion-item>-->\n  <!--		<ion-segment [(ngModel)]=\"integrations\" style=\"margin-bottom: 0.5em\">-->\n  <!--			<ion-segment-button value=\"messaging-apps\"-->\n  <!--				>Messaging Apps-->\n  <!--			</ion-segment-button>-->\n  <!--			<ion-segment-button value=\"quick-logins\">Quick logins</ion-segment-button>-->\n  <!--		</ion-segment>-->\n  <!--	</ion-item>-->\n  <ion-list>\n    <ion-item-divider color=\"light\">\n      <ion-label color=\"medium\" style=\"font-weight: bold\"\n        >Quick logins</ion-label\n      >\n    </ion-item-divider>\n    <sneat-user-auth-provider-status\n      providerID=\"google.com\"\n      [signingInWith]=\"signingInWith()\"\n      (signingInWithChange)=\"signingInWith.set($event)\"\n    />\n    <sneat-user-auth-provider-status\n      providerID=\"apple.com\"\n      [signingInWith]=\"signingInWith()\"\n      (signingInWithChange)=\"signingInWith.set($event)\"\n    />\n    <sneat-user-auth-provider-status\n      providerID=\"microsoft.com\"\n      [signingInWith]=\"signingInWith()\"\n      (signingInWithChange)=\"signingInWith.set($event)\"\n    />\n  </ion-list>\n  <ion-list>\n    <ion-item-divider color=\"light\">\n      <ion-label color=\"medium\" style=\"font-weight: bold\"\n        >Messaging apps</ion-label\n      >\n    </ion-item-divider>\n\n    <ion-item>\n      <ion-icon slot=\"start\" name=\"paper-plane\" color=\"primary\"></ion-icon>\n      @if (!$userRecord()) {\n        <ion-label>\n          <h3>Telegram</h3>\n          <p>Checking....</p>\n        </ion-label>\n      } @else if (hasAccount(\"telegram\")) {\n        <ion-label>\n          <h3 style=\"font-weight: bold\">Telegram</h3>\n          <ion-text color=\"success\" [title]=\"getAccountID('telegram')\"\n            >Connected!\n          </ion-text>\n        </ion-label>\n        <ion-buttons slot=\"end\">\n          <ion-button\n            [disabled]=\"disconnecting()\"\n            color=\"warning\"\n            fill=\"solid\"\n            (click)=\"disconnect('telegram')\"\n          >\n            <ion-icon name=\"close-outline\" slot=\"start\"></ion-icon>\n            <ion-label>Disconnect</ion-label>\n          </ion-button>\n        </ion-buttons>\n      } @else {\n        <ion-label>\n          <h3>Telegram</h3>\n          <p>Not connected yet.</p>\n        </ion-label>\n        <ion-buttons slot=\"end\">\n          <sneat-login-with-telegram [isUserAuthenticated]=\"true\" />\n        </ion-buttons>\n      }\n    </ion-item>\n    <ion-item>\n      <ion-icon slot=\"start\" name=\"logo-whatsapp\"></ion-icon>\n      <ion-label color=\"medium\">\n        <h3 style=\"font-weight: bold\">WhatsApp</h3>\n        <p>Not implemented yet - coming soon!</p>\n      </ion-label>\n      <!--		<ion-buttons slot=\"end\">-->\n      <!--			<ion-button color=\"danger\">-->\n      <!--				<ion-icon name=\"close-circle-outline\" slot=\"start\"></ion-icon>-->\n      <!--				<ion-label>I have no WhatsApp</ion-label>-->\n      <!--			</ion-button>-->\n      <!--		</ion-buttons>-->\n    </ion-item>\n    <ion-item>\n      <ion-icon slot=\"start\" name=\"logo-whatsapp\"></ion-icon>\n      <!-- TODO: place Viber logo here -->\n      <ion-label color=\"medium\">\n        <h3 style=\"font-weight: bold\">Viber</h3>\n        <p>Not implemented yet - coming soon!</p>\n      </ion-label>\n    </ion-item>\n  </ion-list>\n  <ion-card-content>\n    <p>\n      You'll get much more out of Sneat.app if you integrate it with messaging\n      apps you use. Benefits:\n    </p>\n    <ul>\n      <li>Easily add contacts</li>\n      <li>Get reminders</li>\n      <li>Add todo/to_buy from your messenger</li>\n      <li>etc.</li>\n    </ul>\n  </ion-card-content>\n</ion-card>\n"
		}]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pipes/person-names.pipe.js
var PersonNamesPipe = class PersonNamesPipe {
	transform(names) {
		if (!names) return;
		if (names.fullName) return names.fullName;
		if (!!names.firstName && !!names.lastName) return `${names.firstName} ${names.lastName}`;
		return JSON.stringify(names);
	}
	static {
		this.ɵfac = function PersonNamesPipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || PersonNamesPipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "personNames",
			type: PersonNamesPipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PersonNamesPipe, [{
		type: Pipe,
		args: [{ name: "personNames" }]
	}], null, null);
})();
function personNames(name) {
	if (!name) return;
	if (name.fullName) return name.fullName;
	if (name.firstName && name.lastName && !name.nickName && !name.middleName) return `${name.firstName} ${name.lastName}`;
	return name.nickName || name.firstName || name.lastName || name.middleName;
}
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/components/auth-menu-item/auth-menu-item.component.js
function AuthMenuItemComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label");
		ɵɵtext(1, "Signed in as");
		ɵɵelementEnd();
	}
}
function AuthMenuItemComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label");
		ɵɵtext(1, "Authentication");
		ɵɵelementEnd();
	}
}
function AuthMenuItemComponent_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item")(1, "ion-label");
		ɵɵtext(2, "Loading....");
		ɵɵelementEnd()();
	}
}
function AuthMenuItemComponent_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item", 1)(1, "ion-label");
		ɵɵtext(2, "Authenticating....");
		ɵɵelementEnd()();
	}
}
function AuthMenuItemComponent_Conditional_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item", 2);
		ɵɵelement(1, "ion-icon", 4);
		ɵɵelementStart(2, "ion-label", 5);
		ɵɵtext(3, " Please sign in");
		ɵɵelementEnd()();
	}
}
function AuthMenuItemComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵtext(0);
		ɵɵpipe(1, "personNames");
	}
	if (rf & 2) ɵɵtextInterpolate1(" ", ɵɵpipeBind1(1, 1, ctx), " ");
}
function AuthMenuItemComponent_Conditional_6_Conditional_4_Conditional_0_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const user_r3 = ctx;
		ɵɵtextInterpolate1(" ", user_r3.displayName || user_r3.email || user_r3.phoneNumber || user_r3.uid, " ");
	}
}
function AuthMenuItemComponent_Conditional_6_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, AuthMenuItemComponent_Conditional_6_Conditional_4_Conditional_0_Template, 1, 1);
	if (rf & 2) {
		let tmp_2_0;
		ɵɵconditional((tmp_2_0 = (tmp_2_0 = ɵɵnextContext(2).$authState()) == null ? null : tmp_2_0.user) ? 0 : -1, tmp_2_0);
	}
}
function AuthMenuItemComponent_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 6);
		ɵɵlistener("click", function AuthMenuItemComponent_Conditional_6_Template_ion_item_click_0_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().closeMenu());
		});
		ɵɵelement(1, "ion-icon", 4);
		ɵɵelementStart(2, "ion-label", 7);
		ɵɵconditionalCreate(3, AuthMenuItemComponent_Conditional_6_Conditional_3_Template, 2, 3)(4, AuthMenuItemComponent_Conditional_6_Conditional_4_Template, 1, 1);
		ɵɵelementEnd();
		ɵɵelementStart(5, "ion-buttons", 8)(6, "ion-button", 9);
		ɵɵlistener("click", function AuthMenuItemComponent_Conditional_6_Template_ion_button_click_6_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().logout($event));
		});
		ɵɵelement(7, "ion-icon", 10);
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		let tmp_1_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵconditional((tmp_1_0 = (tmp_1_0 = ctx_r1.$user()) == null ? null : tmp_1_0.record == null ? null : tmp_1_0.record.names) ? 3 : 4, tmp_1_0);
	}
}
function AuthMenuItemComponent_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item");
		ɵɵtext(1);
		ɵɵpipe(2, "json");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate1(" ERROR: ", ɵɵpipeBind1(2, 1, ctx_r1.$err()));
	}
}
var AuthMenuItemComponent = class AuthMenuItemComponent {
	ngOnDestroy() {
		this.$destroyed.next();
		this.$destroyed.complete();
	}
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.navCtrl = inject(NavController);
		this.authStateService = inject(SneatAuthStateService);
		this.menuController = inject(MenuController);
		this.$user = signal(void 0, ...ngDevMode ? [{ debugName: "$user" }] : []);
		this.$err = signal(void 0, ...ngDevMode ? [{ debugName: "$err" }] : []);
		this.$authState = signal(void 0, ...ngDevMode ? [{ debugName: "$authState" }] : []);
		this.$authStatus = computed(() => this.$authState()?.status, ...ngDevMode ? [{ debugName: "$authStatus" }] : []);
		this.$isAuthenticating = computed(() => this.$authStatus() === "authenticating", ...ngDevMode ? [{ debugName: "$isAuthenticating" }] : []);
		this.$destroyed = new Subject();
		this.personName = personNames;
		const errorLogger = this.errorLogger;
		const authStateService = this.authStateService;
		inject(SneatUserService).userState.pipe(takeUntil(this.$destroyed)).subscribe(this.$user.set);
		authStateService.authState.pipe(takeUntil(this.$destroyed)).subscribe({
			next: this.$authState.set,
			error: (err) => {
				this.$err.set(err);
				errorLogger.logError("failed to get auth state");
			}
		});
	}
	closeMenu() {
		this.menuController.close().catch(this.errorLogger.logErrorHandler("Failed to close menu"));
	}
	logout(event) {
		event.stopPropagation();
		event.preventDefault();
		try {
			this.authStateService.signOut().then(() => {
				this.navCtrl.navigateBack("/signed-out").catch(this.errorLogger.logErrorHandler("Failed to navigate to signed out page"));
			}).catch(this.errorLogger.logErrorHandler("Failed to sign out"));
		} catch (e) {
			this.errorLogger.logError(e, "Failed to logout");
		}
		return false;
	}
	static {
		this.ɵfac = function AuthMenuItemComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || AuthMenuItemComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: AuthMenuItemComponent,
			selectors: [["sneat-auth-menu-item"]],
			decls: 8,
			vars: 5,
			consts: [
				["color", "light"],
				["routerLink", "login"],
				[
					"routerLink",
					"/login",
					"tappable",
					"true"
				],
				[
					"tappable",
					"true",
					"routerLink",
					"/my",
					"routerDirection",
					"forward"
				],
				[
					"slot",
					"start",
					"name",
					"person-circle-outline"
				],
				["color", "primary"],
				[
					"tappable",
					"true",
					"routerLink",
					"/my",
					"routerDirection",
					"forward",
					3,
					"click"
				],
				["color", "medium"],
				["slot", "end"],
				[
					"color",
					"medium",
					"title",
					"Sign-out",
					3,
					"click"
				],
				["name", "log-out-outline"]
			],
			template: function AuthMenuItemComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item-divider", 0);
					ɵɵconditionalCreate(1, AuthMenuItemComponent_Conditional_1_Template, 2, 0, "ion-label")(2, AuthMenuItemComponent_Conditional_2_Template, 2, 0, "ion-label");
					ɵɵelementEnd();
					ɵɵconditionalCreate(3, AuthMenuItemComponent_Conditional_3_Template, 3, 0, "ion-item")(4, AuthMenuItemComponent_Conditional_4_Template, 3, 0, "ion-item", 1);
					ɵɵconditionalCreate(5, AuthMenuItemComponent_Conditional_5_Template, 4, 0, "ion-item", 2);
					ɵɵconditionalCreate(6, AuthMenuItemComponent_Conditional_6_Template, 8, 1, "ion-item", 3);
					ɵɵconditionalCreate(7, AuthMenuItemComponent_Conditional_7_Template, 3, 3, "ion-item");
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵconditional(ctx.$authStatus() === "authenticated" ? 1 : 2);
					ɵɵadvance(2);
					ɵɵconditional(!ctx.$authState() ? 3 : ctx.$isAuthenticating() ? 4 : -1);
					ɵɵadvance(2);
					ɵɵconditional(ctx.$authStatus() === "notAuthenticated" ? 5 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.$authStatus() === "authenticated" ? 6 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.$err() ? 7 : -1);
				}
			},
			dependencies: [
				RouterModule,
				RouterLink,
				IonItemDivider,
				IonLabel,
				IonItem,
				IonIcon,
				IonButtons,
				IonButton,
				PersonNamesPipe,
				JsonPipe
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthMenuItemComponent, [{
		type: Component,
		args: [{
			selector: "sneat-auth-menu-item",
			imports: [
				RouterModule,
				PersonNamesPipe,
				IonItemDivider,
				IonLabel,
				IonItem,
				IonIcon,
				IonButtons,
				IonButton,
				JsonPipe
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ion-item-divider color=\"light\">\n  @if ($authStatus() === \"authenticated\") {\n    <ion-label>Signed in as</ion-label>\n  } @else {\n    <ion-label>Authentication</ion-label>\n  }\n</ion-item-divider>\n@if (!$authState()) {\n  <ion-item>\n    <ion-label>Loading....</ion-label>\n  </ion-item>\n} @else if ($isAuthenticating()) {\n  <ion-item routerLink=\"login\">\n    <ion-label>Authenticating....</ion-label>\n  </ion-item>\n}\n@if ($authStatus() === \"notAuthenticated\") {\n  <ion-item routerLink=\"/login\" tappable=\"true\">\n    <ion-icon slot=\"start\" name=\"person-circle-outline\" />\n    <ion-label color=\"primary\"> Please sign in</ion-label>\n  </ion-item>\n}\n@if ($authStatus() === \"authenticated\") {\n  <ion-item\n    tappable=\"true\"\n    routerLink=\"/my\"\n    routerDirection=\"forward\"\n    (click)=\"closeMenu()\"\n  >\n    <!--    <ion-buttons slot=\"start\" class=\"ion-no-margin\">-->\n    <!--      <ion-button disabled color=\"medium\" >-->\n    <!--        <ion-icon  slot=\"start\" name=\"person-circle-outline\"></ion-icon>-->\n    <!--      </ion-button>-->\n    <!--    </ion-buttons>-->\n    <ion-icon slot=\"start\" name=\"person-circle-outline\" />\n\n    <ion-label color=\"medium\">\n      @if ($user()?.record?.names; as names) {\n        {{ names | personNames }}\n      } @else {\n        @if ($authState()?.user; as user) {\n          {{ user.displayName || user.email || user.phoneNumber || user.uid }}\n        }\n      }\n    </ion-label>\n\n    <ion-buttons slot=\"end\">\n      <!--		<ion-button color=\"medium\" title=\"Settings\">-->\n      <!--			<ion-icon name=\"settings-outline\"></ion-icon>-->\n      <!--		</ion-button>-->\n      <ion-button color=\"medium\" title=\"Sign-out\" (click)=\"logout($event)\">\n        <ion-icon name=\"log-out-outline\" />\n      </ion-button>\n    </ion-buttons>\n  </ion-item>\n}\n@if ($err()) {\n  <ion-item> ERROR: {{ $err() | json }}</ion-item>\n}\n"
		}]
	}], () => [], null);
})();
//#endregion
export { UserRequiredFieldsService as a, authRoutes as c, UserAuthAccountsComponent as i, PersonNamesPipe as n, UserRequiredFieldsModalComponent as o, personNames as r, SneatAuthRoutingModule as s, AuthMenuItemComponent as t };
