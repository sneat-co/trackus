import { T as DOCUMENT, U as InjectionToken, lt as RuntimeError, oa as ɵɵdefineInjectable, ua as ɵɵinject, v as ANIMATION_MODULE_TYPE, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Ba as ɵɵdefineDirective, Gn as RendererFactory2, No as ɵɵlistener, Oi as setClassMetadata, Ua as ɵɵdefineService, Zn as Service, bn as Inject, fn as ElementRef, hn as HostListener, pr as ViewEncapsulation, un as Directive, xn as Injectable } from "./core-IEeiALod.js";
import { Zn as BehaviorSubject } from "./esm5-qvI8PXzX.js";
import { Nt as Location } from "./common-BP9C8LX3.js";
import { G as NavigationEnd, st as Router } from "./router-C2cUJRl8.js";
import { dn as NavController } from "./ionic-angular-standalone-It7wO93k.js";
import { c as sequence, d as transition, f as trigger, i as animate, u as style } from "./_private_export-chunk-BeT1MV7C.js";
//#region node_modules/.pnpm/@angular+animations@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_rxjs@7.8.2_zone.js@0.16.2_/node_modules/@angular/animations/fesm2022/animations.mjs
/**
* @license Angular v22.1.0
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var AnimationBuilder = class AnimationBuilder {
	static ɵfac = function AnimationBuilder_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AnimationBuilder)();
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineService({
		token: AnimationBuilder,
		factory: () => (() => inject(BrowserAnimationBuilder))()
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnimationBuilder, [{
		type: Service,
		args: [{ factory: () => inject(BrowserAnimationBuilder) }]
	}], null, null);
})();
var AnimationFactory = class {};
var BrowserAnimationBuilder = class BrowserAnimationBuilder extends AnimationBuilder {
	animationModuleType = inject(ANIMATION_MODULE_TYPE, { optional: true });
	_nextAnimationId = 0;
	_renderer;
	constructor(rootRenderer, doc) {
		super();
		const typeData = {
			id: "0",
			encapsulation: ViewEncapsulation.None,
			styles: [],
			data: { animation: [] }
		};
		this._renderer = rootRenderer.createRenderer(doc.body, typeData);
		if (this.animationModuleType === null && !isAnimationRenderer(this._renderer)) throw new RuntimeError(3600, (typeof ngDevMode === "undefined" || ngDevMode) && "Angular detected that the `AnimationBuilder` was injected, but animation support was not enabled. Please make sure that you enable animations in your application by calling `provideAnimations()` or `provideAnimationsAsync()` function.");
	}
	build(animation) {
		const id = this._nextAnimationId;
		this._nextAnimationId++;
		const entry = Array.isArray(animation) ? sequence(animation) : animation;
		issueAnimationCommand(this._renderer, null, id, "register", [entry]);
		return new BrowserAnimationFactory(id, this._renderer);
	}
	static ɵfac = function BrowserAnimationBuilder_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || BrowserAnimationBuilder)(ɵɵinject(RendererFactory2), ɵɵinject(DOCUMENT));
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: BrowserAnimationBuilder,
		factory: BrowserAnimationBuilder.ɵfac,
		providedIn: "root"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BrowserAnimationBuilder, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [{ type: RendererFactory2 }, {
		type: Document,
		decorators: [{
			type: Inject,
			args: [DOCUMENT]
		}]
	}], null);
})();
var BrowserAnimationFactory = class extends AnimationFactory {
	_id;
	_renderer;
	constructor(_id, _renderer) {
		super();
		this._id = _id;
		this._renderer = _renderer;
	}
	create(element, options) {
		return new RendererAnimationPlayer(this._id, element, options || {}, this._renderer);
	}
};
var RendererAnimationPlayer = class {
	id;
	element;
	_renderer;
	parentPlayer = null;
	_started = false;
	constructor(id, element, options, _renderer) {
		this.id = id;
		this.element = element;
		this._renderer = _renderer;
		this._command("create", options);
	}
	_listen(eventName, callback) {
		return this._renderer.listen(this.element, `@@${this.id}:${eventName}`, callback);
	}
	_command(command, ...args) {
		issueAnimationCommand(this._renderer, this.element, this.id, command, args);
	}
	onDone(fn) {
		this._listen("done", fn);
	}
	onStart(fn) {
		this._listen("start", fn);
	}
	onDestroy(fn) {
		this._listen("destroy", fn);
	}
	init() {
		this._command("init");
	}
	hasStarted() {
		return this._started;
	}
	play() {
		this._command("play");
		this._started = true;
	}
	pause() {
		this._command("pause");
	}
	restart() {
		this._command("restart");
	}
	finish() {
		this._command("finish");
	}
	destroy() {
		this._command("destroy");
	}
	reset() {
		this._command("reset");
		this._started = false;
	}
	setPosition(p) {
		this._command("setPosition", p);
	}
	getPosition() {
		return unwrapAnimationRenderer(this._renderer)?.engine?.players[this.id]?.getPosition() ?? 0;
	}
	totalTime = 0;
};
function issueAnimationCommand(renderer, element, id, command, args) {
	renderer.setProperty(element, `@@${id}:${command}`, args);
}
function unwrapAnimationRenderer(renderer) {
	const type = renderer.ɵtype;
	if (type === 0) return renderer;
	else if (type === 1) return renderer.animationRenderer;
	return null;
}
function isAnimationRenderer(renderer) {
	const type = renderer.ɵtype;
	return type === 0 || type === 1;
}
var listItemAnimations = trigger("listItem", [transition("* => void", [animate("0.2s ease-in-out", style({
	height: 0,
	opacity: 0
}))]), transition("void => added", [style({
	height: 0,
	opacity: 0
}), animate("0.5s ease-in", style({
	height: "*",
	opacity: 1
}))])]);
var listAddRemoveAnimation = [trigger("addRemove", [transition(":leave", [animate("0.2s  ease-in-out", style({ height: 0 }))])])];
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/animations/form-animations.js
var formNexInAnimation = trigger("formNextIn", [transition(":enter", [style({ opacity: 0 }), animate("250ms", style({ opacity: 1 }))])]);
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/app.service.js
var APP_INFO = new InjectionToken("app_info");
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/nav/routing-state.js
var RoutingState = class RoutingState {
	constructor() {
		this.history = [];
		inject(Router).events.subscribe({ next: (event) => {
			if (event instanceof NavigationEnd) {
				this.history = [...this.history, event.urlAfterRedirects];
				if (this.history.length > 2) this.history.slice(this.history.length - 2, this.history.length);
			}
		} });
	}
	hasHistory() {
		return this.history.length > 1;
	}
	static {
		this.ɵfac = function RoutingState_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || RoutingState)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: RoutingState,
			factory: RoutingState.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoutingState, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/store.js
var STORE_ID_FIRESTORE = "firestore";
var STORE_TYPE_FIRESTORE = "firestore";
var STORE_TYPE_GITHUB = "github";
var STORE_ID_GITHUB_COM = "github.com";
var GITLAB_REPO_PREFIX = "gitlab.";
function storeCanProvideListOfProjects(storeId) {
	return !(storeId === "firestore" || storeId === "github.com");
}
function storeRefToId(ref) {
	switch (ref.type) {
		case "firestore":
		case "github": return ref.url || ref.type;
		case "gitlab":
		case "agent":
			if (ref.url) return ref.url;
			throw new Error("store with type \"agent\" must have URL");
		default: return ``;
	}
}
function parseStoreRef(storeId) {
	if (!storeId) throw new Error("storeId is a required parameter");
	switch (storeId) {
		case "firestore":
		case "github": return { type: storeId };
		case "github.com": return { type: "github" };
		default:
			if (storeId.startsWith("http-") || storeId.startsWith("https-")) return {
				type: "agent",
				url: storeId.replace("-", "://")
			};
			throw new Error("unsupported format of store id:" + storeId);
	}
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/services/top-menu.service.js
var TopMenuService = class TopMenuService {
	constructor() {
		this.$isTopMenuVisible = new BehaviorSubject(false);
		this.$isTopMenuHidden = new BehaviorSubject(true);
		this.isTopMenuVisible = this.$isTopMenuVisible.asObservable();
		this.isTopMenuHidden = this.$isTopMenuHidden.asObservable();
		this.visibilityChanged = (event) => {
			const visible = !!event.detail["visible"];
			this.$isTopMenuVisible.next(visible);
			this.$isTopMenuHidden.next(!visible);
		};
	}
	static {
		this.ɵfac = function TopMenuService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TopMenuService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TopMenuService,
			factory: TopMenuService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopMenuService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/services/ng-module-preloader.service.js
var NgModulePreloaderService = class NgModulePreloaderService {
	constructor() {
		this.preloaded = [];
		this.configs = {};
		this.warned = false;
	}
	addPreloadConfigs(...configs) {
		configs.forEach((config) => {
			this.configs[config.id] = {
				path: config.path,
				type: config.type
			};
		});
	}
	markAsPreloaded(path) {
		this.preloaded.push(path);
	}
	preload(paths, ms = 1e3) {
		if (!this.warned) {
			this.warned = true;
			console.warn(`Preloading is disabled until migrated to Ivy (delay=${ms}ms)`);
		}
	}
	static {
		this.ɵfac = function NgModulePreloaderService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || NgModulePreloaderService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: NgModulePreloaderService,
			factory: NgModulePreloaderService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgModulePreloaderService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/services/sneat-nav.service.js
var SneatNavService = class SneatNavService {
	constructor() {
		this.router = inject(Router);
		this.location = inject(Location);
		this.navController = inject(NavController);
		this.router.events.subscribe((event) => {
			if (event instanceof NavigationEnd) this.previous = event;
		});
	}
	goBack(url, extras) {
		if (this.previous) this.navController.pop().then((isPopped) => {
			if (!isPopped) this.location.back();
		});
		else this.router.navigateByUrl(url, extras).catch((err) => console.error("SneatNavService.goBack() - failed to navigate", err));
	}
	static {
		this.ɵfac = function SneatNavService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatNavService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatNavService,
			factory: SneatNavService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatNavService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/exclude-undefined.js
function excludeUndefined(o) {
	if (!o) return o;
	return Object.keys(o).reduce((r, k) => {
		const v = o[k];
		if (v !== void 0) r[k] = v;
		return r;
	}, {});
}
function excludeEmpty(o) {
	if (!o) return o;
	return Object.keys(o).reduce((r, k) => {
		const v = o[k];
		if (v !== void 0 && v !== "") r[k] = v;
		return r;
	}, {});
}
function undefinedIfEmpty(o) {
	if (!o) return o;
	return Object.keys(o).length === 0 ? void 0 : o;
}
function excludeZeroValues(o) {
	if (!o) return o;
	return Object.keys(o).reduce((r, k) => {
		const v = o[k];
		if (v !== void 0 && v !== 0) r[k] = v;
		return r;
	}, {});
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/logging.js
var LOGGER_FACTORY = new InjectionToken("loggerFactory");
var loggerFactory = { getLogger(name) {
	if (!name) throw new Error("Logger name is required");
	return {
		debug: console.log,
		info: console.log,
		error: console.error,
		warn: console.warn
	};
} };
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/utils/datetimes.js
function isoStringsToDate(date, time) {
	const [year, month, day] = date ? date.split("T")[0].split("-") : [
		0,
		0,
		0
	];
	if (time) {
		if (time.includes("T")) time = time.split("T")[1];
	} else time = "00:00";
	const [hour, minute] = time.split(":");
	return new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute));
}
function isValidaTimeString(v) {
	return !!v?.match(/^\d{2}:\d{2}$/);
}
function isValidDateString(v) {
	return !!v?.match(/^\d{4}-\d{2}-\d{2}$/);
}
function dateToIso(d) {
	d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
	return d.toISOString().split("T")[0];
}
function localDateToIso(d) {
	const month = `${d.getMonth() + 1}`;
	const day = `${d.getDate()}`;
	return `${d.getFullYear()}-${month.length === 1 ? `0${month}` : month}-${day.length === 1 ? `0${day}` : day}`;
}
function getWeekStartDate(d, day) {
	d = new Date(d.getFullYear(), d.getMonth(), d.getDate());
	const dateDay = d.getDay();
	const diff = d.getDate() - day + (dateDay === 0 ? -6 : 1 - dateDay);
	return new Date(d.setDate(diff));
}
function getWeekID(d) {
	d = getWeekStartDate(d, 1);
	return (d.getFullYear() * 100 + (1 + d.getMonth())) * 100 + d.getDate();
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/eq.js
var eq = (x, y) => !x && !y || x === y;
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/types/gender.js
var GenderUndisclosed = "undisclosed";
var GenderUnknown = "unknown";
var GenderMale = "male";
var GenderFemale = "female";
var GenderOther = "other";
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/sneat-extensions.js
var assetsExtension = {
	id: "assets",
	title: "Assets",
	emoji: "🏡"
};
var documentsExtension = {
	id: "documents",
	title: "Documents",
	emoji: "📄"
};
var sizesExtension = {
	id: "sizes",
	title: "Sizes",
	emoji: "📏"
};
var calendariusExtension = {
	id: "calendarius",
	title: "Calendar",
	emoji: "🗓️"
};
var defaultFamilyExtension = [
	assetsExtension,
	calendariusExtension,
	documentsExtension,
	sizesExtension
];
var defaultFamilyMemberExtensions = [
	assetsExtension,
	calendariusExtension,
	documentsExtension,
	sizesExtension
];
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/team-type.js
var SpaceTypeFamily = "family";
var SpaceTypePersonal = "personal";
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/location-href.js
function setHrefQueryParam(param, value, href = location.href) {
	const url = new URL(href);
	url.searchParams.set(param, value);
	return url.href;
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/reserved-public-path.js
/**
* Locale codes whose `/{locale}/*` subtree is reserved for landing/content
* pages. Two-letter ISO-639-1 codes.
*
* This is an explicit ALLOW-LIST, not an "any two-letter segment" rule, and
* that distinction is load-bearing: `/my` (the personal-dashboard section) is
* also two letters. Matching "any two letters" would swallow `/my/assets` as if
* `my` were a locale. With an allow-list, unknown two-letter segments fall
* through to the application (fail-closed): `/my/assets` → app, `/en/about` →
* landing.
*/
var DEFAULT_RESERVED_LOCALES = ["en"];
/**
* Returns `true` when `pathname` belongs to the public landing/content surface
* rather than the root-mounted Angular application.
*
* Reserved:
* - `/` — root landing page
* - `/{locale}` and `/{locale}/*` — localized content/marketing/legal/docs/SEO
*   (locale ∈ the allow-list; see {@link ReservedPublicPathOptions.locales})
* - `/static` and `/static/*` — shared static files
* - `/.well-known` and `/.well-known/*` — well-known files
* - `/robots.txt`
* - `/sitemap.xml`, `/sitemap-*.xml`, `/sitemap-index.xml`
* - `/favicon.ico`, `/favicon.svg`
* - `/manifest.webmanifest`
*
* Everything else (e.g. `/`, `/space/...`, `/my/assets`, `/event/abc`,
* `/u/alex`) is an application route.
*
* Query strings and fragments are ignored — pass a bare pathname (a full URL is
* tolerated and reduced to its pathname).
*/
function isReservedPublicPath(pathname, options) {
	const locales = options?.locales ?? DEFAULT_RESERVED_LOCALES;
	let p = pathname || "/";
	if (/^[a-z]+:\/\//i.test(p)) try {
		p = new URL(p).pathname;
	} catch {}
	else {
		const cut = p.search(/[?#]/);
		if (cut >= 0) p = p.slice(0, cut);
	}
	if (!p.startsWith("/")) p = "/" + p;
	if (p.length > 1 && p.endsWith("/")) p = p.replace(/\/+$/, "") || "/";
	if (p === "/") return true;
	const firstSegment = p.split("/")[1];
	if (locales.includes(firstSegment)) return true;
	if (p === "/static" || p.startsWith("/static/")) return true;
	if (p === "/.well-known" || p.startsWith("/.well-known/")) return true;
	if (p === "/robots.txt") return true;
	if (/^\/sitemap[-\w]*\.xml$/.test(p)) return true;
	if (p === "/favicon.ico" || p === "/favicon.svg") return true;
	if (p === "/manifest.webmanifest") return true;
	return false;
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/interfaces.js
function equalSpaceRefs(v1, v2) {
	if (v1 === v2) return true;
	return v1?.id === v2?.id && v1?.type === v2?.type;
}
var emptySpaceRef = { id: "" };
function spaceItemBriefWithSpaceRefFromBrief(space, id, brief) {
	return {
		id,
		brief,
		space
	};
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/current-space-storage.js
var CURRENT_SPACE_STORAGE_KEY = "sneat.currentSpace";
/** Persists the user's current space so it can be restored after login. */
function writeCurrentSpace(space) {
	if (!space.id || !space.type) return;
	try {
		localStorage.setItem(CURRENT_SPACE_STORAGE_KEY, JSON.stringify({
			id: space.id,
			type: space.type
		}));
	} catch {}
}
/** Clears the persisted current space (e.g. when the user leaves all spaces). */
function clearCurrentSpace() {
	try {
		localStorage.removeItem(CURRENT_SPACE_STORAGE_KEY);
	} catch {}
}
/** Reads the persisted current space, or undefined when none/invalid. */
function readCurrentSpace() {
	try {
		const value = localStorage.getItem(CURRENT_SPACE_STORAGE_KEY);
		if (!value) return;
		const parsed = JSON.parse(value);
		return parsed.id && parsed.type ? {
			id: parsed.id,
			type: parsed.type
		} : void 0;
	} catch {
		return;
	}
}
/** Router path for the persisted current space, or undefined when none. */
function currentSpacePath() {
	const space = readCurrentSpace();
	return space ? `/space/${space.type}/${space.id}` : void 0;
}
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/directives/sneat-select-all-on-focus.directive.js
var SneatSelectAllOnFocusDirective = class SneatSelectAllOnFocusDirective {
	constructor() {
		this.el = inject(ElementRef);
	}
	selectAll(_target) {
		const nativeElement = this.el.nativeElement;
		const input = nativeElement instanceof HTMLInputElement || nativeElement instanceof HTMLTextAreaElement ? nativeElement : nativeElement.querySelector("input") || nativeElement.querySelector("textarea");
		if (input) {
			if ("setSelectionRange" in input) try {
				input.setSelectionRange(0, input.value.length);
				return;
			} catch {
				console.warn("Element does not support setSelectionRange");
			}
			if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.select();
		}
	}
	static {
		this.ɵfac = function SneatSelectAllOnFocusDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatSelectAllOnFocusDirective)();
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: SneatSelectAllOnFocusDirective,
			selectors: [[
				"",
				"sneatSelectAllOnFocus",
				""
			]],
			hostBindings: function SneatSelectAllOnFocusDirective_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("focus", function SneatSelectAllOnFocusDirective_focus_HostBindingHandler($event) {
					return ctx.selectAll($event.target);
				});
			}
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatSelectAllOnFocusDirective, [{
		type: Directive,
		args: [{ selector: "[sneatSelectAllOnFocus]" }]
	}], null, { selectAll: [{
		type: HostListener,
		args: ["focus", ["$event.target"]]
	}] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/environment-config.js
var FirebaseConfigToken = new InjectionToken("firebaseConfig");
var EnvConfigToken = new InjectionToken("envConfig");
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/logging/interfaces.js
var ErrorLogger = new InjectionToken("IErrorLogger");
//#endregion
//#region node_modules/.pnpm/@sneat+core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_5401f09ada784a5b98a27c49cab053cb/node_modules/@sneat/core/esm2022/lib/analytics.interface.js
var AnalyticsService = new InjectionToken("IAnalyticsService");
//#endregion
export { listAddRemoveAnimation as $, isValidaTimeString as A, NgModulePreloaderService as B, GenderUndisclosed as C, getWeekID as D, dateToIso as E, excludeEmpty as F, STORE_TYPE_FIRESTORE as G, GITLAB_REPO_PREFIX as H, excludeUndefined as I, storeCanProvideListOfProjects as J, STORE_TYPE_GITHUB as K, excludeZeroValues as L, localDateToIso as M, LOGGER_FACTORY as N, getWeekStartDate as O, loggerFactory as P, formNexInAnimation as Q, undefinedIfEmpty as R, GenderOther as S, eq as T, STORE_ID_FIRESTORE as U, TopMenuService as V, STORE_ID_GITHUB_COM as W, RoutingState as X, storeRefToId as Y, APP_INFO as Z, SpaceTypePersonal as _, SneatSelectAllOnFocusDirective as a, GenderFemale as b, readCurrentSpace as c, equalSpaceRefs as d, listItemAnimations as et, spaceItemBriefWithSpaceRefFromBrief as f, SpaceTypeFamily as g, setHrefQueryParam as h, FirebaseConfigToken as i, isoStringsToDate as j, isValidDateString as k, writeCurrentSpace as l, isReservedPublicPath as m, ErrorLogger as n, clearCurrentSpace as o, DEFAULT_RESERVED_LOCALES as p, parseStoreRef as q, EnvConfigToken as r, currentSpacePath as s, AnalyticsService as t, emptySpaceRef as u, defaultFamilyExtension as v, GenderUnknown as w, GenderMale as x, defaultFamilyMemberExtensions as y, SneatNavService as z };
