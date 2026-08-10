import { Bi as signal, I as EventEmitter, c as computed, ga as ɵɵrestoreView, ha as ɵɵresetView, oa as ɵɵdefineInjectable, xr as inject, yn as effect } from "./_resource-chunk-CdkAcUsr.js";
import { As as ɵɵtextInterpolate1, Ba as ɵɵdefineDirective, Fo as ɵɵnextContext, Gt as ChangeDetectionStrategy, Io as ɵɵpipe, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Ks as ɵɵviewQuerySignal, Lo as ɵɵpipeBind1, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, S as ViewChild, Sn as Input, To as ɵɵinterpolate3, Wo as ɵɵproperty, Yi as ɵɵadvance, aa as ɵɵclassProp, ao as ɵɵelementStart, as as ɵɵrepeater, do as ɵɵgetCurrentView, eo as ɵɵelement, fa as ɵɵcontrol, fo as ɵɵgetInheritedFactory, gt as viewChild, io as ɵɵelementEnd, js as ɵɵtextInterpolate2, ks as ɵɵtextInterpolate, la as ɵɵconditionalCreate, ma as ɵɵdeclareLet, os as ɵɵrepeaterCreate, pa as ɵɵcontrolCreate, rs as ɵɵreadContextLet, sa as ɵɵconditional, ts as ɵɵqueryAdvance, un as Directive, xn as Injectable, xs as ɵɵstoreLet, za as ɵɵdefineComponent, zn as Output } from "./core-IEeiALod.js";
import { An as throwError, D as shareReplay, Qn as Subject, Xt as filter, Zn as BehaviorSubject, g as takeUntil, gt as distinctUntilChanged, m as tap, rt as first, vn as map } from "./esm5-qvI8PXzX.js";
import { rt as TitleCasePipe } from "./common-BP9C8LX3.js";
import { toSignal } from "./@angular_core_rxjs-interop.js";
import { A as ActivatedRoute, G as NavigationEnd, f as RouterLink, st as Router } from "./router-C2cUJRl8.js";
import { FormsModule, NgControlStatus, NgModel } from "./@angular_forms.js";
import { At as IonSelectOption, F as IonIcon, H as IonItem, I as IonImg, J as IonLabel, Kt as MenuController, Mt as IonSpinner, Ot as IonSelect, S as IonCardTitle, Vt as IonTitle, Xt as ToastController, Y as IonList, _ as IonButtons, dn as NavController, g as IonButton, jt as IonSkeletonText, p as IonBadge, v as IonCard, y as IonCardContent, z as IonInput } from "./ionic-angular-standalone-It7wO93k.js";
import { B as NgModulePreloaderService, N as LOGGER_FACTORY, Z as APP_INFO, d as equalSpaceRefs, l as writeCurrentSpace, n as ErrorLogger, t as AnalyticsService } from "./sneat-core-BJS6YnLH.js";
import { t as SneatUserService } from "./sneat-auth-core-CdGyliH7.js";
import { a as UserRequiredFieldsService, t as AuthMenuItemComponent } from "./sneat-auth-ui-BsbK0cmN.js";
import { ClassName, SneatBaseComponent } from "./@sneat_ui.js";
import { a as trackSpaceIdAndTypeFromRouteParameter, c as SpaceNavService, d as spaceContextFromBrief, f as zipMapBriefsWithIDs, l as SpaceServiceModule, u as SpaceService } from "./sneat-space-services-cOFgbYxC.js";
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/avatar/avatar.component.js
var AvatarComponent = class AvatarComponent {
	static {
		this.ɵfac = function AvatarComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || AvatarComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: AvatarComponent,
			selectors: [["sneat-avatar"]],
			inputs: { avatar: "avatar" },
			decls: 1,
			vars: 1,
			consts: [[
				"title",
				"avatar",
				3,
				"src"
			]],
			template: function AvatarComponent_Template(rf, ctx) {
				if (rf & 1) ɵɵelement(0, "ion-img", 0);
				if (rf & 2) ɵɵproperty("src", (ctx.avatar == null ? null : ctx.avatar.external) ? "" : "//www.gravatar.com/avatar/" + (ctx.avatar == null ? null : ctx.avatar.gravatar));
			},
			dependencies: [IonImg],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AvatarComponent, [{
		type: Component,
		args: [{
			selector: "sneat-avatar",
			imports: [IonImg],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ion-img\n  title=\"avatar\"\n  [src]=\"\n    avatar?.external ? '' : '//www.gravatar.com/avatar/' + avatar?.gravatar\n  \"\n/>\n"
		}]
	}], null, { avatar: [{
		type: Input,
		args: [{ required: true }]
	}] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+dto@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0__0dda0bb59f572578a159770ddb4ced5f/node_modules/@sneat/dto/esm2022/lib/dto-team-brief.js
var equalSpaceBriefs = (v1, v2) => {
	if (v1 === v2) return true;
	return v1?.parentSpaceID === v2?.parentSpaceID && v1?.title === v2?.title;
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-component-base-params.service.js
var SpaceComponentBaseParams = class SpaceComponentBaseParams {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.loggerFactory = inject(LOGGER_FACTORY);
		this.appService = inject(APP_INFO);
		this.userService = inject(SneatUserService);
		this.spaceNavService = inject(SpaceNavService);
		this.preloader = inject(NgModulePreloaderService);
	}
	static {
		this.ɵfac = function SpaceComponentBaseParams_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceComponentBaseParams)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SpaceComponentBaseParams,
			factory: SpaceComponentBaseParams.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceComponentBaseParams, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-base-component.directive.js
var SpaceBaseComponent = class SpaceBaseComponent extends SneatBaseComponent {
	takeUntilSpaceIdChanged() {
		return takeUntil(this.spaceIDChanged$);
	}
	get space() {
		return this.$space() || { id: "" };
	}
	get preloader() {
		return this.spaceParams.preloader;
	}
	get spaceNav() {
		return this.spaceParams.spaceNavService;
	}
	get currentUserId() {
		return this.userService.currentUserID;
	}
	constructor() {
		super();
		this.$spaceRef = signal(void 0, ...ngDevMode ? [{ debugName: "$spaceRef" }] : []);
		this.$spaceBrief = signal(void 0, ...ngDevMode ? [{ debugName: "$spaceBrief" }] : []);
		this.$spaceDbo = signal(void 0, ...ngDevMode ? [{ debugName: "$spaceDbo" }] : []);
		this.$spaceID = computed(() => this.$spaceRef()?.id, ...ngDevMode ? [{ debugName: "$spaceID" }] : []);
		this.$spaceType = computed(() => this.$spaceRef()?.type, ...ngDevMode ? [{ debugName: "$spaceType" }] : []);
		this.$space = computed(() => {
			return {
				...this.$spaceRef() || { id: "" },
				brief: this.$spaceBrief(),
				dbo: this.$spaceDbo()
			};
		}, ...ngDevMode ? [{ debugName: "$space" }] : []);
		this.spaceIDChanged = new Subject();
		this.spaceTypeChanged = new Subject();
		this.noPermissions = false;
		this.spaceBriefChanged = new Subject();
		this.spaceDboChanged = new Subject();
		this.spaceChanged = new Subject();
		this.spaceChanged$ = this.spaceChanged.asObservable().pipe(this.takeUntilDestroyed());
		this.navController = inject(NavController);
		this.spaceService = inject(SpaceService);
		this.spaceIDChanged$ = this.spaceIDChanged.asObservable().pipe(this.takeUntilDestroyed(), distinctUntilChanged());
		this.spaceTypeChanged$ = this.spaceTypeChanged.pipe(this.takeUntilDestroyed(), distinctUntilChanged(), shareReplay(1));
		this.spaceBriefChanged$ = this.spaceBriefChanged.asObservable().pipe(this.takeUntilDestroyed(), distinctUntilChanged(equalSpaceBriefs));
		this.spaceDboChanged$ = this.spaceDboChanged.asObservable().pipe(this.takeUntilDestroyed(), distinctUntilChanged());
		this.$defaultBackUrlSpacePath = signal("", ...ngDevMode ? [{ debugName: "$defaultBackUrlSpacePath" }] : []);
		this.$defaultBackUrl = computed(() => {
			const space = this.$space();
			const path = this.$defaultBackUrlSpacePath();
			let url = space ? `/space/${space.type}/${space.id}` : "";
			url = url && this.defaultBackPage ? url + "/" + this.defaultBackPage : url;
			if (path) url = url + "/" + path;
			return url;
		}, ...ngDevMode ? [{ debugName: "$defaultBackUrl" }] : []);
		this.route = inject(ActivatedRoute);
		this.spaceParams = inject(SpaceComponentBaseParams);
		this.onSpaceIdChangedInUrl = (space) => {
			const prevSpace = this.$space();
			this.log(`${this.className}:SpaceBaseComponent.onSpaceIdChangedInUrl(): prevSpace.id: ${prevSpace?.id} => ${space?.id}`);
			if (space === prevSpace || space?.id === prevSpace?.id && space?.type === prevSpace?.type) return;
			if (space && prevSpace?.id === space?.id) space = {
				...prevSpace,
				...space
			};
			this.setSpaceContext(space);
		};
		this.onSpaceContextChanged = (space) => {
			const isDboChanged = space.dbo !== this.$space()?.dbo;
			if (!space.brief && space.dbo) space = {
				...space,
				brief: space.dbo
			};
			if (!space.type) {
				if (space.brief?.type) space = {
					...space,
					type: space.brief.type
				};
			}
			this.setSpaceContext(space);
			if (isDboChanged) this.onSpaceDboChanged();
		};
		let prevSpaceID;
		effect(() => {
			const spaceID = this.$spaceID();
			if (spaceID === prevSpaceID) return;
			prevSpaceID = spaceID;
			this.spaceIDChanged.next(spaceID);
			this.onSpaceIdChanged();
			this.unsubscribe("$spaceID() changed");
			this.$spaceBrief.set(void 0);
			this.$spaceDbo.set(void 0);
			if (spaceID) setTimeout(() => this.subscribeForSpaceChanges(spaceID), 1);
		});
		effect(() => {
			this.spaceTypeChanged.next(this.$spaceType());
		});
		try {
			this.userService = this.spaceParams.userService;
			this.logger = this.spaceParams.loggerFactory.getLogger(this.className);
			this.getSpaceContextFromRouteState();
			this.cleanupOnUserLogout();
		} catch (e) {
			this.errorLogger.logError(e, `Failed in ${this.className}:SpaceBaseComponent.constructor()`);
			throw e;
		}
	}
	ngOnInit() {
		this.trackRouteParamMap(this.route.paramMap.pipe(this.takeUntilDestroyed()));
	}
	onUserIdChanged() {
		if (!this.currentUserId) {
			this.subs.unsubscribe();
			if (this.space && this.space.dbo) this.setSpaceContext({
				...this.space,
				brief: void 0,
				dbo: void 0
			});
		}
	}
	navigateForwardToSpacePage(page, navOptions) {
		if (!this.space) return Promise.reject("no space context");
		return this.spaceParams.spaceNavService.navigateForwardToSpacePage(this.space, page, navOptions);
	}
	onSpaceIdChanged() {}
	onSpaceDboChanged() {}
	onRouteParamsChanged(params) {}
	trackRouteParamMap(paramMap$) {
		this.trackSpaceIdFromRouteParams(paramMap$);
		paramMap$.subscribe({ next: (paramMap) => this.onRouteParamsChanged(paramMap) });
	}
	trackSpaceIdFromRouteParams(paramMap$) {
		trackSpaceIdAndTypeFromRouteParameter(paramMap$).subscribe({
			next: this.onSpaceIdChangedInUrl,
			error: this.logErrorHandler
		});
	}
	subscribeForSpaceChanges(spaceID) {
		this.spaceService.watchSpace(spaceID).pipe(this.takeUntilDestroyed(), takeUntil(this.spaceIDChanged$), map((space) => {
			return {
				...space,
				type: space.dbo?.type
			};
		})).subscribe({
			next: this.onSpaceContextChanged,
			error: (err) => {
				if (err.code === "permission-denied") {
					this.log("subscribeForSpaceChanges() => permission denied to read space record");
					this.noPermissions = true;
					return;
				}
				this.errorLogger.logError("failed to get team record");
			}
		});
	}
	getSpaceContextFromRouteState() {
		const space = history.state?.team;
		this.log(`${this.className}:SpaceBaseComponent.getSpaceContextFromRouteState()`, space);
		if (!space?.id) return;
		setTimeout(() => this.setSpaceContext(space), 1);
	}
	cleanupOnUserLogout() {
		try {
			this.userService.userChanged.pipe(this.takeUntilDestroyed()).subscribe({
				next: (uid) => {
					if (!uid) {
						this.unsubscribe("user signed out");
						this.setSpaceContext(void 0);
					}
					this.onUserIdChanged();
				},
				error: (e) => this.logError(e, "Failed to get user record")
			});
		} catch (e) {
			this.logError(e, "Failed to subscribe a hook on page cleanup on user logout");
		}
	}
	setSpaceRef(spaceRef) {
		let idChanged = false;
		let typeChanged = false;
		this.$spaceRef.update((prev) => {
			if (prev === spaceRef) return prev;
			idChanged = prev?.id !== spaceRef?.id;
			typeChanged = prev?.type !== spaceRef?.type;
			if (!idChanged && !typeChanged) return prev;
			if (!spaceRef) return;
			if (equalSpaceRefs(spaceRef, prev)) return prev;
			const keys = Object.keys(spaceRef || {});
			return keys.length === 1 && keys[0] === "id" || keys.length === 2 && keys.includes("id") && keys.includes("type") ? spaceRef : spaceRef.type || prev?.type && prev.id !== spaceRef.id ? {
				id: spaceRef.id,
				type: spaceRef.type || prev?.type
			} : { id: spaceRef.id };
		});
		const currentSpaceRef = this.$spaceRef();
		if (currentSpaceRef) writeCurrentSpace(currentSpaceRef);
	}
	setSpaceContext(spaceContext) {
		const prevSpace = this.$space();
		this.log(`${this.className}:SpaceBaseComponent.setSpaceContext(id=${spaceContext?.id}), previous id=${prevSpace.id}`, spaceContext);
		if (!equalSpaceRefs(spaceContext, this.$spaceRef())) this.setSpaceRef(spaceContext);
		if (prevSpace == spaceContext) {
			this.console.warn("Duplicate call to SpaceBaseComponent.setSpaceContext() with same spaceContext:", spaceContext);
			return;
		}
		const idChanged = prevSpace?.id != spaceContext?.id;
		const briefChanged = !equalSpaceBriefs(prevSpace?.brief, spaceContext?.brief);
		const dboChanged = prevSpace?.dbo != spaceContext?.dbo;
		this.log(`${this.className}:SpaceBaseComponent.setSpaceContext(id=${spaceContext?.id}) => idChanged=${idChanged}, briefChanged=${briefChanged}, dtoChanged=${dboChanged}`);
		if (briefChanged) {
			this.$spaceBrief.set(spaceContext?.brief);
			this.spaceBriefChanged.next(spaceContext?.brief);
		}
		if (dboChanged) {
			this.$spaceDbo.set(spaceContext?.dbo);
			this.spaceDboChanged.next(spaceContext?.dbo);
		}
		if (spaceContext) this.spaceChanged.next(spaceContext);
	}
	saveNotes(event) {
		event.preventDefault();
		event.stopPropagation();
	}
	spacePageUrl(page) {
		return spacePageUrl(this.$space(), page) || "";
	}
	static {
		this.ɵfac = function SpaceBaseComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceBaseComponent)();
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: SpaceBaseComponent,
			features: [ɵɵInheritDefinitionFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceBaseComponent, [{ type: Directive }], () => [], null);
})();
var spacePageUrl = (team, page) => {
	return team?.id ? page ? `/space/${team.type}/${team.id}/${page}` : `/space/${team.type}/${team.id}` : void 0;
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-menu/space-menu.component.js
var _forTrack0$1 = ($index, $item) => $item.id;
function SpaceMenuComponent_For_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-select-option", 1);
		ɵɵtext(1);
		ɵɵpipe(2, "titlecase");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const userSpace_r3 = ctx.$implicit;
		const ctx_r3 = ɵɵnextContext();
		ɵɵproperty("value", userSpace_r3.id);
		ɵɵadvance();
		ɵɵtextInterpolate1("", userSpace_r3.brief.title || ɵɵpipeBind1(2, 2, userSpace_r3.brief.type) || ctx_r3.space.id, " ");
	}
}
function SpaceMenuComponent_ForEmpty_5_Conditional_2_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " Loading... ");
}
function SpaceMenuComponent_ForEmpty_5_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵtext(0);
		ɵɵpipe(1, "titlecase");
	}
	if (rf & 2) {
		ɵɵnextContext();
		const space_r1 = ɵɵreadContextLet(0);
		ɵɵtextInterpolate1(" ", (space_r1.brief == null ? null : space_r1.brief.title) || ɵɵpipeBind1(1, 1, space_r1.type) || space_r1.id, " ");
	}
}
function SpaceMenuComponent_ForEmpty_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdeclareLet(0);
		ɵɵelementStart(1, "ion-select-option", 1);
		ɵɵconditionalCreate(2, SpaceMenuComponent_ForEmpty_5_Conditional_2_Template, 1, 0)(3, SpaceMenuComponent_ForEmpty_5_Conditional_3_Template, 2, 3);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const space_r2 = ɵɵstoreLet(ɵɵnextContext().$space());
		ɵɵadvance();
		ɵɵproperty("value", space_r2 == null ? null : space_r2.id);
		ɵɵadvance();
		ɵɵconditional(!space_r2 || !(space_r2 == null ? null : space_r2.id) && !(space_r2 == null ? null : space_r2.type) ? 2 : 3);
	}
}
var SpaceMenuComponent = class SpaceMenuComponent extends SpaceBaseComponent {
	constructor() {
		const router = inject(Router);
		super();
		this.$spaces = signal(void 0, ...ngDevMode ? [{ debugName: "$spaces" }] : []);
		this.$disabled = computed(() => !this.$spaceID(), ...ngDevMode ? [{ debugName: "$disabled" }] : []);
		this.$currentPage = signal("", ...ngDevMode ? [{ debugName: "$currentPage" }] : []);
		this.activatedRoute = inject(ActivatedRoute);
		this.menuCtrl = inject(MenuController);
		this.onUserStateChanged = (userState) => {
			this.$spaces.set(userState?.record ? zipMapBriefsWithIDs(userState.record.spaces) || [] : void 0);
		};
		this.spaceParams.userService.userState.pipe(takeUntil(this.destroyed$)).subscribe({
			next: this.onUserStateChanged,
			error: this.errorLogger.logErrorHandler("failed to get user stage")
		});
		router.events.pipe(this.takeUntilDestroyed(), filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
			let route = this.activatedRoute.firstChild;
			while (route?.firstChild) route = route.firstChild;
			const url = event.urlAfterRedirects.split("/");
			this.$currentPage.set(url.length > 4 ? url[4] : "");
		});
	}
	goOverview() {
		const space = this.$space();
		if (!space) {
			this.errorLogger.logError("no space context");
			return false;
		}
		this.spaceParams.spaceNavService.navigateToSpace(space).then((v) => {
			if (v) this.closeMenu();
		});
		return false;
	}
	goSpacePage(event, _p) {
		event.stopPropagation();
		this.closeMenu();
		return false;
	}
	closeMenu() {
		this.menuCtrl.close().catch(this.errorLogger.logError);
	}
	onSpaceSelected(event) {
		const spaceID = event.detail.value;
		if (spaceID === this.space?.id) return;
		const space = this.$spaces()?.find((t) => t.id === spaceID);
		if (space) {
			this.setSpaceRef(space);
			this.spaceNav.navigateToSpace(space).catch(this.errorLogger.logErrorHandler("Failed to navigate to teams page on current team changed from team menu dropdown"));
		}
		this.menuCtrl.close().catch(console.error);
	}
	static {
		this.ɵfac = function SpaceMenuComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceMenuComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SpaceMenuComponent,
			selectors: [["sneat-space-menu"]],
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "SpaceMenuComponent"
			}, SpaceComponentBaseParams]), ɵɵInheritDefinitionFeature],
			decls: 59,
			vars: 51,
			consts: [
				[
					"label",
					"Space",
					"interface",
					"popover",
					2,
					"font-weight",
					"bold",
					3,
					"ionChange",
					"value"
				],
				[3, "value"],
				[
					"tappable",
					"",
					3,
					"click",
					"routerLink",
					"disabled"
				],
				[
					"name",
					"home-outline",
					"slot",
					"start"
				],
				[
					"tappable",
					"",
					"routerDirection",
					"root",
					3,
					"click",
					"routerLink",
					"disabled"
				],
				[
					"name",
					"car-sport-outline",
					"slot",
					"start"
				],
				[
					"name",
					"cash-outline",
					"slot",
					"start"
				],
				[
					"name",
					"calendar-outline",
					"slot",
					"start"
				],
				[
					"name",
					"balloon-outline",
					"slot",
					"start"
				],
				[
					"name",
					"people-outline",
					"slot",
					"start"
				],
				[
					"name",
					"documents-outline",
					"slot",
					"start"
				],
				[
					"name",
					"list-outline",
					"slot",
					"start"
				],
				["slot", "end"],
				[
					"routerDirection",
					"root",
					3,
					"click",
					"routerLink"
				],
				[
					"name",
					"people-circle-outline",
					"slot",
					"start"
				],
				[
					"name",
					"shirt-outline",
					"slot",
					"start"
				],
				[
					"name",
					"bar-chart-outline",
					"slot",
					"start"
				]
			],
			template: function SpaceMenuComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-list")(1, "ion-item")(2, "ion-select", 0);
					ɵɵlistener("ionChange", function SpaceMenuComponent_Template_ion_select_ionChange_2_listener($event) {
						return ctx.onSpaceSelected($event);
					});
					ɵɵrepeaterCreate(3, SpaceMenuComponent_For_4_Template, 3, 4, "ion-select-option", 1, _forTrack0$1, false, SpaceMenuComponent_ForEmpty_5_Template, 4, 3, "ion-select-option", 1);
					ɵɵelementEnd()();
					ɵɵelementStart(6, "ion-item", 2);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_6_listener() {
						return ctx.goOverview();
					});
					ɵɵelement(7, "ion-icon", 3);
					ɵɵelementStart(8, "ion-label");
					ɵɵtext(9, "Overview");
					ɵɵelementEnd()();
					ɵɵelementStart(10, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_10_listener($event) {
						return ctx.goSpacePage($event, "assets");
					});
					ɵɵelement(11, "ion-icon", 5);
					ɵɵelementStart(12, "ion-label");
					ɵɵtext(13, "Assets");
					ɵɵelementEnd()();
					ɵɵelementStart(14, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_14_listener($event) {
						return ctx.goSpacePage($event, "budget");
					});
					ɵɵelement(15, "ion-icon", 6);
					ɵɵelementStart(16, "ion-label");
					ɵɵtext(17, "Budget");
					ɵɵelementEnd()();
					ɵɵelementStart(18, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_18_listener() {
						return ctx.closeMenu();
					});
					ɵɵelement(19, "ion-icon", 7);
					ɵɵelementStart(20, "ion-label");
					ɵɵtext(21, "Calendar");
					ɵɵelementEnd()();
					ɵɵelementStart(22, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_22_listener($event) {
						return ctx.goSpacePage($event, "eventus");
					});
					ɵɵelement(23, "ion-icon", 8);
					ɵɵelementStart(24, "ion-label");
					ɵɵtext(25, "Eventus");
					ɵɵelementEnd()();
					ɵɵelementStart(26, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_26_listener($event) {
						return ctx.goSpacePage($event, "contacts");
					});
					ɵɵelement(27, "ion-icon", 9);
					ɵɵelementStart(28, "ion-label");
					ɵɵtext(29, "Contacts");
					ɵɵelementEnd()();
					ɵɵelementStart(30, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_30_listener($event) {
						return ctx.goSpacePage($event, "debts");
					});
					ɵɵelement(31, "ion-icon", 6);
					ɵɵelementStart(32, "ion-label");
					ɵɵtext(33, "Debts");
					ɵɵelementEnd()();
					ɵɵelementStart(34, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_34_listener($event) {
						return ctx.goSpacePage($event, "documents");
					});
					ɵɵelement(35, "ion-icon", 10);
					ɵɵelementStart(36, "ion-label");
					ɵɵtext(37, "Documents");
					ɵɵelementEnd()();
					ɵɵelementStart(38, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_38_listener($event) {
						return ctx.goSpacePage($event, "lists");
					});
					ɵɵelement(39, "ion-icon", 11);
					ɵɵelementStart(40, "ion-label");
					ɵɵtext(41, "Lists");
					ɵɵelementEnd();
					ɵɵelementStart(42, "ion-buttons", 12)(43, "ion-button", 13);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_button_click_43_listener($event) {
						return ctx.goSpacePage($event, "list/buy/groceries");
					});
					ɵɵelementStart(44, "ion-label");
					ɵɵtext(45, "🛒");
					ɵɵelementEnd()()()();
					ɵɵelementStart(46, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_46_listener() {
						return ctx.closeMenu();
					});
					ɵɵelement(47, "ion-icon", 14);
					ɵɵelementStart(48, "ion-label");
					ɵɵtext(49, "Members");
					ɵɵelementEnd()();
					ɵɵelementStart(50, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_50_listener($event) {
						return ctx.goSpacePage($event, "sizes");
					});
					ɵɵelement(51, "ion-icon", 15);
					ɵɵelementStart(52, "ion-label");
					ɵɵtext(53, "Sizes");
					ɵɵelementEnd()();
					ɵɵelementStart(54, "ion-item", 4);
					ɵɵlistener("click", function SpaceMenuComponent_Template_ion_item_click_54_listener() {
						return ctx.closeMenu();
					});
					ɵɵelement(55, "ion-icon", 16);
					ɵɵelementStart(56, "ion-label");
					ɵɵtext(57, "Trackers");
					ɵɵelementEnd()();
					ɵɵelement(58, "sneat-auth-menu-item");
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵadvance(2);
					ɵɵproperty("value", ctx.$space().id);
					ɵɵadvance();
					ɵɵrepeater(ctx.$spaces());
					ɵɵadvance(3);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "");
					ɵɵproperty("routerLink", ctx.spacePageUrl("overview"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "assets");
					ɵɵproperty("routerLink", ctx.spacePageUrl("assets"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "budget");
					ɵɵproperty("routerLink", ctx.spacePageUrl("budget"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "calendar");
					ɵɵproperty("routerLink", ctx.spacePageUrl("calendar"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "eventus");
					ɵɵproperty("routerLink", ctx.spacePageUrl("eventus"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "contacts");
					ɵɵproperty("routerLink", ctx.spacePageUrl("contacts"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "debts");
					ɵɵproperty("routerLink", ctx.spacePageUrl("debts"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "documents");
					ɵɵproperty("routerLink", ctx.spacePageUrl("documents"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "lists");
					ɵɵproperty("routerLink", ctx.spacePageUrl("lists"))("disabled", ctx.$disabled());
					ɵɵadvance(5);
					ɵɵproperty("routerLink", ctx.spacePageUrl("list/buy/groceries"));
					ɵɵadvance(3);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "members");
					ɵɵproperty("routerLink", ctx.spacePageUrl("members"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "sizes");
					ɵɵproperty("routerLink", ctx.spacePageUrl("sizes"))("disabled", ctx.$disabled());
					ɵɵadvance(4);
					ɵɵclassProp("currentPage", ctx.$currentPage() === "trackers");
					ɵɵproperty("routerLink", ctx.spacePageUrl("trackers"))("disabled", ctx.$disabled());
				}
			},
			dependencies: [
				AuthMenuItemComponent,
				SpaceServiceModule,
				RouterLink,
				IonList,
				IonItem,
				IonSelect,
				IonSelectOption,
				IonIcon,
				IonLabel,
				IonButtons,
				IonButton,
				TitleCasePipe
			],
			styles: [".currentPage[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%]{font-weight:700}"]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceMenuComponent, [{
		type: Component,
		args: [{
			selector: "sneat-space-menu",
			imports: [
				AuthMenuItemComponent,
				SpaceServiceModule,
				TitleCasePipe,
				RouterLink,
				IonList,
				IonItem,
				IonSelect,
				IonSelectOption,
				IonIcon,
				IonLabel,
				IonButtons,
				IonButton
			],
			providers: [{
				provide: ClassName,
				useValue: "SpaceMenuComponent"
			}, SpaceComponentBaseParams],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ion-list>\n  <ion-item>\n    <!--		<ion-icon [name]=\"space.type === 'family' ? 'people-outline' : space.type === 'private' ? 'person-circle-outline' : 'people-outline' \" slot=\"end\" />-->\n    <ion-select\n      label=\"Space\"\n      [value]=\"$space().id\"\n      interface=\"popover\"\n      (ionChange)=\"onSpaceSelected($event)\"\n      style=\"font-weight: bold\"\n    >\n      @for (userSpace of $spaces(); track userSpace.id) {\n        <ion-select-option [value]=\"userSpace.id\"\n          >{{\n            userSpace.brief.title ||\n              (userSpace.brief.type | titlecase) ||\n              space.id\n          }}\n        </ion-select-option>\n      } @empty {\n        @let space = $space();\n        <ion-select-option [value]=\"space?.id\">\n          @if (!space || (!space?.id && !space?.type)) {\n            Loading...\n          } @else {\n            {{ space.brief?.title || (space.type | titlecase) || space.id }}\n          }\n        </ion-select-option>\n      }\n    </ion-select>\n    <!--		@if (!spaces) {-->\n    <!--			<ion-spinner name=\"lines\" slot=\"end\"></ion-spinner>-->\n    <!--		}-->\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('overview')\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === ''\"\n    (click)=\"goOverview()\"\n  >\n    <ion-icon name=\"home-outline\" slot=\"start\" />\n    <ion-label>Overview</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('assets')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'assets'\"\n    (click)=\"goSpacePage($event, 'assets')\"\n  >\n    <ion-icon name=\"car-sport-outline\" slot=\"start\" />\n    <ion-label>Assets</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('budget')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'budget'\"\n    (click)=\"goSpacePage($event, 'budget')\"\n  >\n    <ion-icon name=\"cash-outline\" slot=\"start\" />\n    <ion-label>Budget</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('calendar')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'calendar'\"\n    (click)=\"closeMenu()\"\n  >\n    <ion-icon name=\"calendar-outline\" slot=\"start\" />\n    <ion-label>Calendar</ion-label>\n    <!--		<ion-buttons slot=\"end\">-->\n    <!--			<ion-button color=\"primary\" style=\"text-transform: none; font-size: x-small\">Today</ion-button>-->\n    <!--			<ion-button color=\"primary\" style=\"text-transform: none; font-size: x-small\">Tomorrow</ion-button>-->\n    <!--		</ion-buttons>-->\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('eventus')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'eventus'\"\n    (click)=\"goSpacePage($event, 'eventus')\"\n  >\n    <ion-icon name=\"balloon-outline\" slot=\"start\" />\n    <ion-label>Eventus</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('contacts')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'contacts'\"\n    (click)=\"goSpacePage($event, 'contacts')\"\n  >\n    <ion-icon name=\"people-outline\" slot=\"start\" />\n    <ion-label>Contacts</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('debts')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'debts'\"\n    (click)=\"goSpacePage($event, 'debts')\"\n  >\n    <ion-icon name=\"cash-outline\" slot=\"start\" />\n    <ion-label>Debts</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('documents')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'documents'\"\n    (click)=\"goSpacePage($event, 'documents')\"\n  >\n    <ion-icon name=\"documents-outline\" slot=\"start\" />\n    <ion-label>Documents</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('lists')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'lists'\"\n    (click)=\"goSpacePage($event, 'lists')\"\n  >\n    <ion-icon name=\"list-outline\" slot=\"start\" />\n    <ion-label>Lists</ion-label>\n    <ion-buttons slot=\"end\">\n      <ion-button\n        routerDirection=\"root\"\n        [routerLink]=\"spacePageUrl('list/buy/groceries')\"\n        (click)=\"goSpacePage($event, 'list/buy/groceries')\"\n      >\n        <ion-label>🛒</ion-label>\n      </ion-button>\n      <!--			<ion-button routerLink=\"./list/towatch\">🍿</ion-button>-->\n    </ion-buttons>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('members')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'members'\"\n    (click)=\"closeMenu()\"\n  >\n    <ion-icon name=\"people-circle-outline\" slot=\"start\" />\n    <ion-label>Members</ion-label>\n  </ion-item>\n  <!-- Sizes — the sizeus extension (extension id: sizeus). The `sizes` space\n       route (space matrix + contact Sizes aspect) is registered by the\n       consuming app; frontend libs live in github.com/sneat-co/sizeus. -->\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('sizes')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'sizes'\"\n    (click)=\"goSpacePage($event, 'sizes')\"\n  >\n    <ion-icon name=\"shirt-outline\" slot=\"start\" />\n    <ion-label>Sizes</ion-label>\n  </ion-item>\n  <ion-item\n    tappable\n    [routerLink]=\"spacePageUrl('trackers')\"\n    routerDirection=\"root\"\n    [disabled]=\"$disabled()\"\n    [class.currentPage]=\"$currentPage() === 'trackers'\"\n    (click)=\"closeMenu()\"\n  >\n    <ion-icon name=\"bar-chart-outline\" slot=\"start\" />\n    <ion-label>Trackers</ion-label>\n  </ion-item>\n  <sneat-auth-menu-item />\n</ion-list>\n",
			styles: [".currentPage ion-label{font-weight:700}\n"]
		}]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/spaces-list/spaces-list.component.js
var _forTrack0 = ($index, $item) => $item.id;
function SpacesListComponent_For_1_Conditional_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-badge", 4);
		ɵɵtext(1, "(new)");
		ɵɵelementEnd();
	}
}
function SpacesListComponent_For_1_Conditional_6_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 5);
}
function SpacesListComponent_For_1_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 6)(1, "ion-button", 7);
		ɵɵlistener("click", function SpacesListComponent_For_1_Conditional_7_Template_ion_button_click_1_listener($event) {
			ɵɵrestoreView(_r4);
			const space_r2 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext().leaveSpace(space_r2, $event));
		});
		ɵɵelement(2, "ion-icon", 8);
		ɵɵelementEnd()();
	}
}
function SpacesListComponent_For_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 1);
		ɵɵlistener("click", function SpacesListComponent_For_1_Template_ion_item_click_0_listener($event) {
			const space_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext().goSpace($event, space_r2));
		});
		ɵɵelement(1, "ion-icon", 2);
		ɵɵelementStart(2, "ion-label", 3);
		ɵɵtext(3);
		ɵɵpipe(4, "titlecase");
		ɵɵconditionalCreate(5, SpacesListComponent_For_1_Conditional_5_Template, 2, 0, "ion-badge", 4);
		ɵɵelementEnd();
		ɵɵconditionalCreate(6, SpacesListComponent_For_1_Conditional_6_Template, 1, 0, "ion-spinner", 5);
		ɵɵconditionalCreate(7, SpacesListComponent_For_1_Conditional_7_Template, 3, 0, "ion-buttons", 6);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const space_r2 = ctx.$implicit;
		const ɵ$index_1_r5 = ctx.$index;
		const ɵ$count_1_r6 = ctx.$count;
		const ctx_r2 = ɵɵnextContext();
		ɵɵproperty("routerLink", ɵɵinterpolate3("", ctx_r2.pathPrefix, "/", space_r2.type, "/", space_r2.id))("disabled", !space_r2.brief)("lines", ɵ$index_1_r5 === ɵ$count_1_r6 - 1 ? "full" : "inset");
		ɵɵadvance();
		ɵɵproperty("name", space_r2.type === "family" ? "people-outline" : space_r2.type === "personal" ? "person-circle-outline" : "people-outline");
		ɵɵadvance(2);
		ɵɵtextInterpolate1(" ", (space_r2.brief == null ? null : space_r2.brief.title) || ɵɵpipeBind1(4, 11, space_r2.type) || space_r2.id, " ");
		ɵɵadvance(2);
		ɵɵconditional(!space_r2.id && space_r2.brief ? 5 : -1);
		ɵɵadvance();
		ɵɵconditional(!space_r2.id && !space_r2.brief ? 6 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r2.allowLeave && space_r2.id ? 7 : -1);
	}
}
var SpacesListComponent = class SpacesListComponent extends SneatBaseComponent {
	constructor() {
		super(...arguments);
		this.userService = inject(SneatUserService);
		this.spaceNavService = inject(SpaceNavService);
		this.spaceService = inject(SpaceService);
		this.userRequiredFieldsService = inject(UserRequiredFieldsService);
		this.pathPrefix = "/space";
		this.allowLeave = false;
		this.beforeNavigateToSpace = new EventEmitter();
		this.leftSpace = new EventEmitter();
	}
	goSpace(event, space) {
		event.stopPropagation();
		event.preventDefault();
		if (space.id) this.navigateToSpace(space);
		else if (space.type) this.createNewSpace(space.type);
		return false;
	}
	navigateToSpace(space) {
		this.beforeNavigateToSpace.emit(space);
		this.spaceNavService.navigateToSpace(space).catch(this.errorLogger.logErrorHandler("Failed to navigate to teams overview page from teams menu"));
	}
	createNewSpace(type) {
		const request = { type };
		this.userService.userState.pipe(first(), this.takeUntilDestroyed()).subscribe({ next: (userState) => {
			if (userState.record) this.createSpace(request);
			else this.userRequiredFieldsService.open().then((modalResult) => {
				if (modalResult) this.createSpace(request);
			}).catch(this.errorLogger.logErrorHandler("Failed to open user required fields modal"));
		} });
		return false;
	}
	createSpace(request) {
		this.spaceService.createSpace(request).pipe(this.takeUntilDestroyed()).subscribe({
			next: (value) => {
				this.navigateToSpace(value);
			},
			error: this.errorLogger.logErrorHandler("failed to create a new family team")
		});
	}
	leaveSpace(space, event) {
		if (event) {
			event.stopPropagation();
			event.preventDefault();
		}
		if (!space.id) return;
		const title = space.brief?.title || space.id;
		if (!confirm(`Are you sure you want to leave "${title}"?`)) return;
		this.spaceService.leaveSpace({ spaceID: space.id }).pipe(this.takeUntilDestroyed()).subscribe({
			next: () => this.leftSpace.emit(space),
			error: this.errorLogger.logErrorHandler(`Failed to leave space: ${title}`)
		});
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSpacesListComponent_BaseFactory;
			return function SpacesListComponent_Factory(__ngFactoryType__) {
				return (ɵSpacesListComponent_BaseFactory || (ɵSpacesListComponent_BaseFactory = ɵɵgetInheritedFactory(SpacesListComponent)))(__ngFactoryType__ || SpacesListComponent);
			};
		})();
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SpacesListComponent,
			selectors: [["sneat-spaces-list"]],
			inputs: {
				userID: "userID",
				spaces: "spaces",
				pathPrefix: "pathPrefix",
				allowLeave: "allowLeave"
			},
			outputs: {
				beforeNavigateToSpace: "beforeNavigateToSpace",
				leftSpace: "leftSpace"
			},
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "SpacesListComponent"
			}]), ɵɵInheritDefinitionFeature],
			decls: 2,
			vars: 0,
			consts: [
				[
					"tappable",
					"true",
					3,
					"disabled",
					"lines",
					"routerLink"
				],
				[
					"tappable",
					"true",
					3,
					"click",
					"disabled",
					"lines",
					"routerLink"
				],
				[
					"slot",
					"start",
					3,
					"name"
				],
				[1, "ion-text-wrap"],
				["color", "light"],
				["name", "lines-small"],
				["slot", "end"],
				[
					"color",
					"medium",
					"title",
					"Leave",
					3,
					"click"
				],
				[
					"name",
					"close-outline",
					"slot",
					"icon-only"
				]
			],
			template: function SpacesListComponent_Template(rf, ctx) {
				if (rf & 1) ɵɵrepeaterCreate(0, SpacesListComponent_For_1_Template, 8, 13, "ion-item", 0, _forTrack0);
				if (rf & 2) ɵɵrepeater(ctx.spaces);
			},
			dependencies: [
				RouterLink,
				IonItem,
				IonIcon,
				IonLabel,
				IonBadge,
				IonSpinner,
				IonButtons,
				IonButton,
				TitleCasePipe
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesListComponent, [{
		type: Component,
		args: [{
			selector: "sneat-spaces-list",
			imports: [
				RouterLink,
				TitleCasePipe,
				IonItem,
				IonIcon,
				IonLabel,
				IonBadge,
				IonSpinner,
				IonButtons,
				IonButton
			],
			providers: [{
				provide: ClassName,
				useValue: "SpacesListComponent"
			}],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "@for (space of spaces; track space.id; let last = $last) {\n  <ion-item\n    tappable=\"true\"\n    [disabled]=\"!space.brief\"\n    [lines]=\"last ? 'full' : 'inset'\"\n    routerLink=\"{{ pathPrefix }}/{{ space.type }}/{{ space.id }}\"\n    (click)=\"goSpace($event, space)\"\n  >\n    <ion-icon\n      [name]=\"\n        space.type === 'family'\n          ? 'people-outline'\n          : space.type === 'personal'\n            ? 'person-circle-outline'\n            : 'people-outline'\n      \"\n      slot=\"start\"\n    />\n    <ion-label class=\"ion-text-wrap\">\n      {{ space.brief?.title || (space.type | titlecase) || space.id }}\n      @if (!space.id && space.brief) {\n        <ion-badge color=\"light\">(new)</ion-badge>\n      }\n    </ion-label>\n    @if (!space.id && !space.brief) {\n      <ion-spinner name=\"lines-small\" />\n    }\n    @if (allowLeave && space.id) {\n      <ion-buttons slot=\"end\">\n        <ion-button\n          color=\"medium\"\n          title=\"Leave\"\n          (click)=\"leaveSpace(space, $event)\"\n        >\n          <ion-icon name=\"close-outline\" slot=\"icon-only\" />\n        </ion-button>\n      </ion-buttons>\n    }\n  </ion-item>\n}\n"
		}]
	}], null, {
		userID: [{
			type: Input,
			args: [{ required: true }]
		}],
		spaces: [{
			type: Input,
			args: [{ required: true }]
		}],
		pathPrefix: [{ type: Input }],
		allowLeave: [{ type: Input }],
		beforeNavigateToSpace: [{ type: Output }],
		leftSpace: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/spaces-menu/spaces-menu.component.js
function SpacesMenuComponent_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "sneat-spaces-list", 2);
		ɵɵlistener("beforeNavigateToSpace", function SpacesMenuComponent_Conditional_3_Template_sneat_spaces_list_beforeNavigateToSpace_0_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().closeMenu());
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("spaces", ctx_r1.$spacesToShow())("userID", ctx_r1.$userID());
	}
}
function SpacesMenuComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0, " No companies ");
}
function SpacesMenuComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) ɵɵtextInterpolate1(" No ", ɵɵnextContext(2).spaceType, " ");
}
function SpacesMenuComponent_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item");
		ɵɵelement(1, "ion-icon", 3);
		ɵɵelementStart(2, "ion-label", 4);
		ɵɵconditionalCreate(3, SpacesMenuComponent_Conditional_4_Conditional_3_Template, 1, 0)(4, SpacesMenuComponent_Conditional_4_Conditional_4_Template, 1, 1);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.spaceType === "company" ? 3 : 4);
	}
}
var SpacesMenuComponent = class SpacesMenuComponent extends SneatBaseComponent {
	constructor() {
		super();
		this.userService = inject(SneatUserService);
		this.navController = inject(NavController);
		this.menuController = inject(MenuController);
		this.spacesLabel = "Spaces";
		this.pathPrefix = "/space";
		this.$userSpaces = signal(void 0, ...ngDevMode ? [{ debugName: "$userSpaces" }] : []);
		this.$userID = signal("", ...ngDevMode ? [{ debugName: "$userID" }] : []);
		this.$spacesToShow = computed(() => {
			const userSpaces = this.$userSpaces();
			const spaces = (this.spaceType ? userSpaces?.filter((t) => t.type === this.spaceType) : userSpaces) || [];
			if (!this.spaceType) {
				const addPseudoSpace = (type) => {
					if (!spaces.some((t) => t.type === type)) spaces.push({
						id: "",
						type,
						brief: userSpaces ? {
							type,
							title: ""
						} : void 0
					});
				};
				addPseudoSpace("family");
				addPseudoSpace("personal");
			}
			const sortOrder = {
				family: 1,
				personal: 2
			};
			spaces.sort((a, b) => {
				const priorityA = (a.type && sortOrder[a.type]) ?? 3;
				const priorityB = (b.type && sortOrder[b.type]) ?? 3;
				if (priorityA !== priorityB) return priorityA - priorityB;
				return a.brief?.title.localeCompare(b.brief?.title || "") || 0;
			});
			return spaces;
		}, ...ngDevMode ? [{ debugName: "$spacesToShow" }] : []);
		this.onUserStateChanged = (user) => {
			this.$userID.set(user.user?.uid || "");
			if (!user?.record) {
				this.$userSpaces.set(void 0);
				return;
			}
			this.$userSpaces.set(user?.record?.spaces ? zipMapBriefsWithIDs(user?.record?.spaces).map((t) => spaceContextFromBrief(t.id, t.brief)) : []);
		};
		this.$familySpace = signal(void 0, ...ngDevMode ? [{ debugName: "$familySpace" }] : []);
		this.userService.userState.pipe(this.takeUntilDestroyed()).subscribe({ next: this.onUserStateChanged });
	}
	closeMenu() {
		this.menuController.close().catch(this.errorLogger.logErrorHandler("Failed to close teams menu"));
	}
	static {
		this.ɵfac = function SpacesMenuComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpacesMenuComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SpacesMenuComponent,
			selectors: [["sneat-spaces-menu"]],
			inputs: {
				spacesLabel: "spacesLabel",
				pathPrefix: "pathPrefix",
				spaceType: "spaceType"
			},
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "SpacesMenuComponent"
			}, UserRequiredFieldsService]), ɵɵInheritDefinitionFeature],
			decls: 5,
			vars: 2,
			consts: [
				[
					"color",
					"medium",
					2,
					"font-weight",
					"bold"
				],
				[
					3,
					"spaces",
					"userID"
				],
				[
					3,
					"beforeNavigateToSpace",
					"spaces",
					"userID"
				],
				[
					"name",
					"people-outline",
					"slot",
					"start"
				],
				["color", "medium"]
			],
			template: function SpacesMenuComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item")(1, "ion-label", 0);
					ɵɵtext(2);
					ɵɵelementEnd()();
					ɵɵconditionalCreate(3, SpacesMenuComponent_Conditional_3_Template, 1, 2, "sneat-spaces-list", 1)(4, SpacesMenuComponent_Conditional_4_Template, 5, 1, "ion-item");
				}
				if (rf & 2) {
					ɵɵadvance(2);
					ɵɵtextInterpolate(ctx.spacesLabel || "Spaces");
					ɵɵadvance();
					ɵɵconditional(ctx.$spacesToShow().length ? 3 : ctx.spaceType ? 4 : -1);
				}
			},
			dependencies: [
				SpacesListComponent,
				IonItem,
				IonLabel,
				IonIcon
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesMenuComponent, [{
		type: Component,
		args: [{
			selector: "sneat-spaces-menu",
			imports: [
				SpacesListComponent,
				IonItem,
				IonLabel,
				IonIcon
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			providers: [{
				provide: ClassName,
				useValue: "SpacesMenuComponent"
			}, UserRequiredFieldsService],
			template: "<ion-item>\n  <ion-label color=\"medium\" style=\"font-weight: bold\">{{\n    spacesLabel || \"Spaces\"\n  }}</ion-label>\n</ion-item>\n\n@if ($spacesToShow().length) {\n  <sneat-spaces-list\n    [spaces]=\"$spacesToShow()\"\n    [userID]=\"$userID()\"\n    (beforeNavigateToSpace)=\"closeMenu()\"\n  />\n} @else if (spaceType) {\n  <ion-item>\n    <ion-icon name=\"people-outline\" slot=\"start\" />\n    <ion-label color=\"medium\">\n      @if (spaceType === \"company\") {\n        No companies\n      } @else {\n        No {{ spaceType }}\n      }\n    </ion-label>\n  </ion-item>\n}\n"
		}]
	}], () => [], {
		spacesLabel: [{ type: Input }],
		pathPrefix: [{ type: Input }],
		spaceType: [{ type: Input }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-page-title/space-page-title.component.js
function SpacePageTitleComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "span", 0);
		ɵɵtext(1);
		ɵɵelementEnd();
		ɵɵelementStart(2, "span");
		ɵɵtext(3);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r0.icon);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r0.typeTitle);
	}
}
function SpacePageTitleComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "span", 0);
		ɵɵtext(1);
		ɵɵelementEnd();
		ɵɵelementStart(2, "span");
		ɵɵtext(3);
		ɵɵpipe(4, "titlecase");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r0.icon);
		ɵɵadvance(2);
		ɵɵtextInterpolate2("", ctx_r0.generalTitle, " @ ", (ctx_r0.space.brief == null ? null : ctx_r0.space.brief.title) || ɵɵpipeBind1(4, 3, ctx_r0.space.type) || ctx_r0.space.id);
	}
}
function SpacePageTitleComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, SpacePageTitleComponent_Conditional_1_Conditional_0_Template, 4, 2)(1, SpacePageTitleComponent_Conditional_1_Conditional_1_Template, 5, 5);
	if (rf & 2) ɵɵconditional(!!ɵɵnextContext().typeTitle ? 0 : 1);
}
function SpacePageTitleComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "span", 0);
		ɵɵtext(1);
		ɵɵelementEnd();
		ɵɵelementStart(2, "span");
		ɵɵtext(3);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r0.icon);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r0.generalTitle);
	}
}
var SpacePageTitleComponent = class SpacePageTitleComponent {
	get typeTitle() {
		return this.space?.type && this.titlesBySpaceType ? this.titlesBySpaceType[this.space.type] : "";
	}
	static {
		this.ɵfac = function SpacePageTitleComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpacePageTitleComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SpacePageTitleComponent,
			selectors: [["sneat-space-page-title"]],
			inputs: {
				icon: "icon",
				generalTitle: "generalTitle",
				space: "space",
				titlesBySpaceType: "titlesBySpaceType"
			},
			decls: 3,
			vars: 1,
			consts: [[
				2,
				"margin-right",
				"0.5em"
			]],
			template: function SpacePageTitleComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-title");
					ɵɵconditionalCreate(1, SpacePageTitleComponent_Conditional_1_Template, 2, 1)(2, SpacePageTitleComponent_Conditional_2_Template, 4, 2);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵconditional(ctx.space ? 1 : 2);
				}
			},
			dependencies: [IonTitle, TitleCasePipe],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacePageTitleComponent, [{
		type: Component,
		args: [{
			imports: [TitleCasePipe, IonTitle],
			changeDetection: ChangeDetectionStrategy.OnPush,
			selector: "sneat-space-page-title",
			template: "<ion-title>\n  @if (space) {\n    @if (!!typeTitle) {\n      <span style=\"margin-right: 0.5em\">{{ icon }}</span>\n      <span>{{ typeTitle }}</span>\n    } @else {\n      <span style=\"margin-right: 0.5em\">{{ icon }}</span>\n      <span\n        >{{ generalTitle }} &#64;\n        {{ space.brief?.title || (space.type | titlecase) || space.id }}</span\n      >\n    }\n  } @else {\n    <span style=\"margin-right: 0.5em\">{{ icon }}</span>\n    <span>{{ generalTitle }}</span>\n  }\n</ion-title>\n"
		}]
	}], null, {
		icon: [{ type: Input }],
		generalTitle: [{ type: Input }],
		space: [{
			type: Input,
			args: [{ required: true }]
		}],
		titlesBySpaceType: [{ type: Input }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-page-base-component.service.js
var SpacePageBaseComponent = class SpacePageBaseComponent extends SpaceBaseComponent {
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSpacePageBaseComponent_BaseFactory;
			return function SpacePageBaseComponent_Factory(__ngFactoryType__) {
				return (ɵSpacePageBaseComponent_BaseFactory || (ɵSpacePageBaseComponent_BaseFactory = ɵɵgetInheritedFactory(SpacePageBaseComponent)))(__ngFactoryType__ || SpacePageBaseComponent);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SpacePageBaseComponent,
			factory: SpacePageBaseComponent.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacePageBaseComponent, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-item-page-base.component.js
var SpaceItemPageBaseComponent = class extends SpacePageBaseComponent {
	constructor(defaultBackPage, itemName, spaceItemService) {
		super();
		this.itemName = itemName;
		this.spaceItemService = spaceItemService;
		this.$item = signal({
			id: "",
			space: { id: "" }
		}, ...ngDevMode ? [{ debugName: "$item" }] : []);
		this.$itemID = computed(() => this.$item()?.id, ...ngDevMode ? [{ debugName: "$itemID" }] : []);
		this.defaultBackPage = defaultBackPage;
		const item = window.history.state?.[itemName];
		if (item) this.setItemContext(item);
	}
	setItemContext(item) {
		const prevItem = this.$item();
		if (item && prevItem?.id === item?.id && item !== prevItem) item = {
			id: item.id,
			space: this.$space() || { id: "" },
			brief: item.brief || item.dbo || prevItem.brief,
			dbo: item.dbo || prevItem.dbo
		};
		this.$item.set(item || {
			id: "",
			space: { id: "" }
		});
	}
	watchItemChanges() {
		const itemID = this.$itemID();
		if (!itemID) throw throwError(() => "no item ID");
		const space = this.$space();
		return this.spaceItemService.watchSpaceItemByIdWithSpaceRef(space, itemID);
	}
	trackRouteParamMap(paramMap$) {
		super.trackRouteParamMap(paramMap$);
		this.trackRouteParamItemID(paramMap$);
	}
	trackRouteParamItemID(paramMap$) {
		if (!this.itemName) return;
		const itemID$ = new Subject();
		itemID$.asObservable().pipe(tap((itemID) => console.log(`itemID$ changed to "${itemID}"`)), this.takeUntilDestroyed()).subscribe({
			next: (itemID) => this.onItemIDChanged(itemID, itemID$),
			error: (err) => this.logError(err, "failed to get paramMap")
		});
		this.getItemID$(paramMap$).pipe(distinctUntilChanged()).subscribe(itemID$);
	}
	getItemID$(paramMap$) {
		return paramMap$.pipe(map((params) => params.get(this.itemName + "ID") || ""));
	}
	onItemIDChanged(itemID, itemID$) {
		if (!itemID) {
			this.setItemContext(void 0);
			return;
		}
		const item = this.$item();
		if (item?.id !== itemID || !this.itemSubscription) {
			const space = this.$space();
			this.setItemContext({
				...item,
				id: itemID,
				space
			});
			this.setBriefFromSpace(itemID);
			this.itemSubscription?.unsubscribe();
			this.itemSubscription = this.watchItemChanges().pipe(this.takeUntilDestroyed(), takeUntil(this.spaceIDChanged$.pipe(filter((spaceID) => spaceID !== space.id), tap((_spaceID) => {}))), takeUntil(itemID$.pipe(tap((_itemID) => {})))).subscribe({
				next: (item) => {
					const currentSpaceRef = this.$spaceRef();
					if (currentSpaceRef?.id == space.id) this.setItemContext({
						...item,
						space: currentSpaceRef.type ? currentSpaceRef : space
					});
				},
				error: (err) => this.logError(err, "failed to get item by ID")
			});
		}
	}
	setBriefFromSpace(id) {
		const item = this.$item();
		if (item && !item.brief) {
			const briefs = this.briefs();
			if (briefs) {
				const brief = briefs[id];
				if (brief) this.setItemContext({
					...item,
					brief
				});
			}
		}
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-items-base.component.js
var SpaceItemsBaseComponent = class extends SpaceBaseComponent {
	constructor(parentPagePath) {
		super();
		this.$defaultBackUrlSpacePath.set(parentPagePath);
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/spaces-card/spaces-card.component.js
var _c0 = ["addTeamInput"];
function SpacesCardComponent_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-button", 3);
		ɵɵelement(1, "ion-icon", 5);
		ɵɵelementStart(2, "ion-label");
		ɵɵtext(3, "Add");
		ɵɵelementEnd()();
	}
}
function SpacesCardComponent_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-list");
		ɵɵelement(1, "sneat-spaces-list", 6);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵproperty("userID", ctx_r0.currentUserID)("spaces", ctx)("allowLeave", true);
	}
}
function SpacesCardComponent_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-list")(1, "ion-item");
		ɵɵelement(2, "ion-spinner", 7);
		ɵɵelementStart(3, "ion-buttons", 8)(4, "ion-button", 9);
		ɵɵtext(5);
		ɵɵelementEnd()();
		ɵɵelement(6, "ion-skeleton-text", 10);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance(5);
		ɵɵtextInterpolate1("", ctx_r0.loadingState(), "... ");
	}
}
function SpacesCardComponent_Conditional_9_Conditional_7_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner");
}
function SpacesCardComponent_Conditional_9_Conditional_7_Conditional_2_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 16);
}
function SpacesCardComponent_Conditional_9_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 15);
		ɵɵlistener("click", function SpacesCardComponent_Conditional_9_Conditional_7_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext(2).cancelAdd());
		});
		ɵɵconditionalCreate(1, SpacesCardComponent_Conditional_9_Conditional_7_Conditional_1_Template, 1, 0, "ion-spinner")(2, SpacesCardComponent_Conditional_9_Conditional_7_Conditional_2_Template, 1, 0, "ion-icon", 16);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(ctx_r0.adding() ? 1 : 2);
	}
}
function SpacesCardComponent_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r2 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 4)(1, "ion-input", 11, 0);
		ɵɵlistener("keyup.enter", function SpacesCardComponent_Conditional_9_Template_ion_input_keyup_enter_1_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().addSpace());
		})("ngModelChange", function SpacesCardComponent_Conditional_9_Template_ion_input_ngModelChange_1_listener($event) {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().spaceName.set($event));
		})("keyup.escape", function SpacesCardComponent_Conditional_9_Template_ion_input_keyup_escape_1_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().cancelAdd());
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementStart(3, "ion-buttons", 12)(4, "ion-button", 13);
		ɵɵlistener("click", function SpacesCardComponent_Conditional_9_Template_ion_button_click_4_listener() {
			ɵɵrestoreView(_r2);
			return ɵɵresetView(ɵɵnextContext().addSpace());
		});
		ɵɵelementStart(5, "ion-label");
		ɵɵtext(6, "Create");
		ɵɵelementEnd()();
		ɵɵconditionalCreate(7, SpacesCardComponent_Conditional_9_Conditional_7_Template, 3, 1, "ion-button", 14);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		let tmp_5_0;
		const ctx_r0 = ɵɵnextContext();
		ɵɵproperty("disabled", ctx_r0.adding());
		ɵɵadvance();
		ɵɵproperty("ngModel", ctx_r0.spaceName());
		ɵɵcontrol();
		ɵɵadvance(6);
		ɵɵconditional(!!((tmp_5_0 = ctx_r0.spaces()) == null ? null : tmp_5_0.length) ? 7 : -1);
	}
}
function SpacesCardComponent_Conditional_10_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card-content")(1, "p");
		ɵɵtext(2, "Enter team name and click \"Create\" button to add a new team.");
		ɵɵelementEnd()();
	}
}
var SpacesCardComponent = class SpacesCardComponent {
	get currentUserID() {
		return this.userService.currentUserID ?? "";
	}
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.navService = inject(SpaceNavService);
		this.userService = inject(SneatUserService);
		this.spaceService = inject(SpaceService);
		this.analyticsService = inject(AnalyticsService);
		this.toastController = inject(ToastController);
		this.addSpaceInput = viewChild("addTeamInput", ...ngDevMode ? [{ debugName: "addSpaceInput" }] : []);
		this.userState = toSignal(this.userService.userState);
		this.spaces = computed(() => {
			const record = this.userState()?.record;
			if (!record) return;
			return Object.entries(record.spaces ?? {}).map(([id, brief]) => ({
				id,
				brief
			})).sort((a, b) => a.brief.title > b.brief.title ? 1 : -1);
		}, ...ngDevMode ? [{ debugName: "spaces" }] : []);
		this.spaceContexts = computed(() => this.spaces()?.map(({ id, brief }) => ({
			id,
			type: brief.type,
			brief: {
				title: brief.title,
				type: brief.type,
				roles: brief.roles
			}
		})), ...ngDevMode ? [{ debugName: "spaceContexts" }] : []);
		this.loadingState = computed(() => this.userState()?.status === "authenticated" ? "Loading" : "Authenticating", ...ngDevMode ? [{ debugName: "loadingState" }] : []);
		this.showAdd = signal(false, ...ngDevMode ? [{ debugName: "showAdd" }] : []);
		this.spaceName = signal("", ...ngDevMode ? [{ debugName: "spaceName" }] : []);
		this.adding = signal(false, ...ngDevMode ? [{ debugName: "adding" }] : []);
		effect(() => {
			const spaces = this.spaces();
			if (spaces && spaces.length === 0) this.startAddingSpace();
		});
	}
	navigateToSpace(space) {
		this.navService.navigateToSpace(space, "forward").catch(this.errorLogger.logError);
	}
	addSpace() {
		this.analyticsService.logEvent("addSpace");
		const title = this.spaceName().trim();
		if (!title) {
			this.presentToast("Space name is required", "tertiary");
			return;
		}
		if (this.spaces()?.find((t) => t.brief.title === title)) {
			this.presentToast("You already have a team with the same name", "danger");
			return;
		}
		const request = {
			type: "team",
			title
		};
		this.adding.set(true);
		this.spaceService.createSpace(request).subscribe({
			next: (space) => {
				this.analyticsService.logEvent("spaceCreated", { space: space.id });
				this.adding.set(false);
				this.spaceName.set("");
				this.navigateToSpace(space);
			},
			error: (err) => {
				this.errorLogger.logError(err, "Failed to create new team record");
				this.adding.set(false);
			}
		});
	}
	presentToast(message, color) {
		this.toastController.create({
			position: "middle",
			message,
			color,
			duration: 5e3,
			keyboardClose: true,
			buttons: [{
				role: "cancel",
				text: "OK"
			}]
		}).then((toast) => toast.present().catch((err) => this.errorLogger.logError(err, "Failed to present toast"))).catch((err) => this.errorLogger.logError(err, "Failed to create toast"));
	}
	startAddingSpace() {
		this.showAdd.set(true);
		setTimeout(() => {
			const input = this.addSpaceInput();
			if (!input) return;
			input.setFocus().catch((err) => this.errorLogger.logError(err, "Failed to set focus to addTeamInput"));
		}, 200);
	}
	cancelAdd() {
		this.showAdd.set(false);
	}
	static {
		this.ɵfac = function SpacesCardComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpacesCardComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SpacesCardComponent,
			selectors: [["sneat-spaces-card"]],
			viewQuery: function SpacesCardComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuerySignal(ctx.addSpaceInput, _c0, 5);
				if (rf & 2) ɵɵqueryAdvance();
			},
			decls: 11,
			vars: 4,
			consts: [
				["addTeamInput", ""],
				["color", "medium"],
				[
					"slot",
					"end",
					3,
					"click"
				],
				["color", "primary"],
				[3, "disabled"],
				[
					"name",
					"add",
					"slot",
					"start"
				],
				[
					3,
					"userID",
					"spaces",
					"allowLeave"
				],
				[
					"name",
					"",
					"slot",
					"start",
					"color",
					"medium"
				],
				["slot", "start"],
				[
					"disabled",
					"disabled",
					2,
					"text-transform",
					"none"
				],
				["animated", ""],
				[
					"placeholder",
					"New team name",
					3,
					"keyup.enter",
					"ngModelChange",
					"keyup.escape",
					"ngModel"
				],
				["slot", "end"],
				[
					"color",
					"primary",
					"fill",
					"solid",
					3,
					"click"
				],
				[
					"color",
					"medium",
					"title",
					"Cancel"
				],
				[
					"color",
					"medium",
					"title",
					"Cancel",
					3,
					"click"
				],
				["name", "close-outline"]
			],
			template: function SpacesCardComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-card")(1, "ion-item")(2, "ion-label")(3, "ion-card-title", 1);
					ɵɵtext(4, "Spaces");
					ɵɵelementEnd()();
					ɵɵelementStart(5, "ion-buttons", 2);
					ɵɵlistener("click", function SpacesCardComponent_Template_ion_buttons_click_5_listener() {
						return ctx.startAddingSpace();
					});
					ɵɵconditionalCreate(6, SpacesCardComponent_Conditional_6_Template, 4, 0, "ion-button", 3);
					ɵɵelementEnd()();
					ɵɵconditionalCreate(7, SpacesCardComponent_Conditional_7_Template, 2, 3, "ion-list")(8, SpacesCardComponent_Conditional_8_Template, 7, 1, "ion-list");
					ɵɵconditionalCreate(9, SpacesCardComponent_Conditional_9_Template, 8, 3, "ion-item", 4);
					ɵɵconditionalCreate(10, SpacesCardComponent_Conditional_10_Template, 3, 0, "ion-card-content");
					ɵɵelementEnd();
				}
				if (rf & 2) {
					let tmp_1_0;
					ɵɵadvance(6);
					ɵɵconditional(!ctx.showAdd() ? 6 : -1);
					ɵɵadvance();
					ɵɵconditional((tmp_1_0 = ctx.spaceContexts()) ? 7 : 8, tmp_1_0);
					ɵɵadvance(2);
					ɵɵconditional(ctx.showAdd() ? 9 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showAdd() ? 10 : -1);
				}
			},
			dependencies: [
				FormsModule,
				NgControlStatus,
				NgModel,
				IonInput,
				IonCard,
				IonItem,
				IonLabel,
				IonCardTitle,
				IonButtons,
				IonButton,
				IonIcon,
				IonList,
				IonSpinner,
				IonSkeletonText,
				IonCardContent,
				SpacesListComponent
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpacesCardComponent, [{
		type: Component,
		args: [{
			selector: "sneat-spaces-card",
			changeDetection: ChangeDetectionStrategy.OnPush,
			imports: [
				FormsModule,
				IonInput,
				IonCard,
				IonItem,
				IonLabel,
				IonCardTitle,
				IonButtons,
				IonButton,
				IonIcon,
				IonList,
				IonSpinner,
				IonSkeletonText,
				IonCardContent,
				SpacesListComponent
			],
			template: "<ion-card>\n  <ion-item>\n    <ion-label>\n      <ion-card-title color=\"medium\">Spaces</ion-card-title>\n    </ion-label>\n    <ion-buttons slot=\"end\" (click)=\"startAddingSpace()\">\n      @if (!showAdd()) {\n        <ion-button color=\"primary\">\n          <ion-icon name=\"add\" slot=\"start\" />\n          <ion-label>Add</ion-label>\n        </ion-button>\n      }\n    </ion-buttons>\n  </ion-item>\n  @if (spaceContexts(); as spaceContexts) {\n    <ion-list>\n      <sneat-spaces-list\n        [userID]=\"currentUserID\"\n        [spaces]=\"spaceContexts\"\n        [allowLeave]=\"true\"\n      />\n    </ion-list>\n  } @else {\n    <ion-list>\n      <ion-item>\n        <ion-spinner name=\"\" slot=\"start\" color=\"medium\" />\n        <ion-buttons slot=\"start\">\n          <ion-button disabled=\"disabled\" style=\"text-transform: none\"\n            >{{ loadingState() }}...\n          </ion-button>\n        </ion-buttons>\n        <ion-skeleton-text animated />\n      </ion-item>\n    </ion-list>\n  }\n\n  @if (showAdd()) {\n    <ion-item [disabled]=\"adding()\">\n      <ion-input\n        (keyup.enter)=\"addSpace()\"\n        #addTeamInput\n        [ngModel]=\"spaceName()\"\n        (ngModelChange)=\"spaceName.set($event)\"\n        (keyup.escape)=\"cancelAdd()\"\n        placeholder=\"New team name\"\n      />\n      <ion-buttons slot=\"end\">\n        <ion-button color=\"primary\" fill=\"solid\" (click)=\"addSpace()\">\n          <ion-label>Create</ion-label>\n        </ion-button>\n        @if (!!spaces()?.length) {\n          <ion-button (click)=\"cancelAdd()\" color=\"medium\" title=\"Cancel\">\n            @if (adding()) {\n              <ion-spinner />\n            } @else {\n              <ion-icon name=\"close-outline\" />\n            }\n          </ion-button>\n        }\n      </ion-buttons>\n    </ion-item>\n  }\n  @if (showAdd()) {\n    <ion-card-content>\n      <p>Enter team name and click \"Create\" button to add a new team.</p>\n    </ion-card-content>\n  }\n</ion-card>\n"
		}]
	}], () => [], { addSpaceInput: [{
		type: ViewChild,
		args: ["addTeamInput", { isSignal: true }]
	}] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+com_0b3bf07e7ea43c0445dbaf9f9b2ca022/node_modules/@sneat/space-components/esm2022/lib/space-module-base.component.js
var SpaceModuleBaseComponent = class extends SpaceBaseComponent {
	constructor(spaceModuleService) {
		super();
		this.spaceModuleService = spaceModuleService;
		this.spaceModuleDbo$ = new BehaviorSubject(void 0);
	}
	onSpaceIdChanged() {
		super.onSpaceIdChanged();
		this.spaceModuleService.watchSpaceModuleRecord(this.space.id).pipe(takeUntil(this.spaceIDChanged$)).subscribe({
			next: (o) => {
				this.spaceModuleDbo$.next(o.dbo);
				this.onSpaceModuleDboChanged(o.dbo || null);
			},
			error: (err) => {
				console.error("Failed to load team module record", err);
			}
		});
	}
	onSpaceModuleDboChanged(_dbo) {}
};
//#endregion
export { AvatarComponent, SpaceBaseComponent, SpaceComponentBaseParams, SpaceItemPageBaseComponent, SpaceItemsBaseComponent, SpaceMenuComponent, SpaceModuleBaseComponent, SpacePageBaseComponent, SpacePageTitleComponent, SpacesCardComponent, SpacesListComponent, SpacesMenuComponent, spacePageUrl };
