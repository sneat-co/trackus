import { Bi as signal, I as EventEmitter, c as computed, ga as ɵɵrestoreView, ha as ɵɵresetView, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { As as ɵɵtextInterpolate1, Fo as ɵɵnextContext, Gt as ChangeDetectionStrategy, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Ks as ɵɵviewQuerySignal, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, S as ViewChild, Wo as ɵɵproperty, Yi as ɵɵadvance, ao as ɵɵelementStart, do as ɵɵgetCurrentView, eo as ɵɵelement, fa as ɵɵcontrol, gt as viewChild, io as ɵɵelementEnd, ks as ɵɵtextInterpolate, la as ɵɵconditionalCreate, pa as ɵɵcontrolCreate, sa as ɵɵconditional, ts as ɵɵqueryAdvance, za as ɵɵdefineComponent, zn as Output } from "./core-IEeiALod.js";
import { Qn as Subject, g as takeUntil } from "./esm5-qvI8PXzX.js";
import { toSignal } from "./@angular_core_rxjs-interop.js";
import { l as sendPasswordResetEmail, t as Auth, u as sendSignInLinkToEmail } from "./angular-fire-auth-CoU2KF9c.js";
import { A as ActivatedRoute } from "./router-C2cUJRl8.js";
import { EmailValidator, FormsModule, NgControlStatus, NgModel, RequiredValidator } from "./@angular_forms.js";
import { E as IonContent, F as IonIcon, H as IonItem, J as IonLabel, Mt as IonSpinner, N as IonGrid, P as IonHeader, Rt as IonText, St as IonRow, T as IonCol, Tt as IonSegmentButton, U as IonItemDivider, Vt as IonTitle, Wt as IonToolbar, Xt as ToastController, Y as IonList, _ as IonButtons, d as IonBackButton, dn as NavController, g as IonButton, v as IonCard, wt as IonSegment, y as IonCardContent, z as IonInput } from "./ionic-angular-standalone-It7wO93k.js";
import { Z as APP_INFO, n as ErrorLogger, s as currentSpacePath, t as AnalyticsService } from "./sneat-core-BJS6YnLH.js";
import { SneatApiService } from "./@sneat_api.js";
import { F as signInWithEmailAndPassword, k as sendEmailVerification, m as createUserWithEmailAndPassword, q as Capacitor } from "./index.esm-Ct_48lif.js";
import { c as LoginEventsHandler, f as AuthStatuses, g as RandomIdService, n as UserRecordService, p as SneatAuthStateService, t as SneatUserService } from "./sneat-auth-core-CdGyliH7.js";
import { t as LoginWithTelegramComponent } from "./login-with-telegram.component-DEyQJvkX.js";
import { ClassName, SneatBaseComponent, createSetFocusToInput } from "./@sneat_ui.js";
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/login-page/email-login-form/email-login-form.component.js
var _c0 = ["emailInput"];
var _c1 = ["spaceTitleInput"];
function EmailLoginFormComponent_Case_17_Conditional_5_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item")(1, "ion-label", 16);
		ɵɵtext(2, "Company name");
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-input", 17, 0);
		ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Case_17_Conditional_5_Template_ion_input_ngModelChange_3_listener($event) {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext(2).spaceTitle.set($event));
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance(3);
		ɵɵproperty("ngModel", ctx_r1.spaceTitle());
		ɵɵcontrol();
	}
}
function EmailLoginFormComponent_Case_17_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item")(1, "ion-label", 9);
		ɵɵelement(2, "ion-icon", 13);
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-input", 14);
		ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Case_17_Template_ion_input_ngModelChange_3_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().firstName.set($event));
		})("keyup.enter", function EmailLoginFormComponent_Case_17_Template_ion_input_keyup_enter_3_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().keyupEnter());
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementStart(4, "ion-input", 15);
		ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Case_17_Template_ion_input_ngModelChange_4_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().lastName.set($event));
		})("keyup.enter", function EmailLoginFormComponent_Case_17_Template_ion_input_keyup_enter_4_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().keyupEnter());
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementEnd();
		ɵɵconditionalCreate(5, EmailLoginFormComponent_Case_17_Conditional_5_Template, 5, 1, "ion-item");
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵproperty("ngModel", ctx_r1.firstName())("disabled", !!ctx_r1.signingWith());
		ɵɵcontrol();
		ɵɵadvance();
		ɵɵproperty("ngModel", ctx_r1.lastName())("disabled", !!ctx_r1.signingWith());
		ɵɵcontrol();
		ɵɵadvance();
		ɵɵconditional(ctx_r1.appInfo.requiredSpaceType === "company" ? 5 : -1);
	}
}
function EmailLoginFormComponent_Case_18_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item")(1, "ion-label", 22);
		ɵɵtext(2, "Wrong password");
		ɵɵelementEnd()();
	}
}
function EmailLoginFormComponent_Case_18_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item")(1, "ion-label", 9);
		ɵɵelement(2, "ion-icon", 18);
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-input", 19);
		ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Case_18_Template_ion_input_ngModelChange_3_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext().password.set($event));
		})("keyup.enter", function EmailLoginFormComponent_Case_18_Template_ion_input_keyup_enter_3_listener() {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext().keyupEnter());
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementStart(4, "ion-buttons", 20)(5, "ion-button", 21);
		ɵɵlistener("click", function EmailLoginFormComponent_Case_18_Template_ion_button_click_5_listener() {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext().resetPassword());
		});
		ɵɵelementStart(6, "ion-label");
		ɵɵtext(7, "Forgot? Reset!");
		ɵɵelementEnd()()()();
		ɵɵconditionalCreate(8, EmailLoginFormComponent_Case_18_Conditional_8_Template, 3, 0, "ion-item");
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵproperty("ngModel", ctx_r1.password())("disabled", !!ctx_r1.signingWith());
		ɵɵcontrol();
		ɵɵadvance(2);
		ɵɵproperty("disabled", !ctx_r1.validEmail);
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.wrongPassword() ? 8 : -1);
	}
}
function EmailLoginFormComponent_Case_20_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label");
		ɵɵtext(1, "Signing up...");
		ɵɵelementEnd();
		ɵɵelement(2, "ion-spinner", 25);
	}
}
function EmailLoginFormComponent_Case_20_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label");
		ɵɵtext(1, "Sign up");
		ɵɵelementEnd();
	}
}
function EmailLoginFormComponent_Case_20_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 23);
		ɵɵlistener("click", function EmailLoginFormComponent_Case_20_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext().signUp());
		});
		ɵɵelement(1, "ion-icon", 24);
		ɵɵconditionalCreate(2, EmailLoginFormComponent_Case_20_Conditional_2_Template, 3, 0)(3, EmailLoginFormComponent_Case_20_Conditional_3_Template, 2, 0, "ion-label");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("disabled", !!ctx_r1.signingWith() || !ctx_r1.validEmail || !ctx_r1.firstName() && !ctx_r1.lastName());
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.signingWith() === "email" ? 2 : 3);
	}
}
function EmailLoginFormComponent_Case_21_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label");
		ɵɵtext(1, "Signing in...");
		ɵɵelementEnd();
		ɵɵelement(2, "ion-spinner", 25);
	}
}
function EmailLoginFormComponent_Case_21_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label")(1, "b");
		ɵɵtext(2, "Sign in");
		ɵɵelementEnd();
		ɵɵtext(3, "\xA0");
		ɵɵelementStart(4, "ion-text", 29);
		ɵɵtext(5, "with password ");
		ɵɵelementEnd()();
	}
}
function EmailLoginFormComponent_Case_21_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 23);
		ɵɵlistener("click", function EmailLoginFormComponent_Case_21_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext().signIn());
		});
		ɵɵelement(1, "ion-icon", 24);
		ɵɵconditionalCreate(2, EmailLoginFormComponent_Case_21_Conditional_2_Template, 3, 0)(3, EmailLoginFormComponent_Case_21_Conditional_3_Template, 6, 0, "ion-label");
		ɵɵelementEnd();
		ɵɵelementStart(4, "ion-button", 26);
		ɵɵtext(5, " or ");
		ɵɵelementEnd();
		ɵɵelementStart(6, "ion-button", 27);
		ɵɵlistener("click", function EmailLoginFormComponent_Case_21_Template_ion_button_click_6_listener() {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext().sendSignInLink());
		});
		ɵɵelement(7, "ion-icon", 28);
		ɵɵelementStart(8, "ion-label");
		ɵɵtext(9, "Get sign-in link");
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("disabled", !!ctx_r1.signingWith() || !ctx_r1.validEmail || !ctx_r1.password());
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.signingWith() === "email" ? 2 : 3);
		ɵɵadvance(4);
		ɵɵproperty("disabled", !ctx_r1.validEmail || ctx_r1.signingWith());
	}
}
var EmailLoginFormComponent = class EmailLoginFormComponent {
	constructor() {
		this.appInfo = inject(APP_INFO);
		this.analyticsService = inject(AnalyticsService);
		this.errorLogger = inject(ErrorLogger);
		this.toastController = inject(ToastController);
		this.afAuth = inject(Auth);
		this.randomIdService = inject(RandomIdService);
		this.sneatApiService = inject(SneatApiService);
		this.userRecordService = inject(UserRecordService);
		this.sign = signal("up", ...ngDevMode ? [{ debugName: "sign" }] : []);
		this.email = signal("", ...ngDevMode ? [{ debugName: "email" }] : []);
		this.password = signal("", ...ngDevMode ? [{ debugName: "password" }] : []);
		this.firstName = signal("", ...ngDevMode ? [{ debugName: "firstName" }] : []);
		this.lastName = signal("", ...ngDevMode ? [{ debugName: "lastName" }] : []);
		this.spaceTitle = signal("", ...ngDevMode ? [{ debugName: "spaceTitle" }] : []);
		this.wrongPassword = signal(false, ...ngDevMode ? [{ debugName: "wrongPassword" }] : []);
		this.signingWith = signal(void 0, ...ngDevMode ? [{ debugName: "signingWith" }] : []);
		this.signingWithChange = new EventEmitter();
		this.loggedIn = new EventEmitter();
		this.emailInput = viewChild("emailInput", ...ngDevMode ? [{ debugName: "emailInput" }] : []);
		this.spaceTitleInput = viewChild("spaceTitleInput", ...ngDevMode ? [{ debugName: "spaceTitleInput" }] : []);
		this.setFocusToInput = createSetFocusToInput(this.errorLogger);
		const email = localStorage.getItem("emailForSignIn") || "";
		this.email.set(email);
		if (email) this.sign.set("in");
	}
	get validEmail() {
		const email = this.email(), i = email?.indexOf("@");
		return i > 0 && i < email.length - 1;
	}
	getFirebaseAuth() {
		return this.afAuth;
	}
	async signUp() {
		if (!this.firstName()) return;
		const email = this.email().trim();
		this.email.set(email);
		const firstName = this.firstName().trim();
		const lastName = this.lastName().trim();
		if (!email) {
			alert("Email is a required field");
			return;
		}
		if (!firstName) {
			alert("First name is a required field");
			return;
		}
		if (!lastName) {
			alert("Last name is a required field");
			return;
		}
		const spaceTitle = this.spaceTitle().trim();
		this.spaceTitle.set(spaceTitle);
		if (this.appInfo.requiredSpaceType && !spaceTitle) {
			alert("Company title is a required field");
			this.setFocusToSpaceTitle();
			return;
		}
		localStorage.setItem("emailForSignIn", email);
		const password = this.randomIdService.newRandomId({ len: 9 });
		this.setSigningWith("email");
		try {
			const userCredential = await createUserWithEmailAndPassword(this.getFirebaseAuth(), email, password);
			this.sendVerificationEmail(userCredential);
			userCredential.user?.getIdToken().then((token) => {
				this.sneatApiService.setApiAuthToken(token);
				const request = {
					authProvider: "password",
					email,
					ianaTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
					names: {
						firstName,
						lastName
					},
					space: this.appInfo.requiredSpaceType ? {
						type: this.appInfo.requiredSpaceType,
						title: spaceTitle
					} : void 0
				};
				this.userRecordService.initUserRecord(request).subscribe({
					next: () => this.onLoggedIn(userCredential),
					error: (err) => {
						this.analyticsService.logEvent("FailedToSetUserTitle");
						this.errorLogger.logError(err, "Failed to set user title", { feedback: false });
						this.onLoggedIn(userCredential);
					}
				});
			}).catch(this.errorHandler("Failed to get Firebase ID token", "FirebaseGetIdTokenFailed"));
		} catch (e) {
			this.handleError(e, "Failed to sign up with email", "FailedToSignUpWithEmail");
		}
	}
	keyupEnter() {
		switch (this.sign()) {
			case "in":
				this.signIn();
				break;
			case "up":
				this.signUp().catch(() => this.errorHandler("Failed to sign up"));
				break;
		}
	}
	signIn() {
		this.setSigningWith("email");
		this.email.set(this.email().trim());
		this.wrongPassword.set(false);
		this.saveEmailForReuse();
		signInWithEmailAndPassword(this.getFirebaseAuth(), this.email(), this.password()).then((userCredential) => {
			this.onLoggedIn(userCredential);
		}).catch(this.errorHandler("Failed to sign in with email & password", "email"));
	}
	saveEmailForReuse() {
		localStorage.setItem("emailForSignIn", this.email());
	}
	sendSignInLink() {
		this.setSigningWith("emailLink");
		this.email.set(this.email().trim());
		this.saveEmailForReuse();
		sendSignInLinkToEmail(this.afAuth, this.email(), {
			url: document.baseURI + "sign-in-from-email-link",
			handleCodeInApp: true
		}).then(() => {
			this.showToast(`Sign-in link has been sent to email: ${this.email()}`);
			this.setSigningWith(void 0);
		}).catch(this.errorHandler("Failed to send sign in link to email", "FailedToSendSignInLinkToEmail"));
	}
	showToast(message) {
		this.toastController.create({
			message,
			position: "middle",
			keyboardClose: true,
			duration: 3e3,
			color: "tertiary",
			icon: "send-outline",
			buttons: [{
				icon: "close",
				role: "cancel"
			}]
		}).then((toast) => {
			toast.present().catch(this.errorLogger.logErrorHandler("Failed to present toast about password reset email sent success"));
		});
	}
	resetPassword() {
		this.setSigningWith("resetPassword");
		sendPasswordResetEmail(this.afAuth, this.email()).then(() => {
			this.setSigningWith(void 0);
			this.showToast(`Password reset link has been sent to email: ${this.email()}`);
		}).catch(this.errorHandler("Failed to send password reset email", "FailedToSendPasswordResetEmail"));
	}
	sendVerificationEmail(userCredential) {
		setTimeout(async () => {
			try {
				await sendEmailVerification(userCredential.user);
			} catch (e) {
				this.handleError(e, "Failed to send verification email");
			}
		});
	}
	onLoggedIn(userCredential) {
		this.loggedIn.emit(userCredential);
	}
	errorHandler(m, eventName, eventParams) {
		return (err) => this.handleError(err, m, eventName, eventParams);
	}
	handleError(err, m, eventName, eventParams) {
		this.setSigningWith(void 0);
		if (eventName) this.analyticsService.logEvent(eventName, eventParams);
		if (err.code === "auth/wrong-password") {
			this.wrongPassword.set(true);
			return;
		}
		this.errorLogger.logError(err, m, { report: !err.code });
	}
	setSigningWith(signingWith) {
		this.signingWith.set(signingWith);
		this.signingWithChange.emit(signingWith);
	}
	signChanged() {
		this.setFocusToEmail();
	}
	ionViewDidEnter() {
		this.setFocusToEmail();
	}
	setFocusToEmail() {
		this.setFocusToInput(void 0);
	}
	setFocusToSpaceTitle() {
		this.setFocusToInput(void 0);
	}
	static {
		this.ɵfac = function EmailLoginFormComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || EmailLoginFormComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: EmailLoginFormComponent,
			selectors: [["sneat-email-login-form"]],
			viewQuery: function EmailLoginFormComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuerySignal(ctx.emailInput, _c0, 5)(ctx.spaceTitleInput, _c1, 5);
				if (rf & 2) ɵɵqueryAdvance(2);
			},
			outputs: {
				signingWithChange: "signingWithChange",
				loggedIn: "loggedIn"
			},
			decls: 22,
			vars: 5,
			consts: [
				["teamTitleInput", ""],
				[1, "ion-padding-horizontal"],
				[
					"color",
					"light",
					1,
					"ion-no-padding"
				],
				[
					3,
					"ngModelChange",
					"ionChange",
					"ngModel"
				],
				["value", "up"],
				[
					"name",
					"person-add",
					1,
					"ion-margin-end"
				],
				["value", "in"],
				["name", "enter-outline"],
				[1, "ion-no-padding"],
				[1, "ion-margin-end"],
				["name", "mail-outline"],
				[
					"email",
					"",
					"type",
					"email",
					"name",
					"email",
					"id",
					"email",
					"required",
					"",
					"placeholder",
					"my@work-or-personal.email",
					3,
					"ngModelChange",
					"keyup.enter",
					"disabled",
					"ngModel"
				],
				[3, "disabled"],
				["name", "person-add-outline"],
				[
					"name",
					"first_name",
					"placeholder",
					"First name",
					"type",
					"text",
					"required",
					"",
					3,
					"ngModelChange",
					"keyup.enter",
					"ngModel",
					"disabled"
				],
				[
					"name",
					"last_name",
					"placeholder",
					"Last name",
					"type",
					"text",
					"required",
					"",
					3,
					"ngModelChange",
					"keyup.enter",
					"ngModel",
					"disabled"
				],
				["position", "stacked"],
				[
					"placeholder",
					"required",
					"required",
					"",
					3,
					"ngModelChange",
					"ngModel"
				],
				["name", "key-outline"],
				[
					"placeholder",
					"Password",
					"type",
					"password",
					"required",
					"",
					3,
					"ngModelChange",
					"keyup.enter",
					"ngModel",
					"disabled"
				],
				["slot", "end"],
				[
					"color",
					"danger",
					"title",
					"Send email with a link to reset password ",
					3,
					"click",
					"disabled"
				],
				["color", "danger"],
				[
					3,
					"click",
					"disabled"
				],
				[
					"name",
					"enter-outline",
					"slot",
					"start"
				],
				[
					"slot",
					"end",
					"name",
					"lines-small",
					1,
					"ion-margin-start"
				],
				[
					"disabled",
					"disabled",
					"fill",
					"clear",
					"color",
					"medium"
				],
				[
					"size",
					"small",
					"fill",
					"outline",
					"color",
					"tertiary",
					3,
					"click",
					"disabled"
				],
				[
					"name",
					"mail-outline",
					"slot",
					"start"
				],
				[
					"color",
					"light",
					2,
					"text-transform",
					"none"
				]
			],
			template: function EmailLoginFormComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelement(0, "div", 1);
					ɵɵelementStart(1, "ion-card")(2, "ion-item-divider", 2)(3, "ion-segment", 3);
					ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Template_ion_segment_ngModelChange_3_listener($event) {
						return ctx.sign.set($event);
					})("ionChange", function EmailLoginFormComponent_Template_ion_segment_ionChange_3_listener() {
						return ctx.signChanged();
					});
					ɵɵelementStart(4, "ion-segment-button", 4);
					ɵɵelement(5, "ion-icon", 5);
					ɵɵelementStart(6, "ion-label");
					ɵɵtext(7, "Sign up");
					ɵɵelementEnd()();
					ɵɵelementStart(8, "ion-segment-button", 6);
					ɵɵelement(9, "ion-icon", 7);
					ɵɵelementStart(10, "ion-label");
					ɵɵtext(11, "Sign in");
					ɵɵelementEnd()()();
					ɵɵcontrolCreate();
					ɵɵelementEnd();
					ɵɵelementStart(12, "ion-card-content", 8)(13, "ion-item")(14, "ion-label", 9);
					ɵɵelement(15, "ion-icon", 10);
					ɵɵelementEnd();
					ɵɵelementStart(16, "ion-input", 11);
					ɵɵlistener("ngModelChange", function EmailLoginFormComponent_Template_ion_input_ngModelChange_16_listener($event) {
						return ctx.email.set($event);
					})("keyup.enter", function EmailLoginFormComponent_Template_ion_input_keyup_enter_16_listener() {
						return ctx.keyupEnter();
					});
					ɵɵelementEnd();
					ɵɵcontrolCreate();
					ɵɵelementEnd();
					ɵɵconditionalCreate(17, EmailLoginFormComponent_Case_17_Template, 6, 5)(18, EmailLoginFormComponent_Case_18_Template, 9, 4);
					ɵɵelementEnd();
					ɵɵelementStart(19, "ion-card-content");
					ɵɵconditionalCreate(20, EmailLoginFormComponent_Case_20_Template, 4, 2, "ion-button", 12)(21, EmailLoginFormComponent_Case_21_Template, 10, 3);
					ɵɵelementEnd()();
				}
				if (rf & 2) {
					let tmp_5_0;
					let tmp_6_0;
					ɵɵadvance(3);
					ɵɵproperty("ngModel", ctx.sign());
					ɵɵcontrol();
					ɵɵadvance(13);
					ɵɵproperty("disabled", !!ctx.signingWith())("ngModel", ctx.email());
					ɵɵcontrol();
					ɵɵadvance();
					ɵɵconditional((tmp_5_0 = ctx.sign()) === "up" ? 17 : tmp_5_0 === "in" ? 18 : -1);
					ɵɵadvance(3);
					ɵɵconditional((tmp_6_0 = ctx.sign()) === "up" ? 20 : tmp_6_0 === "in" ? 21 : -1);
				}
			},
			dependencies: [
				FormsModule,
				NgControlStatus,
				RequiredValidator,
				EmailValidator,
				NgModel,
				IonCard,
				IonItemDivider,
				IonSegment,
				IonSegmentButton,
				IonIcon,
				IonLabel,
				IonCardContent,
				IonItem,
				IonInput,
				IonSpinner,
				IonText,
				IonButton,
				IonButtons
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmailLoginFormComponent, [{
		type: Component,
		args: [{
			selector: "sneat-email-login-form",
			changeDetection: ChangeDetectionStrategy.OnPush,
			imports: [
				FormsModule,
				IonCard,
				IonItemDivider,
				IonSegment,
				IonSegmentButton,
				IonIcon,
				IonLabel,
				IonCardContent,
				IonItem,
				IonInput,
				IonSpinner,
				IonText,
				IonButton,
				IonButtons
			],
			template: "<div class=\"ion-padding-horizontal\"></div>\n<ion-card>\n  <ion-item-divider color=\"light\" class=\"ion-no-padding\">\n    <ion-segment [ngModel]=\"sign()\" (ngModelChange)=\"sign.set($event)\" (ionChange)=\"signChanged()\">\n      <ion-segment-button value=\"up\">\n        <ion-icon name=\"person-add\" class=\"ion-margin-end\"></ion-icon>\n        <ion-label>Sign up</ion-label>\n      </ion-segment-button>\n      <ion-segment-button value=\"in\">\n        <ion-icon name=\"enter-outline\" />\n        <ion-label>Sign in</ion-label>\n      </ion-segment-button>\n    </ion-segment>\n  </ion-item-divider>\n  <!--	<ion-item-divider color=\"light\">-->\n  <!--		<ion-label color=\"medium\" style=\"text-align: center; width: 100%\">-->\n  <!--			Or login with email-->\n  <!--		</ion-label>-->\n  <!--	</ion-item-divider>-->\n  <ion-card-content class=\"ion-no-padding\">\n    <ion-item>\n      <ion-label class=\"ion-margin-end\">\n        <ion-icon name=\"mail-outline\" />\n      </ion-label>\n      <ion-input\n        [disabled]=\"!!signingWith()\"\n        [ngModel]=\"email()\" (ngModelChange)=\"email.set($event)\"\n        email\n        type=\"email\"\n        name=\"email\"\n        id=\"email\"\n        required\n        placeholder=\"my@work-or-personal.email\"\n        (keyup.enter)=\"keyupEnter()\"\n      />\n    </ion-item>\n    @switch (sign()) {\n      @case (\"up\") {\n        <ion-item>\n          <ion-label class=\"ion-margin-end\">\n            <ion-icon name=\"person-add-outline\" />\n          </ion-label>\n          <ion-input\n            name=\"first_name\"\n            placeholder=\"First name\"\n            [ngModel]=\"firstName()\" (ngModelChange)=\"firstName.set($event)\"\n            type=\"text\"\n            required\n            (keyup.enter)=\"keyupEnter()\"\n            [disabled]=\"!!signingWith()\"\n          />\n          <ion-input\n            name=\"last_name\"\n            placeholder=\"Last name\"\n            [ngModel]=\"lastName()\" (ngModelChange)=\"lastName.set($event)\"\n            type=\"text\"\n            required\n            (keyup.enter)=\"keyupEnter()\"\n            [disabled]=\"!!signingWith()\"\n          />\n        </ion-item>\n        @if (appInfo.requiredSpaceType === \"company\") {\n          <ion-item>\n            <ion-label position=\"stacked\">Company name</ion-label>\n            <ion-input\n              #teamTitleInput\n              placeholder=\"required\"\n              required\n              [ngModel]=\"spaceTitle()\" (ngModelChange)=\"spaceTitle.set($event)\"\n            />\n          </ion-item>\n        }\n      }\n      @case (\"in\") {\n        <ion-item>\n          <ion-label class=\"ion-margin-end\">\n            <ion-icon name=\"key-outline\" />\n          </ion-label>\n          <ion-input\n            [ngModel]=\"password()\" (ngModelChange)=\"password.set($event)\"\n            placeholder=\"Password\"\n            type=\"password\"\n            required\n            (keyup.enter)=\"keyupEnter()\"\n            [disabled]=\"!!signingWith()\"\n          />\n          <ion-buttons slot=\"end\">\n            <ion-button\n              color=\"danger\"\n              [disabled]=\"!validEmail\"\n              (click)=\"resetPassword()\"\n              title=\"Send email with a link to reset password \"\n            >\n              <ion-label>Forgot? Reset!</ion-label>\n            </ion-button>\n          </ion-buttons>\n        </ion-item>\n        @if (wrongPassword()) {\n          <ion-item>\n            <ion-label color=\"danger\">Wrong password</ion-label>\n          </ion-item>\n        }\n      }\n    }\n  </ion-card-content>\n  <ion-card-content>\n    @switch (sign()) {\n      @case (\"up\") {\n        <ion-button\n          [disabled]=\"!!signingWith() || !validEmail || (!firstName() && !lastName())\"\n          (click)=\"signUp()\"\n        >\n          <ion-icon name=\"enter-outline\" slot=\"start\" />\n          @if (signingWith() === \"email\") {\n            <ion-label>Signing up...</ion-label>\n            <ion-spinner\n              class=\"ion-margin-start\"\n              slot=\"end\"\n              name=\"lines-small\"\n            />\n          } @else {\n            <ion-label>Sign up</ion-label>\n          }\n        </ion-button>\n      }\n      @case (\"in\") {\n        <ion-button\n          [disabled]=\"!!signingWith() || !validEmail || !password()\"\n          (click)=\"signIn()\"\n        >\n          <ion-icon name=\"enter-outline\" slot=\"start\" />\n          @if (signingWith() === \"email\") {\n            <ion-label>Signing in...</ion-label>\n            <ion-spinner\n              class=\"ion-margin-start\"\n              slot=\"end\"\n              name=\"lines-small\"\n            />\n          } @else {\n            <ion-label>\n              <b>Sign in</b>&nbsp;<ion-text\n                color=\"light\"\n                style=\"text-transform: none\"\n                >with password\n              </ion-text>\n            </ion-label>\n          }\n        </ion-button>\n        <ion-button disabled=\"disabled\" fill=\"clear\" color=\"medium\">\n          or\n        </ion-button>\n        <ion-button\n          size=\"small\"\n          [disabled]=\"!validEmail || signingWith()\"\n          (click)=\"sendSignInLink()\"\n          fill=\"outline\"\n          color=\"tertiary\"\n        >\n          <ion-icon name=\"mail-outline\" slot=\"start\" />\n          <ion-label>Get sign-in link</ion-label>\n        </ion-button>\n      }\n    }\n  </ion-card-content>\n</ion-card>\n"
		}]
	}], () => [], {
		signingWithChange: [{ type: Output }],
		loggedIn: [{ type: Output }],
		emailInput: [{
			type: ViewChild,
			args: ["emailInput", { isSignal: true }]
		}],
		spaceTitleInput: [{
			type: ViewChild,
			args: ["spaceTitleInput", { isSignal: true }]
		}]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/login-page/login-page.component.js
function LoginPageComponent_Conditional_7_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "p", 10);
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r0.reasonDetail);
	}
}
function LoginPageComponent_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card", 3)(1, "ion-card-content")(2, "h2", 9);
		ɵɵtext(3);
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, LoginPageComponent_Conditional_7_Conditional_4_Template, 2, 1, "p", 10);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵtextInterpolate(ctx_r0.reason);
		ɵɵadvance();
		ɵɵconditional(ctx_r0.reasonDetail ? 4 : -1);
	}
}
function LoginPageComponent_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card", 3)(1, "ion-card-content")(2, "p");
		ɵɵtext(3, "Please sign in to join a team");
		ɵɵelementEnd()()();
	}
}
function LoginPageComponent_Conditional_15_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵtext(0, " You are already signed in as ");
		ɵɵelementStart(1, "strong");
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵtext(3, ". ");
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext(2);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r0.signedInAs());
	}
}
function LoginPageComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " You are already signed in. ");
}
function LoginPageComponent_Conditional_15_Template(rf, ctx) {
	if (rf & 1) {
		const _r2 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-card", 7)(1, "ion-card-content")(2, "p");
		ɵɵconditionalCreate(3, LoginPageComponent_Conditional_15_Conditional_3_Template, 4, 1)(4, LoginPageComponent_Conditional_15_Conditional_4_Template, 1, 0);
		ɵɵelementEnd();
		ɵɵelementStart(5, "ion-button", 11);
		ɵɵlistener("click", function LoginPageComponent_Conditional_15_Template_ion_button_click_5_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().continueToApp());
		});
		ɵɵtext(6, "Continue");
		ɵɵelementEnd();
		ɵɵelementStart(7, "ion-button", 12);
		ɵɵlistener("click", function LoginPageComponent_Conditional_15_Template_ion_button_click_7_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().reLogin());
		});
		ɵɵtext(8, " Re-login as someone else ");
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵconditional(ctx_r0.signedInAs() ? 3 : 4);
	}
}
function LoginPageComponent_Conditional_16_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-row")(1, "ion-col")(2, "div", 32);
		ɵɵelement(3, "sneat-login-with-telegram");
		ɵɵelementEnd()()();
	}
}
function LoginPageComponent_Conditional_16_Conditional_11_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 19);
}
function LoginPageComponent_Conditional_16_Conditional_12_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 20);
}
function LoginPageComponent_Conditional_16_Conditional_18_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 19);
}
function LoginPageComponent_Conditional_16_Conditional_19_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 22);
}
function LoginPageComponent_Conditional_16_Conditional_26_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 24);
}
function LoginPageComponent_Conditional_16_Conditional_27_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 25);
}
function LoginPageComponent_Conditional_16_Conditional_33_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 27);
}
function LoginPageComponent_Conditional_16_Conditional_34_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 28);
}
function LoginPageComponent_Conditional_16_Conditional_41_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 30);
}
function LoginPageComponent_Conditional_16_Conditional_42_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 31);
}
function LoginPageComponent_Conditional_16_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "sneat-email-login-form", 13);
		ɵɵlistener("signingWithChange", function LoginPageComponent_Conditional_16_Template_sneat_email_login_form_signingWithChange_0_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().onEmailFormStatusChanged());
		})("loggedIn", function LoginPageComponent_Conditional_16_Template_sneat_email_login_form_loggedIn_0_listener($event) {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().onLoggedIn($event));
		});
		ɵɵelementEnd();
		ɵɵelementStart(1, "ion-card")(2, "ion-item-divider", 0)(3, "ion-label", 14);
		ɵɵtext(4, " Quick login ");
		ɵɵelementEnd()();
		ɵɵelementStart(5, "ion-grid", 15);
		ɵɵconditionalCreate(6, LoginPageComponent_Conditional_16_Conditional_6_Template, 4, 0, "ion-row");
		ɵɵelementStart(7, "ion-row")(8, "ion-col", 16)(9, "ion-list", 17)(10, "ion-item", 18);
		ɵɵlistener("click", function LoginPageComponent_Conditional_16_Template_ion_item_click_10_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().loginWith("google.com"));
		});
		ɵɵconditionalCreate(11, LoginPageComponent_Conditional_16_Conditional_11_Template, 1, 0, "ion-spinner", 19)(12, LoginPageComponent_Conditional_16_Conditional_12_Template, 1, 0, "ion-icon", 20);
		ɵɵelementStart(13, "ion-label", 21);
		ɵɵtext(14, " Login with Google");
		ɵɵelementEnd()()()();
		ɵɵelementStart(15, "ion-col", 16)(16, "ion-list", 17)(17, "ion-item", 18);
		ɵɵlistener("click", function LoginPageComponent_Conditional_16_Template_ion_item_click_17_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().loginWith("apple.com"));
		});
		ɵɵconditionalCreate(18, LoginPageComponent_Conditional_16_Conditional_18_Template, 1, 0, "ion-spinner", 19)(19, LoginPageComponent_Conditional_16_Conditional_19_Template, 1, 0, "ion-icon", 22);
		ɵɵelementStart(20, "ion-label", 23);
		ɵɵtext(21, " Login with Apple");
		ɵɵelementEnd()()()()();
		ɵɵelementStart(22, "ion-row")(23, "ion-col", 16)(24, "ion-list", 17)(25, "ion-item", 18);
		ɵɵlistener("click", function LoginPageComponent_Conditional_16_Template_ion_item_click_25_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().loginWith("microsoft.com"));
		});
		ɵɵconditionalCreate(26, LoginPageComponent_Conditional_16_Conditional_26_Template, 1, 0, "ion-spinner", 24)(27, LoginPageComponent_Conditional_16_Conditional_27_Template, 1, 0, "ion-icon", 25);
		ɵɵelementStart(28, "ion-label", 26);
		ɵɵtext(29, "Login with Microsoft");
		ɵɵelementEnd()()()();
		ɵɵelementStart(30, "ion-col", 16)(31, "ion-list", 17)(32, "ion-item", 18);
		ɵɵlistener("click", function LoginPageComponent_Conditional_16_Template_ion_item_click_32_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().loginWith("facebook.com"));
		});
		ɵɵconditionalCreate(33, LoginPageComponent_Conditional_16_Conditional_33_Template, 1, 0, "ion-spinner", 27)(34, LoginPageComponent_Conditional_16_Conditional_34_Template, 1, 0, "ion-icon", 28);
		ɵɵelementStart(35, "ion-label", 29);
		ɵɵtext(36, "Login with Facebook");
		ɵɵelementEnd()()()()();
		ɵɵelementStart(37, "ion-row")(38, "ion-col", 16)(39, "ion-list", 17)(40, "ion-item", 18);
		ɵɵlistener("click", function LoginPageComponent_Conditional_16_Template_ion_item_click_40_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().loginWith("github.com"));
		});
		ɵɵconditionalCreate(41, LoginPageComponent_Conditional_16_Conditional_41_Template, 1, 0, "ion-spinner", 30)(42, LoginPageComponent_Conditional_16_Conditional_42_Template, 1, 0, "ion-icon", 31);
		ɵɵelementStart(43, "ion-label", 3);
		ɵɵtext(44, "Login with GitHub");
		ɵɵelementEnd()()()()()()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(6);
		ɵɵconditional(!ctx_r0.isNativePlatform ? 6 : -1);
		ɵɵadvance(4);
		ɵɵproperty("disabled", !!ctx_r0.signingWith());
		ɵɵadvance();
		ɵɵconditional(ctx_r0.signingWith() === "google.com" ? 11 : 12);
		ɵɵadvance(6);
		ɵɵproperty("disabled", !!ctx_r0.signingWith());
		ɵɵadvance();
		ɵɵconditional(ctx_r0.signingWith() === "apple.com" ? 18 : 19);
		ɵɵadvance(7);
		ɵɵproperty("disabled", !!ctx_r0.signingWith());
		ɵɵadvance();
		ɵɵconditional(ctx_r0.signingWith() === "microsoft.com" ? 26 : 27);
		ɵɵadvance(6);
		ɵɵproperty("disabled", !!ctx_r0.signingWith());
		ɵɵadvance();
		ɵɵconditional(ctx_r0.signingWith() === "facebook.com" ? 33 : 34);
		ɵɵadvance(7);
		ɵɵproperty("disabled", !!ctx_r0.signingWith());
		ɵɵadvance();
		ɵɵconditional(ctx_r0.signingWith() === "github.com" ? 41 : 42);
	}
}
var LoginPageComponent = class LoginPageComponent extends SneatBaseComponent {
	constructor() {
		super();
		this.analyticsService = inject(AnalyticsService);
		this.route = inject(ActivatedRoute);
		this.navController = inject(NavController);
		this.userService = inject(SneatUserService);
		this.authStateService = inject(SneatAuthStateService);
		this.appInfo = inject(APP_INFO);
		this.loginEventsHandler = inject(LoginEventsHandler, { optional: true });
		this.signingWith = signal(void 0, ...ngDevMode ? [{ debugName: "signingWith" }] : []);
		this.isNativePlatform = Capacitor.isNativePlatform();
		this.isAuthenticated = computed(() => this.authStatus() === "authenticated", ...ngDevMode ? [{ debugName: "isAuthenticated" }] : []);
		this.authStatus = toSignal(this.authStateService.authStatus);
		this.authUser = toSignal(this.authStateService.authUser);
		this.signedInAs = computed(() => {
			const u = this.authUser();
			return u?.displayName || u?.email || u?.uid || "";
		}, ...ngDevMode ? [{ debugName: "signedInAs" }] : []);
		const appInfo = this.appInfo;
		this.appTitle = appInfo.appTitle || "Sneat.app";
		if (location.hash.startsWith("#/")) this.redirectTo = location.hash.substring(1);
		this.to = this.route.snapshot.queryParams["to"];
		this.reason = this.route.snapshot.queryParams["reason"];
		this.reasonDetail = this.route.snapshot.queryParams["reasonDetail"];
		const action = location.hash.match(/[#&]action=(\w+)/);
		this.action = action?.[1];
		const userRecordLoaded = new Subject();
		this.userService.userState.pipe(takeUntil(userRecordLoaded), this.takeUntilDestroyed()).subscribe({
			next: (userState) => {
				if (userState.record) userRecordLoaded.next();
				else return;
				const redirectTo = this.redirectTo || currentSpacePath() || "/";
				this.navController.navigateRoot(redirectTo).catch(this.errorLogger.logErrorHandler("Failed to navigate back to " + redirectTo));
			},
			error: this.errorHandler("Failed to get user state after login")
		});
	}
	onEmailFormStatusChanged(signingWith) {
		this.signingWith.set(signingWith);
	}
	continueToApp() {
		const redirectTo = this.redirectTo || currentSpacePath() || "/";
		this.navController.navigateRoot(redirectTo).catch(this.errorLogger.logErrorHandler("Failed to navigate to " + redirectTo));
	}
	reLogin() {
		this.authStateService.signOut().catch(this.errorLogger.logErrorHandler("Failed to sign out for re-login"));
	}
	async loginWith(provider) {
		this.signingWith.set(provider);
		try {
			await this.authStateService.signInWith(provider);
		} catch (e) {
			const errMsg = e.errorMessage;
			if (errMsg !== "The user canceled the sign-in flow." && !errMsg?.includes("com.apple.AuthenticationServices.AuthorizationError error 1001.")) this.errorLogger.logError(e, `Failed to sign-in with ${provider}`);
			this.signingWith.set(void 0);
		}
	}
	onLoggedIn(userCredential) {
		this.signingWith.set(void 0);
		if (!userCredential.user) return;
		if (userCredential.user.email) {
			if (!(localStorage.getItem("emailForSignIn") || "")) localStorage.setItem("emailForSignIn", userCredential.user.email);
		}
		const authState = {
			status: AuthStatuses.authenticated,
			user: userCredential.user
		};
		this.userService.onUserSignedIn(authState);
	}
	errorHandler(m, eventName, eventParams) {
		return (err) => this.handleError(err, m, eventName, eventParams);
	}
	handleError(err, m, eventName, eventParams) {
		if (eventName) this.analyticsService.logEvent(eventName, eventParams);
		this.errorLogger.logError(err, m, { report: !err.code });
		this.signingWith.set(void 0);
	}
	static {
		this.ɵfac = function LoginPageComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || LoginPageComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: LoginPageComponent,
			selectors: [["sneat-login"]],
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "LoginPageComponent"
			}, RandomIdService]), ɵɵInheritDefinitionFeature],
			decls: 22,
			vars: 3,
			consts: [
				["color", "light"],
				["slot", "start"],
				["id", "main-content"],
				["color", "tertiary"],
				[
					2,
					"text-align",
					"center",
					"font-size",
					"smaller"
				],
				["color", "medium"],
				[
					"target",
					"_blank",
					"href",
					"https://github.com/sneat-co"
				],
				["color", "success"],
				["href", "mailto:help@sneat.app?subject=Problem+with+login+at+Sneat.app"],
				[1, "reason-title"],
				[1, "reason-detail"],
				[
					"expand",
					"block",
					3,
					"click"
				],
				[
					"expand",
					"block",
					"fill",
					"outline",
					"color",
					"medium",
					3,
					"click"
				],
				[
					3,
					"signingWithChange",
					"loggedIn"
				],
				[
					"color",
					"medium",
					2,
					"text-align",
					"center",
					"width",
					"100%",
					"font-weight",
					"bold"
				],
				[1, "ion-grid-layout"],
				[
					"size",
					"12",
					"size-md",
					"6"
				],
				["lines", "none"],
				[
					"tappable",
					"",
					3,
					"click",
					"disabled"
				],
				[
					"slot",
					"start",
					"name",
					"lines-small"
				],
				[
					"color",
					"danger",
					"name",
					"logo-google",
					"slot",
					"start"
				],
				["color", "danger"],
				[
					"color",
					"dark",
					"name",
					"logo-apple",
					"slot",
					"start"
				],
				["color", "dark"],
				[
					"slot",
					"start",
					"color",
					"secondary",
					"name",
					"lines-small"
				],
				[
					"slot",
					"start",
					"color",
					"secondary",
					"name",
					"logo-windows"
				],
				["color", "secondary"],
				[
					"slot",
					"start",
					"color",
					"primary",
					"name",
					"lines-small"
				],
				[
					"slot",
					"start",
					"color",
					"primary",
					"name",
					"logo-facebook"
				],
				["color", "primary"],
				[
					"slot",
					"start",
					"color",
					"tertiary",
					"name",
					"lines-small"
				],
				[
					"slot",
					"start",
					"color",
					"tertiary",
					"name",
					"logo-github"
				],
				[
					1,
					"ion-padding",
					2,
					"text-align",
					"center"
				]
			],
			template: function LoginPageComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1);
					ɵɵelement(3, "ion-back-button");
					ɵɵelementEnd();
					ɵɵelementStart(4, "ion-title");
					ɵɵtext(5);
					ɵɵelementEnd()()();
					ɵɵelementStart(6, "ion-content", 2);
					ɵɵconditionalCreate(7, LoginPageComponent_Conditional_7_Template, 5, 2, "ion-card", 3)(8, LoginPageComponent_Conditional_8_Template, 4, 0, "ion-card", 3);
					ɵɵelementStart(9, "p", 4)(10, "ion-text", 5);
					ɵɵtext(11, " This app is free to use & ");
					ɵɵelementStart(12, "a", 6);
					ɵɵtext(13, "open source");
					ɵɵelementEnd();
					ɵɵtext(14, ". ");
					ɵɵelementEnd()();
					ɵɵconditionalCreate(15, LoginPageComponent_Conditional_15_Template, 9, 1, "ion-card", 7)(16, LoginPageComponent_Conditional_16_Template, 45, 11);
					ɵɵelementStart(17, "p", 4)(18, "ion-text", 5);
					ɵɵtext(19, " If any issues get ");
					ɵɵelementStart(20, "a", 8);
					ɵɵtext(21, "help@sneat.app");
					ɵɵelementEnd()()()();
				}
				if (rf & 2) {
					ɵɵadvance(5);
					ɵɵtextInterpolate1("Login @ ", ctx.appTitle);
					ɵɵadvance(2);
					ɵɵconditional(ctx.reason ? 7 : ctx.to ? 8 : -1);
					ɵɵadvance(8);
					ɵɵconditional(ctx.isAuthenticated() ? 15 : 16);
				}
			},
			dependencies: [
				FormsModule,
				LoginWithTelegramComponent,
				EmailLoginFormComponent,
				IonHeader,
				IonToolbar,
				IonButton,
				IonButtons,
				IonBackButton,
				IonTitle,
				IonContent,
				IonCardContent,
				IonText,
				IonCard,
				IonItemDivider,
				IonLabel,
				IonRow,
				IonCol,
				IonItem,
				IonSpinner,
				IonIcon,
				IonList,
				IonGrid
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPageComponent, [{
		type: Component,
		args: [{
			selector: "sneat-login",
			imports: [
				FormsModule,
				LoginWithTelegramComponent,
				EmailLoginFormComponent,
				IonHeader,
				IonToolbar,
				IonButton,
				IonButtons,
				IonBackButton,
				IonTitle,
				IonContent,
				IonCardContent,
				IonText,
				IonCard,
				IonItemDivider,
				IonLabel,
				IonRow,
				IonCol,
				IonItem,
				IonSpinner,
				IonIcon,
				IonList,
				IonGrid
			],
			providers: [{
				provide: ClassName,
				useValue: "LoginPageComponent"
			}, RandomIdService],
			template: "<ion-header>\n  <ion-toolbar color=\"light\">\n    <ion-buttons slot=\"start\">\n      <ion-back-button />\n    </ion-buttons>\n    <ion-title>Login &#64; {{ appTitle }}</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content id=\"main-content\">\n  @if (reason) {\n    <ion-card color=\"tertiary\">\n      <ion-card-content>\n        <h2 class=\"reason-title\">{{ reason }}</h2>\n        @if (reasonDetail) {\n          <p class=\"reason-detail\">{{ reasonDetail }}</p>\n        }\n      </ion-card-content>\n    </ion-card>\n  } @else if (to) {\n    <ion-card color=\"tertiary\">\n      <ion-card-content>\n        <p>Please sign in to join a team</p>\n      </ion-card-content>\n    </ion-card>\n  }\n\n  <p style=\"text-align: center; font-size: smaller\">\n    <ion-text color=\"medium\">\n      This app is free to use &\n      <a target=\"_blank\" href=\"https://github.com/sneat-co\">open source</a>.\n    </ion-text>\n  </p>\n\n  @if (isAuthenticated()) {\n    <ion-card color=\"success\">\n      <ion-card-content>\n        <p>\n          @if (signedInAs()) {\n            You are already signed in as <strong>{{ signedInAs() }}</strong>.\n          } @else {\n            You are already signed in.\n          }\n        </p>\n        <ion-button expand=\"block\" (click)=\"continueToApp()\">Continue</ion-button>\n        <ion-button\n          expand=\"block\"\n          fill=\"outline\"\n          color=\"medium\"\n          (click)=\"reLogin()\"\n        >\n          Re-login as someone else\n        </ion-button>\n      </ion-card-content>\n    </ion-card>\n  } @else {\n    <sneat-email-login-form\n      (signingWithChange)=\"onEmailFormStatusChanged()\"\n      (loggedIn)=\"onLoggedIn($event)\"\n    />\n\n  <ion-card>\n    <ion-item-divider color=\"light\">\n      <ion-label\n        color=\"medium\"\n        style=\"text-align: center; width: 100%; font-weight: bold\"\n      >\n        Quick login\n      </ion-label>\n    </ion-item-divider>\n    <ion-grid class=\"ion-grid-layout\">\n      @if (!isNativePlatform) {\n        <ion-row>\n          <ion-col>\n            <div class=\"ion-padding\" style=\"text-align: center\">\n              <sneat-login-with-telegram />\n            </div>\n          </ion-col>\n        </ion-row>\n      }\n      <ion-row>\n        <ion-col size=\"12\" size-md=\"6\">\n          <ion-list lines=\"none\">\n            <ion-item\n              (click)=\"loginWith('google.com')\"\n              tappable\n              [disabled]=\"!!signingWith()\"\n            >\n              @if (signingWith() === \"google.com\") {\n                <ion-spinner slot=\"start\" name=\"lines-small\" />\n              } @else {\n                <ion-icon color=\"danger\" name=\"logo-google\" slot=\"start\" />\n              }\n              <ion-label color=\"danger\"> Login with Google</ion-label>\n            </ion-item>\n          </ion-list>\n        </ion-col>\n        <ion-col size=\"12\" size-md=\"6\">\n          <ion-list lines=\"none\">\n            <ion-item\n              (click)=\"loginWith('apple.com')\"\n              tappable\n              [disabled]=\"!!signingWith()\"\n            >\n              @if (signingWith() === \"apple.com\") {\n                <ion-spinner slot=\"start\" name=\"lines-small\" />\n              } @else {\n                <ion-icon color=\"dark\" name=\"logo-apple\" slot=\"start\" />\n              }\n\n              <ion-label color=\"dark\"> Login with Apple</ion-label>\n            </ion-item>\n          </ion-list>\n        </ion-col>\n      </ion-row>\n      <ion-row>\n        <ion-col size=\"12\" size-md=\"6\">\n          <ion-list lines=\"none\">\n            <ion-item\n              (click)=\"loginWith('microsoft.com')\"\n              tappable\n              [disabled]=\"!!signingWith()\"\n            >\n              @if (signingWith() === \"microsoft.com\") {\n                <ion-spinner\n                  slot=\"start\"\n                  color=\"secondary\"\n                  name=\"lines-small\"\n                />\n              } @else {\n                <ion-icon slot=\"start\" color=\"secondary\" name=\"logo-windows\" />\n              }\n              <ion-label color=\"secondary\">Login with Microsoft</ion-label>\n            </ion-item>\n          </ion-list>\n        </ion-col>\n        <ion-col size=\"12\" size-md=\"6\">\n          <ion-list lines=\"none\">\n            <ion-item\n              (click)=\"loginWith('facebook.com')\"\n              tappable\n              [disabled]=\"!!signingWith()\"\n            >\n              @if (signingWith() === \"facebook.com\") {\n                <ion-spinner slot=\"start\" color=\"primary\" name=\"lines-small\" />\n              } @else {\n                <ion-icon slot=\"start\" color=\"primary\" name=\"logo-facebook\" />\n              }\n              <ion-label color=\"primary\">Login with Facebook</ion-label>\n            </ion-item>\n          </ion-list>\n        </ion-col>\n      </ion-row>\n      <ion-row>\n        <ion-col size=\"12\" size-md=\"6\">\n          <ion-list lines=\"none\">\n            <ion-item\n              (click)=\"loginWith('github.com')\"\n              tappable\n              [disabled]=\"!!signingWith()\"\n            >\n              @if (signingWith() === \"github.com\") {\n                <ion-spinner slot=\"start\" color=\"tertiary\" name=\"lines-small\" />\n              } @else {\n                <ion-icon slot=\"start\" color=\"tertiary\" name=\"logo-github\" />\n              }\n              <ion-label color=\"tertiary\">Login with GitHub</ion-label>\n            </ion-item>\n          </ion-list>\n        </ion-col>\n      </ion-row>\n    </ion-grid>\n  </ion-card>\n  }\n\n  <p style=\"text-align: center; font-size: smaller\">\n    <ion-text color=\"medium\">\n      If any issues get\n      <a href=\"mailto:help@sneat.app?subject=Problem+with+login+at+Sneat.app\"\n        >help&#64;sneat.app</a\n      >\n    </ion-text>\n  </p>\n</ion-content>\n"
		}]
	}], () => [], null);
})();
//#endregion
export { LoginPageComponent };
