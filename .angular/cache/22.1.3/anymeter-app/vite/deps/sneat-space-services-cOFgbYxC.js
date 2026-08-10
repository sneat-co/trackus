import { Ci as runInInjectionContext, Mn as forwardRef, P as EnvironmentInjector, T as DOCUMENT, W as Injector, c as computed, et as NgZone, ga as ɵɵrestoreView, ha as ɵɵresetView, oa as ɵɵdefineInjectable, sa as ɵɵdefineInjector, ua as ɵɵinject, xr as inject, yn as effect } from "./_resource-chunk-CdkAcUsr.js";
import { $n as SkipSelf, Ba as ɵɵdefineDirective, Es as ɵɵtemplate, Fo as ɵɵnextContext, Gs as ɵɵviewQuery, Gt as ChangeDetectionStrategy, Ho as ɵɵprojection, Ht as Attribute, It as APP_INITIALIZER, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Nn as NgModule, No as ɵɵlistener, Oi as setClassMetadata, Po as ɵɵloadQuery, Rn as Optional, S as ViewChild, Sn as Input, Uo as ɵɵprojectionDef, Va as ɵɵdefineNgModule, Wa as ɵɵdirectiveInject, Wo as ɵɵproperty, X as input, Yi as ɵɵadvance, a as ContentChildren, ao as ɵɵelementStart, do as ɵɵgetCurrentView, fn as ElementRef, fo as ɵɵgetInheritedFactory, fr as ViewContainerRef, hn as HostListener, i as ContentChild, io as ɵɵelementEnd, no as ɵɵelementContainerEnd, ns as ɵɵqueryRefresh, r as ChangeDetectorRef, ra as ɵɵattribute, ro as ɵɵelementContainerStart, to as ɵɵelementContainer, ua as ɵɵcontentQuery, un as Directive, xn as Injectable, xo as ɵɵinjectAttribute, za as ɵɵdefineComponent } from "./core-IEeiALod.js";
import { An as throwError, Xt as filter, Zn as BehaviorSubject, fr as __decorate, gt as distinctUntilChanged, m as tap, rt as first, sn as fromEvent, vn as map, wn as firstValueFrom } from "./esm5-qvI8PXzX.js";
import { C as CommonModule, Nt as Location, V as NgIf, Z as NgTemplateOutlet } from "./common-BP9C8LX3.js";
import { S as HttpParams } from "./platform-browser-BYdF9Pnk.js";
import { A as ActivatedRoute, st as Router } from "./router-C2cUJRl8.js";
import { C as doc, t as Firestore, u as collection } from "./angular-fire-firestore-DCR0asCo.js";
import { MaxValidator, MinValidator, NG_VALIDATORS, NG_VALUE_ACCESSOR } from "./@angular_forms.js";
import { $t as Config, Qt as AngularDelegate, _n as ValueAccessor, an as IonNav$1, bn as setIonicClasses, cn as IonTabs$1, dn as NavController, en as ConfigToken, gn as RouterLinkWithHrefDelegateDirective$1, hn as RouterLinkDelegateDirective$1, nn as IonBackButton$1, on as IonPopover$1, pn as OverlayBaseController, rn as IonModal$1, sn as IonRouterOutlet$1, un as MenuController$1, vn as provideComponentInputBinding, yn as raf } from "./ionic-angular-standalone-It7wO93k.js";
import { g as SpaceTypeFamily, n as ErrorLogger, s as currentSpacePath, t as AnalyticsService } from "./sneat-core-BJS6YnLH.js";
import { SneatApiService, SneatFirestoreService } from "./@sneat_api.js";
import { f as AuthStatuses, p as SneatAuthStateService, t as SneatUserService } from "./sneat-auth-core-CdGyliH7.js";
import { SneatBaseComponent } from "./@sneat_ui.js";
import { a as bootstrapLazy, c as configFromURL, d as saveConfig, f as setMode, i as doc$1, l as getMode, n as componentOnReady, o as config, r as createAnimation, s as configFromSession, u as printIonWarning } from "./index-B_dQk_WE-DEiXcDe4.js";
import "./ios.transition-ClFrsIrS-Bt2X03z0.js";
import "./md.transition-D0msQmzI-CnzaIv6S.js";
//#region node_modules/.pnpm/@sneat+space-models@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compile_1e5f03390959d8fb36b472d792bf4b68/node_modules/@sneat/space-models/esm2022/lib/space-context.js
function zipMapBriefsWithIDs(briefs) {
	return briefs ? Object.entries(briefs).map(([id, brief]) => ({
		id,
		brief
	})) : [];
}
var spaceContextFromBrief = (id, brief) => ({
	id,
	type: brief.type,
	brief
});
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space.service.js
var spaceBriefFromUserSpaceInfo = (v) => ({
	...v,
	type: v.type
});
var SpaceService = class SpaceService {
	constructor() {
		this.sneatAuthStateService = inject(SneatAuthStateService);
		this.errorLogger = inject(ErrorLogger);
		this.afs = inject(Firestore);
		this.userService = inject(SneatUserService);
		this.sneatApiService = inject(SneatApiService);
		this.spaces$ = {};
		this.subscriptions = [];
		this.injector = inject(Injector);
		this.processUserRecordInSpaceService = (userState) => {
			const user = userState?.record;
			if (!user) {
				if (userState.status === AuthStatuses.notAuthenticated && this.subscriptions?.length) this.unsubscribe("user is not authenticated and active team subscriptions");
				return;
			}
			if (userState.user?.uid !== this.userID) {
				if (this.userID) this.unsubscribe("user id changed");
				this.userID = userState.user?.uid;
			}
			this.currentUserSpaces = user?.spaces;
			zipMapBriefsWithIDs(user.spaces).forEach(this.subscribeForUserSpaceChanges);
		};
		this.subscribeForUserSpaceChanges = (userSpaceBrief) => {
			let subj = this.spaces$[userSpaceBrief.id];
			if (subj) {
				let space = subj.value;
				if (space && !space?.type) {
					space = {
						...space,
						type: userSpaceBrief.brief?.type,
						brief: spaceBriefFromUserSpaceInfo(userSpaceBrief.brief)
					};
					subj.next(space);
				}
				return;
			}
			const space = {
				id: userSpaceBrief.id,
				type: userSpaceBrief.brief.type,
				brief: spaceBriefFromUserSpaceInfo(userSpaceBrief.brief)
			};
			this.spaces$[space.id] = subj = new BehaviorSubject(space);
			this.subscribeForSpaceChanges(space.id, subj);
		};
		const sneatAuthStateService = this.sneatAuthStateService;
		this.sfs = new SneatFirestoreService(this.injector, (id, dto) => ({
			id,
			...dto
		}));
		const onAuthStatusChanged = (status) => {
			if (status === "notAuthenticated") this.unsubscribe("signed out");
		};
		sneatAuthStateService.authStatus.subscribe(onAuthStatusChanged);
		this.userService.userState.subscribe({
			next: this.processUserRecordInSpaceService,
			error: this.errorLogger.logErrorHandler("failed to load user record")
		});
	}
	createSpace(request) {
		return this.sneatApiService.post("spaces/create_space", request).pipe(map((response) => response.space));
	}
	watchSpace(id) {
		if (!id) throw new Error("space id is a required parameter");
		if (id === "contacts") throw new Error("watchSpace({i}d===contacts})");
		let subj = this.spaces$[id];
		if (subj) return subj.asObservable().pipe(filter((s) => !!s));
		let spaceContext = void 0;
		if (this.currentUserSpaces) {
			const userSpaceInfo = this.currentUserSpaces[id];
			if (userSpaceInfo) spaceContext = {
				id,
				type: userSpaceInfo.type,
				brief: spaceBriefFromUserSpaceInfo(userSpaceInfo)
			};
		}
		subj = new BehaviorSubject(spaceContext);
		this.spaces$[id] = subj;
		if (this.userService.currentUserID) this.subscribeForSpaceChanges(id, subj);
		else this.userService.userState.pipe(filter((v) => v.status === AuthStatuses.authenticated), first()).subscribe({ next: () => this.subscribeForSpaceChanges(id, subj) });
		return subj.asObservable().pipe(filter((s) => !!s));
	}
	onSpaceUpdated(space) {
		let team$ = this.spaces$[space.id];
		if (team$) space = {
			...team$.value,
			...space
		};
		else this.spaces$[space.id] = team$ = new BehaviorSubject(space);
		team$.next(space);
	}
	leaveSpace(request) {
		return this.sneatApiService.post("space/leave_space", request);
	}
	updateRelated(request) {
		return this.sneatApiService.post("space/update_related", request);
	}
	deleteMetrics(space, metrics) {
		return this.sneatApiService.post("space/remove_metrics", {
			space,
			metrics
		});
	}
	addMetric(space, metric) {
		if (!space) return throwError(() => "space parameter is required");
		const params = new HttpParams({ fromObject: { id: space } });
		return this.sneatApiService.post("space/add_metric?" + params.toString(), { metric });
	}
	subscribeForSpaceChanges(id, subj) {
		if (id === "contacts") throw new Error("subscribeForSpaceChanges(id===contacts)");
		const spacesCollection = runInInjectionContext(this.injector, () => collection(this.afs, "spaces"));
		const o = this.sfs.watchByID(spacesCollection, id).pipe(map((team) => {
			return team;
		}), tap(() => {}));
		this.subscriptions.push(o.subscribe({
			next: (v) => subj.next(v),
			error: (err) => subj.error(err)
		}));
	}
	unsubscribe(_reason) {
		try {
			this.subscriptions.forEach((s) => s.unsubscribe());
			this.subscriptions = [];
			this.spaces$ = {};
		} catch (e) {
			this.errorLogger.logError(e, "SpaceService failed to unsubscribe");
		}
	}
	static {
		this.ɵfac = function SpaceService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SpaceService,
			factory: SpaceService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceService, [{ type: Injectable }], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space-service.module.js
var SpaceServiceModule = class SpaceServiceModule {
	static {
		this.ɵfac = function SpaceServiceModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceServiceModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({ type: SpaceServiceModule });
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ providers: [SpaceService] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceServiceModule, [{
		type: NgModule,
		args: [{ providers: [SpaceService] }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/cubic-bezier-hHmYLOfE.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
/**
* Based on:
* https://stackoverflow.com/questions/7348009/y-coordinate-for-a-given-x-cubic-bezier
* https://math.stackexchange.com/questions/26846/is-there-an-explicit-form-for-cubic-b%C3%A9zier-curves
*/
/**
* EXPERIMENTAL
* Given a cubic-bezier curve, get the x value (time) given
* the y value (progression).
* Ex: cubic-bezier(0.32, 0.72, 0, 1);
* P0: (0, 0)
* P1: (0.32, 0.72)
* P2: (0, 1)
* P3: (1, 1)
*
* If you give a cubic bezier curve that never reaches the
* provided progression, this function will return an empty array.
*/
var getTimeGivenProgression = (p0, p1, p2, p3, progression) => {
	return solveCubicBezier(p0[1], p1[1], p2[1], p3[1], progression).map((tValue) => {
		return solveCubicParametricEquation(p0[0], p1[0], p2[0], p3[0], tValue);
	});
};
/**
* Solve a cubic equation in one dimension (time)
*/
var solveCubicParametricEquation = (p0, p1, p2, p3, t) => {
	const partA = 3 * p1 * Math.pow(t - 1, 2);
	const partB = -3 * p2 * t + 3 * p2 + p3 * t;
	const partC = p0 * Math.pow(t - 1, 3);
	return t * (partA + t * partB) - partC;
};
/**
* Find the `t` value for a cubic bezier using Cardano's formula
*/
var solveCubicBezier = (p0, p1, p2, p3, refPoint) => {
	p0 -= refPoint;
	p1 -= refPoint;
	p2 -= refPoint;
	p3 -= refPoint;
	return solveCubicEquation(p3 - 3 * p2 + 3 * p1 - p0, 3 * p2 - 6 * p1 + 3 * p0, 3 * p1 - 3 * p0, p0).filter((root) => root >= 0 && root <= 1);
};
var solveQuadraticEquation = (a, b, c) => {
	const discriminant = b * b - 4 * a * c;
	if (discriminant < 0) return [];
	else return [(-b + Math.sqrt(discriminant)) / (2 * a), (-b - Math.sqrt(discriminant)) / (2 * a)];
};
var solveCubicEquation = (a, b, c, d) => {
	if (a === 0) return solveQuadraticEquation(b, c, d);
	b /= a;
	c /= a;
	d /= a;
	const p = (3 * c - b * b) / 3;
	const q = (2 * b * b * b - 9 * b * c + 27 * d) / 27;
	if (p === 0) return [Math.pow(-q, 1 / 3)];
	else if (q === 0) return [Math.sqrt(-p), -Math.sqrt(-p)];
	const discriminant = Math.pow(q / 2, 2) + Math.pow(p / 3, 3);
	if (discriminant === 0) return [Math.pow(q / 2, 1 / 2) - b / 3];
	else if (discriminant > 0) return [Math.pow(-(q / 2) + Math.sqrt(discriminant), 1 / 3) - Math.pow(q / 2 + Math.sqrt(discriminant), 1 / 3) - b / 3];
	const r = Math.sqrt(Math.pow(-(p / 3), 3));
	const phi = Math.acos(-(q / (2 * Math.sqrt(Math.pow(-(p / 3), 3)))));
	const s = 2 * Math.pow(r, 1 / 3);
	return [
		s * Math.cos(phi / 3) - b / 3,
		s * Math.cos((phi + 2 * Math.PI) / 3) - b / 3,
		s * Math.cos((phi + 4 * Math.PI) / 3) - b / 3
	];
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/gesture-controller-BTEOs1at.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var GestureController$1 = class {
	constructor() {
		this.gestureId = 0;
		this.requestedStart = /* @__PURE__ */ new Map();
		this.disabledGestures = /* @__PURE__ */ new Map();
		this.disabledScroll = /* @__PURE__ */ new Set();
	}
	/**
	* Creates a gesture delegate based on the GestureConfig passed
	*/
	createGesture(config) {
		var _a;
		return new GestureDelegate(this, this.newID(), config.name, (_a = config.priority) !== null && _a !== void 0 ? _a : 0, !!config.disableScroll);
	}
	/**
	* Creates a blocker that will block any other gesture events from firing. Set in the ion-gesture component.
	*/
	createBlocker(opts = {}) {
		return new BlockerDelegate(this, this.newID(), opts.disable, !!opts.disableScroll);
	}
	start(gestureName, id, priority) {
		if (!this.canStart(gestureName)) {
			this.requestedStart.delete(id);
			return false;
		}
		this.requestedStart.set(id, priority);
		return true;
	}
	capture(gestureName, id, priority) {
		if (!this.start(gestureName, id, priority)) return false;
		const requestedStart = this.requestedStart;
		let maxPriority = -1e4;
		requestedStart.forEach((value) => {
			maxPriority = Math.max(maxPriority, value);
		});
		if (maxPriority === priority) {
			this.capturedId = id;
			requestedStart.clear();
			const event = new CustomEvent("ionGestureCaptured", { detail: { gestureName } });
			document.dispatchEvent(event);
			return true;
		}
		requestedStart.delete(id);
		return false;
	}
	release(id) {
		this.requestedStart.delete(id);
		if (this.capturedId === id) this.capturedId = void 0;
	}
	disableGesture(gestureName, id) {
		let set = this.disabledGestures.get(gestureName);
		if (set === void 0) {
			set = /* @__PURE__ */ new Set();
			this.disabledGestures.set(gestureName, set);
		}
		set.add(id);
	}
	enableGesture(gestureName, id) {
		const set = this.disabledGestures.get(gestureName);
		if (set !== void 0) set.delete(id);
	}
	disableScroll(id) {
		this.disabledScroll.add(id);
		if (this.disabledScroll.size === 1) document.body.classList.add(BACKDROP_NO_SCROLL);
	}
	enableScroll(id) {
		this.disabledScroll.delete(id);
		if (this.disabledScroll.size === 0) document.body.classList.remove(BACKDROP_NO_SCROLL);
	}
	canStart(gestureName) {
		if (this.capturedId !== void 0) return false;
		if (this.isDisabled(gestureName)) return false;
		return true;
	}
	isCaptured() {
		return this.capturedId !== void 0;
	}
	isScrollDisabled() {
		return this.disabledScroll.size > 0;
	}
	isDisabled(gestureName) {
		const disabled = this.disabledGestures.get(gestureName);
		if (disabled && disabled.size > 0) return true;
		return false;
	}
	newID() {
		this.gestureId++;
		return this.gestureId;
	}
};
var GestureDelegate = class {
	constructor(ctrl, id, name, priority, disableScroll) {
		this.id = id;
		this.name = name;
		this.disableScroll = disableScroll;
		this.priority = priority * 1e6 + id;
		this.ctrl = ctrl;
	}
	canStart() {
		if (!this.ctrl) return false;
		return this.ctrl.canStart(this.name);
	}
	start() {
		if (!this.ctrl) return false;
		return this.ctrl.start(this.name, this.id, this.priority);
	}
	capture() {
		if (!this.ctrl) return false;
		const captured = this.ctrl.capture(this.name, this.id, this.priority);
		if (captured && this.disableScroll) this.ctrl.disableScroll(this.id);
		return captured;
	}
	release() {
		if (this.ctrl) {
			this.ctrl.release(this.id);
			if (this.disableScroll) this.ctrl.enableScroll(this.id);
		}
	}
	destroy() {
		this.release();
		this.ctrl = void 0;
	}
};
var BlockerDelegate = class {
	constructor(ctrl, id, disable, disableScroll) {
		this.id = id;
		this.disable = disable;
		this.disableScroll = disableScroll;
		this.ctrl = ctrl;
	}
	block() {
		if (!this.ctrl) return;
		if (this.disable) for (const gesture of this.disable) this.ctrl.disableGesture(gesture, this.id);
		if (this.disableScroll) this.ctrl.disableScroll(this.id);
	}
	unblock() {
		if (!this.ctrl) return;
		if (this.disable) for (const gesture of this.disable) this.ctrl.enableGesture(gesture, this.id);
		if (this.disableScroll) this.ctrl.enableScroll(this.id);
	}
	destroy() {
		this.unblock();
		this.ctrl = void 0;
	}
};
var BACKDROP_NO_SCROLL = "backdrop-no-scroll";
var GESTURE_CONTROLLER = new GestureController$1();
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/index-CfgBF1SE.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var addEventListener = (el, eventName, callback, opts) => {
	const listenerOpts = supportsPassive(el) ? {
		capture: false,
		passive: !!opts.passive
	} : false;
	let add;
	let remove;
	if (el["__zone_symbol__addEventListener"]) {
		add = "__zone_symbol__addEventListener";
		remove = "__zone_symbol__removeEventListener";
	} else {
		add = "addEventListener";
		remove = "removeEventListener";
	}
	el[add](eventName, callback, listenerOpts);
	return () => {
		el[remove](eventName, callback, listenerOpts);
	};
};
var supportsPassive = (node) => {
	if (_sPassive === void 0) try {
		const opts = Object.defineProperty({}, "passive", { get: () => {
			_sPassive = true;
		} });
		node.addEventListener("optsTest", () => {}, opts);
	} catch (e) {
		_sPassive = false;
	}
	return !!_sPassive;
};
var _sPassive;
var MOUSE_WAIT = 2e3;
var createPointerEvents = (el, pointerDown, pointerMove, pointerUp, options) => {
	let rmTouchStart;
	let rmTouchMove;
	let rmTouchEnd;
	let rmTouchCancel;
	let rmMouseStart;
	let rmMouseMove;
	let rmMouseUp;
	let lastTouchEvent = 0;
	const handleTouchStart = (ev) => {
		lastTouchEvent = Date.now() + MOUSE_WAIT;
		if (!pointerDown(ev)) return;
		if (!rmTouchMove && pointerMove) rmTouchMove = addEventListener(el, "touchmove", pointerMove, options);
		/**
		* Events are dispatched on the element that is tapped and bubble up to
		* the reference element in the gesture. In the event that the element this
		* event was first dispatched on is removed from the DOM, the event will no
		* longer bubble up to our reference element. This leaves the gesture in an
		* unusable state. To account for this, the touchend and touchcancel listeners
		* should be added to the event target so that they still fire even if the target
		* is removed from the DOM.
		*/
		if (!rmTouchEnd) rmTouchEnd = addEventListener(ev.target, "touchend", handleTouchEnd, options);
		if (!rmTouchCancel) rmTouchCancel = addEventListener(ev.target, "touchcancel", handleTouchEnd, options);
	};
	const handleMouseDown = (ev) => {
		if (lastTouchEvent > Date.now()) return;
		if (!pointerDown(ev)) return;
		if (!rmMouseMove && pointerMove) rmMouseMove = addEventListener(getDocument(el), "mousemove", pointerMove, options);
		if (!rmMouseUp) rmMouseUp = addEventListener(getDocument(el), "mouseup", handleMouseUp, options);
	};
	const handleTouchEnd = (ev) => {
		stopTouch();
		if (pointerUp) pointerUp(ev);
	};
	const handleMouseUp = (ev) => {
		stopMouse();
		if (pointerUp) pointerUp(ev);
	};
	const stopTouch = () => {
		if (rmTouchMove) rmTouchMove();
		if (rmTouchEnd) rmTouchEnd();
		if (rmTouchCancel) rmTouchCancel();
		rmTouchMove = rmTouchEnd = rmTouchCancel = void 0;
	};
	const stopMouse = () => {
		if (rmMouseMove) rmMouseMove();
		if (rmMouseUp) rmMouseUp();
		rmMouseMove = rmMouseUp = void 0;
	};
	const stop = () => {
		stopTouch();
		stopMouse();
	};
	const enable = (isEnabled = true) => {
		if (!isEnabled) {
			if (rmTouchStart) rmTouchStart();
			if (rmMouseStart) rmMouseStart();
			rmTouchStart = rmMouseStart = void 0;
			stop();
		} else {
			if (!rmTouchStart) rmTouchStart = addEventListener(el, "touchstart", handleTouchStart, options);
			if (!rmMouseStart) rmMouseStart = addEventListener(el, "mousedown", handleMouseDown, options);
		}
	};
	const destroy = () => {
		enable(false);
		pointerUp = pointerMove = pointerDown = void 0;
	};
	return {
		enable,
		stop,
		destroy
	};
};
var getDocument = (node) => {
	return node instanceof Document ? node : node.ownerDocument;
};
var createPanRecognizer = (direction, thresh, maxAngle) => {
	const radians = maxAngle * (Math.PI / 180);
	const isDirX = direction === "x";
	const maxCosine = Math.cos(radians);
	const threshold = thresh * thresh;
	let startX = 0;
	let startY = 0;
	let dirty = false;
	let isPan = 0;
	return {
		start(x, y) {
			startX = x;
			startY = y;
			isPan = 0;
			dirty = true;
		},
		detect(x, y) {
			if (!dirty) return false;
			const deltaX = x - startX;
			const deltaY = y - startY;
			const distance = deltaX * deltaX + deltaY * deltaY;
			if (distance < threshold) return false;
			const cosine = (isDirX ? deltaX : deltaY) / Math.sqrt(distance);
			if (cosine > maxCosine) isPan = 1;
			else if (cosine < -maxCosine) isPan = -1;
			else isPan = 0;
			dirty = false;
			return true;
		},
		isGesture() {
			return isPan !== 0;
		},
		getDirection() {
			return isPan;
		}
	};
};
var createGesture = (config) => {
	let hasCapturedPan = false;
	let hasStartedPan = false;
	let hasFiredStart = true;
	let isMoveQueued = false;
	const finalConfig = Object.assign({
		disableScroll: false,
		direction: "x",
		gesturePriority: 0,
		passive: true,
		maxAngle: 40,
		threshold: 10
	}, config);
	const canStart = finalConfig.canStart;
	const onWillStart = finalConfig.onWillStart;
	const onStart = finalConfig.onStart;
	const onEnd = finalConfig.onEnd;
	const notCaptured = finalConfig.notCaptured;
	const onMove = finalConfig.onMove;
	const threshold = finalConfig.threshold;
	const passive = finalConfig.passive;
	const blurOnStart = finalConfig.blurOnStart;
	const detail = {
		type: "pan",
		startX: 0,
		startY: 0,
		startTime: 0,
		currentX: 0,
		currentY: 0,
		velocityX: 0,
		velocityY: 0,
		deltaX: 0,
		deltaY: 0,
		currentTime: 0,
		event: void 0,
		data: void 0
	};
	const pan = createPanRecognizer(finalConfig.direction, finalConfig.threshold, finalConfig.maxAngle);
	const gesture = GESTURE_CONTROLLER.createGesture({
		name: config.gestureName,
		priority: config.gesturePriority,
		disableScroll: config.disableScroll
	});
	const pointerDown = (ev) => {
		const timeStamp = now(ev);
		if (hasStartedPan || !hasFiredStart) return false;
		updateDetail(ev, detail);
		detail.startX = detail.currentX;
		detail.startY = detail.currentY;
		detail.startTime = detail.currentTime = timeStamp;
		detail.velocityX = detail.velocityY = detail.deltaX = detail.deltaY = 0;
		detail.event = ev;
		if (canStart && canStart(detail) === false) return false;
		gesture.release();
		if (!gesture.start()) return false;
		hasStartedPan = true;
		if (threshold === 0) return tryToCapturePan();
		pan.start(detail.startX, detail.startY);
		return true;
	};
	const pointerMove = (ev) => {
		if (hasCapturedPan) {
			if (!isMoveQueued && hasFiredStart) {
				isMoveQueued = true;
				calcGestureData(detail, ev);
				requestAnimationFrame(fireOnMove);
			}
			return;
		}
		calcGestureData(detail, ev);
		if (pan.detect(detail.currentX, detail.currentY)) {
			if (!pan.isGesture() || !tryToCapturePan()) abortGesture();
		}
	};
	const fireOnMove = () => {
		if (!hasCapturedPan) return;
		isMoveQueued = false;
		if (onMove) onMove(detail);
	};
	const tryToCapturePan = () => {
		if (!gesture.capture()) return false;
		hasCapturedPan = true;
		hasFiredStart = false;
		detail.startX = detail.currentX;
		detail.startY = detail.currentY;
		detail.startTime = detail.currentTime;
		if (onWillStart) onWillStart(detail).then(fireOnStart);
		else fireOnStart();
		return true;
	};
	const blurActiveElement = () => {
		if (typeof document !== "undefined") {
			const activeElement = document.activeElement;
			if (activeElement === null || activeElement === void 0 ? void 0 : activeElement.blur) activeElement.blur();
		}
	};
	const fireOnStart = () => {
		if (blurOnStart) blurActiveElement();
		if (onStart) onStart(detail);
		hasFiredStart = true;
	};
	const reset = () => {
		hasCapturedPan = false;
		hasStartedPan = false;
		isMoveQueued = false;
		hasFiredStart = true;
		gesture.release();
	};
	const pointerUp = (ev) => {
		const tmpHasCaptured = hasCapturedPan;
		const tmpHasFiredStart = hasFiredStart;
		reset();
		if (!tmpHasFiredStart) return;
		calcGestureData(detail, ev);
		if (tmpHasCaptured) {
			if (onEnd) onEnd(detail);
			return;
		}
		if (notCaptured) notCaptured(detail);
	};
	const pointerEvents = createPointerEvents(finalConfig.el, pointerDown, pointerMove, pointerUp, { passive });
	const abortGesture = () => {
		reset();
		pointerEvents.stop();
		if (notCaptured) notCaptured(detail);
	};
	return {
		enable(enable = true) {
			if (!enable) {
				if (hasCapturedPan) pointerUp(void 0);
				reset();
			}
			pointerEvents.enable(enable);
		},
		destroy() {
			gesture.destroy();
			pointerEvents.destroy();
		}
	};
};
var calcGestureData = (detail, ev) => {
	if (!ev) return;
	const prevX = detail.currentX;
	const prevY = detail.currentY;
	const prevT = detail.currentTime;
	updateDetail(ev, detail);
	const currentX = detail.currentX;
	const currentY = detail.currentY;
	const timeDelta = (detail.currentTime = now(ev)) - prevT;
	if (timeDelta > 0 && timeDelta < 100) {
		const velocityX = (currentX - prevX) / timeDelta;
		const velocityY = (currentY - prevY) / timeDelta;
		detail.velocityX = velocityX * .7 + detail.velocityX * .3;
		detail.velocityY = velocityY * .7 + detail.velocityY * .3;
	}
	detail.deltaX = currentX - detail.startX;
	detail.deltaY = currentY - detail.startY;
	detail.event = ev;
};
var updateDetail = (ev, detail) => {
	let x = 0;
	let y = 0;
	if (ev) {
		const changedTouches = ev.changedTouches;
		if (changedTouches && changedTouches.length > 0) {
			const touch = changedTouches[0];
			x = touch.clientX;
			y = touch.clientY;
		} else if (ev.pageX !== void 0) {
			x = ev.pageX;
			y = ev.pageY;
		}
	}
	detail.currentX = x;
	detail.currentY = y;
};
var now = (ev) => {
	return ev.timeStamp || Date.now();
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/ionic-global-Cp_eT4sZ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var getPlatforms = (win) => setupPlatforms(win);
var isPlatform = (winOrPlatform, platform) => {
	if (typeof winOrPlatform === "string") {
		platform = winOrPlatform;
		winOrPlatform = void 0;
	}
	return getPlatforms(winOrPlatform).includes(platform);
};
var setupPlatforms = (win = window) => {
	if (typeof win === "undefined") return [];
	win.Ionic = win.Ionic || {};
	let platforms = win.Ionic.platforms;
	if (platforms == null) {
		platforms = win.Ionic.platforms = detectPlatforms(win);
		platforms.forEach((p) => win.document.documentElement.classList.add(`plt-${p}`));
	}
	return platforms;
};
var detectPlatforms = (win) => {
	const customPlatformMethods = config.get("platform");
	return Object.keys(PLATFORMS_MAP).filter((p) => {
		const customMethod = customPlatformMethods === null || customPlatformMethods === void 0 ? void 0 : customPlatformMethods[p];
		return typeof customMethod === "function" ? customMethod(win) : PLATFORMS_MAP[p](win);
	});
};
var isMobileWeb = (win) => isMobile(win) && !isHybrid(win);
var isIpad = (win) => {
	if (testUserAgent(win, /iPad/i)) return true;
	if (testUserAgent(win, /Macintosh/i) && isMobile(win)) return true;
	return false;
};
var isIphone = (win) => testUserAgent(win, /iPhone/i);
var isIOS = (win) => testUserAgent(win, /iPhone|iPod/i) || isIpad(win);
var isAndroid = (win) => testUserAgent(win, /android|sink/i);
var isAndroidTablet = (win) => {
	return isAndroid(win) && !testUserAgent(win, /mobile/i);
};
var isPhablet = (win) => {
	const width = win.innerWidth;
	const height = win.innerHeight;
	const smallest = Math.min(width, height);
	const largest = Math.max(width, height);
	return smallest > 390 && smallest < 520 && largest > 620 && largest < 800;
};
var isTablet = (win) => {
	const width = win.innerWidth;
	const height = win.innerHeight;
	const smallest = Math.min(width, height);
	const largest = Math.max(width, height);
	return isIpad(win) || isAndroidTablet(win) || smallest > 460 && smallest < 820 && largest > 780 && largest < 1400;
};
var isMobile = (win) => matchMedia(win, "(any-pointer:coarse)");
var isDesktop = (win) => !isMobile(win);
var isHybrid = (win) => isCordova(win) || isCapacitorNative(win);
var isCordova = (win) => !!(win["cordova"] || win["phonegap"] || win["PhoneGap"]);
var isCapacitorNative = (win) => {
	const capacitor = win["Capacitor"];
	return !!((capacitor === null || capacitor === void 0 ? void 0 : capacitor.isNative) || (capacitor === null || capacitor === void 0 ? void 0 : capacitor.isNativePlatform) && !!capacitor.isNativePlatform());
};
var isElectron = (win) => testUserAgent(win, /electron/i);
var isPWA = (win) => {
	var _a;
	return !!(((_a = win.matchMedia) === null || _a === void 0 ? void 0 : _a.call(win, "(display-mode: standalone)").matches) || win.navigator.standalone);
};
var testUserAgent = (win, expr) => expr.test(win.navigator.userAgent);
var matchMedia = (win, query) => {
	var _a;
	return (_a = win.matchMedia) === null || _a === void 0 ? void 0 : _a.call(win, query).matches;
};
var PLATFORMS_MAP = {
	ipad: isIpad,
	iphone: isIphone,
	ios: isIOS,
	android: isAndroid,
	phablet: isPhablet,
	tablet: isTablet,
	cordova: isCordova,
	capacitor: isCapacitorNative,
	electron: isElectron,
	pwa: isPWA,
	mobile: isMobile,
	mobileweb: isMobileWeb,
	desktop: isDesktop,
	hybrid: isHybrid
};
var defaultMode;
var getIonMode = (ref) => {
	return ref && getMode(ref) || defaultMode;
};
var initialize = (userConfig = {}) => {
	if (typeof window === "undefined") return;
	const doc = window.document;
	const win = window;
	const Ionic = win.Ionic = win.Ionic || {};
	const configObj = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, configFromSession(win)), { persistConfig: false }), Ionic.config), configFromURL(win)), userConfig);
	config.reset(configObj);
	if (config.getBoolean("persistConfig")) saveConfig(win, configObj);
	setupPlatforms(win);
	Ionic.config = config;
	Ionic.mode = defaultMode = config.get("mode", doc.documentElement.getAttribute("mode") || (isPlatform(win, "ios") ? "ios" : "md"));
	config.set("mode", defaultMode);
	doc.documentElement.setAttribute("mode", defaultMode);
	doc.documentElement.classList.add(defaultMode);
	if (config.getBoolean("_testing")) config.set("animated", false);
	const isIonicElement = (elm) => {
		var _a;
		return (_a = elm.tagName) === null || _a === void 0 ? void 0 : _a.startsWith("ION-");
	};
	const isAllowedIonicModeValue = (elmMode) => ["ios", "md"].includes(elmMode);
	setMode((elm) => {
		while (elm) {
			const elmMode = elm.mode || elm.getAttribute("mode");
			if (elmMode) {
				if (isAllowedIonicModeValue(elmMode)) return elmMode;
				else if (isIonicElement(elm)) printIonWarning("Invalid ionic mode: \"" + elmMode + "\", expected: \"ios\" or \"md\"");
			}
			elm = elm.parentElement;
		}
		return defaultMode;
	});
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/config-DQCONYYp.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var setupConfig = (config) => {
	const win = window;
	const Ionic = win.Ionic;
	if (Ionic && Ionic.config && Ionic.config.constructor.name !== "Object") return;
	win.Ionic = win.Ionic || {};
	win.Ionic.config = Object.assign(Object.assign({}, win.Ionic.config), config);
	return win.Ionic.config;
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/hardware-back-button-B93Gru0Y.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/index-Q6UPU0Ay.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
/**
* baseAnimation
* Base class which is extended by the various types. Each
* type will provide their own animations for open and close
* and registers itself with Menu.
*/
var baseAnimation = (isIos) => {
	/**
	* "Apply the sharp curve to items temporarily leaving the screen that may return
	* from the same exit point. When they return, use the deceleration curve. On mobile,
	* this transition typically occurs over 300ms" -- MD Motion Guide
	*/
	return createAnimation().duration(isIos ? 400 : 300);
};
/**
* Menu Overlay Type
* The menu slides over the content. The content
* itself, which is under the menu, does not move.
*/
var menuOverlayAnimation = (menu) => {
	let closedX;
	let openedX;
	const width = menu.width + 8;
	const menuAnimation = createAnimation();
	const backdropAnimation = createAnimation();
	if (menu.isEndSide) {
		closedX = width + "px";
		openedX = "0px";
	} else {
		closedX = -width + "px";
		openedX = "0px";
	}
	menuAnimation.addElement(menu.menuInnerEl).fromTo("transform", `translateX(${closedX})`, `translateX(${openedX})`);
	const isIos = getIonMode(menu) === "ios";
	const opacity = isIos ? .2 : .25;
	backdropAnimation.addElement(menu.backdropEl).fromTo("opacity", .01, opacity);
	return baseAnimation(isIos).addAnimation([menuAnimation, backdropAnimation]);
};
/**
* Menu Push Type
* The content slides over to reveal the menu underneath.
* The menu itself also slides over to reveal its bad self.
*/
var menuPushAnimation = (menu) => {
	let contentOpenedX;
	let menuClosedX;
	const mode = getIonMode(menu);
	const width = menu.width;
	if (menu.isEndSide) {
		contentOpenedX = -width + "px";
		menuClosedX = width + "px";
	} else {
		contentOpenedX = width + "px";
		menuClosedX = -width + "px";
	}
	const menuAnimation = createAnimation().addElement(menu.menuInnerEl).fromTo("transform", `translateX(${menuClosedX})`, "translateX(0px)");
	const contentAnimation = createAnimation().addElement(menu.contentEl).fromTo("transform", "translateX(0px)", `translateX(${contentOpenedX})`);
	const backdropAnimation = createAnimation().addElement(menu.backdropEl).fromTo("opacity", .01, .32);
	return baseAnimation(mode === "ios").addAnimation([
		menuAnimation,
		contentAnimation,
		backdropAnimation
	]);
};
/**
* Menu Reveal Type
* The content slides over to reveal the menu underneath.
* The menu itself, which is under the content, does not move.
*/
var menuRevealAnimation = (menu) => {
	const mode = getIonMode(menu);
	const openedX = menu.width * (menu.isEndSide ? -1 : 1) + "px";
	const contentOpen = createAnimation().addElement(menu.contentEl).fromTo("transform", "translateX(0px)", `translateX(${openedX})`);
	return baseAnimation(mode === "ios").addAnimation(contentOpen);
};
var createMenuController = () => {
	const menuAnimations = /* @__PURE__ */ new Map();
	const menus = [];
	const open = async (menu) => {
		const menuEl = await get(menu, true);
		if (menuEl) return menuEl.open();
		return false;
	};
	const close = async (menu) => {
		const menuEl = await (menu !== void 0 ? get(menu, true) : getOpen());
		if (menuEl !== void 0) return menuEl.close();
		return false;
	};
	const toggle = async (menu) => {
		const menuEl = await get(menu, true);
		if (menuEl) return menuEl.toggle();
		return false;
	};
	const enable = async (shouldEnable, menu) => {
		const menuEl = await get(menu);
		if (menuEl) menuEl.disabled = !shouldEnable;
		return menuEl;
	};
	const swipeGesture = async (shouldEnable, menu) => {
		const menuEl = await get(menu);
		if (menuEl) menuEl.swipeGesture = shouldEnable;
		return menuEl;
	};
	const isOpen = async (menu) => {
		if (menu != null) {
			const menuEl = await get(menu);
			return menuEl !== void 0 && menuEl.isOpen();
		} else return await getOpen() !== void 0;
	};
	const isEnabled = async (menu) => {
		const menuEl = await get(menu);
		if (menuEl) return !menuEl.disabled;
		return false;
	};
	/**
	* Finds and returns the menu specified by "menu" if registered.
	* @param menu - The side or ID of the desired menu
	* @param logOnMultipleSideMenus - If true, this function will log a warning
	* if "menu" is a side but multiple menus on the same side were found. Since this function
	* is used in multiple places, we default this log to false so that the calling
	* functions can choose whether or not it is appropriate to log this warning.
	*/
	const get = async (menu, logOnMultipleSideMenus = false) => {
		await waitUntilReady();
		if (menu === "start" || menu === "end") {
			const menuRefs = menus.filter((m) => m.side === menu && !m.disabled);
			if (menuRefs.length >= 1) {
				if (menuRefs.length > 1 && logOnMultipleSideMenus) printIonWarning(`menuController queried for a menu on the "${menu}" side, but ${menuRefs.length} menus were found. The first menu reference will be used. If this is not the behavior you want then pass the ID of the menu instead of its side.`, menuRefs.map((m) => m.el));
				return menuRefs[0].el;
			}
			const sideMenuRefs = menus.filter((m) => m.side === menu);
			if (sideMenuRefs.length >= 1) {
				if (sideMenuRefs.length > 1 && logOnMultipleSideMenus) printIonWarning(`menuController queried for a menu on the "${menu}" side, but ${sideMenuRefs.length} menus were found. The first menu reference will be used. If this is not the behavior you want then pass the ID of the menu instead of its side.`, sideMenuRefs.map((m) => m.el));
				return sideMenuRefs[0].el;
			}
		} else if (menu != null) return find((m) => m.menuId === menu);
		const menuEl = find((m) => !m.disabled);
		if (menuEl) return menuEl;
		return menus.length > 0 ? menus[0].el : void 0;
	};
	/**
	* Get the instance of the opened menu. Returns `null` if a menu is not found.
	*/
	const getOpen = async () => {
		await waitUntilReady();
		return _getOpenSync();
	};
	/**
	* Get all menu instances.
	*/
	const getMenus = async () => {
		await waitUntilReady();
		return getMenusSync();
	};
	/**
	* Get whether or not a menu is animating. Returns `true` if any
	* menu is currently animating.
	*/
	const isAnimating = async () => {
		await waitUntilReady();
		return isAnimatingSync();
	};
	const registerAnimation = (name, animation) => {
		menuAnimations.set(name, animation);
	};
	const _register = (menu) => {
		if (menus.indexOf(menu) < 0) menus.push(menu);
	};
	const _unregister = (menu) => {
		const index = menus.indexOf(menu);
		if (index > -1) menus.splice(index, 1);
	};
	const _setOpen = async (menu, shouldOpen, animated, role) => {
		if (isAnimatingSync()) return false;
		if (shouldOpen) {
			const openedMenu = await getOpen();
			if (openedMenu && menu.el !== openedMenu) await openedMenu.setOpen(false, false);
		}
		return menu._setOpen(shouldOpen, animated, role);
	};
	const _createAnimation = (type, menuCmp) => {
		const animationBuilder = menuAnimations.get(type);
		if (!animationBuilder) throw new Error("animation not registered");
		return animationBuilder(menuCmp);
	};
	const _getOpenSync = () => {
		return find((m) => m._isOpen);
	};
	const getMenusSync = () => {
		return menus.map((menu) => menu.el);
	};
	const isAnimatingSync = () => {
		return menus.some((menu) => menu.isAnimating);
	};
	const find = (predicate) => {
		const instance = menus.find(predicate);
		if (instance !== void 0) return instance.el;
	};
	const waitUntilReady = () => {
		return Promise.all(Array.from(document.querySelectorAll("ion-menu")).map((menu) => new Promise((resolve) => componentOnReady(menu, resolve))));
	};
	registerAnimation("reveal", menuRevealAnimation);
	registerAnimation("push", menuPushAnimation);
	registerAnimation("overlay", menuOverlayAnimation);
	doc$1 === null || doc$1 === void 0 || doc$1.addEventListener("ionBackButton", (ev) => {
		const openMenu = _getOpenSync();
		if (openMenu) ev.detail.register(99, () => {
			return openMenu.close();
		});
	});
	return {
		registerAnimation,
		get,
		getMenus,
		getOpen,
		isEnabled,
		swipeGesture,
		isAnimating,
		isOpen,
		enable,
		toggle,
		close,
		open,
		_getOpenSync,
		_createAnimation,
		_register,
		_unregister,
		_setOpen
	};
};
var menuController = /*@__PURE__*/ createMenuController();
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/framework-delegate-FnPGymXL.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/overlays-Dg0q2_tJ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var createController = (tagName) => {
	return {
		create(options) {
			return createOverlay(tagName, options);
		},
		dismiss(data, role, id) {
			return dismissOverlay(document, data, role, tagName, id);
		},
		async getTop() {
			return getPresentedOverlay(document, tagName);
		}
	};
};
var alertController = /*@__PURE__*/ createController("ion-alert");
var actionSheetController = /*@__PURE__*/ createController("ion-action-sheet");
var loadingController = /*@__PURE__*/ createController("ion-loading");
var modalController = /*@__PURE__*/ createController("ion-modal");
/**
* @deprecated Use the inline ion-picker component instead.
*/
var pickerController = /*@__PURE__*/ createController("ion-picker-legacy");
var popoverController = /*@__PURE__*/ createController("ion-popover");
var toastController = /*@__PURE__*/ createController("ion-toast");
var createOverlay = (tagName, opts) => {
	if (typeof window !== "undefined" && typeof window.customElements !== "undefined") return window.customElements.whenDefined(tagName).then(() => {
		const element = document.createElement(tagName);
		element.classList.add("overlay-hidden");
		/**
		* Convert the passed in overlay options into props
		* that get passed down into the new overlay.
		*/
		Object.assign(element, Object.assign(Object.assign({}, opts), { hasController: true }));
		getAppRoot(document).appendChild(element);
		return new Promise((resolve) => componentOnReady(element, resolve));
	});
	return Promise.resolve();
};
var isOverlayHidden = (overlay) => overlay.classList.contains("overlay-hidden");
var dismissOverlay = (doc, data, role, overlayTag, id) => {
	const overlay = getPresentedOverlay(doc, overlayTag, id);
	if (!overlay) return Promise.reject("overlay does not exist");
	return overlay.dismiss(data, role);
};
/**
* Returns a list of all overlays in the DOM even if they are not presented.
*/
var getOverlays = (doc, selector) => {
	if (selector === void 0) selector = "ion-alert,ion-action-sheet,ion-loading,ion-modal,ion-picker-legacy,ion-popover,ion-toast";
	return Array.from(doc.querySelectorAll(selector)).filter((c) => c.overlayIndex > 0);
};
/**
* Returns a list of all presented overlays.
* Inline overlays can exist in the DOM but not be presented,
* so there are times when we want to exclude those.
* @param doc The document to find the element within.
* @param overlayTag The selector for the overlay, defaults to Ionic overlay components.
*/
var getPresentedOverlays = (doc, overlayTag) => {
	return getOverlays(doc, overlayTag).filter((o) => !isOverlayHidden(o));
};
/**
* Returns a presented overlay element.
* @param doc The document to find the element within.
* @param overlayTag The selector for the overlay, defaults to Ionic overlay components.
* @param id The unique identifier for the overlay instance.
* @returns The overlay element or `undefined` if no overlay element is found.
*/
var getPresentedOverlay = (doc, overlayTag, id) => {
	const overlays = getPresentedOverlays(doc, overlayTag);
	return (id === void 0 ? overlays : overlays.filter((o) => o.id === id)).slice(-1)[0];
};
var getAppRoot = (doc) => {
	return doc.querySelector("ion-app") || doc.body;
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/index.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/app-globals-D0C5S4hU.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var globalScripts = initialize || (() => {});
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/dist/esm/loader.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var defineCustomElements = async (win, options) => {
	if (typeof window === "undefined") return void 0;
	await globalScripts();
	return bootstrapLazy(JSON.parse("[[\"ion-menu_3\",[[289,\"ion-menu-button\",{\"color\":[513],\"disabled\":[4],\"menu\":[1],\"autoHide\":[4,\"auto-hide\"],\"type\":[1],\"visible\":[32]},[[16,\"ionMenuChange\",\"visibilityChanged\"],[16,\"ionSplitPaneVisible\",\"visibilityChanged\"]]],[289,\"ion-menu\",{\"contentId\":[513,\"content-id\"],\"menuId\":[513,\"menu-id\"],\"type\":[1025],\"disabled\":[1028],\"side\":[513],\"swipeGesture\":[4,\"swipe-gesture\"],\"maxEdgeStart\":[2,\"max-edge-start\"],\"isPaneVisible\":[32],\"isEndSide\":[32],\"isOpen\":[64],\"isActive\":[64],\"open\":[64],\"close\":[64],\"toggle\":[64],\"setOpen\":[64]},[[16,\"ionSplitPaneVisible\",\"onSplitPaneChanged\"],[2,\"click\",\"onBackdropClick\"]],{\"type\":[{\"typeChanged\":0}],\"disabled\":[{\"disabledChanged\":0}],\"side\":[{\"sideChanged\":0}],\"swipeGesture\":[{\"swipeGestureChanged\":0}]}],[257,\"ion-menu-toggle\",{\"menu\":[1],\"autoHide\":[4,\"auto-hide\"],\"visible\":[32]},[[16,\"ionMenuChange\",\"visibilityChanged\"],[16,\"ionSplitPaneVisible\",\"visibilityChanged\"]]]]],[\"ion-input-password-toggle\",[[33,\"ion-input-password-toggle\",{\"color\":[513],\"showIcon\":[1,\"show-icon\"],\"hideIcon\":[1,\"hide-icon\"],\"type\":[1025]},null,{\"type\":[{\"onTypeChange\":0}]}]]],[\"ion-fab_3\",[[289,\"ion-fab-button\",{\"color\":[513],\"activated\":[4],\"disabled\":[4],\"download\":[1],\"href\":[1],\"rel\":[1],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16],\"target\":[1],\"show\":[4],\"translucent\":[4],\"type\":[1],\"size\":[1],\"closeIcon\":[1,\"close-icon\"]}],[257,\"ion-fab\",{\"horizontal\":[1],\"vertical\":[1],\"edge\":[4],\"activated\":[1028],\"close\":[64],\"toggle\":[64]},null,{\"activated\":[{\"activatedChanged\":0}]}],[257,\"ion-fab-list\",{\"activated\":[4],\"side\":[1]},null,{\"activated\":[{\"activatedChanged\":0}]}]]],[\"ion-refresher_2\",[[0,\"ion-refresher-content\",{\"pullingIcon\":[1025,\"pulling-icon\"],\"pullingText\":[1,\"pulling-text\"],\"refreshingSpinner\":[1025,\"refreshing-spinner\"],\"refreshingText\":[1,\"refreshing-text\"]}],[32,\"ion-refresher\",{\"pullMin\":[2,\"pull-min\"],\"pullMax\":[2,\"pull-max\"],\"closeDuration\":[1,\"close-duration\"],\"snapbackDuration\":[1,\"snapback-duration\"],\"pullFactor\":[2,\"pull-factor\"],\"disabled\":[4],\"nativeRefresher\":[32],\"state\":[32],\"complete\":[64],\"cancel\":[64],\"getProgress\":[64]},null,{\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-back-button\",[[33,\"ion-back-button\",{\"color\":[513],\"defaultHref\":[1025,\"default-href\"],\"disabled\":[516],\"icon\":[1],\"text\":[1],\"type\":[1],\"routerAnimation\":[16]}]]],[\"ion-toast\",[[33,\"ion-toast\",{\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"hasController\":[4,\"has-controller\"],\"color\":[513],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"cssClass\":[1,\"css-class\"],\"duration\":[2],\"header\":[1],\"layout\":[1],\"message\":[1],\"keyboardClose\":[4,\"keyboard-close\"],\"position\":[1],\"positionAnchor\":[1,\"position-anchor\"],\"buttons\":[16],\"translucent\":[4],\"animated\":[4],\"icon\":[1],\"htmlAttributes\":[16],\"swipeGesture\":[1,\"swipe-gesture\"],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"revealContentToScreenReader\":[32],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64]},null,{\"swipeGesture\":[{\"swipeGestureChanged\":0}],\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}]}]]],[\"ion-card_5\",[[289,\"ion-card\",{\"color\":[513],\"button\":[4],\"type\":[1],\"disabled\":[4],\"download\":[1],\"href\":[1],\"rel\":[1],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16],\"target\":[1]}],[32,\"ion-card-content\"],[289,\"ion-card-header\",{\"color\":[513],\"translucent\":[4]}],[289,\"ion-card-subtitle\",{\"color\":[513]}],[289,\"ion-card-title\",{\"color\":[513]}]]],[\"ion-item-option_3\",[[289,\"ion-item-option\",{\"color\":[513],\"disabled\":[4],\"download\":[1],\"expandable\":[4],\"href\":[1],\"rel\":[1],\"target\":[1],\"type\":[1]}],[32,\"ion-item-options\",{\"side\":[1],\"fireSwipeEvent\":[64]}],[0,\"ion-item-sliding\",{\"disabled\":[4],\"state\":[32],\"getOpenAmount\":[64],\"getSlidingRatio\":[64],\"open\":[64],\"close\":[64],\"closeOpened\":[64]},null,{\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-accordion_2\",[[305,\"ion-accordion\",{\"value\":[1],\"disabled\":[4],\"readonly\":[4],\"toggleIcon\":[1,\"toggle-icon\"],\"toggleIconSlot\":[1,\"toggle-icon-slot\"],\"state\":[32],\"isNext\":[32],\"isPrevious\":[32],\"hasInteracted\":[32]},null,{\"value\":[{\"valueChanged\":0}]}],[289,\"ion-accordion-group\",{\"animated\":[4],\"multiple\":[4],\"value\":[1025],\"disabled\":[4],\"readonly\":[4],\"expand\":[1],\"requestAccordionToggle\":[64],\"getAccordions\":[64]},[[0,\"keydown\",\"onKeydown\"]],{\"value\":[{\"valueChanged\":0}],\"disabled\":[{\"disabledChanged\":0}],\"readonly\":[{\"readonlyChanged\":0}]}]]],[\"ion-infinite-scroll_2\",[[32,\"ion-infinite-scroll-content\",{\"loadingSpinner\":[1025,\"loading-spinner\"],\"loadingText\":[1,\"loading-text\"]}],[0,\"ion-infinite-scroll\",{\"threshold\":[1],\"disabled\":[4],\"position\":[1],\"isLoading\":[32],\"complete\":[64]},null,{\"threshold\":[{\"thresholdChanged\":0}],\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-reorder_2\",[[289,\"ion-reorder\",null,[[2,\"click\",\"onClick\"]]],[0,\"ion-reorder-group\",{\"disabled\":[4],\"state\":[32],\"complete\":[64]},null,{\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-segment_2\",[[289,\"ion-segment-button\",{\"contentId\":[513,\"content-id\"],\"disabled\":[1028],\"layout\":[1],\"type\":[1],\"value\":[8],\"checked\":[32],\"setFocus\":[64]},null,{\"value\":[{\"valueChanged\":0}]}],[289,\"ion-segment\",{\"color\":[513],\"disabled\":[4],\"scrollable\":[4],\"swipeGesture\":[4,\"swipe-gesture\"],\"value\":[1032],\"selectOnFocus\":[4,\"select-on-focus\"],\"activated\":[32]},[[16,\"ionSegmentViewScroll\",\"handleSegmentViewScroll\"],[0,\"keydown\",\"onKeyDown\"]],{\"color\":[{\"colorChanged\":0}],\"swipeGesture\":[{\"swipeGestureChanged\":0}],\"value\":[{\"valueChanged\":0}],\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-chip\",[[289,\"ion-chip\",{\"color\":[513],\"outline\":[4],\"disabled\":[4]}]]],[\"ion-input\",[[294,\"ion-input\",{\"color\":[513],\"autocapitalize\":[1],\"autocomplete\":[1],\"autocorrect\":[1],\"autofocus\":[4],\"clearInput\":[4,\"clear-input\"],\"clearInputIcon\":[1,\"clear-input-icon\"],\"clearOnEdit\":[4,\"clear-on-edit\"],\"counter\":[4],\"counterFormatter\":[16],\"debounce\":[2],\"disabled\":[516],\"enterkeyhint\":[1],\"errorText\":[1,\"error-text\"],\"fill\":[1],\"inputmode\":[1],\"helperText\":[1,\"helper-text\"],\"label\":[1],\"labelPlacement\":[1,\"label-placement\"],\"max\":[8],\"maxlength\":[2],\"min\":[8],\"minlength\":[2],\"multiple\":[4],\"name\":[1],\"pattern\":[1],\"placeholder\":[1],\"readonly\":[516],\"required\":[4],\"shape\":[1],\"spellcheck\":[4],\"step\":[1],\"type\":[1],\"value\":[1032],\"hasFocus\":[32],\"isInvalid\":[32],\"setFocus\":[64],\"getInputElement\":[64]},[[2,\"click\",\"onClickCapture\"]],{\"debounce\":[{\"debounceChanged\":0}],\"type\":[{\"onTypeChange\":0}],\"value\":[{\"valueChanged\":0}],\"dir\":[{\"onDirChanged\":0}]}]]],[\"ion-searchbar\",[[34,\"ion-searchbar\",{\"color\":[513],\"animated\":[4],\"autocapitalize\":[1],\"autocomplete\":[1],\"autocorrect\":[1],\"cancelButtonIcon\":[1,\"cancel-button-icon\"],\"cancelButtonText\":[1,\"cancel-button-text\"],\"clearIcon\":[1,\"clear-icon\"],\"debounce\":[2],\"disabled\":[4],\"inputmode\":[1],\"enterkeyhint\":[1],\"maxlength\":[2],\"minlength\":[2],\"name\":[1],\"placeholder\":[1],\"searchIcon\":[1,\"search-icon\"],\"showCancelButton\":[1,\"show-cancel-button\"],\"showClearButton\":[1,\"show-clear-button\"],\"spellcheck\":[4],\"type\":[1],\"value\":[1025],\"focused\":[32],\"noAnimate\":[32],\"setFocus\":[64],\"getInputElement\":[64]},null,{\"lang\":[{\"onLangChanged\":0}],\"dir\":[{\"onDirChanged\":0}],\"debounce\":[{\"debounceChanged\":0}],\"value\":[{\"valueChanged\":0}],\"showCancelButton\":[{\"showCancelButtonChanged\":0}]}]]],[\"ion-toggle\",[[289,\"ion-toggle\",{\"color\":[513],\"name\":[1],\"checked\":[1028],\"disabled\":[4],\"errorText\":[1,\"error-text\"],\"helperText\":[1,\"helper-text\"],\"value\":[1],\"enableOnOffLabels\":[4,\"enable-on-off-labels\"],\"labelPlacement\":[1,\"label-placement\"],\"justify\":[1],\"alignment\":[1],\"required\":[4],\"activated\":[32],\"isInvalid\":[32],\"hintTextId\":[32]},null,{\"disabled\":[{\"disabledChanged\":0}]}]]],[\"ion-nav_2\",[[257,\"ion-nav\",{\"delegate\":[16],\"swipeGesture\":[1028,\"swipe-gesture\"],\"animated\":[4],\"animation\":[16],\"rootParams\":[16],\"root\":[1],\"push\":[64],\"insert\":[64],\"insertPages\":[64],\"pop\":[64],\"popTo\":[64],\"popToRoot\":[64],\"removeIndex\":[64],\"setRoot\":[64],\"setPages\":[64],\"setRouteId\":[64],\"getRouteId\":[64],\"getActive\":[64],\"getByIndex\":[64],\"canGoBack\":[64],\"getPrevious\":[64],\"getLength\":[64]},null,{\"swipeGesture\":[{\"swipeGestureChanged\":0}],\"root\":[{\"rootChanged\":0}]}],[0,\"ion-nav-link\",{\"component\":[1],\"componentProps\":[16],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16]}]]],[\"ion-tab_2\",[[257,\"ion-tab\",{\"active\":[1028],\"delegate\":[16],\"tab\":[1],\"component\":[1],\"setActive\":[64]},null,{\"active\":[{\"changeActive\":0}]}],[257,\"ion-tabs\",{\"useRouter\":[1028,\"use-router\"],\"selectedTab\":[32],\"select\":[64],\"getTab\":[64],\"getSelected\":[64],\"setRouteId\":[64],\"getRouteId\":[64]}]]],[\"ion-textarea\",[[294,\"ion-textarea\",{\"color\":[513],\"autocapitalize\":[1],\"autofocus\":[4],\"clearOnEdit\":[4,\"clear-on-edit\"],\"debounce\":[2],\"disabled\":[516],\"fill\":[1],\"inputmode\":[1],\"enterkeyhint\":[1],\"maxlength\":[2],\"minlength\":[2],\"name\":[1],\"placeholder\":[1],\"readonly\":[516],\"required\":[4],\"spellcheck\":[4],\"cols\":[514],\"rows\":[2],\"wrap\":[1],\"autoGrow\":[516,\"auto-grow\"],\"value\":[1025],\"counter\":[4],\"counterFormatter\":[16],\"errorText\":[1,\"error-text\"],\"helperText\":[1,\"helper-text\"],\"label\":[1],\"labelPlacement\":[1,\"label-placement\"],\"shape\":[1],\"hasFocus\":[32],\"isInvalid\":[32],\"setFocus\":[64],\"getInputElement\":[64]},[[2,\"click\",\"onClickCapture\"]],{\"debounce\":[{\"debounceChanged\":0}],\"value\":[{\"valueChanged\":0}],\"dir\":[{\"onDirChanged\":0}]}]]],[\"ion-backdrop\",[[33,\"ion-backdrop\",{\"visible\":[4],\"tappable\":[4],\"stopPropagation\":[4,\"stop-propagation\"]},[[2,\"click\",\"onMouseDown\"]]]]],[\"ion-loading\",[[34,\"ion-loading\",{\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"hasController\":[4,\"has-controller\"],\"keyboardClose\":[4,\"keyboard-close\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"message\":[1],\"cssClass\":[1,\"css-class\"],\"duration\":[2],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"showBackdrop\":[4,\"show-backdrop\"],\"spinner\":[1025],\"translucent\":[4],\"animated\":[4],\"htmlAttributes\":[16],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64]},null,{\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}]}]]],[\"ion-breadcrumb_2\",[[289,\"ion-breadcrumb\",{\"collapsed\":[4],\"last\":[4],\"showCollapsedIndicator\":[4,\"show-collapsed-indicator\"],\"color\":[1],\"active\":[4],\"disabled\":[4],\"download\":[1],\"href\":[1],\"rel\":[1],\"separator\":[4],\"target\":[1],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16]}],[289,\"ion-breadcrumbs\",{\"color\":[513],\"maxItems\":[2,\"max-items\"],\"itemsBeforeCollapse\":[2,\"items-before-collapse\"],\"itemsAfterCollapse\":[2,\"items-after-collapse\"],\"collapsed\":[32],\"activeChanged\":[32]},[[0,\"collapsedClick\",\"onCollapsedClick\"]],{\"maxItems\":[{\"maxItemsChanged\":0}],\"itemsBeforeCollapse\":[{\"maxItemsChanged\":0}],\"itemsAfterCollapse\":[{\"maxItemsChanged\":0}]}]]],[\"ion-tab-bar_2\",[[289,\"ion-tab-button\",{\"disabled\":[4],\"download\":[1],\"href\":[1],\"rel\":[1],\"layout\":[1025],\"selected\":[1028],\"tab\":[1],\"target\":[1]},[[8,\"ionTabBarChanged\",\"onTabBarChanged\"]]],[289,\"ion-tab-bar\",{\"color\":[513],\"selectedTab\":[1,\"selected-tab\"],\"translucent\":[4],\"keyboardVisible\":[32]},null,{\"selectedTab\":[{\"selectedTabChanged\":0}]}]]],[\"ion-datetime-button\",[[289,\"ion-datetime-button\",{\"color\":[513],\"disabled\":[516],\"datetime\":[1],\"datetimePresentation\":[32],\"dateText\":[32],\"timeText\":[32],\"datetimeActive\":[32],\"selectedButton\":[32]}]]],[\"ion-route_4\",[[0,\"ion-route\",{\"url\":[1],\"component\":[1],\"componentProps\":[16],\"beforeLeave\":[16],\"beforeEnter\":[16]},null,{\"url\":[{\"onUpdate\":0}],\"component\":[{\"onUpdate\":0}],\"componentProps\":[{\"onComponentProps\":0}]}],[0,\"ion-route-redirect\",{\"from\":[1],\"to\":[1]},null,{\"from\":[{\"propDidChange\":0}],\"to\":[{\"propDidChange\":0}]}],[0,\"ion-router\",{\"root\":[1],\"useHash\":[4,\"use-hash\"],\"canTransition\":[64],\"push\":[64],\"back\":[64],\"printDebug\":[64],\"navChanged\":[64]},[[8,\"popstate\",\"onPopState\"],[4,\"ionBackButton\",\"onBackButton\"]]],[257,\"ion-router-link\",{\"color\":[513],\"href\":[1],\"rel\":[1],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16],\"target\":[1]}]]],[\"ion-avatar_3\",[[289,\"ion-avatar\"],[289,\"ion-badge\",{\"color\":[513]}],[257,\"ion-thumbnail\"]]],[\"ion-col_3\",[[257,\"ion-col\",{\"offset\":[1],\"offsetXs\":[1,\"offset-xs\"],\"offsetSm\":[1,\"offset-sm\"],\"offsetMd\":[1,\"offset-md\"],\"offsetLg\":[1,\"offset-lg\"],\"offsetXl\":[1,\"offset-xl\"],\"pull\":[1],\"pullXs\":[1,\"pull-xs\"],\"pullSm\":[1,\"pull-sm\"],\"pullMd\":[1,\"pull-md\"],\"pullLg\":[1,\"pull-lg\"],\"pullXl\":[1,\"pull-xl\"],\"push\":[1],\"pushXs\":[1,\"push-xs\"],\"pushSm\":[1,\"push-sm\"],\"pushMd\":[1,\"push-md\"],\"pushLg\":[1,\"push-lg\"],\"pushXl\":[1,\"push-xl\"],\"size\":[1],\"sizeXs\":[1,\"size-xs\"],\"sizeSm\":[1,\"size-sm\"],\"sizeMd\":[1,\"size-md\"],\"sizeLg\":[1,\"size-lg\"],\"sizeXl\":[1,\"size-xl\"]},[[9,\"resize\",\"onResize\"]]],[257,\"ion-grid\",{\"fixed\":[4]}],[257,\"ion-row\"]]],[\"ion-img\",[[1,\"ion-img\",{\"alt\":[1],\"src\":[1],\"loadSrc\":[32],\"loadError\":[32]},null,{\"src\":[{\"srcChanged\":0}]}]]],[\"ion-input-otp\",[[294,\"ion-input-otp\",{\"autocapitalize\":[1],\"color\":[513],\"disabled\":[516],\"fill\":[1],\"inputmode\":[1],\"length\":[2],\"pattern\":[1],\"readonly\":[516],\"separators\":[1],\"shape\":[1],\"size\":[1],\"type\":[1],\"value\":[1032],\"inputValues\":[32],\"hasFocus\":[32],\"previousInputValues\":[32],\"setFocus\":[64]},null,{\"value\":[{\"valueChanged\":0}],\"separators\":[{\"processSeparators\":0}],\"length\":[{\"processSeparators\":0}]}]]],[\"ion-progress-bar\",[[33,\"ion-progress-bar\",{\"type\":[1],\"reversed\":[4],\"value\":[2],\"buffer\":[2],\"color\":[513]}]]],[\"ion-range\",[[289,\"ion-range\",{\"color\":[513],\"debounce\":[2],\"name\":[1],\"label\":[1],\"dualKnobs\":[4,\"dual-knobs\"],\"min\":[2],\"max\":[2],\"pin\":[4],\"pinFormatter\":[16],\"snaps\":[4],\"step\":[2],\"ticks\":[4],\"activeBarStart\":[1026,\"active-bar-start\"],\"disabled\":[4],\"value\":[1026],\"labelPlacement\":[1,\"label-placement\"],\"ratioA\":[32],\"ratioB\":[32],\"activatedKnob\":[32],\"focusedKnob\":[32],\"hoveredKnob\":[32],\"pressedKnob\":[32]},null,{\"debounce\":[{\"debounceChanged\":0}],\"min\":[{\"minChanged\":0}],\"max\":[{\"maxChanged\":0}],\"step\":[{\"stepChanged\":0}],\"activeBarStart\":[{\"activeBarStartChanged\":0}],\"disabled\":[{\"disabledChanged\":0}],\"value\":[{\"valueChanged\":0}]}]]],[\"ion-segment-content\",[[257,\"ion-segment-content\"]]],[\"ion-segment-view\",[[289,\"ion-segment-view\",{\"disabled\":[4],\"swipeGesture\":[4,\"swipe-gesture\"],\"isManualScroll\":[32],\"setContent\":[64]},[[1,\"scroll\",\"handleScroll\"],[1,\"touchstart\",\"handleScrollStart\"],[1,\"touchend\",\"handleTouchEnd\"]]]]],[\"ion-split-pane\",[[289,\"ion-split-pane\",{\"contentId\":[513,\"content-id\"],\"disabled\":[4],\"when\":[8],\"visible\":[32],\"isVisible\":[64]},null,{\"visible\":[{\"visibleChanged\":0}],\"disabled\":[{\"updateState\":0}],\"when\":[{\"updateState\":0}]}]]],[\"ion-text\",[[257,\"ion-text\",{\"color\":[513]}]]],[\"ion-select-modal\",[[34,\"ion-select-modal\",{\"header\":[1],\"cancelText\":[1,\"cancel-text\"],\"multiple\":[4],\"options\":[16]}]]],[\"ion-datetime_3\",[[289,\"ion-datetime\",{\"color\":[1],\"name\":[1],\"disabled\":[4],\"formatOptions\":[16],\"readonly\":[4],\"isDateEnabled\":[16],\"showAdjacentDays\":[4,\"show-adjacent-days\"],\"min\":[1025],\"max\":[1025],\"presentation\":[1],\"cancelText\":[1,\"cancel-text\"],\"doneText\":[1,\"done-text\"],\"clearText\":[1,\"clear-text\"],\"yearValues\":[8,\"year-values\"],\"monthValues\":[8,\"month-values\"],\"dayValues\":[8,\"day-values\"],\"hourValues\":[8,\"hour-values\"],\"minuteValues\":[8,\"minute-values\"],\"locale\":[1],\"firstDayOfWeek\":[2,\"first-day-of-week\"],\"titleSelectedDatesFormatter\":[16],\"multiple\":[4],\"highlightedDates\":[16],\"value\":[1025],\"showDefaultTitle\":[4,\"show-default-title\"],\"showDefaultButtons\":[4,\"show-default-buttons\"],\"showClearButton\":[4,\"show-clear-button\"],\"showDefaultTimeLabel\":[4,\"show-default-time-label\"],\"hourCycle\":[1,\"hour-cycle\"],\"size\":[1],\"preferWheel\":[4,\"prefer-wheel\"],\"showMonthAndYear\":[32],\"activeParts\":[32],\"workingParts\":[32],\"isTimePopoverOpen\":[32],\"forceRenderDate\":[32],\"confirm\":[64],\"reset\":[64],\"cancel\":[64],\"getDefaultPart\":[64]},null,{\"formatOptions\":[{\"formatOptionsChanged\":0}],\"disabled\":[{\"disabledChanged\":0}],\"min\":[{\"minChanged\":0}],\"max\":[{\"maxChanged\":0}],\"presentation\":[{\"presentationChanged\":0}],\"yearValues\":[{\"yearValuesChanged\":0}],\"monthValues\":[{\"monthValuesChanged\":0}],\"dayValues\":[{\"dayValuesChanged\":0}],\"hourValues\":[{\"hourValuesChanged\":0}],\"minuteValues\":[{\"minuteValuesChanged\":0}],\"value\":[{\"valueChanged\":0}]}],[34,\"ion-picker-legacy\",{\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"hasController\":[4,\"has-controller\"],\"keyboardClose\":[4,\"keyboard-close\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"buttons\":[16],\"columns\":[16],\"cssClass\":[1,\"css-class\"],\"duration\":[2],\"showBackdrop\":[4,\"show-backdrop\"],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"animated\":[4],\"htmlAttributes\":[16],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"presented\":[32],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64],\"getColumn\":[64]},null,{\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}]}],[32,\"ion-picker-legacy-column\",{\"col\":[16]},null,{\"col\":[{\"colChanged\":0}]}]]],[\"ion-action-sheet\",[[34,\"ion-action-sheet\",{\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"hasController\":[4,\"has-controller\"],\"keyboardClose\":[4,\"keyboard-close\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"buttons\":[16],\"cssClass\":[1,\"css-class\"],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"header\":[1],\"subHeader\":[1,\"sub-header\"],\"translucent\":[4],\"animated\":[4],\"htmlAttributes\":[16],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"activeRadioId\":[32],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64]},[[0,\"keydown\",\"onKeydown\"]],{\"buttons\":[{\"buttonsChanged\":0}],\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}]}]]],[\"ion-alert\",[[34,\"ion-alert\",{\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"hasController\":[4,\"has-controller\"],\"keyboardClose\":[4,\"keyboard-close\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"cssClass\":[1,\"css-class\"],\"header\":[1],\"subHeader\":[1,\"sub-header\"],\"message\":[1],\"buttons\":[16],\"inputs\":[1040],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"translucent\":[4],\"animated\":[4],\"htmlAttributes\":[16],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"isButtonGroupWrapped\":[32],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64]},[[4,\"keydown\",\"onKeydown\"]],{\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}],\"buttons\":[{\"buttonsChanged\":0}],\"inputs\":[{\"inputsChanged\":0}]}]]],[\"ion-modal\",[[289,\"ion-modal\",{\"hasController\":[4,\"has-controller\"],\"overlayIndex\":[2,\"overlay-index\"],\"delegate\":[16],\"keyboardClose\":[4,\"keyboard-close\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"breakpoints\":[16],\"expandToScroll\":[4,\"expand-to-scroll\"],\"initialBreakpoint\":[2,\"initial-breakpoint\"],\"backdropBreakpoint\":[2,\"backdrop-breakpoint\"],\"handle\":[4],\"handleBehavior\":[1,\"handle-behavior\"],\"component\":[1],\"componentProps\":[16],\"cssClass\":[1,\"css-class\"],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"showBackdrop\":[4,\"show-backdrop\"],\"animated\":[4],\"presentingElement\":[16],\"htmlAttributes\":[16],\"isOpen\":[4,\"is-open\"],\"trigger\":[1],\"keepContentsMounted\":[4,\"keep-contents-mounted\"],\"focusTrap\":[4,\"focus-trap\"],\"canDismiss\":[4,\"can-dismiss\"],\"isSheetModal\":[32],\"presented\":[32],\"present\":[64],\"dismiss\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64],\"setCurrentBreakpoint\":[64],\"getCurrentBreakpoint\":[64]},[[9,\"resize\",\"onWindowResize\"]],{\"isOpen\":[{\"onIsOpenChange\":0}],\"trigger\":[{\"triggerChanged\":0}],\"breakpoints\":[{\"breakpointsChanged\":0}]}]]],[\"ion-picker\",[[289,\"ion-picker\",{\"exitInputMode\":[64]},[[1,\"touchstart\",\"preventTouchStartPropagation\"]]]]],[\"ion-picker-column\",[[257,\"ion-picker-column\",{\"disabled\":[4],\"value\":[1032],\"color\":[513],\"numericInput\":[4,\"numeric-input\"],\"ariaLabel\":[32],\"isActive\":[32],\"scrollActiveItemIntoView\":[64],\"setValue\":[64],\"setFocus\":[64]},null,{\"aria-label\":[{\"ariaLabelChanged\":0}],\"value\":[{\"valueChange\":0}]}]]],[\"ion-picker-column-option\",[[289,\"ion-picker-column-option\",{\"disabled\":[4],\"value\":[8],\"color\":[513],\"ariaLabel\":[32]},null,{\"aria-label\":[{\"onAriaLabelChange\":0}]}]]],[\"ion-popover\",[[289,\"ion-popover\",{\"hasController\":[4,\"has-controller\"],\"delegate\":[16],\"overlayIndex\":[2,\"overlay-index\"],\"enterAnimation\":[16],\"leaveAnimation\":[16],\"component\":[1],\"componentProps\":[16],\"keyboardClose\":[4,\"keyboard-close\"],\"cssClass\":[1,\"css-class\"],\"backdropDismiss\":[4,\"backdrop-dismiss\"],\"event\":[8],\"showBackdrop\":[4,\"show-backdrop\"],\"translucent\":[4],\"animated\":[4],\"htmlAttributes\":[16],\"triggerAction\":[1,\"trigger-action\"],\"trigger\":[1],\"size\":[1],\"dismissOnSelect\":[4,\"dismiss-on-select\"],\"reference\":[1],\"side\":[1],\"alignment\":[1025],\"arrow\":[4],\"isOpen\":[4,\"is-open\"],\"keyboardEvents\":[4,\"keyboard-events\"],\"focusTrap\":[4,\"focus-trap\"],\"keepContentsMounted\":[4,\"keep-contents-mounted\"],\"presented\":[32],\"presentFromTrigger\":[64],\"present\":[64],\"dismiss\":[64],\"getParentPopover\":[64],\"onDidDismiss\":[64],\"onWillDismiss\":[64]},null,{\"trigger\":[{\"onTriggerChange\":0}],\"triggerAction\":[{\"onTriggerChange\":0}],\"isOpen\":[{\"onIsOpenChange\":0}]}]]],[\"ion-checkbox\",[[289,\"ion-checkbox\",{\"color\":[513],\"name\":[1],\"checked\":[1028],\"indeterminate\":[1028],\"disabled\":[4],\"errorText\":[1,\"error-text\"],\"helperText\":[1,\"helper-text\"],\"value\":[8],\"labelPlacement\":[1,\"label-placement\"],\"justify\":[1],\"alignment\":[1],\"required\":[4],\"isInvalid\":[32],\"hasLabelContent\":[32],\"hintTextId\":[32],\"setFocus\":[64]}]]],[\"ion-item_8\",[[289,\"ion-item-divider\",{\"color\":[513],\"sticky\":[4]}],[32,\"ion-item-group\"],[289,\"ion-note\",{\"color\":[513]}],[1,\"ion-skeleton-text\",{\"animated\":[4]}],[294,\"ion-label\",{\"color\":[513],\"position\":[1],\"noAnimate\":[32]},null,{\"color\":[{\"colorChanged\":0}],\"position\":[{\"positionChanged\":0}]}],[289,\"ion-list-header\",{\"color\":[513],\"lines\":[1]}],[289,\"ion-item\",{\"color\":[513],\"button\":[4],\"detail\":[4],\"detailIcon\":[1,\"detail-icon\"],\"disabled\":[516],\"download\":[1],\"href\":[1],\"rel\":[1],\"lines\":[1],\"routerAnimation\":[16],\"routerDirection\":[1,\"router-direction\"],\"target\":[1],\"type\":[1],\"multipleInputs\":[32],\"focusable\":[32],\"isInteractive\":[32]},[[0,\"ionColor\",\"labelColorChanged\"],[0,\"ionStyle\",\"itemStyle\"]],{\"button\":[{\"buttonChanged\":0}]}],[32,\"ion-list\",{\"lines\":[1],\"inset\":[4],\"closeSlidingItems\":[64]}]]],[\"ion-app_8\",[[0,\"ion-app\",{\"setFocus\":[64]}],[292,\"ion-footer\",{\"collapse\":[1],\"translucent\":[4],\"keyboardVisible\":[32]}],[257,\"ion-router-outlet\",{\"mode\":[1025],\"delegate\":[16],\"animated\":[4],\"animation\":[16],\"swipeHandler\":[16],\"commit\":[64],\"setRouteId\":[64],\"getRouteId\":[64]},null,{\"swipeHandler\":[{\"swipeHandlerChanged\":0}]}],[257,\"ion-content\",{\"color\":[513],\"fullscreen\":[4],\"fixedSlotPlacement\":[1,\"fixed-slot-placement\"],\"forceOverscroll\":[1028,\"force-overscroll\"],\"scrollX\":[4,\"scroll-x\"],\"scrollY\":[4,\"scroll-y\"],\"scrollEvents\":[4,\"scroll-events\"],\"recalculateDimensions\":[64],\"getScrollElement\":[64],\"getBackgroundElement\":[64],\"scrollToTop\":[64],\"scrollToBottom\":[64],\"scrollByPoint\":[64],\"scrollToPoint\":[64]},[[9,\"resize\",\"onResize\"]]],[292,\"ion-header\",{\"collapse\":[1],\"translucent\":[4]}],[289,\"ion-title\",{\"color\":[513],\"size\":[1]},null,{\"size\":[{\"sizeChanged\":0}]}],[289,\"ion-toolbar\",{\"color\":[513]},[[0,\"ionStyle\",\"childrenStyle\"]]],[294,\"ion-buttons\",{\"collapse\":[4]}]]],[\"ion-select_3\",[[289,\"ion-select\",{\"cancelText\":[1,\"cancel-text\"],\"color\":[513],\"compareWith\":[1,\"compare-with\"],\"disabled\":[4],\"fill\":[1],\"errorText\":[1,\"error-text\"],\"helperText\":[1,\"helper-text\"],\"interface\":[1],\"interfaceOptions\":[8,\"interface-options\"],\"justify\":[1],\"label\":[1],\"labelPlacement\":[1,\"label-placement\"],\"multiple\":[4],\"name\":[1],\"okText\":[1,\"ok-text\"],\"placeholder\":[1],\"selectedText\":[1,\"selected-text\"],\"toggleIcon\":[1,\"toggle-icon\"],\"expandedIcon\":[1,\"expanded-icon\"],\"shape\":[1],\"value\":[1032],\"required\":[4],\"isExpanded\":[32],\"hasFocus\":[32],\"isInvalid\":[32],\"hintTextId\":[32],\"open\":[64]},null,{\"disabled\":[{\"styleChanged\":0}],\"isExpanded\":[{\"styleChanged\":0}],\"placeholder\":[{\"styleChanged\":0}],\"value\":[{\"styleChanged\":0}]}],[1,\"ion-select-option\",{\"disabled\":[4],\"value\":[8]}],[34,\"ion-select-popover\",{\"header\":[1],\"subHeader\":[1,\"sub-header\"],\"message\":[1],\"multiple\":[4],\"options\":[16]}]]],[\"ion-spinner\",[[1,\"ion-spinner\",{\"color\":[513],\"duration\":[2],\"name\":[1],\"paused\":[4]}]]],[\"ion-radio_2\",[[289,\"ion-radio\",{\"color\":[513],\"name\":[1],\"disabled\":[4],\"value\":[8],\"labelPlacement\":[1,\"label-placement\"],\"justify\":[1],\"alignment\":[1],\"checked\":[32],\"buttonTabindex\":[32],\"setFocus\":[64],\"setButtonTabindex\":[64]},null,{\"value\":[{\"valueChanged\":0}]}],[292,\"ion-radio-group\",{\"allowEmptySelection\":[4,\"allow-empty-selection\"],\"compareWith\":[1,\"compare-with\"],\"name\":[1],\"value\":[1032],\"helperText\":[1,\"helper-text\"],\"errorText\":[1,\"error-text\"],\"isInvalid\":[32],\"hintTextId\":[32],\"setFocus\":[64]},[[4,\"keydown\",\"onKeydown\"]],{\"value\":[{\"valueChanged\":0}]}]]],[\"ion-ripple-effect\",[[1,\"ion-ripple-effect\",{\"type\":[1],\"addRipple\":[64]}]]],[\"ion-button_2\",[[289,\"ion-button\",{\"color\":[513],\"buttonType\":[1025,\"button-type\"],\"disabled\":[516],\"expand\":[513],\"fill\":[1537],\"routerDirection\":[1,\"router-direction\"],\"routerAnimation\":[16],\"download\":[1],\"href\":[1],\"rel\":[1],\"shape\":[513],\"size\":[513],\"strong\":[4],\"target\":[1],\"type\":[1],\"form\":[1],\"isCircle\":[32]},null,{\"disabled\":[{\"disabledChanged\":0}],\"aria-checked\":[{\"onAriaChanged\":0}],\"aria-label\":[{\"onAriaChanged\":0}],\"aria-pressed\":[{\"onAriaChanged\":0}]}],[1,\"ion-icon\",{\"mode\":[1025],\"color\":[1],\"ios\":[1],\"md\":[1],\"flipRtl\":[4,\"flip-rtl\"],\"name\":[513],\"src\":[1],\"icon\":[8],\"size\":[1],\"lazy\":[4],\"sanitize\":[4],\"svgContent\":[32],\"isVisible\":[32]},null,{\"name\":[{\"loadIcon\":0}],\"src\":[{\"loadIcon\":0}],\"icon\":[{\"loadIcon\":0}],\"ios\":[{\"loadIcon\":0}],\"md\":[{\"loadIcon\":0}]}]]]]"), options);
};
//#endregion
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/loader/index.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
(function() {
	if ("undefined" !== typeof window && void 0 !== window.Reflect && void 0 !== window.customElements) {
		var a = HTMLElement;
		window.HTMLElement = function() {
			return Reflect.construct(a, [], this.constructor);
		};
		HTMLElement.prototype = a.prototype;
		HTMLElement.prototype.constructor = HTMLElement;
		Object.setPrototypeOf(HTMLElement, a);
	}
})();
//#endregion
//#region node_modules/.pnpm/@ionic+angular@8.8.16_0bde29e8215f3b7e67cdd69981148a23/node_modules/@ionic/angular/fesm2022/ionic-angular.mjs
var _c0 = ["*"];
var _c1 = ["outletContent"];
var _c2 = ["outlet"];
var _c3 = [
	[[
		"",
		"slot",
		"top"
	]],
	"*",
	[["ion-tab"]]
];
var _c4 = [
	"[slot=top]",
	"*",
	"ion-tab"
];
var _c5 = ["*ngIf", "tabs.length > 0"];
function IonTabs_ion_router_outlet_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-router-outlet", 5, 1);
		ɵɵlistener("stackWillChange", function IonTabs_ion_router_outlet_3_Template_ion_router_outlet_stackWillChange_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().onStackWillChange($event));
		})("stackDidChange", function IonTabs_ion_router_outlet_3_Template_ion_router_outlet_stackDidChange_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().onStackDidChange($event));
		});
		ɵɵelementEnd();
	}
}
function IonTabs_ng_content_4_Template(rf, ctx) {
	if (rf & 1) ɵɵprojection(0, 2, _c5);
}
function IonModal_div_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 1);
		ɵɵelementContainer(1, 2);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵproperty("ngTemplateOutlet", ctx_r0.template);
	}
}
function IonPopover_ng_container_0_Template(rf, ctx) {
	if (rf & 1) ɵɵelementContainer(0, 1);
	if (rf & 2) ɵɵproperty("ngTemplateOutlet", ɵɵnextContext().template);
}
var BooleanValueAccessorDirective = class BooleanValueAccessorDirective extends ValueAccessor {
	constructor(injector, el) {
		super(injector, el);
	}
	writeValue(value) {
		this.elementRef.nativeElement.checked = this.lastValue = value;
		setIonicClasses(this.elementRef);
	}
	_handleIonChange(el) {
		this.handleValueChange(el, el.checked);
	}
	/** @nocollapse */
	static ɵfac = function BooleanValueAccessorDirective_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || BooleanValueAccessorDirective)(ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ElementRef));
	};
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: BooleanValueAccessorDirective,
		selectors: [["ion-checkbox"], ["ion-toggle"]],
		hostBindings: function BooleanValueAccessorDirective_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("ionChange", function BooleanValueAccessorDirective_ionChange_HostBindingHandler($event) {
				return ctx._handleIonChange($event.target);
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([{
			provide: NG_VALUE_ACCESSOR,
			useExisting: BooleanValueAccessorDirective,
			multi: true
		}]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BooleanValueAccessorDirective, [{
		type: Directive,
		args: [{
			selector: "ion-checkbox,ion-toggle",
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: BooleanValueAccessorDirective,
				multi: true
			}]
		}]
	}], function() {
		return [{ type: Injector }, { type: ElementRef }];
	}, { _handleIonChange: [{
		type: HostListener,
		args: ["ionChange", ["$event.target"]]
	}] });
})();
var NumericValueAccessorDirective = class NumericValueAccessorDirective extends ValueAccessor {
	el;
	constructor(injector, el) {
		super(injector, el);
		this.el = el;
	}
	handleInputEvent(el) {
		this.handleValueChange(el, el.value);
	}
	registerOnChange(fn) {
		if (this.el.nativeElement.tagName === "ION-INPUT" || this.el.nativeElement.tagName === "ION-INPUT-OTP") super.registerOnChange((value) => {
			fn(value === "" ? null : parseFloat(value));
		});
		else super.registerOnChange(fn);
	}
	/** @nocollapse */
	static ɵfac = function NumericValueAccessorDirective_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || NumericValueAccessorDirective)(ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ElementRef));
	};
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: NumericValueAccessorDirective,
		selectors: [
			[
				"ion-input",
				"type",
				"number"
			],
			[
				"ion-input-otp",
				3,
				"type",
				"text"
			],
			["ion-range"]
		],
		hostBindings: function NumericValueAccessorDirective_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("ionInput", function NumericValueAccessorDirective_ionInput_HostBindingHandler($event) {
				return ctx.handleInputEvent($event.target);
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([{
			provide: NG_VALUE_ACCESSOR,
			useExisting: NumericValueAccessorDirective,
			multi: true
		}]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NumericValueAccessorDirective, [{
		type: Directive,
		args: [{
			selector: "ion-input[type=number],ion-input-otp:not([type=text]),ion-range",
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: NumericValueAccessorDirective,
				multi: true
			}]
		}]
	}], function() {
		return [{ type: Injector }, { type: ElementRef }];
	}, { handleInputEvent: [{
		type: HostListener,
		args: ["ionInput", ["$event.target"]]
	}] });
})();
var SelectValueAccessorDirective = class SelectValueAccessorDirective extends ValueAccessor {
	constructor(injector, el) {
		super(injector, el);
	}
	_handleChangeEvent(el) {
		this.handleValueChange(el, el.value);
	}
	/** @nocollapse */
	static ɵfac = function SelectValueAccessorDirective_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || SelectValueAccessorDirective)(ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ElementRef));
	};
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: SelectValueAccessorDirective,
		selectors: [
			["ion-select"],
			["ion-radio-group"],
			["ion-segment"],
			["ion-datetime"]
		],
		hostBindings: function SelectValueAccessorDirective_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("ionChange", function SelectValueAccessorDirective_ionChange_HostBindingHandler($event) {
				return ctx._handleChangeEvent($event.target);
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([{
			provide: NG_VALUE_ACCESSOR,
			useExisting: SelectValueAccessorDirective,
			multi: true
		}]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectValueAccessorDirective, [{
		type: Directive,
		args: [{
			selector: "ion-select, ion-radio-group, ion-segment, ion-datetime",
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: SelectValueAccessorDirective,
				multi: true
			}]
		}]
	}], function() {
		return [{ type: Injector }, { type: ElementRef }];
	}, { _handleChangeEvent: [{
		type: HostListener,
		args: ["ionChange", ["$event.target"]]
	}] });
})();
var TextValueAccessorDirective = class TextValueAccessorDirective extends ValueAccessor {
	constructor(injector, el) {
		super(injector, el);
	}
	_handleInputEvent(el) {
		this.handleValueChange(el, el.value);
	}
	/** @nocollapse */
	static ɵfac = function TextValueAccessorDirective_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || TextValueAccessorDirective)(ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ElementRef));
	};
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: TextValueAccessorDirective,
		selectors: [
			[
				"ion-input",
				3,
				"type",
				"number"
			],
			[
				"ion-input-otp",
				"type",
				"text"
			],
			["ion-textarea"],
			["ion-searchbar"]
		],
		hostBindings: function TextValueAccessorDirective_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("ionInput", function TextValueAccessorDirective_ionInput_HostBindingHandler($event) {
				return ctx._handleInputEvent($event.target);
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([{
			provide: NG_VALUE_ACCESSOR,
			useExisting: TextValueAccessorDirective,
			multi: true
		}]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TextValueAccessorDirective, [{
		type: Directive,
		args: [{
			selector: "ion-input:not([type=number]),ion-input-otp[type=text],ion-textarea,ion-searchbar",
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: TextValueAccessorDirective,
				multi: true
			}]
		}]
	}], function() {
		return [{ type: Injector }, { type: ElementRef }];
	}, { _handleInputEvent: [{
		type: HostListener,
		args: ["ionInput", ["$event.target"]]
	}] });
})();
var proxyInputs = (Cmp, inputs) => {
	const Prototype = Cmp.prototype;
	inputs.forEach((item) => {
		Object.defineProperty(Prototype, item, {
			get() {
				return this.el[item];
			},
			set(val) {
				this.z.runOutsideAngular(() => this.el[item] = val);
			},
			/**
			* In the event that proxyInputs is called
			* multiple times re-defining these inputs
			* will cause an error to be thrown. As a result
			* we set configurable: true to indicate these
			* properties can be changed.
			*/
			configurable: true
		});
	});
};
var proxyMethods = (Cmp, methods) => {
	const Prototype = Cmp.prototype;
	methods.forEach((methodName) => {
		Prototype[methodName] = function() {
			const args = arguments;
			return this.z.runOutsideAngular(() => this.el[methodName].apply(this.el, args));
		};
	});
};
var proxyOutputs = (instance, el, events) => {
	events.forEach((eventName) => instance[eventName] = fromEvent(el, eventName));
};
function ProxyCmp(opts) {
	const decorator = function(cls) {
		const { defineCustomElementFn, inputs, methods } = opts;
		if (defineCustomElementFn !== void 0) defineCustomElementFn();
		if (inputs) proxyInputs(cls, inputs);
		if (methods) proxyMethods(cls, methods);
		return cls;
	};
	return decorator;
}
var IonAccordion = class IonAccordion {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonAccordion_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonAccordion)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonAccordion,
		selectors: [["ion-accordion"]],
		inputs: {
			disabled: "disabled",
			mode: "mode",
			readonly: "readonly",
			toggleIcon: "toggleIcon",
			toggleIconSlot: "toggleIconSlot",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonAccordion_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonAccordion = __decorate([ProxyCmp({ inputs: [
	"disabled",
	"mode",
	"readonly",
	"toggleIcon",
	"toggleIconSlot",
	"value"
] })], IonAccordion);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonAccordion, [{
		type: Component,
		args: [{
			selector: "ion-accordion",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"disabled",
				"mode",
				"readonly",
				"toggleIcon",
				"toggleIconSlot",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonAccordionGroup = class IonAccordionGroup {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionChange"]);
	}
	/** @nocollapse */
	static ɵfac = function IonAccordionGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonAccordionGroup)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonAccordionGroup,
		selectors: [["ion-accordion-group"]],
		inputs: {
			animated: "animated",
			disabled: "disabled",
			expand: "expand",
			mode: "mode",
			multiple: "multiple",
			readonly: "readonly",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonAccordionGroup_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonAccordionGroup = __decorate([ProxyCmp({ inputs: [
	"animated",
	"disabled",
	"expand",
	"mode",
	"multiple",
	"readonly",
	"value"
] })], IonAccordionGroup);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonAccordionGroup, [{
		type: Component,
		args: [{
			selector: "ion-accordion-group",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"disabled",
				"expand",
				"mode",
				"multiple",
				"readonly",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonActionSheet = class IonActionSheet {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionActionSheetDidPresent",
			"ionActionSheetWillPresent",
			"ionActionSheetWillDismiss",
			"ionActionSheetDidDismiss",
			"didPresent",
			"willPresent",
			"willDismiss",
			"didDismiss"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonActionSheet_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonActionSheet)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonActionSheet,
		selectors: [["ion-action-sheet"]],
		inputs: {
			animated: "animated",
			backdropDismiss: "backdropDismiss",
			buttons: "buttons",
			cssClass: "cssClass",
			enterAnimation: "enterAnimation",
			header: "header",
			htmlAttributes: "htmlAttributes",
			isOpen: "isOpen",
			keyboardClose: "keyboardClose",
			leaveAnimation: "leaveAnimation",
			mode: "mode",
			subHeader: "subHeader",
			translucent: "translucent",
			trigger: "trigger"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonActionSheet_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonActionSheet = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"backdropDismiss",
		"buttons",
		"cssClass",
		"enterAnimation",
		"header",
		"htmlAttributes",
		"isOpen",
		"keyboardClose",
		"leaveAnimation",
		"mode",
		"subHeader",
		"translucent",
		"trigger"
	],
	methods: [
		"present",
		"dismiss",
		"onDidDismiss",
		"onWillDismiss"
	]
})], IonActionSheet);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonActionSheet, [{
		type: Component,
		args: [{
			selector: "ion-action-sheet",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"backdropDismiss",
				"buttons",
				"cssClass",
				"enterAnimation",
				"header",
				"htmlAttributes",
				"isOpen",
				"keyboardClose",
				"leaveAnimation",
				"mode",
				"subHeader",
				"translucent",
				"trigger"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonAlert = class IonAlert {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionAlertDidPresent",
			"ionAlertWillPresent",
			"ionAlertWillDismiss",
			"ionAlertDidDismiss",
			"didPresent",
			"willPresent",
			"willDismiss",
			"didDismiss"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonAlert_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonAlert)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonAlert,
		selectors: [["ion-alert"]],
		inputs: {
			animated: "animated",
			backdropDismiss: "backdropDismiss",
			buttons: "buttons",
			cssClass: "cssClass",
			enterAnimation: "enterAnimation",
			header: "header",
			htmlAttributes: "htmlAttributes",
			inputs: "inputs",
			isOpen: "isOpen",
			keyboardClose: "keyboardClose",
			leaveAnimation: "leaveAnimation",
			message: "message",
			mode: "mode",
			subHeader: "subHeader",
			translucent: "translucent",
			trigger: "trigger"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonAlert_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonAlert = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"backdropDismiss",
		"buttons",
		"cssClass",
		"enterAnimation",
		"header",
		"htmlAttributes",
		"inputs",
		"isOpen",
		"keyboardClose",
		"leaveAnimation",
		"message",
		"mode",
		"subHeader",
		"translucent",
		"trigger"
	],
	methods: [
		"present",
		"dismiss",
		"onDidDismiss",
		"onWillDismiss"
	]
})], IonAlert);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonAlert, [{
		type: Component,
		args: [{
			selector: "ion-alert",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"backdropDismiss",
				"buttons",
				"cssClass",
				"enterAnimation",
				"header",
				"htmlAttributes",
				"inputs",
				"isOpen",
				"keyboardClose",
				"leaveAnimation",
				"message",
				"mode",
				"subHeader",
				"translucent",
				"trigger"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonApp = class IonApp {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonApp_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonApp)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonApp,
		selectors: [["ion-app"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonApp_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonApp = __decorate([ProxyCmp({ methods: ["setFocus"] })], IonApp);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonApp, [{
		type: Component,
		args: [{
			selector: "ion-app",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonAvatar = class IonAvatar {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonAvatar_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonAvatar)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonAvatar,
		selectors: [["ion-avatar"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonAvatar_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonAvatar = __decorate([ProxyCmp({})], IonAvatar);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonAvatar, [{
		type: Component,
		args: [{
			selector: "ion-avatar",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonBackdrop = class IonBackdrop {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionBackdropTap"]);
	}
	/** @nocollapse */
	static ɵfac = function IonBackdrop_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonBackdrop)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonBackdrop,
		selectors: [["ion-backdrop"]],
		inputs: {
			stopPropagation: "stopPropagation",
			tappable: "tappable",
			visible: "visible"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonBackdrop_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonBackdrop = __decorate([ProxyCmp({ inputs: [
	"stopPropagation",
	"tappable",
	"visible"
] })], IonBackdrop);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonBackdrop, [{
		type: Component,
		args: [{
			selector: "ion-backdrop",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"stopPropagation",
				"tappable",
				"visible"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonBadge = class IonBadge {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonBadge_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonBadge)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonBadge,
		selectors: [["ion-badge"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonBadge_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonBadge = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonBadge);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonBadge, [{
		type: Component,
		args: [{
			selector: "ion-badge",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonBreadcrumb = class IonBreadcrumb {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionFocus", "ionBlur"]);
	}
	/** @nocollapse */
	static ɵfac = function IonBreadcrumb_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonBreadcrumb)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonBreadcrumb,
		selectors: [["ion-breadcrumb"]],
		inputs: {
			active: "active",
			color: "color",
			disabled: "disabled",
			download: "download",
			href: "href",
			mode: "mode",
			rel: "rel",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection",
			separator: "separator",
			target: "target"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonBreadcrumb_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonBreadcrumb = __decorate([ProxyCmp({ inputs: [
	"active",
	"color",
	"disabled",
	"download",
	"href",
	"mode",
	"rel",
	"routerAnimation",
	"routerDirection",
	"separator",
	"target"
] })], IonBreadcrumb);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonBreadcrumb, [{
		type: Component,
		args: [{
			selector: "ion-breadcrumb",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"active",
				"color",
				"disabled",
				"download",
				"href",
				"mode",
				"rel",
				"routerAnimation",
				"routerDirection",
				"separator",
				"target"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonBreadcrumbs = class IonBreadcrumbs {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionCollapsedClick"]);
	}
	/** @nocollapse */
	static ɵfac = function IonBreadcrumbs_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonBreadcrumbs)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonBreadcrumbs,
		selectors: [["ion-breadcrumbs"]],
		inputs: {
			color: "color",
			itemsAfterCollapse: "itemsAfterCollapse",
			itemsBeforeCollapse: "itemsBeforeCollapse",
			maxItems: "maxItems",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonBreadcrumbs_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonBreadcrumbs = __decorate([ProxyCmp({ inputs: [
	"color",
	"itemsAfterCollapse",
	"itemsBeforeCollapse",
	"maxItems",
	"mode"
] })], IonBreadcrumbs);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonBreadcrumbs, [{
		type: Component,
		args: [{
			selector: "ion-breadcrumbs",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"itemsAfterCollapse",
				"itemsBeforeCollapse",
				"maxItems",
				"mode"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonButton = class IonButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionFocus", "ionBlur"]);
	}
	/** @nocollapse */
	static ɵfac = function IonButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonButton,
		selectors: [["ion-button"]],
		inputs: {
			buttonType: "buttonType",
			color: "color",
			disabled: "disabled",
			download: "download",
			expand: "expand",
			fill: "fill",
			form: "form",
			href: "href",
			mode: "mode",
			rel: "rel",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection",
			shape: "shape",
			size: "size",
			strong: "strong",
			target: "target",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonButton = __decorate([ProxyCmp({ inputs: [
	"buttonType",
	"color",
	"disabled",
	"download",
	"expand",
	"fill",
	"form",
	"href",
	"mode",
	"rel",
	"routerAnimation",
	"routerDirection",
	"shape",
	"size",
	"strong",
	"target",
	"type"
] })], IonButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonButton, [{
		type: Component,
		args: [{
			selector: "ion-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"buttonType",
				"color",
				"disabled",
				"download",
				"expand",
				"fill",
				"form",
				"href",
				"mode",
				"rel",
				"routerAnimation",
				"routerDirection",
				"shape",
				"size",
				"strong",
				"target",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonButtons = class IonButtons {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonButtons_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonButtons)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonButtons,
		selectors: [["ion-buttons"]],
		inputs: { collapse: "collapse" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonButtons_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonButtons = __decorate([ProxyCmp({ inputs: ["collapse"] })], IonButtons);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonButtons, [{
		type: Component,
		args: [{
			selector: "ion-buttons",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["collapse"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCard = class IonCard {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCard_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCard)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCard,
		selectors: [["ion-card"]],
		inputs: {
			button: "button",
			color: "color",
			disabled: "disabled",
			download: "download",
			href: "href",
			mode: "mode",
			rel: "rel",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection",
			target: "target",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCard_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCard = __decorate([ProxyCmp({ inputs: [
	"button",
	"color",
	"disabled",
	"download",
	"href",
	"mode",
	"rel",
	"routerAnimation",
	"routerDirection",
	"target",
	"type"
] })], IonCard);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCard, [{
		type: Component,
		args: [{
			selector: "ion-card",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"button",
				"color",
				"disabled",
				"download",
				"href",
				"mode",
				"rel",
				"routerAnimation",
				"routerDirection",
				"target",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCardContent = class IonCardContent {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCardContent_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCardContent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCardContent,
		selectors: [["ion-card-content"]],
		inputs: { mode: "mode" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCardContent_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCardContent = __decorate([ProxyCmp({ inputs: ["mode"] })], IonCardContent);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCardContent, [{
		type: Component,
		args: [{
			selector: "ion-card-content",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCardHeader = class IonCardHeader {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCardHeader_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCardHeader)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCardHeader,
		selectors: [["ion-card-header"]],
		inputs: {
			color: "color",
			mode: "mode",
			translucent: "translucent"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCardHeader_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCardHeader = __decorate([ProxyCmp({ inputs: [
	"color",
	"mode",
	"translucent"
] })], IonCardHeader);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCardHeader, [{
		type: Component,
		args: [{
			selector: "ion-card-header",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"mode",
				"translucent"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCardSubtitle = class IonCardSubtitle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCardSubtitle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCardSubtitle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCardSubtitle,
		selectors: [["ion-card-subtitle"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCardSubtitle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCardSubtitle = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonCardSubtitle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCardSubtitle, [{
		type: Component,
		args: [{
			selector: "ion-card-subtitle",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCardTitle = class IonCardTitle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCardTitle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCardTitle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCardTitle,
		selectors: [["ion-card-title"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCardTitle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCardTitle = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonCardTitle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCardTitle, [{
		type: Component,
		args: [{
			selector: "ion-card-title",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCheckbox = class IonCheckbox {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionChange",
			"ionFocus",
			"ionBlur"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonCheckbox_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCheckbox)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCheckbox,
		selectors: [["ion-checkbox"]],
		inputs: {
			alignment: "alignment",
			checked: "checked",
			color: "color",
			disabled: "disabled",
			errorText: "errorText",
			helperText: "helperText",
			indeterminate: "indeterminate",
			justify: "justify",
			labelPlacement: "labelPlacement",
			mode: "mode",
			name: "name",
			required: "required",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCheckbox_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCheckbox = __decorate([ProxyCmp({ inputs: [
	"alignment",
	"checked",
	"color",
	"disabled",
	"errorText",
	"helperText",
	"indeterminate",
	"justify",
	"labelPlacement",
	"mode",
	"name",
	"required",
	"value"
] })], IonCheckbox);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCheckbox, [{
		type: Component,
		args: [{
			selector: "ion-checkbox",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"alignment",
				"checked",
				"color",
				"disabled",
				"errorText",
				"helperText",
				"indeterminate",
				"justify",
				"labelPlacement",
				"mode",
				"name",
				"required",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonChip = class IonChip {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonChip_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonChip)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonChip,
		selectors: [["ion-chip"]],
		inputs: {
			color: "color",
			disabled: "disabled",
			mode: "mode",
			outline: "outline"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonChip_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonChip = __decorate([ProxyCmp({ inputs: [
	"color",
	"disabled",
	"mode",
	"outline"
] })], IonChip);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonChip, [{
		type: Component,
		args: [{
			selector: "ion-chip",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"disabled",
				"mode",
				"outline"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonCol = class IonCol {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonCol_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonCol)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonCol,
		selectors: [["ion-col"]],
		inputs: {
			offset: "offset",
			offsetLg: "offsetLg",
			offsetMd: "offsetMd",
			offsetSm: "offsetSm",
			offsetXl: "offsetXl",
			offsetXs: "offsetXs",
			pull: "pull",
			pullLg: "pullLg",
			pullMd: "pullMd",
			pullSm: "pullSm",
			pullXl: "pullXl",
			pullXs: "pullXs",
			push: "push",
			pushLg: "pushLg",
			pushMd: "pushMd",
			pushSm: "pushSm",
			pushXl: "pushXl",
			pushXs: "pushXs",
			size: "size",
			sizeLg: "sizeLg",
			sizeMd: "sizeMd",
			sizeSm: "sizeSm",
			sizeXl: "sizeXl",
			sizeXs: "sizeXs"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonCol_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonCol = __decorate([ProxyCmp({ inputs: [
	"offset",
	"offsetLg",
	"offsetMd",
	"offsetSm",
	"offsetXl",
	"offsetXs",
	"pull",
	"pullLg",
	"pullMd",
	"pullSm",
	"pullXl",
	"pullXs",
	"push",
	"pushLg",
	"pushMd",
	"pushSm",
	"pushXl",
	"pushXs",
	"size",
	"sizeLg",
	"sizeMd",
	"sizeSm",
	"sizeXl",
	"sizeXs"
] })], IonCol);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonCol, [{
		type: Component,
		args: [{
			selector: "ion-col",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"offset",
				"offsetLg",
				"offsetMd",
				"offsetSm",
				"offsetXl",
				"offsetXs",
				"pull",
				"pullLg",
				"pullMd",
				"pullSm",
				"pullXl",
				"pullXs",
				"push",
				"pushLg",
				"pushMd",
				"pushSm",
				"pushXl",
				"pushXs",
				"size",
				"sizeLg",
				"sizeMd",
				"sizeSm",
				"sizeXl",
				"sizeXs"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonContent = class IonContent {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionScrollStart",
			"ionScroll",
			"ionScrollEnd"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonContent_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonContent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonContent,
		selectors: [["ion-content"]],
		inputs: {
			color: "color",
			fixedSlotPlacement: "fixedSlotPlacement",
			forceOverscroll: "forceOverscroll",
			fullscreen: "fullscreen",
			scrollEvents: "scrollEvents",
			scrollX: "scrollX",
			scrollY: "scrollY"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonContent_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonContent = __decorate([ProxyCmp({
	inputs: [
		"color",
		"fixedSlotPlacement",
		"forceOverscroll",
		"fullscreen",
		"scrollEvents",
		"scrollX",
		"scrollY"
	],
	methods: [
		"getScrollElement",
		"scrollToTop",
		"scrollToBottom",
		"scrollByPoint",
		"scrollToPoint"
	]
})], IonContent);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonContent, [{
		type: Component,
		args: [{
			selector: "ion-content",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"fixedSlotPlacement",
				"forceOverscroll",
				"fullscreen",
				"scrollEvents",
				"scrollX",
				"scrollY"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonDatetime = class IonDatetime {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionCancel",
			"ionChange",
			"ionFocus",
			"ionBlur"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonDatetime_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonDatetime)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonDatetime,
		selectors: [["ion-datetime"]],
		inputs: {
			cancelText: "cancelText",
			clearText: "clearText",
			color: "color",
			dayValues: "dayValues",
			disabled: "disabled",
			doneText: "doneText",
			firstDayOfWeek: "firstDayOfWeek",
			formatOptions: "formatOptions",
			highlightedDates: "highlightedDates",
			hourCycle: "hourCycle",
			hourValues: "hourValues",
			isDateEnabled: "isDateEnabled",
			locale: "locale",
			max: "max",
			min: "min",
			minuteValues: "minuteValues",
			mode: "mode",
			monthValues: "monthValues",
			multiple: "multiple",
			name: "name",
			preferWheel: "preferWheel",
			presentation: "presentation",
			readonly: "readonly",
			showAdjacentDays: "showAdjacentDays",
			showClearButton: "showClearButton",
			showDefaultButtons: "showDefaultButtons",
			showDefaultTimeLabel: "showDefaultTimeLabel",
			showDefaultTitle: "showDefaultTitle",
			size: "size",
			titleSelectedDatesFormatter: "titleSelectedDatesFormatter",
			value: "value",
			yearValues: "yearValues"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonDatetime_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonDatetime = __decorate([ProxyCmp({
	inputs: [
		"cancelText",
		"clearText",
		"color",
		"dayValues",
		"disabled",
		"doneText",
		"firstDayOfWeek",
		"formatOptions",
		"highlightedDates",
		"hourCycle",
		"hourValues",
		"isDateEnabled",
		"locale",
		"max",
		"min",
		"minuteValues",
		"mode",
		"monthValues",
		"multiple",
		"name",
		"preferWheel",
		"presentation",
		"readonly",
		"showAdjacentDays",
		"showClearButton",
		"showDefaultButtons",
		"showDefaultTimeLabel",
		"showDefaultTitle",
		"size",
		"titleSelectedDatesFormatter",
		"value",
		"yearValues"
	],
	methods: [
		"confirm",
		"reset",
		"cancel"
	]
})], IonDatetime);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonDatetime, [{
		type: Component,
		args: [{
			selector: "ion-datetime",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"cancelText",
				"clearText",
				"color",
				"dayValues",
				"disabled",
				"doneText",
				"firstDayOfWeek",
				"formatOptions",
				"highlightedDates",
				"hourCycle",
				"hourValues",
				"isDateEnabled",
				"locale",
				"max",
				"min",
				"minuteValues",
				"mode",
				"monthValues",
				"multiple",
				"name",
				"preferWheel",
				"presentation",
				"readonly",
				"showAdjacentDays",
				"showClearButton",
				"showDefaultButtons",
				"showDefaultTimeLabel",
				"showDefaultTitle",
				"size",
				"titleSelectedDatesFormatter",
				"value",
				"yearValues"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonDatetimeButton = class IonDatetimeButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonDatetimeButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonDatetimeButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonDatetimeButton,
		selectors: [["ion-datetime-button"]],
		inputs: {
			color: "color",
			datetime: "datetime",
			disabled: "disabled",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonDatetimeButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonDatetimeButton = __decorate([ProxyCmp({ inputs: [
	"color",
	"datetime",
	"disabled",
	"mode"
] })], IonDatetimeButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonDatetimeButton, [{
		type: Component,
		args: [{
			selector: "ion-datetime-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"datetime",
				"disabled",
				"mode"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonFab = class IonFab {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonFab_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonFab)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonFab,
		selectors: [["ion-fab"]],
		inputs: {
			activated: "activated",
			edge: "edge",
			horizontal: "horizontal",
			vertical: "vertical"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonFab_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonFab = __decorate([ProxyCmp({
	inputs: [
		"activated",
		"edge",
		"horizontal",
		"vertical"
	],
	methods: ["close"]
})], IonFab);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonFab, [{
		type: Component,
		args: [{
			selector: "ion-fab",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"activated",
				"edge",
				"horizontal",
				"vertical"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonFabButton = class IonFabButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionFocus", "ionBlur"]);
	}
	/** @nocollapse */
	static ɵfac = function IonFabButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonFabButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonFabButton,
		selectors: [["ion-fab-button"]],
		inputs: {
			activated: "activated",
			closeIcon: "closeIcon",
			color: "color",
			disabled: "disabled",
			download: "download",
			href: "href",
			mode: "mode",
			rel: "rel",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection",
			show: "show",
			size: "size",
			target: "target",
			translucent: "translucent",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonFabButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonFabButton = __decorate([ProxyCmp({ inputs: [
	"activated",
	"closeIcon",
	"color",
	"disabled",
	"download",
	"href",
	"mode",
	"rel",
	"routerAnimation",
	"routerDirection",
	"show",
	"size",
	"target",
	"translucent",
	"type"
] })], IonFabButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonFabButton, [{
		type: Component,
		args: [{
			selector: "ion-fab-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"activated",
				"closeIcon",
				"color",
				"disabled",
				"download",
				"href",
				"mode",
				"rel",
				"routerAnimation",
				"routerDirection",
				"show",
				"size",
				"target",
				"translucent",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonFabList = class IonFabList {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonFabList_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonFabList)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonFabList,
		selectors: [["ion-fab-list"]],
		inputs: {
			activated: "activated",
			side: "side"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonFabList_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonFabList = __decorate([ProxyCmp({ inputs: ["activated", "side"] })], IonFabList);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonFabList, [{
		type: Component,
		args: [{
			selector: "ion-fab-list",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["activated", "side"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonFooter = class IonFooter {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonFooter_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonFooter)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonFooter,
		selectors: [["ion-footer"]],
		inputs: {
			collapse: "collapse",
			mode: "mode",
			translucent: "translucent"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonFooter_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonFooter = __decorate([ProxyCmp({ inputs: [
	"collapse",
	"mode",
	"translucent"
] })], IonFooter);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonFooter, [{
		type: Component,
		args: [{
			selector: "ion-footer",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"collapse",
				"mode",
				"translucent"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonGrid = class IonGrid {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonGrid_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonGrid)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonGrid,
		selectors: [["ion-grid"]],
		inputs: { fixed: "fixed" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonGrid_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonGrid = __decorate([ProxyCmp({ inputs: ["fixed"] })], IonGrid);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonGrid, [{
		type: Component,
		args: [{
			selector: "ion-grid",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["fixed"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonHeader = class IonHeader {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonHeader_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonHeader)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonHeader,
		selectors: [["ion-header"]],
		inputs: {
			collapse: "collapse",
			mode: "mode",
			translucent: "translucent"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonHeader_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonHeader = __decorate([ProxyCmp({ inputs: [
	"collapse",
	"mode",
	"translucent"
] })], IonHeader);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonHeader, [{
		type: Component,
		args: [{
			selector: "ion-header",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"collapse",
				"mode",
				"translucent"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonIcon = class IonIcon {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonIcon_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonIcon)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonIcon,
		selectors: [["ion-icon"]],
		inputs: {
			color: "color",
			flipRtl: "flipRtl",
			icon: "icon",
			ios: "ios",
			lazy: "lazy",
			md: "md",
			mode: "mode",
			name: "name",
			sanitize: "sanitize",
			size: "size",
			src: "src"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonIcon_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonIcon = __decorate([ProxyCmp({ inputs: [
	"color",
	"flipRtl",
	"icon",
	"ios",
	"lazy",
	"md",
	"mode",
	"name",
	"sanitize",
	"size",
	"src"
] })], IonIcon);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonIcon, [{
		type: Component,
		args: [{
			selector: "ion-icon",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"flipRtl",
				"icon",
				"ios",
				"lazy",
				"md",
				"mode",
				"name",
				"sanitize",
				"size",
				"src"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonImg = class IonImg {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionImgWillLoad",
			"ionImgDidLoad",
			"ionError"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonImg_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonImg)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonImg,
		selectors: [["ion-img"]],
		inputs: {
			alt: "alt",
			src: "src"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonImg_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonImg = __decorate([ProxyCmp({ inputs: ["alt", "src"] })], IonImg);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonImg, [{
		type: Component,
		args: [{
			selector: "ion-img",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["alt", "src"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonInfiniteScroll = class IonInfiniteScroll {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionInfinite"]);
	}
	/** @nocollapse */
	static ɵfac = function IonInfiniteScroll_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonInfiniteScroll)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonInfiniteScroll,
		selectors: [["ion-infinite-scroll"]],
		inputs: {
			disabled: "disabled",
			position: "position",
			threshold: "threshold"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonInfiniteScroll_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonInfiniteScroll = __decorate([ProxyCmp({
	inputs: [
		"disabled",
		"position",
		"threshold"
	],
	methods: ["complete"]
})], IonInfiniteScroll);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInfiniteScroll, [{
		type: Component,
		args: [{
			selector: "ion-infinite-scroll",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"disabled",
				"position",
				"threshold"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonInfiniteScrollContent = class IonInfiniteScrollContent {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonInfiniteScrollContent_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonInfiniteScrollContent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonInfiniteScrollContent,
		selectors: [["ion-infinite-scroll-content"]],
		inputs: {
			loadingSpinner: "loadingSpinner",
			loadingText: "loadingText"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonInfiniteScrollContent_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonInfiniteScrollContent = __decorate([ProxyCmp({ inputs: ["loadingSpinner", "loadingText"] })], IonInfiniteScrollContent);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInfiniteScrollContent, [{
		type: Component,
		args: [{
			selector: "ion-infinite-scroll-content",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["loadingSpinner", "loadingText"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonInput = class IonInput {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionInput",
			"ionChange",
			"ionBlur",
			"ionFocus"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonInput_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonInput)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonInput,
		selectors: [["ion-input"]],
		inputs: {
			autocapitalize: "autocapitalize",
			autocomplete: "autocomplete",
			autocorrect: "autocorrect",
			autofocus: "autofocus",
			clearInput: "clearInput",
			clearInputIcon: "clearInputIcon",
			clearOnEdit: "clearOnEdit",
			color: "color",
			counter: "counter",
			counterFormatter: "counterFormatter",
			debounce: "debounce",
			disabled: "disabled",
			enterkeyhint: "enterkeyhint",
			errorText: "errorText",
			fill: "fill",
			helperText: "helperText",
			inputmode: "inputmode",
			label: "label",
			labelPlacement: "labelPlacement",
			max: "max",
			maxlength: "maxlength",
			min: "min",
			minlength: "minlength",
			mode: "mode",
			multiple: "multiple",
			name: "name",
			pattern: "pattern",
			placeholder: "placeholder",
			readonly: "readonly",
			required: "required",
			shape: "shape",
			spellcheck: "spellcheck",
			step: "step",
			type: "type",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonInput_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonInput = __decorate([ProxyCmp({
	inputs: [
		"autocapitalize",
		"autocomplete",
		"autocorrect",
		"autofocus",
		"clearInput",
		"clearInputIcon",
		"clearOnEdit",
		"color",
		"counter",
		"counterFormatter",
		"debounce",
		"disabled",
		"enterkeyhint",
		"errorText",
		"fill",
		"helperText",
		"inputmode",
		"label",
		"labelPlacement",
		"max",
		"maxlength",
		"min",
		"minlength",
		"mode",
		"multiple",
		"name",
		"pattern",
		"placeholder",
		"readonly",
		"required",
		"shape",
		"spellcheck",
		"step",
		"type",
		"value"
	],
	methods: ["setFocus", "getInputElement"]
})], IonInput);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInput, [{
		type: Component,
		args: [{
			selector: "ion-input",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"autocapitalize",
				"autocomplete",
				"autocorrect",
				"autofocus",
				"clearInput",
				"clearInputIcon",
				"clearOnEdit",
				"color",
				"counter",
				"counterFormatter",
				"debounce",
				"disabled",
				"enterkeyhint",
				"errorText",
				"fill",
				"helperText",
				"inputmode",
				"label",
				"labelPlacement",
				"max",
				"maxlength",
				"min",
				"minlength",
				"mode",
				"multiple",
				"name",
				"pattern",
				"placeholder",
				"readonly",
				"required",
				"shape",
				"spellcheck",
				"step",
				"type",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonInputOtp = class IonInputOtp {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionInput",
			"ionChange",
			"ionComplete",
			"ionBlur",
			"ionFocus"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonInputOtp_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonInputOtp)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonInputOtp,
		selectors: [["ion-input-otp"]],
		inputs: {
			autocapitalize: "autocapitalize",
			color: "color",
			disabled: "disabled",
			fill: "fill",
			inputmode: "inputmode",
			length: "length",
			pattern: "pattern",
			readonly: "readonly",
			separators: "separators",
			shape: "shape",
			size: "size",
			type: "type",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonInputOtp_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonInputOtp = __decorate([ProxyCmp({
	inputs: [
		"autocapitalize",
		"color",
		"disabled",
		"fill",
		"inputmode",
		"length",
		"pattern",
		"readonly",
		"separators",
		"shape",
		"size",
		"type",
		"value"
	],
	methods: ["setFocus"]
})], IonInputOtp);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInputOtp, [{
		type: Component,
		args: [{
			selector: "ion-input-otp",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"autocapitalize",
				"color",
				"disabled",
				"fill",
				"inputmode",
				"length",
				"pattern",
				"readonly",
				"separators",
				"shape",
				"size",
				"type",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonInputPasswordToggle = class IonInputPasswordToggle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonInputPasswordToggle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonInputPasswordToggle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonInputPasswordToggle,
		selectors: [["ion-input-password-toggle"]],
		inputs: {
			color: "color",
			hideIcon: "hideIcon",
			mode: "mode",
			showIcon: "showIcon"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonInputPasswordToggle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonInputPasswordToggle = __decorate([ProxyCmp({ inputs: [
	"color",
	"hideIcon",
	"mode",
	"showIcon"
] })], IonInputPasswordToggle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonInputPasswordToggle, [{
		type: Component,
		args: [{
			selector: "ion-input-password-toggle",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"hideIcon",
				"mode",
				"showIcon"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItem = class IonItem {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonItem_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItem)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItem,
		selectors: [["ion-item"]],
		inputs: {
			button: "button",
			color: "color",
			detail: "detail",
			detailIcon: "detailIcon",
			disabled: "disabled",
			download: "download",
			href: "href",
			lines: "lines",
			mode: "mode",
			rel: "rel",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection",
			target: "target",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItem_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItem = __decorate([ProxyCmp({ inputs: [
	"button",
	"color",
	"detail",
	"detailIcon",
	"disabled",
	"download",
	"href",
	"lines",
	"mode",
	"rel",
	"routerAnimation",
	"routerDirection",
	"target",
	"type"
] })], IonItem);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItem, [{
		type: Component,
		args: [{
			selector: "ion-item",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"button",
				"color",
				"detail",
				"detailIcon",
				"disabled",
				"download",
				"href",
				"lines",
				"mode",
				"rel",
				"routerAnimation",
				"routerDirection",
				"target",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItemDivider = class IonItemDivider {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonItemDivider_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItemDivider)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItemDivider,
		selectors: [["ion-item-divider"]],
		inputs: {
			color: "color",
			mode: "mode",
			sticky: "sticky"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItemDivider_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItemDivider = __decorate([ProxyCmp({ inputs: [
	"color",
	"mode",
	"sticky"
] })], IonItemDivider);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItemDivider, [{
		type: Component,
		args: [{
			selector: "ion-item-divider",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"mode",
				"sticky"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItemGroup = class IonItemGroup {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonItemGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItemGroup)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItemGroup,
		selectors: [["ion-item-group"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItemGroup_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItemGroup = __decorate([ProxyCmp({})], IonItemGroup);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItemGroup, [{
		type: Component,
		args: [{
			selector: "ion-item-group",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItemOption = class IonItemOption {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonItemOption_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItemOption)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItemOption,
		selectors: [["ion-item-option"]],
		inputs: {
			color: "color",
			disabled: "disabled",
			download: "download",
			expandable: "expandable",
			href: "href",
			mode: "mode",
			rel: "rel",
			target: "target",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItemOption_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItemOption = __decorate([ProxyCmp({ inputs: [
	"color",
	"disabled",
	"download",
	"expandable",
	"href",
	"mode",
	"rel",
	"target",
	"type"
] })], IonItemOption);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItemOption, [{
		type: Component,
		args: [{
			selector: "ion-item-option",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"disabled",
				"download",
				"expandable",
				"href",
				"mode",
				"rel",
				"target",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItemOptions = class IonItemOptions {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionSwipe"]);
	}
	/** @nocollapse */
	static ɵfac = function IonItemOptions_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItemOptions)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItemOptions,
		selectors: [["ion-item-options"]],
		inputs: { side: "side" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItemOptions_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItemOptions = __decorate([ProxyCmp({ inputs: ["side"] })], IonItemOptions);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItemOptions, [{
		type: Component,
		args: [{
			selector: "ion-item-options",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["side"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonItemSliding = class IonItemSliding {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionDrag"]);
	}
	/** @nocollapse */
	static ɵfac = function IonItemSliding_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonItemSliding)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonItemSliding,
		selectors: [["ion-item-sliding"]],
		inputs: { disabled: "disabled" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonItemSliding_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonItemSliding = __decorate([ProxyCmp({
	inputs: ["disabled"],
	methods: [
		"getOpenAmount",
		"getSlidingRatio",
		"open",
		"close",
		"closeOpened"
	]
})], IonItemSliding);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonItemSliding, [{
		type: Component,
		args: [{
			selector: "ion-item-sliding",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["disabled"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonLabel = class IonLabel {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonLabel_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonLabel)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonLabel,
		selectors: [["ion-label"]],
		inputs: {
			color: "color",
			mode: "mode",
			position: "position"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonLabel_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonLabel = __decorate([ProxyCmp({ inputs: [
	"color",
	"mode",
	"position"
] })], IonLabel);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonLabel, [{
		type: Component,
		args: [{
			selector: "ion-label",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"mode",
				"position"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonList = class IonList {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonList_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonList)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonList,
		selectors: [["ion-list"]],
		inputs: {
			inset: "inset",
			lines: "lines",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonList_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonList = __decorate([ProxyCmp({
	inputs: [
		"inset",
		"lines",
		"mode"
	],
	methods: ["closeSlidingItems"]
})], IonList);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonList, [{
		type: Component,
		args: [{
			selector: "ion-list",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"inset",
				"lines",
				"mode"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonListHeader = class IonListHeader {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonListHeader_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonListHeader)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonListHeader,
		selectors: [["ion-list-header"]],
		inputs: {
			color: "color",
			lines: "lines",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonListHeader_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonListHeader = __decorate([ProxyCmp({ inputs: [
	"color",
	"lines",
	"mode"
] })], IonListHeader);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonListHeader, [{
		type: Component,
		args: [{
			selector: "ion-list-header",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"lines",
				"mode"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonLoading = class IonLoading {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionLoadingDidPresent",
			"ionLoadingWillPresent",
			"ionLoadingWillDismiss",
			"ionLoadingDidDismiss",
			"didPresent",
			"willPresent",
			"willDismiss",
			"didDismiss"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonLoading_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonLoading)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonLoading,
		selectors: [["ion-loading"]],
		inputs: {
			animated: "animated",
			backdropDismiss: "backdropDismiss",
			cssClass: "cssClass",
			duration: "duration",
			enterAnimation: "enterAnimation",
			htmlAttributes: "htmlAttributes",
			isOpen: "isOpen",
			keyboardClose: "keyboardClose",
			leaveAnimation: "leaveAnimation",
			message: "message",
			mode: "mode",
			showBackdrop: "showBackdrop",
			spinner: "spinner",
			translucent: "translucent",
			trigger: "trigger"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonLoading_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonLoading = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"backdropDismiss",
		"cssClass",
		"duration",
		"enterAnimation",
		"htmlAttributes",
		"isOpen",
		"keyboardClose",
		"leaveAnimation",
		"message",
		"mode",
		"showBackdrop",
		"spinner",
		"translucent",
		"trigger"
	],
	methods: [
		"present",
		"dismiss",
		"onDidDismiss",
		"onWillDismiss"
	]
})], IonLoading);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonLoading, [{
		type: Component,
		args: [{
			selector: "ion-loading",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"backdropDismiss",
				"cssClass",
				"duration",
				"enterAnimation",
				"htmlAttributes",
				"isOpen",
				"keyboardClose",
				"leaveAnimation",
				"message",
				"mode",
				"showBackdrop",
				"spinner",
				"translucent",
				"trigger"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonMenu = class IonMenu {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionWillOpen",
			"ionWillClose",
			"ionDidOpen",
			"ionDidClose"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonMenu_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonMenu)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonMenu,
		selectors: [["ion-menu"]],
		inputs: {
			contentId: "contentId",
			disabled: "disabled",
			maxEdgeStart: "maxEdgeStart",
			menuId: "menuId",
			side: "side",
			swipeGesture: "swipeGesture",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonMenu_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonMenu = __decorate([ProxyCmp({
	inputs: [
		"contentId",
		"disabled",
		"maxEdgeStart",
		"menuId",
		"side",
		"swipeGesture",
		"type"
	],
	methods: [
		"isOpen",
		"isActive",
		"open",
		"close",
		"toggle",
		"setOpen"
	]
})], IonMenu);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonMenu, [{
		type: Component,
		args: [{
			selector: "ion-menu",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"contentId",
				"disabled",
				"maxEdgeStart",
				"menuId",
				"side",
				"swipeGesture",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonMenuButton = class IonMenuButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonMenuButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonMenuButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonMenuButton,
		selectors: [["ion-menu-button"]],
		inputs: {
			autoHide: "autoHide",
			color: "color",
			disabled: "disabled",
			menu: "menu",
			mode: "mode",
			type: "type"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonMenuButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonMenuButton = __decorate([ProxyCmp({ inputs: [
	"autoHide",
	"color",
	"disabled",
	"menu",
	"mode",
	"type"
] })], IonMenuButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonMenuButton, [{
		type: Component,
		args: [{
			selector: "ion-menu-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"autoHide",
				"color",
				"disabled",
				"menu",
				"mode",
				"type"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonMenuToggle = class IonMenuToggle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonMenuToggle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonMenuToggle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonMenuToggle,
		selectors: [["ion-menu-toggle"]],
		inputs: {
			autoHide: "autoHide",
			menu: "menu"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonMenuToggle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonMenuToggle = __decorate([ProxyCmp({ inputs: ["autoHide", "menu"] })], IonMenuToggle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonMenuToggle, [{
		type: Component,
		args: [{
			selector: "ion-menu-toggle",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["autoHide", "menu"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonNavLink = class IonNavLink {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonNavLink_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonNavLink)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonNavLink,
		selectors: [["ion-nav-link"]],
		inputs: {
			component: "component",
			componentProps: "componentProps",
			routerAnimation: "routerAnimation",
			routerDirection: "routerDirection"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonNavLink_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonNavLink = __decorate([ProxyCmp({ inputs: [
	"component",
	"componentProps",
	"routerAnimation",
	"routerDirection"
] })], IonNavLink);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonNavLink, [{
		type: Component,
		args: [{
			selector: "ion-nav-link",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"component",
				"componentProps",
				"routerAnimation",
				"routerDirection"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonNote = class IonNote {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonNote_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonNote)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonNote,
		selectors: [["ion-note"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonNote_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonNote = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonNote);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonNote, [{
		type: Component,
		args: [{
			selector: "ion-note",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonPicker = class IonPicker {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonPicker_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonPicker)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonPicker,
		selectors: [["ion-picker"]],
		inputs: { mode: "mode" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonPicker_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonPicker = __decorate([ProxyCmp({ inputs: ["mode"] })], IonPicker);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonPicker, [{
		type: Component,
		args: [{
			selector: "ion-picker",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonPickerColumn = class IonPickerColumn {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionChange"]);
	}
	/** @nocollapse */
	static ɵfac = function IonPickerColumn_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonPickerColumn)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonPickerColumn,
		selectors: [["ion-picker-column"]],
		inputs: {
			color: "color",
			disabled: "disabled",
			mode: "mode",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonPickerColumn_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonPickerColumn = __decorate([ProxyCmp({
	inputs: [
		"color",
		"disabled",
		"mode",
		"value"
	],
	methods: ["setFocus"]
})], IonPickerColumn);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonPickerColumn, [{
		type: Component,
		args: [{
			selector: "ion-picker-column",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"disabled",
				"mode",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonPickerColumnOption = class IonPickerColumnOption {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonPickerColumnOption_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonPickerColumnOption)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonPickerColumnOption,
		selectors: [["ion-picker-column-option"]],
		inputs: {
			color: "color",
			disabled: "disabled",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonPickerColumnOption_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonPickerColumnOption = __decorate([ProxyCmp({ inputs: [
	"color",
	"disabled",
	"value"
] })], IonPickerColumnOption);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonPickerColumnOption, [{
		type: Component,
		args: [{
			selector: "ion-picker-column-option",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"disabled",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonPickerLegacy = class IonPickerLegacy {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionPickerDidPresent",
			"ionPickerWillPresent",
			"ionPickerWillDismiss",
			"ionPickerDidDismiss",
			"didPresent",
			"willPresent",
			"willDismiss",
			"didDismiss"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonPickerLegacy_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonPickerLegacy)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonPickerLegacy,
		selectors: [["ion-picker-legacy"]],
		inputs: {
			animated: "animated",
			backdropDismiss: "backdropDismiss",
			buttons: "buttons",
			columns: "columns",
			cssClass: "cssClass",
			duration: "duration",
			enterAnimation: "enterAnimation",
			htmlAttributes: "htmlAttributes",
			isOpen: "isOpen",
			keyboardClose: "keyboardClose",
			leaveAnimation: "leaveAnimation",
			mode: "mode",
			showBackdrop: "showBackdrop",
			trigger: "trigger"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonPickerLegacy_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonPickerLegacy = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"backdropDismiss",
		"buttons",
		"columns",
		"cssClass",
		"duration",
		"enterAnimation",
		"htmlAttributes",
		"isOpen",
		"keyboardClose",
		"leaveAnimation",
		"mode",
		"showBackdrop",
		"trigger"
	],
	methods: [
		"present",
		"dismiss",
		"onDidDismiss",
		"onWillDismiss",
		"getColumn"
	]
})], IonPickerLegacy);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonPickerLegacy, [{
		type: Component,
		args: [{
			selector: "ion-picker-legacy",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"backdropDismiss",
				"buttons",
				"columns",
				"cssClass",
				"duration",
				"enterAnimation",
				"htmlAttributes",
				"isOpen",
				"keyboardClose",
				"leaveAnimation",
				"mode",
				"showBackdrop",
				"trigger"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonProgressBar = class IonProgressBar {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonProgressBar_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonProgressBar)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonProgressBar,
		selectors: [["ion-progress-bar"]],
		inputs: {
			buffer: "buffer",
			color: "color",
			mode: "mode",
			reversed: "reversed",
			type: "type",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonProgressBar_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonProgressBar = __decorate([ProxyCmp({ inputs: [
	"buffer",
	"color",
	"mode",
	"reversed",
	"type",
	"value"
] })], IonProgressBar);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonProgressBar, [{
		type: Component,
		args: [{
			selector: "ion-progress-bar",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"buffer",
				"color",
				"mode",
				"reversed",
				"type",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRadio = class IonRadio {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionFocus", "ionBlur"]);
	}
	/** @nocollapse */
	static ɵfac = function IonRadio_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRadio)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRadio,
		selectors: [["ion-radio"]],
		inputs: {
			alignment: "alignment",
			color: "color",
			disabled: "disabled",
			justify: "justify",
			labelPlacement: "labelPlacement",
			mode: "mode",
			name: "name",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRadio_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRadio = __decorate([ProxyCmp({ inputs: [
	"alignment",
	"color",
	"disabled",
	"justify",
	"labelPlacement",
	"mode",
	"name",
	"value"
] })], IonRadio);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRadio, [{
		type: Component,
		args: [{
			selector: "ion-radio",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"alignment",
				"color",
				"disabled",
				"justify",
				"labelPlacement",
				"mode",
				"name",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRadioGroup = class IonRadioGroup {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionChange"]);
	}
	/** @nocollapse */
	static ɵfac = function IonRadioGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRadioGroup)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRadioGroup,
		selectors: [["ion-radio-group"]],
		inputs: {
			allowEmptySelection: "allowEmptySelection",
			compareWith: "compareWith",
			errorText: "errorText",
			helperText: "helperText",
			name: "name",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRadioGroup_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRadioGroup = __decorate([ProxyCmp({ inputs: [
	"allowEmptySelection",
	"compareWith",
	"errorText",
	"helperText",
	"name",
	"value"
] })], IonRadioGroup);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRadioGroup, [{
		type: Component,
		args: [{
			selector: "ion-radio-group",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"allowEmptySelection",
				"compareWith",
				"errorText",
				"helperText",
				"name",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRange = class IonRange {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionChange",
			"ionInput",
			"ionFocus",
			"ionBlur",
			"ionKnobMoveStart",
			"ionKnobMoveEnd"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonRange_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRange)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRange,
		selectors: [["ion-range"]],
		inputs: {
			activeBarStart: "activeBarStart",
			color: "color",
			debounce: "debounce",
			disabled: "disabled",
			dualKnobs: "dualKnobs",
			label: "label",
			labelPlacement: "labelPlacement",
			max: "max",
			min: "min",
			mode: "mode",
			name: "name",
			pin: "pin",
			pinFormatter: "pinFormatter",
			snaps: "snaps",
			step: "step",
			ticks: "ticks",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRange_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRange = __decorate([ProxyCmp({ inputs: [
	"activeBarStart",
	"color",
	"debounce",
	"disabled",
	"dualKnobs",
	"label",
	"labelPlacement",
	"max",
	"min",
	"mode",
	"name",
	"pin",
	"pinFormatter",
	"snaps",
	"step",
	"ticks",
	"value"
] })], IonRange);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRange, [{
		type: Component,
		args: [{
			selector: "ion-range",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"activeBarStart",
				"color",
				"debounce",
				"disabled",
				"dualKnobs",
				"label",
				"labelPlacement",
				"max",
				"min",
				"mode",
				"name",
				"pin",
				"pinFormatter",
				"snaps",
				"step",
				"ticks",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRefresher = class IonRefresher {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionRefresh",
			"ionPull",
			"ionStart",
			"ionPullStart",
			"ionPullEnd"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonRefresher_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRefresher)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRefresher,
		selectors: [["ion-refresher"]],
		inputs: {
			closeDuration: "closeDuration",
			disabled: "disabled",
			mode: "mode",
			pullFactor: "pullFactor",
			pullMax: "pullMax",
			pullMin: "pullMin",
			snapbackDuration: "snapbackDuration"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRefresher_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRefresher = __decorate([ProxyCmp({
	inputs: [
		"closeDuration",
		"disabled",
		"mode",
		"pullFactor",
		"pullMax",
		"pullMin",
		"snapbackDuration"
	],
	methods: [
		"complete",
		"cancel",
		"getProgress"
	]
})], IonRefresher);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRefresher, [{
		type: Component,
		args: [{
			selector: "ion-refresher",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"closeDuration",
				"disabled",
				"mode",
				"pullFactor",
				"pullMax",
				"pullMin",
				"snapbackDuration"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRefresherContent = class IonRefresherContent {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonRefresherContent_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRefresherContent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRefresherContent,
		selectors: [["ion-refresher-content"]],
		inputs: {
			pullingIcon: "pullingIcon",
			pullingText: "pullingText",
			refreshingSpinner: "refreshingSpinner",
			refreshingText: "refreshingText"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRefresherContent_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRefresherContent = __decorate([ProxyCmp({ inputs: [
	"pullingIcon",
	"pullingText",
	"refreshingSpinner",
	"refreshingText"
] })], IonRefresherContent);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRefresherContent, [{
		type: Component,
		args: [{
			selector: "ion-refresher-content",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"pullingIcon",
				"pullingText",
				"refreshingSpinner",
				"refreshingText"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonReorder = class IonReorder {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonReorder_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonReorder)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonReorder,
		selectors: [["ion-reorder"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonReorder_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonReorder = __decorate([ProxyCmp({})], IonReorder);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonReorder, [{
		type: Component,
		args: [{
			selector: "ion-reorder",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonReorderGroup = class IonReorderGroup {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionItemReorder",
			"ionReorderStart",
			"ionReorderMove",
			"ionReorderEnd"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonReorderGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonReorderGroup)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonReorderGroup,
		selectors: [["ion-reorder-group"]],
		inputs: { disabled: "disabled" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonReorderGroup_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonReorderGroup = __decorate([ProxyCmp({
	inputs: ["disabled"],
	methods: ["complete"]
})], IonReorderGroup);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonReorderGroup, [{
		type: Component,
		args: [{
			selector: "ion-reorder-group",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["disabled"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRippleEffect = class IonRippleEffect {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonRippleEffect_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRippleEffect)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRippleEffect,
		selectors: [["ion-ripple-effect"]],
		inputs: { type: "type" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRippleEffect_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRippleEffect = __decorate([ProxyCmp({
	inputs: ["type"],
	methods: ["addRipple"]
})], IonRippleEffect);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRippleEffect, [{
		type: Component,
		args: [{
			selector: "ion-ripple-effect",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["type"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRow = class IonRow {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonRow_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRow)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRow,
		selectors: [["ion-row"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonRow_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonRow = __decorate([ProxyCmp({})], IonRow);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRow, [{
		type: Component,
		args: [{
			selector: "ion-row",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSearchbar = class IonSearchbar {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionInput",
			"ionChange",
			"ionCancel",
			"ionClear",
			"ionBlur",
			"ionFocus"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonSearchbar_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSearchbar)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSearchbar,
		selectors: [["ion-searchbar"]],
		inputs: {
			animated: "animated",
			autocapitalize: "autocapitalize",
			autocomplete: "autocomplete",
			autocorrect: "autocorrect",
			cancelButtonIcon: "cancelButtonIcon",
			cancelButtonText: "cancelButtonText",
			clearIcon: "clearIcon",
			color: "color",
			debounce: "debounce",
			disabled: "disabled",
			enterkeyhint: "enterkeyhint",
			inputmode: "inputmode",
			maxlength: "maxlength",
			minlength: "minlength",
			mode: "mode",
			name: "name",
			placeholder: "placeholder",
			searchIcon: "searchIcon",
			showCancelButton: "showCancelButton",
			showClearButton: "showClearButton",
			spellcheck: "spellcheck",
			type: "type",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSearchbar_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSearchbar = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"autocapitalize",
		"autocomplete",
		"autocorrect",
		"cancelButtonIcon",
		"cancelButtonText",
		"clearIcon",
		"color",
		"debounce",
		"disabled",
		"enterkeyhint",
		"inputmode",
		"maxlength",
		"minlength",
		"mode",
		"name",
		"placeholder",
		"searchIcon",
		"showCancelButton",
		"showClearButton",
		"spellcheck",
		"type",
		"value"
	],
	methods: ["setFocus", "getInputElement"]
})], IonSearchbar);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSearchbar, [{
		type: Component,
		args: [{
			selector: "ion-searchbar",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"autocapitalize",
				"autocomplete",
				"autocorrect",
				"cancelButtonIcon",
				"cancelButtonText",
				"clearIcon",
				"color",
				"debounce",
				"disabled",
				"enterkeyhint",
				"inputmode",
				"maxlength",
				"minlength",
				"mode",
				"name",
				"placeholder",
				"searchIcon",
				"showCancelButton",
				"showClearButton",
				"spellcheck",
				"type",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSegment = class IonSegment {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionChange"]);
	}
	/** @nocollapse */
	static ɵfac = function IonSegment_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSegment)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSegment,
		selectors: [["ion-segment"]],
		inputs: {
			color: "color",
			disabled: "disabled",
			mode: "mode",
			scrollable: "scrollable",
			selectOnFocus: "selectOnFocus",
			swipeGesture: "swipeGesture",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSegment_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSegment = __decorate([ProxyCmp({ inputs: [
	"color",
	"disabled",
	"mode",
	"scrollable",
	"selectOnFocus",
	"swipeGesture",
	"value"
] })], IonSegment);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSegment, [{
		type: Component,
		args: [{
			selector: "ion-segment",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"disabled",
				"mode",
				"scrollable",
				"selectOnFocus",
				"swipeGesture",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSegmentButton = class IonSegmentButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSegmentButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSegmentButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSegmentButton,
		selectors: [["ion-segment-button"]],
		inputs: {
			contentId: "contentId",
			disabled: "disabled",
			layout: "layout",
			mode: "mode",
			type: "type",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSegmentButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSegmentButton = __decorate([ProxyCmp({ inputs: [
	"contentId",
	"disabled",
	"layout",
	"mode",
	"type",
	"value"
] })], IonSegmentButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSegmentButton, [{
		type: Component,
		args: [{
			selector: "ion-segment-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"contentId",
				"disabled",
				"layout",
				"mode",
				"type",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSegmentContent = class IonSegmentContent {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSegmentContent_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSegmentContent)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSegmentContent,
		selectors: [["ion-segment-content"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSegmentContent_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSegmentContent = __decorate([ProxyCmp({})], IonSegmentContent);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSegmentContent, [{
		type: Component,
		args: [{
			selector: "ion-segment-content",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSegmentView = class IonSegmentView {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionSegmentViewScroll"]);
	}
	/** @nocollapse */
	static ɵfac = function IonSegmentView_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSegmentView)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSegmentView,
		selectors: [["ion-segment-view"]],
		inputs: {
			disabled: "disabled",
			swipeGesture: "swipeGesture"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSegmentView_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSegmentView = __decorate([ProxyCmp({ inputs: ["disabled", "swipeGesture"] })], IonSegmentView);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSegmentView, [{
		type: Component,
		args: [{
			selector: "ion-segment-view",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["disabled", "swipeGesture"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSelect = class IonSelect {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionChange",
			"ionCancel",
			"ionDismiss",
			"ionFocus",
			"ionBlur"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonSelect_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSelect)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSelect,
		selectors: [["ion-select"]],
		inputs: {
			cancelText: "cancelText",
			color: "color",
			compareWith: "compareWith",
			disabled: "disabled",
			errorText: "errorText",
			expandedIcon: "expandedIcon",
			fill: "fill",
			helperText: "helperText",
			interface: "interface",
			interfaceOptions: "interfaceOptions",
			justify: "justify",
			label: "label",
			labelPlacement: "labelPlacement",
			mode: "mode",
			multiple: "multiple",
			name: "name",
			okText: "okText",
			placeholder: "placeholder",
			required: "required",
			selectedText: "selectedText",
			shape: "shape",
			toggleIcon: "toggleIcon",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSelect_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSelect = __decorate([ProxyCmp({
	inputs: [
		"cancelText",
		"color",
		"compareWith",
		"disabled",
		"errorText",
		"expandedIcon",
		"fill",
		"helperText",
		"interface",
		"interfaceOptions",
		"justify",
		"label",
		"labelPlacement",
		"mode",
		"multiple",
		"name",
		"okText",
		"placeholder",
		"required",
		"selectedText",
		"shape",
		"toggleIcon",
		"value"
	],
	methods: ["open"]
})], IonSelect);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSelect, [{
		type: Component,
		args: [{
			selector: "ion-select",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"cancelText",
				"color",
				"compareWith",
				"disabled",
				"errorText",
				"expandedIcon",
				"fill",
				"helperText",
				"interface",
				"interfaceOptions",
				"justify",
				"label",
				"labelPlacement",
				"mode",
				"multiple",
				"name",
				"okText",
				"placeholder",
				"required",
				"selectedText",
				"shape",
				"toggleIcon",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSelectModal = class IonSelectModal {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSelectModal_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSelectModal)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSelectModal,
		selectors: [["ion-select-modal"]],
		inputs: {
			cancelText: "cancelText",
			header: "header",
			multiple: "multiple",
			options: "options"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSelectModal_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSelectModal = __decorate([ProxyCmp({ inputs: [
	"cancelText",
	"header",
	"multiple",
	"options"
] })], IonSelectModal);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSelectModal, [{
		type: Component,
		args: [{
			selector: "ion-select-modal",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"cancelText",
				"header",
				"multiple",
				"options"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSelectOption = class IonSelectOption {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSelectOption_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSelectOption)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSelectOption,
		selectors: [["ion-select-option"]],
		inputs: {
			disabled: "disabled",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSelectOption_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSelectOption = __decorate([ProxyCmp({ inputs: ["disabled", "value"] })], IonSelectOption);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSelectOption, [{
		type: Component,
		args: [{
			selector: "ion-select-option",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["disabled", "value"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSkeletonText = class IonSkeletonText {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSkeletonText_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSkeletonText)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSkeletonText,
		selectors: [["ion-skeleton-text"]],
		inputs: { animated: "animated" },
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSkeletonText_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSkeletonText = __decorate([ProxyCmp({ inputs: ["animated"] })], IonSkeletonText);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSkeletonText, [{
		type: Component,
		args: [{
			selector: "ion-skeleton-text",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["animated"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSpinner = class IonSpinner {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonSpinner_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSpinner)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSpinner,
		selectors: [["ion-spinner"]],
		inputs: {
			color: "color",
			duration: "duration",
			name: "name",
			paused: "paused"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSpinner_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSpinner = __decorate([ProxyCmp({ inputs: [
	"color",
	"duration",
	"name",
	"paused"
] })], IonSpinner);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSpinner, [{
		type: Component,
		args: [{
			selector: "ion-spinner",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"duration",
				"name",
				"paused"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonSplitPane = class IonSplitPane {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, ["ionSplitPaneVisible"]);
	}
	/** @nocollapse */
	static ɵfac = function IonSplitPane_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonSplitPane)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonSplitPane,
		selectors: [["ion-split-pane"]],
		inputs: {
			contentId: "contentId",
			disabled: "disabled",
			when: "when"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonSplitPane_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonSplitPane = __decorate([ProxyCmp({ inputs: [
	"contentId",
	"disabled",
	"when"
] })], IonSplitPane);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonSplitPane, [{
		type: Component,
		args: [{
			selector: "ion-split-pane",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"contentId",
				"disabled",
				"when"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonTab = class IonTab {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonTab_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonTab)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTab,
		selectors: [["ion-tab"]],
		inputs: {
			component: "component",
			tab: "tab"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonTab_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonTab = __decorate([ProxyCmp({
	inputs: ["component", "tab"],
	methods: ["setActive"]
})], IonTab);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTab, [{
		type: Component,
		args: [{
			selector: "ion-tab",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["component", "tab"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonTabBar = class IonTabBar {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonTabBar_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonTabBar)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTabBar,
		selectors: [["ion-tab-bar"]],
		inputs: {
			color: "color",
			mode: "mode",
			selectedTab: "selectedTab",
			translucent: "translucent"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonTabBar_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonTabBar = __decorate([ProxyCmp({ inputs: [
	"color",
	"mode",
	"selectedTab",
	"translucent"
] })], IonTabBar);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTabBar, [{
		type: Component,
		args: [{
			selector: "ion-tab-bar",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"color",
				"mode",
				"selectedTab",
				"translucent"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonTabButton = class IonTabButton {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonTabButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonTabButton)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTabButton,
		selectors: [["ion-tab-button"]],
		inputs: {
			disabled: "disabled",
			download: "download",
			href: "href",
			layout: "layout",
			mode: "mode",
			rel: "rel",
			selected: "selected",
			tab: "tab",
			target: "target"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonTabButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonTabButton = __decorate([ProxyCmp({ inputs: [
	"disabled",
	"download",
	"href",
	"layout",
	"mode",
	"rel",
	"selected",
	"tab",
	"target"
] })], IonTabButton);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTabButton, [{
		type: Component,
		args: [{
			selector: "ion-tab-button",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"disabled",
				"download",
				"href",
				"layout",
				"mode",
				"rel",
				"selected",
				"tab",
				"target"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonText = class IonText {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonText_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonText)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonText,
		selectors: [["ion-text"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonText_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonText = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonText);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonText, [{
		type: Component,
		args: [{
			selector: "ion-text",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonTextarea = class IonTextarea {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionChange",
			"ionInput",
			"ionBlur",
			"ionFocus"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonTextarea_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonTextarea)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTextarea,
		selectors: [["ion-textarea"]],
		inputs: {
			autoGrow: "autoGrow",
			autocapitalize: "autocapitalize",
			autofocus: "autofocus",
			clearOnEdit: "clearOnEdit",
			color: "color",
			cols: "cols",
			counter: "counter",
			counterFormatter: "counterFormatter",
			debounce: "debounce",
			disabled: "disabled",
			enterkeyhint: "enterkeyhint",
			errorText: "errorText",
			fill: "fill",
			helperText: "helperText",
			inputmode: "inputmode",
			label: "label",
			labelPlacement: "labelPlacement",
			maxlength: "maxlength",
			minlength: "minlength",
			mode: "mode",
			name: "name",
			placeholder: "placeholder",
			readonly: "readonly",
			required: "required",
			rows: "rows",
			shape: "shape",
			spellcheck: "spellcheck",
			value: "value",
			wrap: "wrap"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonTextarea_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonTextarea = __decorate([ProxyCmp({
	inputs: [
		"autoGrow",
		"autocapitalize",
		"autofocus",
		"clearOnEdit",
		"color",
		"cols",
		"counter",
		"counterFormatter",
		"debounce",
		"disabled",
		"enterkeyhint",
		"errorText",
		"fill",
		"helperText",
		"inputmode",
		"label",
		"labelPlacement",
		"maxlength",
		"minlength",
		"mode",
		"name",
		"placeholder",
		"readonly",
		"required",
		"rows",
		"shape",
		"spellcheck",
		"value",
		"wrap"
	],
	methods: ["setFocus", "getInputElement"]
})], IonTextarea);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTextarea, [{
		type: Component,
		args: [{
			selector: "ion-textarea",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"autoGrow",
				"autocapitalize",
				"autofocus",
				"clearOnEdit",
				"color",
				"cols",
				"counter",
				"counterFormatter",
				"debounce",
				"disabled",
				"enterkeyhint",
				"errorText",
				"fill",
				"helperText",
				"inputmode",
				"label",
				"labelPlacement",
				"maxlength",
				"minlength",
				"mode",
				"name",
				"placeholder",
				"readonly",
				"required",
				"rows",
				"shape",
				"spellcheck",
				"value",
				"wrap"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonThumbnail = class IonThumbnail {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonThumbnail_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonThumbnail)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonThumbnail,
		selectors: [["ion-thumbnail"]],
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonThumbnail_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonThumbnail = __decorate([ProxyCmp({})], IonThumbnail);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonThumbnail, [{
		type: Component,
		args: [{
			selector: "ion-thumbnail",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: []
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonTitle = class IonTitle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonTitle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonTitle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTitle,
		selectors: [["ion-title"]],
		inputs: {
			color: "color",
			size: "size"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonTitle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonTitle = __decorate([ProxyCmp({ inputs: ["color", "size"] })], IonTitle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTitle, [{
		type: Component,
		args: [{
			selector: "ion-title",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "size"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonToast = class IonToast {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionToastDidPresent",
			"ionToastWillPresent",
			"ionToastWillDismiss",
			"ionToastDidDismiss",
			"didPresent",
			"willPresent",
			"willDismiss",
			"didDismiss"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonToast_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonToast)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonToast,
		selectors: [["ion-toast"]],
		inputs: {
			animated: "animated",
			buttons: "buttons",
			color: "color",
			cssClass: "cssClass",
			duration: "duration",
			enterAnimation: "enterAnimation",
			header: "header",
			htmlAttributes: "htmlAttributes",
			icon: "icon",
			isOpen: "isOpen",
			keyboardClose: "keyboardClose",
			layout: "layout",
			leaveAnimation: "leaveAnimation",
			message: "message",
			mode: "mode",
			position: "position",
			positionAnchor: "positionAnchor",
			swipeGesture: "swipeGesture",
			translucent: "translucent",
			trigger: "trigger"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonToast_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonToast = __decorate([ProxyCmp({
	inputs: [
		"animated",
		"buttons",
		"color",
		"cssClass",
		"duration",
		"enterAnimation",
		"header",
		"htmlAttributes",
		"icon",
		"isOpen",
		"keyboardClose",
		"layout",
		"leaveAnimation",
		"message",
		"mode",
		"position",
		"positionAnchor",
		"swipeGesture",
		"translucent",
		"trigger"
	],
	methods: [
		"present",
		"dismiss",
		"onDidDismiss",
		"onWillDismiss"
	]
})], IonToast);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonToast, [{
		type: Component,
		args: [{
			selector: "ion-toast",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"animated",
				"buttons",
				"color",
				"cssClass",
				"duration",
				"enterAnimation",
				"header",
				"htmlAttributes",
				"icon",
				"isOpen",
				"keyboardClose",
				"layout",
				"leaveAnimation",
				"message",
				"mode",
				"position",
				"positionAnchor",
				"swipeGesture",
				"translucent",
				"trigger"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonToggle = class IonToggle {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
		proxyOutputs(this, this.el, [
			"ionChange",
			"ionFocus",
			"ionBlur"
		]);
	}
	/** @nocollapse */
	static ɵfac = function IonToggle_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonToggle)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonToggle,
		selectors: [["ion-toggle"]],
		inputs: {
			alignment: "alignment",
			checked: "checked",
			color: "color",
			disabled: "disabled",
			enableOnOffLabels: "enableOnOffLabels",
			errorText: "errorText",
			helperText: "helperText",
			justify: "justify",
			labelPlacement: "labelPlacement",
			mode: "mode",
			name: "name",
			required: "required",
			value: "value"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonToggle_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonToggle = __decorate([ProxyCmp({ inputs: [
	"alignment",
	"checked",
	"color",
	"disabled",
	"enableOnOffLabels",
	"errorText",
	"helperText",
	"justify",
	"labelPlacement",
	"mode",
	"name",
	"required",
	"value"
] })], IonToggle);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonToggle, [{
		type: Component,
		args: [{
			selector: "ion-toggle",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: [
				"alignment",
				"checked",
				"color",
				"disabled",
				"enableOnOffLabels",
				"errorText",
				"helperText",
				"justify",
				"labelPlacement",
				"mode",
				"name",
				"required",
				"value"
			]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonToolbar = class IonToolbar {
	z;
	el;
	constructor(c, r, z) {
		this.z = z;
		c.detach();
		this.el = r.nativeElement;
	}
	/** @nocollapse */
	static ɵfac = function IonToolbar_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonToolbar)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonToolbar,
		selectors: [["ion-toolbar"]],
		inputs: {
			color: "color",
			mode: "mode"
		},
		standalone: false,
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonToolbar_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
IonToolbar = __decorate([ProxyCmp({ inputs: ["color", "mode"] })], IonToolbar);
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonToolbar, [{
		type: Component,
		args: [{
			selector: "ion-toolbar",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ng-content></ng-content>",
			inputs: ["color", "mode"]
		}]
	}], function() {
		return [
			{ type: ChangeDetectorRef },
			{ type: ElementRef },
			{ type: NgZone }
		];
	}, null);
})();
var IonRouterOutlet = class IonRouterOutlet extends IonRouterOutlet$1 {
	parentOutlet;
	/**
	* `static: true` must be set so the query results are resolved
	* before change detection runs. Otherwise, the view container
	* ref will be ion-router-outlet instead of ng-container, and
	* the first view will be added as a sibling of ion-router-outlet
	* instead of a child.
	*/
	outletContent;
	/**
	* We need to pass in the correct instance of IonRouterOutlet
	* otherwise parentOutlet will be null in a nested outlet context.
	* This results in APIs such as NavController.pop not working
	* in nested outlets because the parent outlet cannot be found.
	*/
	constructor(name, tabs, commonLocation, elementRef, router, zone, activatedRoute, parentOutlet) {
		super(name, tabs, commonLocation, elementRef, router, zone, activatedRoute, parentOutlet);
		this.parentOutlet = parentOutlet;
	}
	/** @nocollapse */
	static ɵfac = function IonRouterOutlet_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonRouterOutlet)(ɵɵinjectAttribute("name"), ɵɵinjectAttribute("tabs"), ɵɵdirectiveInject(Location), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Router), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ActivatedRoute), ɵɵdirectiveInject(IonRouterOutlet, 12));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonRouterOutlet,
		selectors: [["ion-router-outlet"]],
		viewQuery: function IonRouterOutlet_Query(rf, ctx) {
			if (rf & 1) ɵɵviewQuery(_c1, 7, ViewContainerRef);
			if (rf & 2) {
				let _t;
				ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.outletContent = _t.first);
			}
		},
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		ngContentSelectors: _c0,
		decls: 3,
		vars: 0,
		consts: [["outletContent", ""]],
		template: function IonRouterOutlet_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵelementContainerStart(0, null, 0);
				ɵɵprojection(2);
				ɵɵelementContainerEnd();
			}
		},
		encapsulation: 2,
		changeDetection: 1
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonRouterOutlet, [{
		type: Component,
		args: [{
			selector: "ion-router-outlet",
			template: "<ng-container #outletContent><ng-content></ng-content></ng-container>"
		}]
	}], function() {
		return [
			{
				type: void 0,
				decorators: [{
					type: Attribute,
					args: ["name"]
				}]
			},
			{
				type: void 0,
				decorators: [{ type: Optional }, {
					type: Attribute,
					args: ["tabs"]
				}]
			},
			{ type: Location },
			{ type: ElementRef },
			{ type: Router },
			{ type: NgZone },
			{ type: ActivatedRoute },
			{
				type: IonRouterOutlet,
				decorators: [{ type: SkipSelf }, { type: Optional }]
			}
		];
	}, { outletContent: [{
		type: ViewChild,
		args: ["outletContent", {
			read: ViewContainerRef,
			static: true
		}]
	}] });
})();
var IonTabs = class IonTabs extends IonTabs$1 {
	outlet;
	tabBar;
	tabBars;
	tabs;
	/** @nocollapse */
	static ɵfac = /* @__PURE__ */ (() => {
		let ɵIonTabs_BaseFactory;
		return function IonTabs_Factory(__ngFactoryType__) {
			return (ɵIonTabs_BaseFactory || (ɵIonTabs_BaseFactory = ɵɵgetInheritedFactory(IonTabs)))(__ngFactoryType__ || IonTabs);
		};
	})();
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonTabs,
		selectors: [["ion-tabs"]],
		contentQueries: function IonTabs_ContentQueries(rf, ctx, dirIndex) {
			if (rf & 1) ɵɵcontentQuery(dirIndex, IonTabBar, 5)(dirIndex, IonTabBar, 4)(dirIndex, IonTab, 4);
			if (rf & 2) {
				let _t;
				ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tabBar = _t.first);
				ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tabBars = _t);
				ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.tabs = _t);
			}
		},
		viewQuery: function IonTabs_Query(rf, ctx) {
			if (rf & 1) ɵɵviewQuery(_c2, 5, IonRouterOutlet);
			if (rf & 2) {
				let _t;
				ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.outlet = _t.first);
			}
		},
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		ngContentSelectors: _c4,
		decls: 6,
		vars: 2,
		consts: [
			["tabsInner", ""],
			["outlet", ""],
			[1, "tabs-inner"],
			[
				"tabs",
				"true",
				3,
				"stackWillChange",
				"stackDidChange",
				4,
				"ngIf"
			],
			[4, "ngIf"],
			[
				"tabs",
				"true",
				3,
				"stackWillChange",
				"stackDidChange"
			]
		],
		template: function IonTabs_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef(_c3);
				ɵɵprojection(0);
				ɵɵelementStart(1, "div", 2, 0);
				ɵɵtemplate(3, IonTabs_ion_router_outlet_3_Template, 2, 0, "ion-router-outlet", 3)(4, IonTabs_ng_content_4_Template, 1, 0, "ng-content", 4);
				ɵɵelementEnd();
				ɵɵprojection(5, 1);
			}
			if (rf & 2) {
				ɵɵadvance(3);
				ɵɵproperty("ngIf", ctx.tabs.length === 0);
				ɵɵadvance();
				ɵɵproperty("ngIf", ctx.tabs.length > 0);
			}
		},
		dependencies: [NgIf, IonRouterOutlet],
		styles: ["[_nghost-%COMP%]{display:flex;position:absolute;inset:0;flex-direction:column;width:100%;height:100%;contain:layout size style}.tabs-inner[_ngcontent-%COMP%]{position:relative;flex:1;contain:layout size style}"],
		changeDetection: 1
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonTabs, [{
		type: Component,
		args: [{
			selector: "ion-tabs",
			template: `
    <ng-content select="[slot=top]"></ng-content>
    <div class="tabs-inner" #tabsInner>
      <ion-router-outlet
        *ngIf="tabs.length === 0"
        #outlet
        tabs="true"
        (stackWillChange)="onStackWillChange($event)"
        (stackDidChange)="onStackDidChange($event)"
      ></ion-router-outlet>
      <ng-content *ngIf="tabs.length > 0" select="ion-tab"></ng-content>
    </div>
    <ng-content></ng-content>
  `,
			styles: [":host{display:flex;position:absolute;inset:0;flex-direction:column;width:100%;height:100%;contain:layout size style}.tabs-inner{position:relative;flex:1;contain:layout size style}\n"]
		}]
	}], null, {
		outlet: [{
			type: ViewChild,
			args: ["outlet", {
				read: IonRouterOutlet,
				static: false
			}]
		}],
		tabBar: [{
			type: ContentChild,
			args: [IonTabBar, { static: false }]
		}],
		tabBars: [{
			type: ContentChildren,
			args: [IonTabBar]
		}],
		tabs: [{
			type: ContentChildren,
			args: [IonTab]
		}]
	});
})();
var IonBackButton = class IonBackButton extends IonBackButton$1 {
	constructor(routerOutlet, navCtrl, config, r, z, c) {
		super(routerOutlet, navCtrl, config, r, z, c);
	}
	/** @nocollapse */
	static ɵfac = function IonBackButton_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonBackButton)(ɵɵdirectiveInject(IonRouterOutlet, 8), ɵɵdirectiveInject(NavController), ɵɵdirectiveInject(Config), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ChangeDetectorRef));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonBackButton,
		selectors: [["ion-back-button"]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonBackButton_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonBackButton, [{
		type: Component,
		args: [{
			selector: "ion-back-button",
			template: "<ng-content></ng-content>",
			changeDetection: ChangeDetectionStrategy.OnPush
		}]
	}], function() {
		return [
			{
				type: IonRouterOutlet,
				decorators: [{ type: Optional }]
			},
			{ type: NavController },
			{ type: Config },
			{ type: ElementRef },
			{ type: NgZone },
			{ type: ChangeDetectorRef }
		];
	}, null);
})();
var IonNav = class IonNav extends IonNav$1 {
	constructor(ref, environmentInjector, injector, angularDelegate, z, c) {
		super(ref, environmentInjector, injector, angularDelegate, z, c);
	}
	/** @nocollapse */
	static ɵfac = function IonNav_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonNav)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(EnvironmentInjector), ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(AngularDelegate), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(ChangeDetectorRef));
	};
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonNav,
		selectors: [["ion-nav"]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		ngContentSelectors: _c0,
		decls: 1,
		vars: 0,
		template: function IonNav_Template(rf, ctx) {
			if (rf & 1) {
				ɵɵprojectionDef();
				ɵɵprojection(0);
			}
		},
		encapsulation: 2
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonNav, [{
		type: Component,
		args: [{
			selector: "ion-nav",
			template: "<ng-content></ng-content>",
			changeDetection: ChangeDetectionStrategy.OnPush
		}]
	}], function() {
		return [
			{ type: ElementRef },
			{ type: EnvironmentInjector },
			{ type: Injector },
			{ type: AngularDelegate },
			{ type: NgZone },
			{ type: ChangeDetectorRef }
		];
	}, null);
})();
/**
* Adds support for Ionic routing directions and animations to the base Angular router link directive.
*
* When the router link is clicked, the directive will assign the direction and
* animation so that the routing integration will transition correctly.
*/
var RouterLinkDelegateDirective = class RouterLinkDelegateDirective extends RouterLinkDelegateDirective$1 {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵRouterLinkDelegateDirective_BaseFactory;
		return function RouterLinkDelegateDirective_Factory(__ngFactoryType__) {
			return (ɵRouterLinkDelegateDirective_BaseFactory || (ɵRouterLinkDelegateDirective_BaseFactory = ɵɵgetInheritedFactory(RouterLinkDelegateDirective)))(__ngFactoryType__ || RouterLinkDelegateDirective);
		};
	})();
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: RouterLinkDelegateDirective,
		selectors: [[
			"",
			"routerLink",
			"",
			5,
			"a",
			5,
			"area"
		]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RouterLinkDelegateDirective, [{
		type: Directive,
		args: [{ selector: ":not(a):not(area)[routerLink]" }]
	}], null, null);
})();
var RouterLinkWithHrefDelegateDirective = class RouterLinkWithHrefDelegateDirective extends RouterLinkWithHrefDelegateDirective$1 {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵRouterLinkWithHrefDelegateDirective_BaseFactory;
		return function RouterLinkWithHrefDelegateDirective_Factory(__ngFactoryType__) {
			return (ɵRouterLinkWithHrefDelegateDirective_BaseFactory || (ɵRouterLinkWithHrefDelegateDirective_BaseFactory = ɵɵgetInheritedFactory(RouterLinkWithHrefDelegateDirective)))(__ngFactoryType__ || RouterLinkWithHrefDelegateDirective);
		};
	})();
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: RouterLinkWithHrefDelegateDirective,
		selectors: [[
			"a",
			"routerLink",
			""
		], [
			"area",
			"routerLink",
			""
		]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RouterLinkWithHrefDelegateDirective, [{
		type: Directive,
		args: [{ selector: "a[routerLink],area[routerLink]" }]
	}], null, null);
})();
var IonModal = class IonModal extends IonModal$1 {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵIonModal_BaseFactory;
		return function IonModal_Factory(__ngFactoryType__) {
			return (ɵIonModal_BaseFactory || (ɵIonModal_BaseFactory = ɵɵgetInheritedFactory(IonModal)))(__ngFactoryType__ || IonModal);
		};
	})();
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonModal,
		selectors: [["ion-modal"]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		decls: 1,
		vars: 1,
		consts: [
			[
				"class",
				"ion-delegate-host ion-page",
				4,
				"ngIf"
			],
			[
				1,
				"ion-delegate-host",
				"ion-page"
			],
			[3, "ngTemplateOutlet"]
		],
		template: function IonModal_Template(rf, ctx) {
			if (rf & 1) ɵɵtemplate(0, IonModal_div_0_Template, 2, 1, "div", 0);
			if (rf & 2) ɵɵproperty("ngIf", ctx.isCmpOpen || ctx.keepContentsMounted);
		},
		dependencies: [NgIf, NgTemplateOutlet],
		encapsulation: 2
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonModal, [{
		type: Component,
		args: [{
			selector: "ion-modal",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: `<div class="ion-delegate-host ion-page" *ngIf="isCmpOpen || keepContentsMounted">
    <ng-container [ngTemplateOutlet]="template"></ng-container>
  </div>`
		}]
	}], null, null);
})();
var IonPopover = class IonPopover extends IonPopover$1 {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵIonPopover_BaseFactory;
		return function IonPopover_Factory(__ngFactoryType__) {
			return (ɵIonPopover_BaseFactory || (ɵIonPopover_BaseFactory = ɵɵgetInheritedFactory(IonPopover)))(__ngFactoryType__ || IonPopover);
		};
	})();
	/** @nocollapse */
	static ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
		type: IonPopover,
		selectors: [["ion-popover"]],
		standalone: false,
		features: [ɵɵInheritDefinitionFeature],
		decls: 1,
		vars: 1,
		consts: [[
			3,
			"ngTemplateOutlet",
			4,
			"ngIf"
		], [3, "ngTemplateOutlet"]],
		template: function IonPopover_Template(rf, ctx) {
			if (rf & 1) ɵɵtemplate(0, IonPopover_ng_container_0_Template, 1, 1, "ng-container", 0);
			if (rf & 2) ɵɵproperty("ngIf", ctx.isCmpOpen || ctx.keepContentsMounted);
		},
		dependencies: [NgIf, NgTemplateOutlet],
		encapsulation: 2
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonPopover, [{
		type: Component,
		args: [{
			selector: "ion-popover",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: `<ng-container [ngTemplateOutlet]="template" *ngIf="isCmpOpen || keepContentsMounted"></ng-container>`
		}]
	}], null, null);
})();
/**
* @description
* Provider which adds `MaxValidator` to the `NG_VALIDATORS` multi-provider list.
*/
var ION_MAX_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: forwardRef(() => IonMaxValidator),
	multi: true
};
var IonMaxValidator = class IonMaxValidator extends MaxValidator {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵIonMaxValidator_BaseFactory;
		return function IonMaxValidator_Factory(__ngFactoryType__) {
			return (ɵIonMaxValidator_BaseFactory || (ɵIonMaxValidator_BaseFactory = ɵɵgetInheritedFactory(IonMaxValidator)))(__ngFactoryType__ || IonMaxValidator);
		};
	})();
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: IonMaxValidator,
		selectors: [
			[
				"ion-input",
				"type",
				"number",
				"max",
				"",
				"formControlName",
				""
			],
			[
				"ion-input",
				"type",
				"number",
				"max",
				"",
				"formControl",
				""
			],
			[
				"ion-input",
				"type",
				"number",
				"max",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function IonMaxValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("max", ctx._enabled ? ctx.max : null);
		},
		standalone: false,
		features: [ɵɵProvidersFeature([ION_MAX_VALIDATOR]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonMaxValidator, [{
		type: Directive,
		args: [{
			selector: "ion-input[type=number][max][formControlName],ion-input[type=number][max][formControl],ion-input[type=number][max][ngModel]",
			providers: [ION_MAX_VALIDATOR],
			host: { "[attr.max]": "_enabled ? max : null" }
		}]
	}], null, null);
})();
/**
* @description
* Provider which adds `MinValidator` to the `NG_VALIDATORS` multi-provider list.
*/
var ION_MIN_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: forwardRef(() => IonMinValidator),
	multi: true
};
var IonMinValidator = class IonMinValidator extends MinValidator {
	/** @nocollapse */ static ɵfac = /* @__PURE__ */ (() => {
		let ɵIonMinValidator_BaseFactory;
		return function IonMinValidator_Factory(__ngFactoryType__) {
			return (ɵIonMinValidator_BaseFactory || (ɵIonMinValidator_BaseFactory = ɵɵgetInheritedFactory(IonMinValidator)))(__ngFactoryType__ || IonMinValidator);
		};
	})();
	/** @nocollapse */
	static ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
		type: IonMinValidator,
		selectors: [
			[
				"ion-input",
				"type",
				"number",
				"min",
				"",
				"formControlName",
				""
			],
			[
				"ion-input",
				"type",
				"number",
				"min",
				"",
				"formControl",
				""
			],
			[
				"ion-input",
				"type",
				"number",
				"min",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function IonMinValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("min", ctx._enabled ? ctx.min : null);
		},
		standalone: false,
		features: [ɵɵProvidersFeature([ION_MIN_VALIDATOR]), ɵɵInheritDefinitionFeature]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonMinValidator, [{
		type: Directive,
		args: [{
			selector: "ion-input[type=number][min][formControlName],ion-input[type=number][min][formControl],ion-input[type=number][min][ngModel]",
			providers: [ION_MIN_VALIDATOR],
			host: { "[attr.min]": "_enabled ? min : null" }
		}]
	}], null, null);
})();
var AlertController = class AlertController extends OverlayBaseController {
	constructor() {
		super(alertController);
	}
	/** @nocollapse */
	static ɵfac = function AlertController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AlertController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: AlertController,
		factory: AlertController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var AnimationController = class AnimationController {
	/**
	* Create a new animation
	*/
	create(animationId) {
		return createAnimation(animationId);
	}
	/**
	* EXPERIMENTAL
	*
	* Given a progression and a cubic bezier function,
	* this utility returns the time value(s) at which the
	* cubic bezier reaches the given time progression.
	*
	* If the cubic bezier never reaches the progression
	* the result will be an empty array.
	*
	* This is most useful for switching between easing curves
	* when doing a gesture animation (i.e. going from linear easing
	* during a drag, to another easing when `progressEnd` is called)
	*/
	easingTime(p0, p1, p2, p3, progression) {
		return getTimeGivenProgression(p0, p1, p2, p3, progression);
	}
	/** @nocollapse */
	static ɵfac = function AnimationController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AnimationController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: AnimationController,
		factory: AnimationController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnimationController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var ActionSheetController = class ActionSheetController extends OverlayBaseController {
	constructor() {
		super(actionSheetController);
	}
	/** @nocollapse */
	static ɵfac = function ActionSheetController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ActionSheetController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: ActionSheetController,
		factory: ActionSheetController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ActionSheetController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var GestureController = class GestureController {
	zone;
	constructor(zone) {
		this.zone = zone;
	}
	/**
	* Create a new gesture
	*/
	create(opts, runInsideAngularZone = false) {
		if (runInsideAngularZone) Object.getOwnPropertyNames(opts).forEach((key) => {
			if (typeof opts[key] === "function") {
				const fn = opts[key];
				opts[key] = (...props) => this.zone.run(() => fn(...props));
			}
		});
		return createGesture(opts);
	}
	/** @nocollapse */
	static ɵfac = function GestureController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || GestureController)(ɵɵinject(NgZone));
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: GestureController,
		factory: GestureController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GestureController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [{ type: NgZone }];
	}, null);
})();
var LoadingController = class LoadingController extends OverlayBaseController {
	constructor() {
		super(loadingController);
	}
	/** @nocollapse */
	static ɵfac = function LoadingController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || LoadingController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: LoadingController,
		factory: LoadingController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoadingController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var MenuController = class MenuController extends MenuController$1 {
	constructor() {
		super(menuController);
	}
	/** @nocollapse */
	static ɵfac = function MenuController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || MenuController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: MenuController,
		factory: MenuController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MenuController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var ModalController = class ModalController extends OverlayBaseController {
	angularDelegate = inject(AngularDelegate);
	injector = inject(Injector);
	environmentInjector = inject(EnvironmentInjector);
	constructor() {
		super(modalController);
	}
	create(opts) {
		const { injector: customInjector, ...restOpts } = opts;
		return super.create({
			...restOpts,
			delegate: this.angularDelegate.create(this.environmentInjector, this.injector, "modal", customInjector)
		});
	}
	/** @nocollapse */
	static ɵfac = function ModalController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ModalController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: ModalController,
		factory: ModalController.ɵfac
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalController, [{ type: Injectable }], function() {
		return [];
	}, null);
})();
/**
* @deprecated Use the inline ion-picker component instead.
*/
var PickerController = class PickerController extends OverlayBaseController {
	constructor() {
		super(pickerController);
	}
	/** @nocollapse */
	static ɵfac = function PickerController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || PickerController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: PickerController,
		factory: PickerController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PickerController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var PopoverController = class extends OverlayBaseController {
	angularDelegate = inject(AngularDelegate);
	injector = inject(Injector);
	environmentInjector = inject(EnvironmentInjector);
	constructor() {
		super(popoverController);
	}
	create(opts) {
		const { injector: customInjector, ...restOpts } = opts;
		return super.create({
			...restOpts,
			delegate: this.angularDelegate.create(this.environmentInjector, this.injector, "popover", customInjector)
		});
	}
};
var ToastController = class ToastController extends OverlayBaseController {
	constructor() {
		super(toastController);
	}
	/** @nocollapse */
	static ɵfac = function ToastController_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ToastController)();
	};
	/** @nocollapse */
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: ToastController,
		factory: ToastController.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastController, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [];
	}, null);
})();
var appInitialize = (config, doc, zone) => {
	return () => {
		const win = doc.defaultView;
		if (win && typeof window !== "undefined") {
			setupConfig({
				...config,
				_zoneGate: (h) => zone.run(h)
			});
			const aelFn = "__zone_symbol__addEventListener" in doc.body ? "__zone_symbol__addEventListener" : "addEventListener";
			return defineCustomElements(win, {
				exclude: ["ion-tabs"],
				syncQueue: true,
				raf,
				jmp: (h) => zone.runOutsideAngular(h),
				ael(elm, eventName, cb, opts) {
					elm[aelFn](eventName, cb, opts);
				},
				rel(elm, eventName, cb, opts) {
					elm.removeEventListener(eventName, cb, opts);
				}
			});
		}
	};
};
var DECLARATIONS = [
	...[
		IonAccordion,
		IonAccordionGroup,
		IonActionSheet,
		IonAlert,
		IonApp,
		IonAvatar,
		IonBackdrop,
		IonBadge,
		IonBreadcrumb,
		IonBreadcrumbs,
		IonButton,
		IonButtons,
		IonCard,
		IonCardContent,
		IonCardHeader,
		IonCardSubtitle,
		IonCardTitle,
		IonCheckbox,
		IonChip,
		IonCol,
		IonContent,
		IonDatetime,
		IonDatetimeButton,
		IonFab,
		IonFabButton,
		IonFabList,
		IonFooter,
		IonGrid,
		IonHeader,
		IonIcon,
		IonImg,
		IonInfiniteScroll,
		IonInfiniteScrollContent,
		IonInput,
		IonInputOtp,
		IonInputPasswordToggle,
		IonItem,
		IonItemDivider,
		IonItemGroup,
		IonItemOption,
		IonItemOptions,
		IonItemSliding,
		IonLabel,
		IonList,
		IonListHeader,
		IonLoading,
		IonMenu,
		IonMenuButton,
		IonMenuToggle,
		IonNavLink,
		IonNote,
		IonPicker,
		IonPickerColumn,
		IonPickerColumnOption,
		IonPickerLegacy,
		IonProgressBar,
		IonRadio,
		IonRadioGroup,
		IonRange,
		IonRefresher,
		IonRefresherContent,
		IonReorder,
		IonReorderGroup,
		IonRippleEffect,
		IonRow,
		IonSearchbar,
		IonSegment,
		IonSegmentButton,
		IonSegmentContent,
		IonSegmentView,
		IonSelect,
		IonSelectModal,
		IonSelectOption,
		IonSkeletonText,
		IonSpinner,
		IonSplitPane,
		IonTab,
		IonTabBar,
		IonTabButton,
		IonText,
		IonTextarea,
		IonThumbnail,
		IonTitle,
		IonToast,
		IonToggle,
		IonToolbar
	],
	IonModal,
	IonPopover,
	BooleanValueAccessorDirective,
	NumericValueAccessorDirective,
	SelectValueAccessorDirective,
	TextValueAccessorDirective,
	IonTabs,
	IonRouterOutlet,
	IonBackButton,
	IonNav,
	RouterLinkDelegateDirective,
	RouterLinkWithHrefDelegateDirective,
	IonMinValidator,
	IonMaxValidator
];
var IonicModule = class IonicModule {
	static forRoot(config = {}) {
		return {
			ngModule: IonicModule,
			providers: [
				{
					provide: ConfigToken,
					useValue: config
				},
				{
					provide: APP_INITIALIZER,
					useFactory: appInitialize,
					multi: true,
					deps: [
						ConfigToken,
						DOCUMENT,
						NgZone
					]
				},
				AngularDelegate,
				provideComponentInputBinding()
			]
		};
	}
	/** @nocollapse */
	static ɵfac = function IonicModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || IonicModule)();
	};
	/** @nocollapse */
	static ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
		type: IonicModule,
		declarations: [
			IonAccordion,
			IonAccordionGroup,
			IonActionSheet,
			IonAlert,
			IonApp,
			IonAvatar,
			IonBackdrop,
			IonBadge,
			IonBreadcrumb,
			IonBreadcrumbs,
			IonButton,
			IonButtons,
			IonCard,
			IonCardContent,
			IonCardHeader,
			IonCardSubtitle,
			IonCardTitle,
			IonCheckbox,
			IonChip,
			IonCol,
			IonContent,
			IonDatetime,
			IonDatetimeButton,
			IonFab,
			IonFabButton,
			IonFabList,
			IonFooter,
			IonGrid,
			IonHeader,
			IonIcon,
			IonImg,
			IonInfiniteScroll,
			IonInfiniteScrollContent,
			IonInput,
			IonInputOtp,
			IonInputPasswordToggle,
			IonItem,
			IonItemDivider,
			IonItemGroup,
			IonItemOption,
			IonItemOptions,
			IonItemSliding,
			IonLabel,
			IonList,
			IonListHeader,
			IonLoading,
			IonMenu,
			IonMenuButton,
			IonMenuToggle,
			IonNavLink,
			IonNote,
			IonPicker,
			IonPickerColumn,
			IonPickerColumnOption,
			IonPickerLegacy,
			IonProgressBar,
			IonRadio,
			IonRadioGroup,
			IonRange,
			IonRefresher,
			IonRefresherContent,
			IonReorder,
			IonReorderGroup,
			IonRippleEffect,
			IonRow,
			IonSearchbar,
			IonSegment,
			IonSegmentButton,
			IonSegmentContent,
			IonSegmentView,
			IonSelect,
			IonSelectModal,
			IonSelectOption,
			IonSkeletonText,
			IonSpinner,
			IonSplitPane,
			IonTab,
			IonTabBar,
			IonTabButton,
			IonText,
			IonTextarea,
			IonThumbnail,
			IonTitle,
			IonToast,
			IonToggle,
			IonToolbar,
			IonModal,
			IonPopover,
			BooleanValueAccessorDirective,
			NumericValueAccessorDirective,
			SelectValueAccessorDirective,
			TextValueAccessorDirective,
			IonTabs,
			IonRouterOutlet,
			IonBackButton,
			IonNav,
			RouterLinkDelegateDirective,
			RouterLinkWithHrefDelegateDirective,
			IonMinValidator,
			IonMaxValidator
		],
		imports: [CommonModule],
		exports: [
			IonAccordion,
			IonAccordionGroup,
			IonActionSheet,
			IonAlert,
			IonApp,
			IonAvatar,
			IonBackdrop,
			IonBadge,
			IonBreadcrumb,
			IonBreadcrumbs,
			IonButton,
			IonButtons,
			IonCard,
			IonCardContent,
			IonCardHeader,
			IonCardSubtitle,
			IonCardTitle,
			IonCheckbox,
			IonChip,
			IonCol,
			IonContent,
			IonDatetime,
			IonDatetimeButton,
			IonFab,
			IonFabButton,
			IonFabList,
			IonFooter,
			IonGrid,
			IonHeader,
			IonIcon,
			IonImg,
			IonInfiniteScroll,
			IonInfiniteScrollContent,
			IonInput,
			IonInputOtp,
			IonInputPasswordToggle,
			IonItem,
			IonItemDivider,
			IonItemGroup,
			IonItemOption,
			IonItemOptions,
			IonItemSliding,
			IonLabel,
			IonList,
			IonListHeader,
			IonLoading,
			IonMenu,
			IonMenuButton,
			IonMenuToggle,
			IonNavLink,
			IonNote,
			IonPicker,
			IonPickerColumn,
			IonPickerColumnOption,
			IonPickerLegacy,
			IonProgressBar,
			IonRadio,
			IonRadioGroup,
			IonRange,
			IonRefresher,
			IonRefresherContent,
			IonReorder,
			IonReorderGroup,
			IonRippleEffect,
			IonRow,
			IonSearchbar,
			IonSegment,
			IonSegmentButton,
			IonSegmentContent,
			IonSegmentView,
			IonSelect,
			IonSelectModal,
			IonSelectOption,
			IonSkeletonText,
			IonSpinner,
			IonSplitPane,
			IonTab,
			IonTabBar,
			IonTabButton,
			IonText,
			IonTextarea,
			IonThumbnail,
			IonTitle,
			IonToast,
			IonToggle,
			IonToolbar,
			IonModal,
			IonPopover,
			BooleanValueAccessorDirective,
			NumericValueAccessorDirective,
			SelectValueAccessorDirective,
			TextValueAccessorDirective,
			IonTabs,
			IonRouterOutlet,
			IonBackButton,
			IonNav,
			RouterLinkDelegateDirective,
			RouterLinkWithHrefDelegateDirective,
			IonMinValidator,
			IonMaxValidator
		]
	});
	/** @nocollapse */
	static ɵinj = /* @__PURE__ */ ɵɵdefineInjector({
		providers: [ModalController, PopoverController],
		imports: [CommonModule]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IonicModule, [{
		type: NgModule,
		args: [{
			declarations: DECLARATIONS,
			exports: DECLARATIONS,
			providers: [ModalController, PopoverController],
			imports: [CommonModule]
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space-nav.service.js
var SpaceNavService = class SpaceNavService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.navController = inject(NavController);
		this.analyticsService = inject(AnalyticsService);
		this.navigateToAddMetric = (navController, team) => this.navToSpacePage(navController, team, "add-metric", "navigateToAddMetric");
		this.navToSpacePage = (navController, space, url, eventName, params) => {
			params = {
				...params,
				space: space.id
			};
			this.analyticsService.logEvent(eventName, params);
			this.navForward(navController, url, {
				queryParams: params,
				state: { space }
			});
		};
	}
	navigateToSpaces(animationDirection) {
		this.analyticsService.logEvent("navigateToTeams");
		this.navController.navigateRoot("spaces", { animationDirection }).catch((err) => this.errorLogger.logError(err, "Failed to navigate to teams page"));
	}
	navigateToLogin(options) {
		this.analyticsService.logEvent("navigateToLogin");
		const navOptions = {
			queryParams: options?.queryParams,
			animationDirection: "back"
		};
		if (options?.returnTo) navOptions.fragment = options.returnTo;
		this.navController.navigateRoot("login", navOptions).catch((err) => this.errorLogger.logError(err, "Failed to navigate to login page"));
	}
	navigateToUserProfile() {
		this.analyticsService.logEvent("navigateToUserProfile");
		this.navController.navigateRoot("user-profile").catch((err) => this.errorLogger.logError(err, "Failed to naviage to user profile"));
	}
	navigateToSpace(space, animationDirection) {
		this.analyticsService.logEvent("navigateToSpace", { spaceID: space.id });
		const url = `space/${space.type || space.brief?.type}/${space.id}`;
		return new Promise((resolve, reject) => {
			this.navController.navigateRoot(url, {
				state: { space },
				animationDirection
			}).then(resolve).catch((err) => {
				this.errorLogger.logError(err, "Failed to navigate to team overview page with URL: " + url);
				reject(err);
			});
		});
	}
	navigateToMember(space, memberInfo) {
		const id = `${space.id}:${memberInfo.id}`;
		this.navForward(this.navController, "member", {
			queryParams: { id },
			state: {
				space,
				memberInfo
			}
		});
	}
	navigateBackToSpacePage(space, page, navOptions = {}) {
		navOptions.animationDirection = "back";
		return this.navigateToSpacePage(space, page, navOptions);
	}
	navigateForwardToSpacePage(space, page, navOptions = {}) {
		navOptions.animationDirection = "forward";
		return this.navigateToSpacePage(space, page, navOptions);
	}
	navigateToSpacePage(space, page, navOptions) {
		const url = `space/${space?.type}/${space?.id}/${page}`;
		const state = navOptions.state || {};
		navOptions = {
			...navOptions,
			state: {
				space,
				...state
			}
		};
		return this.navController.navigateForward(url, navOptions);
	}
	navForward(navController, url, navOptions) {
		navController = navController || this.navController;
		navController.navigateForward(url, navOptions).catch((err) => this.errorLogger.logError(err, "Failed to navigate to: " + url));
	}
	static {
		this.ɵfac = function SpaceNavService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceNavService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SpaceNavService,
			factory: SpaceNavService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceNavService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space-item.service.js
var SpaceItemBaseService = class {
	constructor(injector, collectionName, afs, sneatApiService) {
		this.injector = injector;
		this.collectionName = collectionName;
		this.afs = afs;
		this.sneatApiService = sneatApiService;
		if (!this.collectionName) throw new Error("collectionName is required");
		this.sfs = new SneatFirestoreService(this.injector);
	}
	watchSpaceItemByIdWithSpaceRef(space, itemID) {
		if (!space.id) throw new Error("spaceID is required");
		let collectionRef;
		if (this._collectionRef?.id == space.id) collectionRef = this._collectionRef;
		else {
			collectionRef = this.collectionRef(space.id);
			this._collectionRef = collectionRef;
		}
		return runInInjectionContext(this.injector, () => this.sfs.watchByID(collectionRef, itemID).pipe(map((o) => ({
			space,
			...o
		}))));
	}
	queryItems(collectionRef, queryArgs) {
		return this.sfs.watchSnapshotsByFilter(collectionRef, queryArgs).pipe(map((querySnapshot) => {
			return this.mapQueryItem(querySnapshot);
		}));
	}
	mapQueryItem(querySnapshot) {
		return querySnapshot.docs.map((docSnapshot) => {
			const dto = docSnapshot.data();
			const { id } = docSnapshot;
			return {
				id,
				brief: dto,
				dbo: dto
			};
		});
	}
	deleteSpaceItem(endpoint, request) {
		return this.sneatApiService.delete(endpoint, void 0, request);
	}
	createSpaceItem(endpoint, spaceRef, request) {
		return this.sneatApiService.post(endpoint, request).pipe(map((response) => {
			if (!response) throw new Error("create team item response is empty");
			if (!response.id) throw new Error("create team item response have no ID");
			return {
				space: spaceRef,
				id: response.id,
				dbo: response.dbo,
				brief: {
					id: response.id,
					...response.dbo
				}
			};
		}));
	}
};
var GlobalSpaceItemService = class extends SpaceItemBaseService {
	collectionRef() {
		return runInInjectionContext(this.injector, () => collection(this.afs, this.collectionName));
	}
	watchGlobalItems(queryArgs) {
		const collectionRef = this.collectionRef();
		return this.queryItems(collectionRef, queryArgs);
	}
	watchGlobalSpaceItemsWithSpaceRef(space, queryArgs) {
		return this.watchGlobalSpaceItems(space.id, queryArgs).pipe(map((items) => items.map((item) => ({
			...item,
			space
		}))));
	}
	watchGlobalSpaceItems(spaceID, queryArgs) {
		queryArgs = {
			...queryArgs,
			filter: [...queryArgs?.filter || [], {
				field: "spaceIDs",
				operator: "==",
				value: spaceID
			}]
		};
		const collectionRef = this.collectionRef();
		return this.queryItems(collectionRef, queryArgs);
	}
};
var ModuleSpaceItemService = class extends SpaceItemBaseService {
	constructor(injector, moduleID, collectionName, afs, sneatApiService) {
		super(injector, collectionName, afs, sneatApiService);
		this.moduleID = moduleID;
		this.dto2brief = (id, dto) => ({
			id,
			...dto
		});
		this.spaceRef = (id) => doc(this.spacesCollection, id);
		if (!moduleID) throw new Error("moduleID is required");
		this.spacesCollection = collection(this.afs, "spaces");
	}
	collectionRef(spaceID) {
		if (!spaceID) throw new Error("spaceID is required");
		return runInInjectionContext(this.injector, () => collection(this.spacesCollection, spaceID, "ext", this.moduleID, this.collectionName));
	}
	watchModuleSpaceItem(space, itemID) {
		const collection = this.collectionRef(space.id);
		return this.sfs.watchByID(collection, itemID);
	}
	watchModuleSpaceItemsWithSpaceRef(space, queryArgs) {
		return this.watchModuleSpaceItems(space.id, queryArgs).pipe(map((items) => items.map((item) => ({
			...item,
			space
		}))));
	}
	watchModuleSpaceItems(spaceID, queryArgs) {
		return runInInjectionContext(this.injector, () => {
			const collectionRef = this.collectionRef(spaceID);
			return this.queryItems(collectionRef, queryArgs);
		});
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space-context.service.js
var SpaceContextService = class SpaceContextService {
	static {
		this.ɵfac = function SpaceContextService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceContextService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SpaceContextService,
			factory: SpaceContextService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceContextService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
function trackSpaceIdAndTypeFromRouteParameter(paramMap$) {
	return paramMap$.pipe(map((params) => {
		const id = params.get("spaceID"), type = params.get("spaceType");
		return id ? {
			id,
			type: type || void 0
		} : void 0;
	}), distinctUntilChanged((previous, current) => previous?.id === current?.id && previous?.type == current?.type));
}
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/services/space-module.service.js
var SpaceModuleService = class extends ModuleSpaceItemService {
	constructor(injector, moduleID, afs) {
		super(injector, moduleID, "ext", afs, void 0);
	}
	watchSpaceModuleRecord(spaceID) {
		return runInInjectionContext(this.injector, () => {
			const collectionRef = collection(this.spacesCollection, spaceID, "ext");
			return this.sfs.watchByID(collectionRef, this.moduleID).pipe();
		});
	}
	watchBriefs(spaceID, getBriefs) {
		return this.watchSpaceModuleRecord(spaceID).pipe(map((teamModule) => {
			const briefs = getBriefs(teamModule?.dbo || void 0);
			return briefs ? Object.keys(briefs).map((id) => ({
				id,
				brief: briefs[id]
			})) : [];
		}));
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/components/with-space-input.directive.js
var WithSpaceInput = class WithSpaceInput extends SneatBaseComponent {
	constructor() {
		super();
		this.spaceNavService = inject(SpaceNavService);
		this.$space = input.required(...ngDevMode ? [{ debugName: "$space" }] : []);
		this.$spaceID = computed(() => this.$space().id, ...ngDevMode ? [{ debugName: "$spaceID" }] : []);
		this.spaceIDChanged = new BehaviorSubject(void 0);
		this.spaceID$ = this.spaceIDChanged.asObservable().pipe(this.takeUntilDestroyed(), distinctUntilChanged());
		this.$spaceType = computed(() => this.$space().type, ...ngDevMode ? [{ debugName: "$spaceType" }] : []);
		this.$spaceRef = computed(() => ({
			id: this.$spaceID(),
			type: this.$spaceType()
		}), ...ngDevMode ? [{ debugName: "$spaceRef" }] : []);
		effect(() => {
			const spaceID = this.$spaceID();
			if (spaceID !== this.spaceIDChanged.value) this.onSpaceIdChanged(spaceID);
		});
	}
	onSpaceIdChanged(spaceID) {
		this.spaceIDChanged.next(spaceID);
	}
	static {
		this.ɵfac = function WithSpaceInput_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || WithSpaceInput)();
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: WithSpaceInput,
			inputs: { $space: [1, "$space"] },
			features: [ɵɵInheritDefinitionFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WithSpaceInput, [{ type: Directive }], () => [], { $space: [{
		type: Input,
		args: [{
			isSignal: true,
			alias: "$space",
			required: true
		}]
	}] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+space-services@0.24.0_f7b11126e583efddfeaada32dea0a236/node_modules/@sneat/space-services/esm2022/lib/guards/space-home-redirect.guard.js
/**
* Builds a route guard that sends a signed-in user from a space-less "home"
* route straight to a space-scoped page — so apps never have to show a
* spaces-list just to get the user into their space.
*
*   1. If a space is already active (remembered in local storage) -> that
*      space's `<page>`: /space/{type}/{id}/<page>.
*   2. Otherwise wait for the signed-in user's record and redirect to their
*      FAMILY space's `<page>`: /space/family/{id}/<page>.
*   3. If the user has no family space (e.g. brand-new, no spaces yet) -> allow
*      the guarded route to render its fallback (typically a spaces list, where
*      they can create/pick a space).
*
* Runs AFTER an auth guard, so the user is already authenticated here.
*
* Generalises the per-app "redirect home to my space" guard: each extension app
* passes the trailing segment of its own main page (e.g. assetus -> `'assets'`,
* requoter -> `'requoter'`).
*
* @param page bare space-scoped segment to land on (no leading slash), appended
*   after the resolved space path.
*/
function spaceHomeRedirectGuard(page) {
	return async () => {
		const router = inject(Router);
		const userService = inject(SneatUserService);
		const activePath = currentSpacePath();
		if (activePath) return router.parseUrl(`${activePath}/${page}`);
		const spaces = (await firstValueFrom(userService.userState.pipe(filter((s) => s.status !== "authenticating" && s.record !== void 0)))).record?.spaces ?? {};
		const family = Object.entries(spaces).find(([, brief]) => brief.type === SpaceTypeFamily);
		if (family) return router.parseUrl(`/space/${SpaceTypeFamily}/${family[0]}/${page}`);
		return true;
	};
}
//#endregion
export { trackSpaceIdAndTypeFromRouteParameter as a, SpaceNavService as c, spaceContextFromBrief as d, zipMapBriefsWithIDs as f, SpaceContextService as i, SpaceServiceModule as l, WithSpaceInput as n, GlobalSpaceItemService as o, SpaceModuleService as r, ModuleSpaceItemService as s, spaceHomeRedirectGuard as t, SpaceService as u };
