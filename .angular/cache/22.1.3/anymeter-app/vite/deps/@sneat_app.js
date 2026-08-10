import { F as ErrorHandler, S as ChangeDetectionScheduler, T as DOCUMENT$1, U as InjectionToken, W as Injector, et as NgZone, ii as makeEnvironmentProviders, lt as RuntimeError, oa as ɵɵdefineInjectable, pt as VERSION, rt as PLATFORM_ID, sa as ɵɵdefineInjector, ua as ɵɵinject, v as ANIMATION_MODULE_TYPE, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Ba as ɵɵdefineDirective, Gn as RendererFactory2, Mo as ɵɵinvalidFactory, Nn as NgModule, Oi as setClassMetadata, Rn as Optional, Sn as Input, Va as ɵɵdefineNgModule, Wa as ɵɵdirectiveInject, bn as Inject, di as performanceMarkFeature, fi as provideAppInitializer, fn as ElementRef, fo as ɵɵgetInheritedFactory, un as Directive, xn as Injectable } from "./core-IEeiALod.js";
import { An as throwError, Lt as catchError, Mn as from, U as pairwise, Xt as filter, _t as distinct, b as switchMap, gt as distinctUntilChanged, jn as of, jt as concatMap, m as tap, mn as mergeMap, nt as groupBy, rn as timer, ur as Subscription, vn as map, x as startWith } from "./esm5-qvI8PXzX.js";
import { u as isPlatformBrowser } from "./common-BP9C8LX3.js";
import { A as registerVersion, C as ɵzoneWrap, D as _registerComponent, F as FirebaseError, H as getModularInstance, I as areCookiesEnabled, K as isIndexedDBAvailable, L as calculateBackoffMillis, M as Logger, N as Component, P as ErrorFactory, S as ɵgetDefaultInstanceOf, T as _getProvider, W as isBrowserExtension, Z as validateIndexedDBOpenable, _ as initializeApp, b as ɵAngularFireSchedulers, c as provideAuth, g as FirebaseApps, h as FirebaseApp, i as connectAuthEmulator, k as getApp, o as initializeAuth, p as indexedDBLocalPersistence, r as authState, t as Auth, v as provideFirebaseApp, x as ɵgetAllInstancesOf, y as VERSION$1, z as deepEqual } from "./angular-fire-auth-CoU2KF9c.js";
import { t as openDB } from "./build-kveI5eh7.js";
import { C as HttpResponse, D as BrowserModule, P as DomRendererFactory2, b as HttpErrorResponse, s as Title, w as provideHttpClient } from "./platform-browser-BYdF9Pnk.js";
import { Dt as ɵEmptyOutletComponent, G as NavigationEnd, K as NavigationError, M as ActivationEnd, U as NavigationCancel, Y as NavigationStart, mt as TitleStrategy, nt as ResolveEnd, ot as RouteReuseStrategy, st as Router } from "./router-C2cUJRl8.js";
import { U as getFirestore, _ as connectFirestoreEmulator, tt as provideFirestore } from "./angular-fire-firestore-DCR0asCo.js";
import { Xt as ToastController, Zt as provideIonicAngular, ln as IonicRouteStrategy, mn as Platform } from "./ionic-angular-standalone-It7wO93k.js";
import { N as LOGGER_FACTORY, P as loggerFactory, V as TopMenuService, Z as APP_INFO, n as ErrorLogger, o as clearCurrentSpace, r as EnvConfigToken, t as AnalyticsService$1 } from "./sneat-core-BJS6YnLH.js";
import { DefaultSneatAppApiBaseUrl, SneatApiBaseUrl } from "./@sneat_api.js";
import { J as CapacitorHttp, q as Capacitor, v as getAuth, y as getRedirectResult } from "./index.esm-Ct_48lif.js";
import { h as RANDOM_ID_OPTIONS, p as SneatAuthStateService, r as TelegramAuthService } from "./sneat-auth-core-CdGyliH7.js";
import { a as NoopAnimationDriver, i as AnimationStyleNormalizer, n as AnimationEngine, o as WebAnimationsDriver, r as AnimationRendererFactory, s as WebAnimationsStyleNormalizer, t as AnimationDriver } from "./browser-Bn8d9Al6.js";
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/environments/environment.base.js
var useNgrok = window.location.hostname.includes(".ngrok.");
var useSSL = useNgrok || window.location.hostname == "local-app.sneat.ws";
var nonSecureEmulatorHost = "127.0.0.1";
var firebaseEmulatorConfig = {
	authPort: useSSL ? 443 : 9099,
	authHost: useNgrok ? window.location.hostname : useSSL ? "local-fb-auth.sneat.ws" : nonSecureEmulatorHost,
	firestorePort: useSSL ? 443 : 8080,
	firestoreHost: useNgrok ? window.location.hostname : useSSL ? "local-firestore.sneat.ws" : nonSecureEmulatorHost
};
var notNeededForEmulator = "not-needed-for-emulator";
var emulatorEnvironmentConfig = {
	production: false,
	useNgrok,
	agents: {},
	firebaseConfig: {
		emulator: firebaseEmulatorConfig,
		apiKey: notNeededForEmulator,
		authDomain: "sneat.app",
		projectId: "local-sneat-app",
		appId: notNeededForEmulator,
		measurementId: "G-PROVIDE_IF_NEEDED"
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/route-title.js
function getRouteTitle(snapshot) {
	let route = snapshot.root;
	while (route.firstChild) route = route.firstChild;
	let title = route.data["title"];
	if (title) {
		const spaceType = route.paramMap.get("spaceType");
		if (spaceType) title = `${capitalizeFirstLetter(spaceType)} ${title}`;
	}
	return title;
}
function capitalizeFirstLetter(text) {
	return text.charAt(0).toUpperCase() + text.slice(1);
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/base-app.component.js
var BaseAppComponent = class {
	constructor() {
		this.telegramAuthService = inject(TelegramAuthService);
		this.router = inject(Router);
		this.analyticsService = inject(AnalyticsService$1);
		this.authStateService = inject(SneatAuthStateService);
		this.topMenuService = inject(TopMenuService);
		this.telegramAuthService.authenticateIfTelegramWebApp();
		getRedirectResult(this.authStateService.fbAuth).catch((err) => console.error("getRedirectResult failed", err));
		this.authStateService.authState.subscribe((s) => {
			this.authStatus = s.status;
		});
		this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
			const title = getRouteTitle(this.router.routerState.snapshot);
			this.analyticsService.logEvent("$pageview", {
				page_path: event.urlAfterRedirects,
				title
			});
			this.forgetCurrentSpaceIfLeftSpaces(event.urlAfterRedirects);
		});
	}
	forgetCurrentSpaceIfLeftSpaces(url) {
		if (this.authStatus !== "authenticated") return;
		if (url.startsWith("/space/") || url.startsWith("/login") || url.startsWith("/signed-out")) return;
		clearCurrentSpace();
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/sneat-base-app.js
var SneatBaseAppComponent = class {
	constructor(topMenuService) {
		this.visibilityChanged = topMenuService.visibilityChanged;
	}
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/debug-build.js
var DEBUG_BUILD$3 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/worldwide.js
var GLOBAL_OBJ = globalThis;
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/version.js
var SDK_VERSION = "10.60.0";
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/carrier.js
function getMainCarrier() {
	getSentryCarrier(GLOBAL_OBJ);
	return GLOBAL_OBJ;
}
function getSentryCarrier(carrier) {
	const __SENTRY__ = carrier.__SENTRY__ = carrier.__SENTRY__ || {};
	__SENTRY__.version = __SENTRY__.version || "10.60.0";
	return __SENTRY__[SDK_VERSION] = __SENTRY__["10.60.0"] || {};
}
function getGlobalSingleton(name, creator, obj = GLOBAL_OBJ) {
	const __SENTRY__ = obj.__SENTRY__ = obj.__SENTRY__ || {};
	const carrier = __SENTRY__[SDK_VERSION] = __SENTRY__["10.60.0"] || {};
	return carrier[name] || (carrier[name] = creator());
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/debug-logger.js
var CONSOLE_LEVELS$1 = [
	"debug",
	"info",
	"warn",
	"error",
	"log",
	"assert",
	"trace"
];
var PREFIX$1 = "Sentry Logger ";
var originalConsoleMethods = {};
function consoleSandbox(callback) {
	if (!("console" in GLOBAL_OBJ)) return callback();
	const console = GLOBAL_OBJ.console;
	const wrappedFuncs = {};
	const wrappedLevels = Object.keys(originalConsoleMethods);
	wrappedLevels.forEach((level) => {
		const originalConsoleMethod = originalConsoleMethods[level];
		wrappedFuncs[level] = console[level];
		console[level] = originalConsoleMethod;
	});
	try {
		return callback();
	} finally {
		wrappedLevels.forEach((level) => {
			console[level] = wrappedFuncs[level];
		});
	}
}
function enable() {
	_getLoggerSettings().enabled = true;
}
function disable() {
	_getLoggerSettings().enabled = false;
}
function isEnabled() {
	return _getLoggerSettings().enabled;
}
function log(...args) {
	_maybeLog("log", ...args);
}
function warn(...args) {
	_maybeLog("warn", ...args);
}
function error(...args) {
	_maybeLog("error", ...args);
}
function _maybeLog(level, ...args) {
	if (!DEBUG_BUILD$3) return;
	if (isEnabled()) consoleSandbox(() => {
		GLOBAL_OBJ.console[level](`${PREFIX$1}[${level}]:`, ...args);
	});
}
function _getLoggerSettings() {
	if (!DEBUG_BUILD$3) return { enabled: false };
	return getGlobalSingleton("loggerSettings", () => ({ enabled: false }));
}
var debug$1 = {
	/** Enable logging. */
	enable,
	/** Disable logging. */
	disable,
	/** Check if logging is enabled. */
	isEnabled,
	/** Log a message. */
	log,
	/** Log a warning. */
	warn,
	/** Log an error. */
	error
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/stacktrace.js
var STACKTRACE_FRAME_LIMIT = 50;
var WEBPACK_ERROR_REGEXP = /\(error: (.*)\)/;
var STRIP_FRAME_REGEXP = /captureMessage|captureException/;
function createStackParser(...parsers) {
	const sortedParsers = parsers.sort((a, b) => a[0] - b[0]).map((p) => p[1]);
	return (stack, skipFirstLines = 0, framesToPop = 0) => {
		const frames = [];
		const lines = stack.split("\n");
		for (let i = skipFirstLines; i < lines.length; i++) {
			let line = lines[i];
			if (line.length > 1024) line = line.slice(0, 1024);
			const cleanedLine = WEBPACK_ERROR_REGEXP.test(line) ? line.replace(WEBPACK_ERROR_REGEXP, "$1") : line;
			if (cleanedLine.includes("Error: ")) continue;
			for (const parser of sortedParsers) {
				const frame = parser(cleanedLine);
				if (frame) {
					frames.push(frame);
					break;
				}
			}
			if (frames.length >= STACKTRACE_FRAME_LIMIT + framesToPop) break;
		}
		return stripSentryFramesAndReverse(frames.slice(framesToPop));
	};
}
function stackParserFromStackParserOptions(stackParser) {
	if (Array.isArray(stackParser)) return createStackParser(...stackParser);
	return stackParser;
}
function stripSentryFramesAndReverse(stack) {
	if (!stack.length) return [];
	const localStack = Array.from(stack);
	if (/sentryWrapped/.test(getLastStackFrame(localStack).function || "")) localStack.pop();
	localStack.reverse();
	if (STRIP_FRAME_REGEXP.test(getLastStackFrame(localStack).function || "")) {
		localStack.pop();
		if (STRIP_FRAME_REGEXP.test(getLastStackFrame(localStack).function || "")) localStack.pop();
	}
	return localStack.slice(0, STACKTRACE_FRAME_LIMIT).map((frame) => ({
		...frame,
		filename: frame.filename || getLastStackFrame(localStack).filename,
		function: frame.function || "?"
	}));
}
function getLastStackFrame(arr) {
	return arr[arr.length - 1] || {};
}
var defaultFunctionName = "<anonymous>";
function getFunctionName(fn) {
	try {
		if (!fn || typeof fn !== "function") return defaultFunctionName;
		return fn.name || defaultFunctionName;
	} catch {
		return defaultFunctionName;
	}
}
function getFramesFromEvent(event) {
	const exception = event.exception;
	if (exception) {
		const frames = [];
		try {
			exception.values.forEach((value) => {
				if (value.stacktrace.frames) frames.push(...value.stacktrace.frames);
			});
			return frames;
		} catch {
			return;
		}
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/instrument/handlers.js
var handlers = {};
var instrumented = {};
function addHandler(type, handler) {
	handlers[type] = handlers[type] || [];
	handlers[type].push(handler);
	return () => {
		const typeHandlers = handlers[type];
		if (typeHandlers) {
			const index = typeHandlers.indexOf(handler);
			if (index !== -1) typeHandlers.splice(index, 1);
		}
	};
}
function maybeInstrument(type, instrumentFn) {
	if (!instrumented[type]) {
		instrumented[type] = true;
		try {
			instrumentFn();
		} catch (e) {
			DEBUG_BUILD$3 && debug$1.error(`Error while instrumenting ${type}`, e);
		}
	}
}
function triggerHandlers(type, data) {
	const typeHandlers = type && handlers[type];
	if (!typeHandlers) return;
	for (const handler of typeHandlers) try {
		handler(data);
	} catch (e) {
		DEBUG_BUILD$3 && debug$1.error(`Error while triggering instrumentation handler.
Type: ${type}
Name: ${getFunctionName(handler)}
Error:`, e);
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/instrument/globalError.js
var _oldOnErrorHandler = null;
function addGlobalErrorInstrumentationHandler(handler) {
	const type = "error";
	addHandler(type, handler);
	maybeInstrument(type, instrumentError);
}
function instrumentError() {
	_oldOnErrorHandler = GLOBAL_OBJ.onerror;
	GLOBAL_OBJ.onerror = function(msg, url, line, column, error) {
		triggerHandlers("error", {
			column,
			error,
			line,
			msg,
			url
		});
		if (_oldOnErrorHandler) return _oldOnErrorHandler.apply(this, arguments);
		return false;
	};
	GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = true;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/instrument/globalUnhandledRejection.js
var _oldOnUnhandledRejectionHandler = null;
function addGlobalUnhandledRejectionInstrumentationHandler(handler) {
	const type = "unhandledrejection";
	addHandler(type, handler);
	maybeInstrument(type, instrumentUnhandledRejection);
}
function instrumentUnhandledRejection() {
	_oldOnUnhandledRejectionHandler = GLOBAL_OBJ.onunhandledrejection;
	GLOBAL_OBJ.onunhandledrejection = function(e) {
		triggerHandlers("unhandledrejection", e);
		if (_oldOnUnhandledRejectionHandler) return _oldOnUnhandledRejectionHandler.apply(this, arguments);
		return true;
	};
	GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = true;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/is.js
var objectToString = Object.prototype.toString;
function isError(wat) {
	switch (objectToString.call(wat)) {
		case "[object Error]":
		case "[object Exception]":
		case "[object DOMException]":
		case "[object WebAssembly.Exception]": return true;
		default: return isInstanceOf(wat, Error);
	}
}
function isBuiltin(wat, className) {
	return objectToString.call(wat) === `[object ${className}]`;
}
function isErrorEvent$1(wat) {
	return isBuiltin(wat, "ErrorEvent");
}
function isDOMError(wat) {
	return isBuiltin(wat, "DOMError");
}
function isDOMException(wat) {
	return isBuiltin(wat, "DOMException");
}
function isString(wat) {
	return isBuiltin(wat, "String");
}
function isParameterizedString(wat) {
	return typeof wat === "object" && wat !== null && "__sentry_template_string__" in wat && "__sentry_template_values__" in wat;
}
function isPrimitive(wat) {
	return wat === null || isParameterizedString(wat) || typeof wat !== "object" && typeof wat !== "function";
}
function isPlainObject(wat) {
	return isBuiltin(wat, "Object");
}
function isEvent(wat) {
	return typeof Event !== "undefined" && isInstanceOf(wat, Event);
}
function isRegExp(wat) {
	return isBuiltin(wat, "RegExp");
}
function isThenable(wat) {
	return Boolean(wat?.then && typeof wat.then === "function");
}
function isInstanceOf(wat, base) {
	try {
		return wat instanceof base;
	} catch {
		return false;
	}
}
function isRequest(request) {
	return typeof Request !== "undefined" && isInstanceOf(request, Request);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/object.js
function fill(source, name, replacementFactory) {
	if (!(name in source)) return;
	const original = source[name];
	if (typeof original !== "function") return;
	const wrapped = replacementFactory(original);
	if (typeof wrapped === "function") markFunctionWrapped(wrapped, original);
	try {
		source[name] = wrapped;
	} catch {
		DEBUG_BUILD$3 && debug$1.log(`Failed to replace method "${name}" in object`, source);
	}
}
function addNonEnumerableProperty(obj, name, value) {
	try {
		Object.defineProperty(obj, name, {
			value,
			writable: true,
			configurable: true
		});
	} catch {
		DEBUG_BUILD$3 && debug$1.log(`Failed to add non-enumerable property "${String(name)}" to object`, obj);
	}
}
function markFunctionWrapped(wrapped, original) {
	try {
		wrapped.prototype = original.prototype = original.prototype || {};
		addNonEnumerableProperty(wrapped, "__sentry_original__", original);
	} catch {}
}
function getOriginalFunction(func) {
	return func.__sentry_original__;
}
function convertToPlainObject(value) {
	if (isError(value)) return {
		message: value.message,
		name: value.name,
		stack: value.stack,
		...getOwnProperties(value)
	};
	if (isEvent(value)) {
		const { type, target, currentTarget, detail } = value;
		return {
			type,
			target,
			currentTarget,
			...detail ? { detail } : {},
			...getOwnProperties(value)
		};
	}
	return value;
}
function getOwnProperties(obj) {
	if (typeof obj === "object" && obj !== null) return Object.fromEntries(Object.entries(obj));
	return {};
}
function extractExceptionKeysForMessage(exception) {
	const keys = Object.keys(convertToPlainObject(exception));
	keys.sort();
	return !keys[0] ? "[object has no keys]" : keys.join(", ");
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/randomSafeContext.js
var RESOLVED_RUNNER;
function withRandomSafeContext(cb) {
	if (RESOLVED_RUNNER !== void 0) return RESOLVED_RUNNER ? RESOLVED_RUNNER(cb) : cb();
	const sym = /* @__PURE__ */ Symbol.for("__SENTRY_SAFE_RANDOM_ID_WRAPPER__");
	const globalWithSymbol = GLOBAL_OBJ;
	if (sym in globalWithSymbol && typeof globalWithSymbol[sym] === "function") {
		RESOLVED_RUNNER = globalWithSymbol[sym];
		return RESOLVED_RUNNER(cb);
	}
	RESOLVED_RUNNER = null;
	return cb();
}
function safeMathRandom() {
	return withRandomSafeContext(() => Math.random());
}
function safeDateNow() {
	return withRandomSafeContext(() => Date.now());
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/normalizationHints.js
var SENTRY_SKIP_NORMALIZATION = /* @__PURE__ */ Symbol.for("sentry.skipNormalization");
var SENTRY_OVERRIDE_NORMALIZATION_DEPTH = /* @__PURE__ */ Symbol.for("sentry.overrideNormalizationDepth");
function hasSkipNormalizationHint(value) {
	return Boolean(value[SENTRY_SKIP_NORMALIZATION]);
}
function getNormalizationDepthOverrideHint(value) {
	const v = value[SENTRY_OVERRIDE_NORMALIZATION_DEPTH];
	return typeof v === "number" ? v : void 0;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/normalize.js
var stringifier;
function setNormalizeStringifier(newStringifier) {
	stringifier = newStringifier;
}
function normalize(input, depth = 100, maxProperties = Infinity) {
	try {
		return visit("", input, depth, maxProperties);
	} catch (err) {
		return { ERROR: `**non-serializable** (${err})` };
	}
}
function normalizeToSize(object, depth = 3, maxSize = 100 * 1024) {
	const normalized = normalize(object, depth);
	if (jsonSize(normalized) > maxSize) return normalizeToSize(object, depth - 1, maxSize);
	return normalized;
}
function visit(key, value, depth = Infinity, maxProperties = Infinity, memo = memoBuilder()) {
	const [memoize, unmemoize] = memo;
	if (value == null || ["boolean", "string"].includes(typeof value) || typeof value === "number" && Number.isFinite(value)) return value;
	const stringified = stringifyValue(key, value);
	if (!stringified.startsWith("[object ")) return stringified;
	if (hasSkipNormalizationHint(value)) return value;
	const overrideDepth = getNormalizationDepthOverrideHint(value);
	const remainingDepth = overrideDepth !== void 0 ? overrideDepth : depth;
	if (remainingDepth === 0) return stringified.replace("object ", "");
	if (memoize(value)) return "[Circular ~]";
	const valueWithToJSON = value;
	if (valueWithToJSON && typeof valueWithToJSON.toJSON === "function") try {
		return visit("", valueWithToJSON.toJSON(), remainingDepth - 1, maxProperties, memo);
	} catch {}
	const normalized = Array.isArray(value) ? [] : {};
	let numAdded = 0;
	const visitable = convertToPlainObject(value);
	for (const visitKey in visitable) {
		if (!Object.prototype.hasOwnProperty.call(visitable, visitKey)) continue;
		if (numAdded >= maxProperties) {
			normalized[visitKey] = "[MaxProperties ~]";
			break;
		}
		const visitValue = visitable[visitKey];
		normalized[visitKey] = visit(visitKey, visitValue, remainingDepth - 1, maxProperties, memo);
		numAdded++;
	}
	unmemoize(value);
	return normalized;
}
function stringifyValue(key, value) {
	try {
		if (stringifier) {
			const stringified = stringifier(value);
			if (stringified) return stringified;
		}
		if (typeof global !== "undefined" && value === global) return "[Global]";
		if (typeof value === "number" && !Number.isFinite(value)) return `[${value}]`;
		if (typeof value === "function") return `[Function: ${getFunctionName(value)}]`;
		if (typeof value === "symbol") return `[${String(value)}]`;
		if (typeof value === "bigint") return `[BigInt: ${String(value)}]`;
		return `[object ${getConstructorName$1(value)}]`;
	} catch (err) {
		return `**non-serializable** (${err})`;
	}
}
function getConstructorName$1(value) {
	const prototype = Object.getPrototypeOf(value);
	return prototype?.constructor ? prototype.constructor.name : "null prototype";
}
function utf8Length(value) {
	return ~-encodeURI(value).split(/%..|./).length;
}
function jsonSize(value) {
	return utf8Length(JSON.stringify(value));
}
function memoBuilder() {
	const inner = /* @__PURE__ */ new WeakSet();
	function memoize(obj) {
		if (inner.has(obj)) return true;
		inner.add(obj);
		return false;
	}
	function unmemoize(obj) {
		inner.delete(obj);
	}
	return [memoize, unmemoize];
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/string.js
function truncate(str, max = 0) {
	if (typeof str !== "string" || max === 0) return str;
	return str.length <= max ? str : `${str.slice(0, max)}...`;
}
function safeJoin(input, delimiter) {
	if (!Array.isArray(input)) return "";
	const output = [];
	for (let i = 0; i < input.length; i++) {
		const value = input[i];
		if (isPrimitive(value)) output.push(String(value));
		else if (value instanceof Error) output.push(value.message ? `${value.name}: ${value.message}` : value.name);
		else output.push(stringifyValue(void 0, value));
	}
	return output.join(delimiter);
}
function isMatchingPattern(value, pattern, requireExactStringMatch = false) {
	if (!isString(value)) return false;
	if (isRegExp(pattern)) return pattern.test(value);
	if (isString(pattern)) return requireExactStringMatch ? value === pattern : value.includes(pattern);
	if (typeof pattern === "function") return pattern(value);
	return false;
}
function stringMatchesSomePattern(testString, patterns = [], requireExactStringMatch = false) {
	for (const pattern of patterns) if (isMatchingPattern(testString, pattern, requireExactStringMatch)) return true;
	return false;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/misc.js
function getCrypto() {
	const gbl = GLOBAL_OBJ;
	return gbl.crypto || gbl.msCrypto;
}
var emptyUuid;
function getRandomByte() {
	return safeMathRandom() * 16;
}
function uuid4(crypto = getCrypto()) {
	try {
		if (crypto?.randomUUID) return withRandomSafeContext(() => crypto.randomUUID()).replace(/-/g, "");
	} catch {}
	if (!emptyUuid) emptyUuid = "10000000100040008000100000000000";
	return emptyUuid.replace(/[018]/g, (c) => (c ^ (getRandomByte() & 15) >> c / 4).toString(16));
}
function getFirstException(event) {
	return event.exception?.values?.[0];
}
function getEventDescription(event) {
	const { message, event_id: eventId } = event;
	if (message) return message;
	const firstException = getFirstException(event);
	if (firstException) {
		if (firstException.type && firstException.value) return `${firstException.type}: ${firstException.value}`;
		return firstException.type || firstException.value || eventId || "<unknown>";
	}
	return eventId || "<unknown>";
}
function addExceptionTypeValue(event, value, type) {
	const exception = event.exception = event.exception || {};
	const values = exception.values = exception.values || [];
	const firstException = values[0] = values[0] || {};
	if (!firstException.value) firstException.value = value || "";
	if (!firstException.type) firstException.type = type || "Error";
}
function addExceptionMechanism(event, newMechanism) {
	const firstException = getFirstException(event);
	if (!firstException) return;
	const defaultMechanism = {
		type: "generic",
		handled: true
	};
	const currentMechanism = firstException.mechanism;
	firstException.mechanism = {
		...defaultMechanism,
		...currentMechanism,
		...newMechanism
	};
	if (newMechanism && "data" in newMechanism) {
		const mergedData = {
			...currentMechanism?.data,
			...newMechanism.data
		};
		firstException.mechanism.data = mergedData;
	}
}
function checkOrSetAlreadyCaught(exception) {
	if (isAlreadyCaptured(exception)) return true;
	try {
		addNonEnumerableProperty(exception, "__sentry_captured__", true);
	} catch {}
	return false;
}
function isAlreadyCaptured(exception) {
	try {
		return exception.__sentry_captured__;
	} catch {}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/time.js
var ONE_SECOND_IN_MS = 1e3;
function dateTimestampInSeconds() {
	return safeDateNow() / ONE_SECOND_IN_MS;
}
function createUnixTimestampInSecondsFunc() {
	const { performance } = GLOBAL_OBJ;
	if (!performance?.now || !performance.timeOrigin) return dateTimestampInSeconds;
	const timeOrigin = performance.timeOrigin;
	return () => {
		return (timeOrigin + withRandomSafeContext(() => performance.now())) / ONE_SECOND_IN_MS;
	};
}
var _cachedTimestampInSeconds;
function timestampInSeconds() {
	return (_cachedTimestampInSeconds ?? (_cachedTimestampInSeconds = createUnixTimestampInSecondsFunc()))();
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/session.js
function makeSession(context) {
	const startingTime = timestampInSeconds();
	const session = {
		sid: uuid4(),
		init: true,
		timestamp: startingTime,
		started: startingTime,
		duration: 0,
		status: "ok",
		errors: 0,
		ignoreDuration: false,
		toJSON: () => sessionToJSON(session)
	};
	if (context) updateSession(session, context);
	return session;
}
function updateSession(session, context = {}) {
	if (context.user) {
		if (!session.ipAddress && context.user.ip_address) session.ipAddress = context.user.ip_address;
		if (!session.did && !context.did) session.did = context.user.id || context.user.email || context.user.username;
	}
	session.timestamp = context.timestamp || timestampInSeconds();
	if (context.abnormal_mechanism) session.abnormal_mechanism = context.abnormal_mechanism;
	if (context.ignoreDuration) session.ignoreDuration = context.ignoreDuration;
	if (context.sid) session.sid = context.sid.length === 32 ? context.sid : uuid4();
	if (context.init !== void 0) session.init = context.init;
	if (!session.did && context.did) session.did = `${context.did}`;
	if (typeof context.started === "number") session.started = context.started;
	if (session.ignoreDuration) session.duration = void 0;
	else if (typeof context.duration === "number") session.duration = context.duration;
	else {
		const duration = session.timestamp - session.started;
		session.duration = duration >= 0 ? duration : 0;
	}
	if (context.release) session.release = context.release;
	if (context.environment) session.environment = context.environment;
	if (!session.ipAddress && context.ipAddress) session.ipAddress = context.ipAddress;
	if (!session.userAgent && context.userAgent) session.userAgent = context.userAgent;
	if (typeof context.errors === "number") session.errors = context.errors;
	if (context.status) session.status = context.status;
}
function closeSession(session, status) {
	let context = {};
	if (status) context = { status };
	else if (session.status === "ok") context = { status: "exited" };
	updateSession(session, context);
}
function sessionToJSON(session) {
	return {
		sid: `${session.sid}`,
		init: session.init,
		started: (/* @__PURE__ */ new Date(session.started * 1e3)).toISOString(),
		timestamp: (/* @__PURE__ */ new Date(session.timestamp * 1e3)).toISOString(),
		status: session.status,
		errors: session.errors,
		did: typeof session.did === "number" || typeof session.did === "string" ? `${session.did}` : void 0,
		duration: session.duration,
		abnormal_mechanism: session.abnormal_mechanism,
		attrs: {
			release: session.release,
			environment: session.environment,
			ip_address: session.ipAddress,
			user_agent: session.userAgent
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/merge.js
function merge(initialObj, mergeObj, levels = 2) {
	if (!mergeObj || typeof mergeObj !== "object" || levels <= 0) return mergeObj;
	if (initialObj && Object.keys(mergeObj).length === 0) return initialObj;
	const output = { ...initialObj };
	for (const key in mergeObj) if (Object.prototype.hasOwnProperty.call(mergeObj, key)) output[key] = merge(output[key], mergeObj[key], levels - 1);
	return output;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/propagationContext.js
function generateTraceId() {
	return uuid4();
}
function generateSpanId() {
	return uuid4().substring(16);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/weakRef.js
function makeWeakRef(value) {
	try {
		const WeakRefImpl = GLOBAL_OBJ.WeakRef;
		if (typeof WeakRefImpl === "function") return new WeakRefImpl(value);
	} catch {}
	return value;
}
function derefWeakRef(ref) {
	if (!ref) return;
	if (typeof ref === "object" && "deref" in ref && typeof ref.deref === "function") try {
		return ref.deref();
	} catch {
		return;
	}
	return ref;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/spanOnScope.js
var SCOPE_SPAN_FIELD = "_sentrySpan";
function _setSpanForScope(scope, span) {
	if (span) addNonEnumerableProperty(scope, SCOPE_SPAN_FIELD, makeWeakRef(span));
	else delete scope[SCOPE_SPAN_FIELD];
}
function _getSpanForScope(scope) {
	return derefWeakRef(scope[SCOPE_SPAN_FIELD]);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/scope.js
var DEFAULT_MAX_BREADCRUMBS = 100;
var Scope = class Scope {
	constructor() {
		this._notifyingListeners = false;
		this._scopeListeners = [];
		this._eventProcessors = [];
		this._breadcrumbs = [];
		this._attachments = [];
		this._user = {};
		this._tags = {};
		this._attributes = {};
		this._extra = {};
		this._contexts = {};
		this._sdkProcessingMetadata = {};
		this._propagationContext = {
			traceId: generateTraceId(),
			sampleRand: safeMathRandom()
		};
	}
	/**
	* Clone all data from this scope into a new scope.
	*/
	clone() {
		const newScope = new Scope();
		newScope._breadcrumbs = [...this._breadcrumbs];
		newScope._tags = { ...this._tags };
		newScope._attributes = { ...this._attributes };
		newScope._extra = { ...this._extra };
		newScope._contexts = { ...this._contexts };
		if (this._contexts.flags) newScope._contexts.flags = { values: [...this._contexts.flags.values] };
		newScope._user = this._user;
		newScope._level = this._level;
		newScope._session = this._session;
		newScope._transactionName = this._transactionName;
		newScope._fingerprint = this._fingerprint;
		newScope._eventProcessors = [...this._eventProcessors];
		newScope._attachments = [...this._attachments];
		newScope._sdkProcessingMetadata = { ...this._sdkProcessingMetadata };
		newScope._propagationContext = { ...this._propagationContext };
		newScope._client = this._client;
		newScope._lastEventId = this._lastEventId;
		newScope._conversationId = this._conversationId;
		_setSpanForScope(newScope, _getSpanForScope(this));
		return newScope;
	}
	/**
	* Update the client assigned to this scope.
	* Note that not every scope will have a client assigned - isolation scopes & the global scope will generally not have a client,
	* as well as manually created scopes.
	*/
	setClient(client) {
		this._client = client;
	}
	/**
	* Set the ID of the last captured error event.
	* This is generally only captured on the isolation scope.
	*/
	setLastEventId(lastEventId) {
		this._lastEventId = lastEventId;
	}
	/**
	* Get the client assigned to this scope.
	*/
	getClient() {
		return this._client;
	}
	/**
	* Get the ID of the last captured error event.
	* This is generally only available on the isolation scope.
	*/
	lastEventId() {
		return this._lastEventId;
	}
	/**
	* @inheritDoc
	*/
	addScopeListener(callback) {
		this._scopeListeners.push(callback);
	}
	/**
	* Add an event processor that will be called before an event is sent.
	*/
	addEventProcessor(callback) {
		this._eventProcessors.push(callback);
		return this;
	}
	/**
	* Set the user for this scope.
	* Set to `null` to unset the user.
	*/
	setUser(user) {
		this._user = user || {
			email: void 0,
			id: void 0,
			ip_address: void 0,
			username: void 0
		};
		if (this._session) updateSession(this._session, { user });
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Get the user from this scope.
	*/
	getUser() {
		return this._user;
	}
	/**
	* Set the conversation ID for this scope.
	* Set to `null` to unset the conversation ID.
	*/
	setConversationId(conversationId) {
		this._conversationId = conversationId || void 0;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Set an object that will be merged into existing tags on the scope,
	* and will be sent as tags data with the event.
	*/
	setTags(tags) {
		this._tags = {
			...this._tags,
			...tags
		};
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Set a single tag that will be sent as tags data with the event.
	*/
	setTag(key, value) {
		return this.setTags({ [key]: value });
	}
	/**
	* Sets attributes onto the scope.
	*
	* These attributes are currently applied to logs and metrics.
	* In the future, they will also be applied to spans.
	*
	* Important: For now, only strings, numbers and boolean attributes are supported, despite types allowing for
	* more complex attribute types. We'll add this support in the future but already specify the wider type to
	* avoid a breaking change in the future.
	*
	* @param newAttributes - The attributes to set on the scope. You can either pass in key-value pairs, or
	* an object with a `value` and an optional `unit` (if applicable to your attribute).
	*
	* @example
	* ```typescript
	* scope.setAttributes({
	*   is_admin: true,
	*   payment_selection: 'credit_card',
	*   render_duration: { value: 'render_duration', unit: 'ms' },
	* });
	* ```
	*/
	setAttributes(newAttributes) {
		this._attributes = {
			...this._attributes,
			...newAttributes
		};
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Sets an attribute onto the scope.
	*
	* These attributes are currently applied to logs and metrics.
	* In the future, they will also be applied to spans.
	*
	* Important: For now, only strings, numbers and boolean attributes are supported, despite types allowing for
	* more complex attribute types. We'll add this support in the future but already specify the wider type to
	* avoid a breaking change in the future.
	*
	* @param key - The attribute key.
	* @param value - the attribute value. You can either pass in a raw value, or an attribute
	* object with a `value` and an optional `unit` (if applicable to your attribute).
	*
	* @example
	* ```typescript
	* scope.setAttribute('is_admin', true);
	* scope.setAttribute('render_duration', { value: 'render_duration', unit: 'ms' });
	* ```
	*/
	setAttribute(key, value) {
		return this.setAttributes({ [key]: value });
	}
	/**
	* Removes the attribute with the given key from the scope.
	*
	* @param key - The attribute key.
	*
	* @example
	* ```typescript
	* scope.removeAttribute('is_admin');
	* ```
	*/
	removeAttribute(key) {
		if (key in this._attributes) {
			delete this._attributes[key];
			this._notifyScopeListeners();
		}
		return this;
	}
	/**
	* Set an object that will be merged into existing extra on the scope,
	* and will be sent as extra data with the event.
	*/
	setExtras(extras) {
		this._extra = {
			...this._extra,
			...extras
		};
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Set a single key:value extra entry that will be sent as extra data with the event.
	*/
	setExtra(key, extra) {
		this._extra = {
			...this._extra,
			[key]: extra
		};
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Sets the fingerprint on the scope to send with the events.
	* @param {string[]} fingerprint Fingerprint to group events in Sentry.
	*/
	setFingerprint(fingerprint) {
		this._fingerprint = fingerprint;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Sets the level on the scope for future events.
	*/
	setLevel(level) {
		this._level = level;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Sets the transaction name on the scope so that the name of e.g. taken server route or
	* the page location is attached to future events.
	*
	* IMPORTANT: Calling this function does NOT change the name of the currently active
	* root span. If you want to change the name of the active root span, use
	* `Sentry.updateSpanName(rootSpan, 'new name')` instead.
	*
	* By default, the SDK updates the scope's transaction name automatically on sensible
	* occasions, such as a page navigation or when handling a new request on the server.
	*/
	setTransactionName(name) {
		this._transactionName = name;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Sets context data with the given name.
	* Data passed as context will be normalized. You can also pass `null` to unset the context.
	* Note that context data will not be merged - calling `setContext` will overwrite an existing context with the same key.
	*/
	setContext(key, context) {
		if (context === null) delete this._contexts[key];
		else this._contexts[key] = context;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Set the session for the scope.
	*/
	setSession(session) {
		if (!session) delete this._session;
		else this._session = session;
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Get the session from the scope.
	*/
	getSession() {
		return this._session;
	}
	/**
	* Updates the scope with provided data. Can work in three variations:
	* - plain object containing updatable attributes
	* - Scope instance that'll extract the attributes from
	* - callback function that'll receive the current scope as an argument and allow for modifications
	*/
	update(captureContext) {
		if (!captureContext) return this;
		const scopeToMerge = typeof captureContext === "function" ? captureContext(this) : captureContext;
		const { tags, attributes, extra, user, contexts, level, fingerprint = [], propagationContext, conversationId } = (scopeToMerge instanceof Scope ? scopeToMerge.getScopeData() : isPlainObject(scopeToMerge) ? captureContext : void 0) || {};
		this._tags = {
			...this._tags,
			...tags
		};
		this._attributes = {
			...this._attributes,
			...attributes
		};
		this._extra = {
			...this._extra,
			...extra
		};
		this._contexts = {
			...this._contexts,
			...contexts
		};
		if (user && Object.keys(user).length) this._user = user;
		if (level) this._level = level;
		if (fingerprint.length) this._fingerprint = fingerprint;
		if (propagationContext) this._propagationContext = propagationContext;
		if (conversationId) this._conversationId = conversationId;
		return this;
	}
	/**
	* Clears the current scope and resets its properties.
	* Note: The client will not be cleared.
	*/
	clear() {
		this._breadcrumbs = [];
		this._tags = {};
		this._attributes = {};
		this._extra = {};
		this._user = {};
		this._contexts = {};
		this._level = void 0;
		this._transactionName = void 0;
		this._fingerprint = void 0;
		this._session = void 0;
		this._conversationId = void 0;
		_setSpanForScope(this, void 0);
		this._attachments = [];
		this.setPropagationContext({
			traceId: generateTraceId(),
			sampleRand: safeMathRandom()
		});
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Adds a breadcrumb to the scope.
	* By default, the last 100 breadcrumbs are kept.
	*/
	addBreadcrumb(breadcrumb, maxBreadcrumbs) {
		const maxCrumbs = typeof maxBreadcrumbs === "number" ? maxBreadcrumbs : DEFAULT_MAX_BREADCRUMBS;
		if (maxCrumbs <= 0) return this;
		const mergedBreadcrumb = {
			timestamp: dateTimestampInSeconds(),
			...breadcrumb,
			message: breadcrumb.message ? truncate(breadcrumb.message, 2048) : breadcrumb.message
		};
		this._breadcrumbs.push(mergedBreadcrumb);
		if (this._breadcrumbs.length > maxCrumbs) {
			this._breadcrumbs = this._breadcrumbs.slice(-maxCrumbs);
			this._client?.recordDroppedEvent("buffer_overflow", "log_item");
		}
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Get the last breadcrumb of the scope.
	*/
	getLastBreadcrumb() {
		return this._breadcrumbs[this._breadcrumbs.length - 1];
	}
	/**
	* Clear all breadcrumbs from the scope.
	*/
	clearBreadcrumbs() {
		this._breadcrumbs = [];
		this._notifyScopeListeners();
		return this;
	}
	/**
	* Add an attachment to the scope.
	*/
	addAttachment(attachment) {
		this._attachments.push(attachment);
		return this;
	}
	/**
	* Clear all attachments from the scope.
	*/
	clearAttachments() {
		this._attachments = [];
		return this;
	}
	/**
	* Get the data of this scope, which should be applied to an event during processing.
	*/
	getScopeData() {
		return {
			breadcrumbs: this._breadcrumbs,
			attachments: this._attachments,
			contexts: this._contexts,
			tags: this._tags,
			attributes: this._attributes,
			extra: this._extra,
			user: this._user,
			level: this._level,
			fingerprint: this._fingerprint || [],
			eventProcessors: this._eventProcessors,
			propagationContext: this._propagationContext,
			sdkProcessingMetadata: this._sdkProcessingMetadata,
			transactionName: this._transactionName,
			span: _getSpanForScope(this),
			conversationId: this._conversationId
		};
	}
	/**
	* Add data which will be accessible during event processing but won't get sent to Sentry.
	*/
	setSDKProcessingMetadata(newData) {
		this._sdkProcessingMetadata = merge(this._sdkProcessingMetadata, newData, 2);
		return this;
	}
	/**
	* Add propagation context to the scope, used for distributed tracing
	*/
	setPropagationContext(context) {
		this._propagationContext = context;
		return this;
	}
	/**
	* Get propagation context from the scope, used for distributed tracing
	*/
	getPropagationContext() {
		return this._propagationContext;
	}
	/**
	* Capture an exception for this scope.
	*
	* @returns {string} The id of the captured Sentry event.
	*/
	captureException(exception, hint) {
		const eventId = hint?.event_id || uuid4();
		if (!this._client) {
			DEBUG_BUILD$3 && debug$1.warn("No client configured on scope - will not capture exception!");
			return eventId;
		}
		const syntheticException = /* @__PURE__ */ new Error("Sentry syntheticException");
		this._client.captureException(exception, {
			originalException: exception,
			syntheticException,
			...hint,
			event_id: eventId
		}, this);
		return eventId;
	}
	/**
	* Capture a message for this scope.
	*
	* @returns {string} The id of the captured message.
	*/
	captureMessage(message, level, hint) {
		const eventId = hint?.event_id || uuid4();
		if (!this._client) {
			DEBUG_BUILD$3 && debug$1.warn("No client configured on scope - will not capture message!");
			return eventId;
		}
		const syntheticException = hint?.syntheticException ?? new Error(message);
		this._client.captureMessage(message, level, {
			originalException: message,
			syntheticException,
			...hint,
			event_id: eventId
		}, this);
		return eventId;
	}
	/**
	* Capture a Sentry event for this scope.
	*
	* @returns {string} The id of the captured event.
	*/
	captureEvent(event, hint) {
		const eventId = event.event_id || hint?.event_id || uuid4();
		if (!this._client) {
			DEBUG_BUILD$3 && debug$1.warn("No client configured on scope - will not capture event!");
			return eventId;
		}
		this._client.captureEvent(event, {
			...hint,
			event_id: eventId
		}, this);
		return eventId;
	}
	/**
	* This will be called on every set call.
	*/
	_notifyScopeListeners() {
		if (!this._notifyingListeners) {
			this._notifyingListeners = true;
			this._scopeListeners.forEach((callback) => {
				callback(this);
			});
			this._notifyingListeners = false;
		}
	}
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/defaultScopes.js
function getDefaultCurrentScope() {
	return getGlobalSingleton("defaultCurrentScope", () => new Scope());
}
function getDefaultIsolationScope() {
	return getGlobalSingleton("defaultIsolationScope", () => new Scope());
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/chain-and-copy-promiselike.js
var isActualPromise = (p) => p instanceof Promise && !p[kChainedCopy];
var kChainedCopy = /* @__PURE__ */ Symbol("chained PromiseLike");
var chainAndCopyPromiseLike = (original, onSuccess, onError) => {
	const chained = original.then((value) => {
		onSuccess(value);
		return value;
	}, (err) => {
		onError(err);
		throw err;
	});
	return isActualPromise(chained) && isActualPromise(original) ? chained : copyProps(original, chained);
};
var copyProps = (original, chained) => {
	if (!chained) return original;
	let mutated = false;
	for (const key in original) {
		if (key in chained) continue;
		mutated = true;
		const value = original[key];
		if (typeof value === "function") Object.defineProperty(chained, key, {
			value: (...args) => value.apply(original, args),
			enumerable: true,
			configurable: true,
			writable: true
		});
		else chained[key] = value;
	}
	if (mutated) Object.assign(chained, { [kChainedCopy]: true });
	return chained;
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/asyncContext/stackStrategy.js
var AsyncContextStack = class {
	constructor(scope, isolationScope) {
		let assignedScope;
		if (!scope) assignedScope = new Scope();
		else assignedScope = scope;
		let assignedIsolationScope;
		if (!isolationScope) assignedIsolationScope = new Scope();
		else assignedIsolationScope = isolationScope;
		this._stack = [{ scope: assignedScope }];
		this._isolationScope = assignedIsolationScope;
	}
	/**
	* Fork a scope for the stack.
	*/
	withScope(callback) {
		const scope = this._pushScope();
		let maybePromiseResult;
		try {
			maybePromiseResult = callback(scope);
		} catch (e) {
			this._popScope();
			throw e;
		}
		if (isThenable(maybePromiseResult)) return chainAndCopyPromiseLike(maybePromiseResult, () => this._popScope(), () => this._popScope());
		this._popScope();
		return maybePromiseResult;
	}
	/**
	* Get the client of the stack.
	*/
	getClient() {
		return this.getStackTop().client;
	}
	/**
	* Returns the scope of the top stack.
	*/
	getScope() {
		return this.getStackTop().scope;
	}
	/**
	* Get the isolation scope for the stack.
	*/
	getIsolationScope() {
		return this._isolationScope;
	}
	/**
	* Returns the topmost scope layer in the order domain > local > process.
	*/
	getStackTop() {
		return this._stack[this._stack.length - 1];
	}
	/**
	* Push a scope to the stack.
	*/
	_pushScope() {
		const scope = this.getScope().clone();
		this._stack.push({
			client: this.getClient(),
			scope
		});
		return scope;
	}
	/**
	* Pop a scope from the stack.
	*/
	_popScope() {
		if (this._stack.length <= 1) return false;
		return !!this._stack.pop();
	}
};
function getAsyncContextStack() {
	const sentry = getSentryCarrier(getMainCarrier());
	return sentry.stack = sentry.stack || new AsyncContextStack(getDefaultCurrentScope(), getDefaultIsolationScope());
}
function withScope$1(callback) {
	return getAsyncContextStack().withScope(callback);
}
function withSetScope(scope, callback) {
	const stack = getAsyncContextStack();
	return stack.withScope(() => {
		stack.getStackTop().scope = scope;
		return callback(scope);
	});
}
function withIsolationScope(callback) {
	return getAsyncContextStack().withScope(() => {
		return callback(getAsyncContextStack().getIsolationScope());
	});
}
function getStackAsyncContextStrategy() {
	return {
		withIsolationScope,
		withScope: withScope$1,
		withSetScope,
		withSetIsolationScope: (_isolationScope, callback) => {
			return withIsolationScope(callback);
		},
		getCurrentScope: () => getAsyncContextStack().getScope(),
		getIsolationScope: () => getAsyncContextStack().getIsolationScope()
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/asyncContext/index.js
function getAsyncContextStrategy(carrier) {
	const sentry = getSentryCarrier(carrier);
	if (sentry.acs) return sentry.acs;
	return getStackAsyncContextStrategy();
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/attributes.js
function isAttributeObject(maybeObj) {
	return typeof maybeObj === "object" && maybeObj != null && !Array.isArray(maybeObj) && Object.keys(maybeObj).includes("value");
}
function attributeValueToTypedAttributeValue(rawValue, useFallback) {
	const { value, unit } = isAttributeObject(rawValue) ? rawValue : {
		value: rawValue,
		unit: void 0
	};
	const attributeValue = getTypedAttributeValue(value);
	const checkedUnit = unit && typeof unit === "string" ? { unit } : {};
	if (attributeValue) return {
		...attributeValue,
		...checkedUnit
	};
	if (!useFallback || useFallback === "skip-undefined" && value === void 0) return;
	let stringValue = "";
	try {
		stringValue = JSON.stringify(value) ?? "";
	} catch {}
	return {
		value: stringValue,
		type: "string",
		...checkedUnit
	};
}
function serializeAttributes(attributes, fallback = false) {
	const serializedAttributes = {};
	for (const [key, value] of Object.entries(attributes ?? {})) {
		const typedValue = attributeValueToTypedAttributeValue(value, fallback);
		if (typedValue) serializedAttributes[key] = typedValue;
	}
	return serializedAttributes;
}
function getTypedAttributeValue(value) {
	if (Array.isArray(value)) return {
		value,
		type: "array"
	};
	const primitiveType = typeof value === "string" ? "string" : typeof value === "boolean" ? "boolean" : typeof value === "number" && !Number.isNaN(value) ? Number.isInteger(value) ? "integer" : "double" : null;
	if (primitiveType) return {
		value,
		type: primitiveType
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/currentScopes.js
var _externalPropagationContextProvider;
function getExternalPropagationContext() {
	return _externalPropagationContextProvider?.();
}
function getCurrentScope() {
	return getAsyncContextStrategy(getMainCarrier()).getCurrentScope();
}
function getIsolationScope() {
	return getAsyncContextStrategy(getMainCarrier()).getIsolationScope();
}
function getGlobalScope() {
	return getGlobalSingleton("globalScope", () => new Scope());
}
function withScope(...rest) {
	const acs = getAsyncContextStrategy(getMainCarrier());
	if (rest.length === 2) {
		const [scope, callback] = rest;
		if (!scope) return acs.withScope(callback);
		return acs.withSetScope(scope, callback);
	}
	return acs.withScope(rest[0]);
}
function getClient() {
	return getCurrentScope().getClient();
}
function getTraceContextFromScope(scope) {
	const externalContext = getExternalPropagationContext();
	if (externalContext) return {
		trace_id: externalContext.traceId,
		span_id: externalContext.spanId
	};
	const { traceId, parentSpanId, propagationSpanId } = scope.getPropagationContext();
	const traceContext = {
		trace_id: traceId,
		span_id: propagationSpanId || generateSpanId()
	};
	if (parentSpanId) traceContext.parent_span_id = parentSpanId;
	return traceContext;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/semanticAttributes.js
var SEMANTIC_ATTRIBUTE_SENTRY_SOURCE = "sentry.source";
var SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE = "sentry.sample_rate";
var SEMANTIC_ATTRIBUTE_SENTRY_OP = "sentry.op";
var SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN = "sentry.origin";
var SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT = "sentry.measurement_unit";
var SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE = "sentry.measurement_value";
var SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME = "sentry.custom_span_name";
var SEMANTIC_ATTRIBUTE_PROFILE_ID = "sentry.profile_id";
var SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME = "sentry.exclusive_time";
var GEN_AI_CONVERSATION_ID_ATTRIBUTE = "gen_ai.conversation.id";
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/utils.js
var SCOPE_ON_START_SPAN_FIELD = "_sentryScope";
var ISOLATION_SCOPE_ON_START_SPAN_FIELD = "_sentryIsolationScope";
var OTEL_SOURCE_INFERENCE_SPAN_FIELD = /* @__PURE__ */ Symbol.for("sentry.otelSourceInference");
function setCapturedScopesOnSpan(span, scope, isolationScope) {
	if (span) {
		addNonEnumerableProperty(span, ISOLATION_SCOPE_ON_START_SPAN_FIELD, makeWeakRef(isolationScope));
		addNonEnumerableProperty(span, SCOPE_ON_START_SPAN_FIELD, scope);
	}
}
function getCapturedScopesOnSpan(span) {
	const spanWithScopes = span;
	return {
		scope: spanWithScopes[SCOPE_ON_START_SPAN_FIELD],
		isolationScope: derefWeakRef(spanWithScopes[ISOLATION_SCOPE_ON_START_SPAN_FIELD])
	};
}
function spanShouldInferOtelSource(span) {
	return span[OTEL_SOURCE_INFERENCE_SPAN_FIELD] === true;
}
function baggageHeaderToDynamicSamplingContext(baggageHeader) {
	const baggageObject = parseBaggageHeader(baggageHeader);
	if (!baggageObject) return;
	const dynamicSamplingContext = Object.entries(baggageObject).reduce((acc, [key, value]) => {
		if (key.startsWith("sentry-")) {
			const nonPrefixedKey = key.slice(7);
			acc[nonPrefixedKey] = value;
		}
		return acc;
	}, {});
	if (Object.keys(dynamicSamplingContext).length > 0) return dynamicSamplingContext;
	else return;
}
function parseBaggageHeader(baggageHeader) {
	if (!baggageHeader || !isString(baggageHeader) && !Array.isArray(baggageHeader)) return;
	if (Array.isArray(baggageHeader)) return baggageHeader.reduce((acc, curr) => {
		const currBaggageObject = baggageHeaderToObject(curr);
		Object.entries(currBaggageObject).forEach(([key, value]) => {
			acc[key] = value;
		});
		return acc;
	}, {});
	return baggageHeaderToObject(baggageHeader);
}
function baggageHeaderToObject(baggageHeader) {
	return baggageHeader.split(",").map((baggageEntry) => {
		const eqIdx = baggageEntry.indexOf("=");
		if (eqIdx === -1) return [];
		return [baggageEntry.slice(0, eqIdx), baggageEntry.slice(eqIdx + 1)].map((keyOrValue) => {
			try {
				return decodeURIComponent(keyOrValue.trim());
			} catch {
				return;
			}
		});
	}).reduce((acc, [key, value]) => {
		if (key && value) acc[key] = value;
		return acc;
	}, {});
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/dsn.js
var ORG_ID_REGEX = /^o(\d+)\./;
var DSN_REGEX = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)((?:\[[:.%\w]+\]|[\w.-]+))(?::(\d+))?\/(.+)/;
function isValidProtocol(protocol) {
	return protocol === "http" || protocol === "https";
}
function dsnToString(dsn, withPassword = false) {
	const { host, path, pass, port, projectId, protocol, publicKey } = dsn;
	return `${protocol}://${publicKey}${withPassword && pass ? `:${pass}` : ""}@${host}${port ? `:${port}` : ""}/${path ? `${path}/` : path}${projectId}`;
}
function dsnFromString(str) {
	const match = DSN_REGEX.exec(str);
	if (!match) {
		consoleSandbox(() => {
			console.error(`Invalid Sentry Dsn: ${str}`);
		});
		return;
	}
	const [protocol, publicKey, pass = "", host = "", port = "", lastPath = ""] = match.slice(1);
	let path = "";
	let projectId = lastPath;
	const split = projectId.split("/");
	if (split.length > 1) {
		path = split.slice(0, -1).join("/");
		projectId = split.pop();
	}
	if (projectId) {
		const projectMatch = projectId.match(/^\d+/);
		if (projectMatch) projectId = projectMatch[0];
	}
	return dsnFromComponents({
		host,
		pass,
		path,
		projectId,
		port,
		protocol,
		publicKey
	});
}
function dsnFromComponents(components) {
	return {
		protocol: components.protocol,
		publicKey: components.publicKey || "",
		pass: components.pass || "",
		host: components.host,
		port: components.port || "",
		path: components.path || "",
		projectId: components.projectId
	};
}
function validateDsn(dsn) {
	if (!DEBUG_BUILD$3) return true;
	const { port, projectId, protocol } = dsn;
	if ([
		"protocol",
		"publicKey",
		"host",
		"projectId"
	].find((component) => {
		if (!dsn[component]) {
			debug$1.error(`Invalid Sentry Dsn: ${component} missing`);
			return true;
		}
		return false;
	})) return false;
	if (!projectId.match(/^\d+$/)) {
		debug$1.error(`Invalid Sentry Dsn: Invalid projectId ${projectId}`);
		return false;
	}
	if (!isValidProtocol(protocol)) {
		debug$1.error(`Invalid Sentry Dsn: Invalid protocol ${protocol}`);
		return false;
	}
	if (port && isNaN(parseInt(port, 10))) {
		debug$1.error(`Invalid Sentry Dsn: Invalid port ${port}`);
		return false;
	}
	return true;
}
function extractOrgIdFromDsnHost(host) {
	return host.match(ORG_ID_REGEX)?.[1];
}
function extractOrgIdFromClient(client) {
	const options = client.getOptions();
	const { host } = client.getDsn() || {};
	let org_id;
	if (options.orgId) org_id = String(options.orgId);
	else if (host) org_id = extractOrgIdFromDsnHost(host);
	return org_id;
}
function makeDsn(from) {
	const components = typeof from === "string" ? dsnFromString(from) : dsnFromComponents(from);
	if (!components || !validateDsn(components)) return;
	return components;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/parseSampleRate.js
function parseSampleRate(sampleRate) {
	if (typeof sampleRate === "boolean") return Number(sampleRate);
	const rate = typeof sampleRate === "string" ? parseFloat(sampleRate) : sampleRate;
	if (typeof rate !== "number" || isNaN(rate) || rate < 0 || rate > 1) return;
	return rate;
}
var hasShownSpanDropWarning = false;
function spanToTransactionTraceContext(span) {
	const { spanId: span_id, traceId: trace_id } = span.spanContext();
	const { data, op, parent_span_id, status, origin, links } = spanToJSON(span);
	return {
		parent_span_id,
		span_id,
		trace_id,
		data,
		op,
		status,
		origin,
		links
	};
}
function spanToTraceContext(span) {
	const { spanId, traceId: trace_id, isRemote } = span.spanContext();
	const parent_span_id = isRemote ? spanId : spanToJSON(span).parent_span_id;
	const scope = getCapturedScopesOnSpan(span).scope;
	return {
		parent_span_id,
		span_id: isRemote ? scope?.getPropagationContext().propagationSpanId || generateSpanId() : spanId,
		trace_id
	};
}
function convertSpanLinksForEnvelope(links) {
	if (links && links.length > 0) return links.map(({ context: { spanId, traceId, traceFlags, ...restContext }, attributes }) => ({
		span_id: spanId,
		trace_id: traceId,
		sampled: traceFlags === 1,
		attributes,
		...restContext
	}));
	else return;
}
function getStreamedSpanLinks(links) {
	if (links?.length) return links.map(({ context: { spanId, traceId, traceFlags }, attributes }) => ({
		span_id: spanId,
		trace_id: traceId,
		sampled: traceFlags === 1,
		attributes
	}));
	else return;
}
function spanTimeInputToSeconds(input) {
	if (typeof input === "number") return ensureTimestampInSeconds(input);
	if (Array.isArray(input)) return input[0] + input[1] / 1e9;
	if (input instanceof Date) return ensureTimestampInSeconds(input.getTime());
	return timestampInSeconds();
}
function ensureTimestampInSeconds(timestamp) {
	return timestamp > 9999999999 ? timestamp / 1e3 : timestamp;
}
function spanToJSON(span) {
	if (spanIsSentrySpan(span)) return span.getSpanJSON();
	const { spanId: span_id, traceId: trace_id } = span.spanContext();
	if (spanIsOpenTelemetrySdkTraceBaseSpan(span)) {
		const { attributes, startTime, name, endTime, status, links } = span;
		return {
			span_id,
			trace_id,
			data: attributes,
			description: name,
			parent_span_id: getOtelParentSpanId(span),
			start_timestamp: spanTimeInputToSeconds(startTime),
			timestamp: spanTimeInputToSeconds(endTime) || void 0,
			status: getStatusMessage(status),
			op: attributes[SEMANTIC_ATTRIBUTE_SENTRY_OP],
			origin: attributes[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
			links: convertSpanLinksForEnvelope(links)
		};
	}
	return {
		span_id,
		trace_id,
		start_timestamp: 0,
		data: {}
	};
}
function getOtelParentSpanId(span) {
	return "parentSpanId" in span ? span.parentSpanId : "parentSpanContext" in span ? span.parentSpanContext?.spanId : void 0;
}
function streamedSpanJsonToSerializedSpan(spanJson) {
	return {
		...spanJson,
		attributes: serializeAttributes(spanJson.attributes),
		links: spanJson.links?.map((link) => ({
			...link,
			attributes: serializeAttributes(link.attributes)
		}))
	};
}
function spanIsOpenTelemetrySdkTraceBaseSpan(span) {
	const castSpan = span;
	return !!castSpan.attributes && !!castSpan.startTime && !!castSpan.name && !!castSpan.endTime && !!castSpan.status;
}
function spanIsSentrySpan(span) {
	return typeof span.getSpanJSON === "function";
}
function spanIsSampled(span) {
	const { traceFlags } = span.spanContext();
	return traceFlags === 1;
}
function getStatusMessage(status) {
	if (!status || status.code === 0) return;
	if (status.code === 1) return "ok";
	return status.message || "internal_error";
}
function getSimpleStatusMessage(status) {
	return !status || status.code === 1 || status.code === 0 || status.message === "cancelled" ? "ok" : "error";
}
var CHILD_SPANS_FIELD = "_sentryChildSpans";
var ROOT_SPAN_FIELD = "_sentryRootSpan";
function addChildSpanToSpan(span, childSpan) {
	addNonEnumerableProperty(childSpan, ROOT_SPAN_FIELD, span[ROOT_SPAN_FIELD] || span);
	if (span[CHILD_SPANS_FIELD]) span[CHILD_SPANS_FIELD].add(childSpan);
	else addNonEnumerableProperty(span, CHILD_SPANS_FIELD, /* @__PURE__ */ new Set([childSpan]));
}
function getSpanDescendants(span) {
	const resultSet = /* @__PURE__ */ new Set();
	function addSpanChildren(span2) {
		if (resultSet.has(span2)) return;
		else if (spanIsSampled(span2)) {
			resultSet.add(span2);
			const childSpans = span2[CHILD_SPANS_FIELD] ? Array.from(span2[CHILD_SPANS_FIELD]) : [];
			for (const childSpan of childSpans) addSpanChildren(childSpan);
		}
	}
	addSpanChildren(span);
	return Array.from(resultSet);
}
var getRootSpan = INTERNAL_getSegmentSpan;
function INTERNAL_getSegmentSpan(span) {
	return span[ROOT_SPAN_FIELD] || span;
}
function getActiveSpan() {
	const acs = getAsyncContextStrategy(getMainCarrier());
	if (acs.getActiveSpan) return acs.getActiveSpan();
	return _getSpanForScope(getCurrentScope());
}
function showSpanDropWarning() {
	if (!hasShownSpanDropWarning) {
		consoleSandbox(() => {
			console.warn("[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.");
		});
		hasShownSpanDropWarning = true;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/hasSpansEnabled.js
function hasSpansEnabled(maybeOptions) {
	if (typeof __SENTRY_TRACING__ === "boolean" && !__SENTRY_TRACING__) return false;
	const options = maybeOptions || getClient()?.getOptions();
	return !!options && (options.tracesSampleRate != null || !!options.tracesSampler);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/should-ignore-span.js
function logIgnoredSpan(droppedSpan) {
	debug$1.log(`Ignoring span ${droppedSpan.op} - ${droppedSpan.description} because it matches \`ignoreSpans\`.`);
}
function shouldIgnoreSpan(span, ignoreSpans) {
	if (!ignoreSpans?.length) return false;
	for (const pattern of ignoreSpans) {
		if (isStringOrRegExp(pattern)) {
			if (span.description && isMatchingPattern(span.description, pattern)) {
				DEBUG_BUILD$3 && logIgnoredSpan(span);
				return true;
			}
			continue;
		}
		const hasAttributes = !!pattern.attributes && Object.keys(pattern.attributes).length > 0;
		if (!pattern.name && !pattern.op && !hasAttributes) continue;
		const nameMatches = pattern.name ? span.description && isMatchingPattern(span.description, pattern.name) : true;
		const opMatches = pattern.op ? span.op && isMatchingPattern(span.op, pattern.op) : true;
		const attrsMatch = pattern.attributes ? Object.entries(pattern.attributes).every(([key, valuePattern]) => _matchesAttributeValue(span.attributes?.[key], valuePattern)) : true;
		if (nameMatches && opMatches && attrsMatch) {
			DEBUG_BUILD$3 && logIgnoredSpan(span);
			return true;
		}
	}
	return false;
}
function _matchesAttributeValue(actual, pat) {
	if (typeof actual === "string" && (typeof pat === "string" || pat instanceof RegExp)) return isMatchingPattern(actual, pat);
	if (Array.isArray(actual) && Array.isArray(pat)) return actual.length === pat.length && actual.every((v, i) => v === pat[i]);
	return actual === pat;
}
function reparentChildSpans(spans, dropSpan) {
	const droppedSpanParentId = dropSpan.parent_span_id;
	const droppedSpanId = dropSpan.span_id;
	if (!droppedSpanParentId) return;
	for (const span of spans) if (span.parent_span_id === droppedSpanId) span.parent_span_id = droppedSpanParentId;
}
function isStringOrRegExp(value) {
	return typeof value === "string" || value instanceof RegExp;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/sentryNonRecordingSpan.js
var NON_RECORDING_SPAN_FIELD = /* @__PURE__ */ Symbol.for("sentry.nonRecordingSpan");
var SentryNonRecordingSpan = class {
	constructor(spanContext = {}) {
		this._traceId = spanContext.traceId || generateTraceId();
		this._spanId = spanContext.spanId || generateSpanId();
		this.dropReason = spanContext.dropReason;
		addNonEnumerableProperty(this, NON_RECORDING_SPAN_FIELD, true);
	}
	/** @inheritdoc */
	spanContext() {
		return {
			spanId: this._spanId,
			traceId: this._traceId,
			traceFlags: 0
		};
	}
	/** @inheritdoc */
	end(_timestamp) {}
	/** @inheritdoc */
	setAttribute(_key, _value) {
		return this;
	}
	/** @inheritdoc */
	setAttributes(_values) {
		return this;
	}
	/** @inheritdoc */
	setStatus(_status) {
		return this;
	}
	/** @inheritdoc */
	updateName(_name) {
		return this;
	}
	/** @inheritdoc */
	isRecording() {
		return false;
	}
	/** @inheritdoc */
	addEvent(_name, _attributesOrStartTime, _startTime) {
		return this;
	}
	/** @inheritDoc */
	addLink(_link) {
		return this;
	}
	/** @inheritDoc */
	addLinks(_links) {
		return this;
	}
	/**
	* This should generally not be used,
	* but we need it for being compliant with the OTEL Span interface.
	*
	* @hidden
	* @internal
	*/
	recordException(_exception, _time) {}
};
function spanIsNonRecordingSpan(span) {
	return !!span && span[NON_RECORDING_SPAN_FIELD] === true;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/constants.js
var DEFAULT_ENVIRONMENT = "production";
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/dynamicSamplingContext.js
var FROZEN_DSC_FIELD = "_frozenDsc";
function freezeDscOnSpan(span, dsc) {
	addNonEnumerableProperty(span, FROZEN_DSC_FIELD, dsc);
}
function getDynamicSamplingContextFromClient(trace_id, client) {
	const options = client.getOptions();
	const { publicKey: public_key } = client.getDsn() || {};
	const dsc = {
		environment: options.environment || "production",
		release: options.release,
		public_key,
		trace_id,
		org_id: extractOrgIdFromClient(client)
	};
	client.emit("createDsc", dsc);
	return dsc;
}
function getDynamicSamplingContextFromScope(client, scope) {
	const propagationContext = scope.getPropagationContext();
	return propagationContext.dsc || getDynamicSamplingContextFromClient(propagationContext.traceId, client);
}
function getDynamicSamplingContextFromSpan(span) {
	const client = getClient();
	if (!client) return {};
	const rootSpan = getRootSpan(span);
	const rootSpanJson = spanToJSON(rootSpan);
	const rootSpanAttributes = rootSpanJson.data;
	const traceState = rootSpan.spanContext().traceState;
	const rootSpanSampleRate = traceState?.get("sentry.sample_rate") ?? rootSpanAttributes["sentry.sample_rate"] ?? rootSpanAttributes["sentry.previous_trace_sample_rate"];
	function applyLocalSampleRateToDsc(dsc2) {
		if (typeof rootSpanSampleRate === "number" || typeof rootSpanSampleRate === "string") dsc2.sample_rate = `${rootSpanSampleRate}`;
		return dsc2;
	}
	const frozenDsc = rootSpan[FROZEN_DSC_FIELD];
	if (frozenDsc) return applyLocalSampleRateToDsc(frozenDsc);
	if (spanIsNonRecordingSpan(rootSpan) && !hasSpansEnabled(client.getOptions())) {
		const capturedScope = getCapturedScopesOnSpan(rootSpan).scope;
		if (capturedScope) return applyLocalSampleRateToDsc({ ...getDynamicSamplingContextFromScope(client, capturedScope) });
	}
	const traceStateDsc = traceState?.get("sentry.dsc");
	const dscOnTraceState = traceStateDsc && baggageHeaderToDynamicSamplingContext(traceStateDsc);
	if (dscOnTraceState) return applyLocalSampleRateToDsc(dscOnTraceState);
	const dsc = getDynamicSamplingContextFromClient(span.spanContext().traceId, client);
	const source = rootSpanAttributes["sentry.source"] ?? rootSpanAttributes["sentry.span.source"];
	const name = rootSpanJson.description;
	if (source !== "url" && name) dsc.transaction = name;
	if (hasSpansEnabled()) {
		dsc.sampled = String(spanIsSampled(rootSpan));
		dsc.sample_rand = traceState?.get("sentry.sample_rand") ?? getCapturedScopesOnSpan(rootSpan).scope?.getPropagationContext().sampleRand.toString();
	}
	applyLocalSampleRateToDsc(dsc);
	client.emit("createDsc", dsc, rootSpan);
	return dsc;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/spans/beforeSendSpan.js
function isStreamedBeforeSendSpanCallback(callback) {
	return !!callback && typeof callback === "function" && "_streamed" in callback && !!callback._streamed;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/envelope.js
function createEnvelope(headers, items = []) {
	return [headers, items];
}
function addItemToEnvelope(envelope, newItem) {
	const [headers, items] = envelope;
	return [headers, [...items, newItem]];
}
function forEachEnvelopeItem(envelope, callback) {
	const envelopeItems = envelope[1];
	for (const envelopeItem of envelopeItems) {
		const envelopeItemType = envelopeItem[0].type;
		if (callback(envelopeItem, envelopeItemType)) return true;
	}
	return false;
}
function envelopeContainsItemType(envelope, types) {
	return forEachEnvelopeItem(envelope, (_, type) => types.includes(type));
}
function encodeUTF8(input) {
	const carrier = getSentryCarrier(GLOBAL_OBJ);
	return carrier.encodePolyfill ? carrier.encodePolyfill(input) : new TextEncoder().encode(input);
}
function serializeEnvelope(envelope) {
	const [envHeaders, items] = envelope;
	let parts = JSON.stringify(envHeaders);
	function append(next) {
		if (typeof parts === "string") parts = typeof next === "string" ? parts + next : [encodeUTF8(parts), next];
		else parts.push(typeof next === "string" ? encodeUTF8(next) : next);
	}
	for (const item of items) {
		const [itemHeaders, payload] = item;
		append(`
${JSON.stringify(itemHeaders)}
`);
		if (typeof payload === "string" || payload instanceof Uint8Array) append(payload);
		else {
			let stringifiedPayload;
			try {
				stringifiedPayload = JSON.stringify(payload);
			} catch {
				stringifiedPayload = JSON.stringify(normalize(payload));
			}
			append(stringifiedPayload);
		}
	}
	return typeof parts === "string" ? parts : concatBuffers(parts);
}
function concatBuffers(buffers) {
	const totalLength = buffers.reduce((acc, buf) => acc + buf.length, 0);
	const merged = new Uint8Array(totalLength);
	let offset = 0;
	for (const buffer of buffers) {
		merged.set(buffer, offset);
		offset += buffer.length;
	}
	return merged;
}
function createSpanEnvelopeItem(spanJson) {
	return [{ type: "span" }, spanJson];
}
function createAttachmentEnvelopeItem(attachment) {
	const buffer = typeof attachment.data === "string" ? encodeUTF8(attachment.data) : attachment.data;
	return [{
		type: "attachment",
		length: buffer.length,
		filename: attachment.filename,
		content_type: attachment.contentType,
		attachment_type: attachment.attachmentType
	}, buffer];
}
var DATA_CATEGORY_OVERRIDES = {
	sessions: "session",
	event: "error",
	client_report: "internal",
	user_report: "default",
	profile_chunk: "profile",
	replay_event: "replay",
	replay_recording: "replay",
	check_in: "monitor",
	raw_security: "security",
	log: "log_item",
	trace_metric: "metric"
};
function _isOverriddenType(type) {
	return type in DATA_CATEGORY_OVERRIDES;
}
function envelopeItemTypeToDataCategory(type) {
	return _isOverriddenType(type) ? DATA_CATEGORY_OVERRIDES[type] : type;
}
function getSdkMetadataForEnvelopeHeader(metadataOrEvent) {
	if (!metadataOrEvent?.sdk) return;
	const { name, version } = metadataOrEvent.sdk;
	return {
		name,
		version
	};
}
function createEventEnvelopeHeaders(event, sdkInfo, tunnel, dsn) {
	const dynamicSamplingContext = event.sdkProcessingMetadata?.dynamicSamplingContext;
	return {
		event_id: event.event_id,
		sent_at: new Date(safeDateNow()).toISOString(),
		...sdkInfo && { sdk: sdkInfo },
		...!!tunnel && dsn && { dsn: dsnToString(dsn) },
		...dynamicSamplingContext && { trace: dynamicSamplingContext }
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/envelope.js
function _enhanceEventWithSdkInfo(event, newSdkInfo) {
	if (!newSdkInfo) return event;
	const eventSdkInfo = event.sdk || {};
	event.sdk = {
		...eventSdkInfo,
		name: eventSdkInfo.name || newSdkInfo.name,
		version: eventSdkInfo.version || newSdkInfo.version,
		integrations: [...event.sdk?.integrations || [], ...newSdkInfo.integrations || []],
		packages: [...event.sdk?.packages || [], ...newSdkInfo.packages || []],
		settings: event.sdk?.settings || newSdkInfo.settings ? {
			...event.sdk?.settings,
			...newSdkInfo.settings
		} : void 0
	};
	return event;
}
function createSessionEnvelope(session, dsn, metadata, tunnel) {
	const sdkInfo = getSdkMetadataForEnvelopeHeader(metadata);
	return createEnvelope({
		sent_at: new Date(safeDateNow()).toISOString(),
		...sdkInfo && { sdk: sdkInfo },
		...!!tunnel && dsn && { dsn: dsnToString(dsn) }
	}, ["aggregates" in session ? [{ type: "sessions" }, session] : [{ type: "session" }, session.toJSON()]]);
}
function createEventEnvelope(event, dsn, metadata, tunnel) {
	const sdkInfo = getSdkMetadataForEnvelopeHeader(metadata);
	const eventType = event.type && event.type !== "replay_event" ? event.type : "event";
	_enhanceEventWithSdkInfo(event, metadata?.sdk);
	const envelopeHeaders = createEventEnvelopeHeaders(event, sdkInfo, tunnel, dsn);
	delete event.sdkProcessingMetadata;
	return createEnvelope(envelopeHeaders, [[{ type: eventType }, event]]);
}
function createSpanEnvelope(spans, client) {
	function dscHasRequiredProps(dsc2) {
		return !!dsc2.trace_id && !!dsc2.public_key;
	}
	const dsc = getDynamicSamplingContextFromSpan(spans[0]);
	const dsn = client?.getDsn();
	const tunnel = client?.getOptions().tunnel;
	const headers = {
		sent_at: new Date(safeDateNow()).toISOString(),
		...dscHasRequiredProps(dsc) && { trace: dsc },
		...!!tunnel && dsn && { dsn: dsnToString(dsn) }
	};
	const { beforeSendSpan, ignoreSpans } = client?.getOptions() || {};
	const filteredSpans = ignoreSpans?.length ? spans.filter((span) => {
		const json = spanToJSON(span);
		return !shouldIgnoreSpan({
			description: json.description,
			op: json.op,
			attributes: json.data
		}, ignoreSpans);
	}) : spans;
	const droppedSpans = spans.length - filteredSpans.length;
	if (droppedSpans) client?.recordDroppedEvent("before_send", "span", droppedSpans);
	const convertToSpanJSON = beforeSendSpan ? (span) => {
		const spanJson = spanToJSON(span);
		const processedSpan = !isStreamedBeforeSendSpanCallback(beforeSendSpan) ? beforeSendSpan(spanJson) : spanJson;
		if (!processedSpan) {
			showSpanDropWarning();
			return spanJson;
		}
		return processedSpan;
	} : spanToJSON;
	const items = [];
	for (const span of filteredSpans) {
		const spanJson = convertToSpanJSON(span);
		if (spanJson) items.push(createSpanEnvelopeItem(spanJson));
	}
	return createEnvelope(headers, items);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/logSpans.js
function logSpanStart(span) {
	if (!DEBUG_BUILD$3) return;
	const { description = "< unknown name >", op = "< unknown op >", parent_span_id: parentSpanId } = spanToJSON(span);
	const { spanId } = span.spanContext();
	const sampled = spanIsSampled(span);
	const rootSpan = getRootSpan(span);
	const isRootSpan = rootSpan === span;
	const header = `[Tracing] Starting ${sampled ? "sampled" : "unsampled"} ${isRootSpan ? "root " : ""}span`;
	const infoParts = [
		`op: ${op}`,
		`name: ${description}`,
		`ID: ${spanId}`
	];
	if (parentSpanId) infoParts.push(`parent ID: ${parentSpanId}`);
	if (!isRootSpan) {
		const { op: op2, description: description2 } = spanToJSON(rootSpan);
		infoParts.push(`root ID: ${rootSpan.spanContext().spanId}`);
		if (op2) infoParts.push(`root op: ${op2}`);
		if (description2) infoParts.push(`root description: ${description2}`);
	}
	debug$1.log(`${header}
  ${infoParts.join("\n  ")}`);
}
function logSpanEnd(span) {
	if (!DEBUG_BUILD$3) return;
	const { description = "< unknown name >", op = "< unknown op >" } = spanToJSON(span);
	const { spanId } = span.spanContext();
	const msg = `[Tracing] Finishing "${op}" ${getRootSpan(span) === span ? "root " : ""}span "${description}" with ID ${spanId}`;
	debug$1.log(msg);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/measurement.js
function timedEventsToMeasurements(events) {
	if (!events || events.length === 0) return;
	const measurements = {};
	events.forEach((event) => {
		const attributes = event.attributes || {};
		const unit = attributes[SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_UNIT];
		const value = attributes[SEMANTIC_ATTRIBUTE_SENTRY_MEASUREMENT_VALUE];
		if (typeof unit === "string" && typeof value === "number") measurements[event.name] = {
			value,
			unit
		};
	});
	return measurements;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/spans/hasSpanStreamingEnabled.js
function hasSpanStreamingEnabled(client) {
	return client.getOptions().traceLifecycle === "stream";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/sentrySpan.js
var MAX_SPAN_COUNT = 1e3;
var SentrySpan = class {
	/**
	* You should never call the constructor manually, always use `Sentry.startSpan()`
	* or other span methods.
	* @internal
	* @hideconstructor
	* @hidden
	*/
	constructor(spanContext = {}) {
		this._traceId = spanContext.traceId || generateTraceId();
		this._spanId = spanContext.spanId || generateSpanId();
		this._startTime = spanContext.startTimestamp || timestampInSeconds();
		this._links = spanContext.links;
		this._attributes = {};
		this.setAttributes({
			[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "manual",
			[SEMANTIC_ATTRIBUTE_SENTRY_OP]: spanContext.op,
			...spanContext.attributes
		});
		this._name = spanContext.name;
		if (spanContext.parentSpanId) this._parentSpanId = spanContext.parentSpanId;
		if ("sampled" in spanContext) this._sampled = spanContext.sampled;
		if (spanContext.endTimestamp) this._endTime = spanContext.endTimestamp;
		this._events = [];
		this._isStandaloneSpan = spanContext.isStandalone;
		if (this._endTime) this._onSpanEnded();
	}
	/** @inheritDoc */
	addLink(link) {
		if (this._links) this._links.push(link);
		else this._links = [link];
		return this;
	}
	/** @inheritDoc */
	addLinks(links) {
		if (this._links) this._links.push(...links);
		else this._links = links;
		return this;
	}
	/**
	* This should generally not be used,
	* but it is needed for being compliant with the OTEL Span interface.
	*
	* @hidden
	* @internal
	*/
	recordException(_exception, _time) {}
	/** @inheritdoc */
	spanContext() {
		const { _spanId: spanId, _traceId: traceId, _sampled: sampled } = this;
		return {
			spanId,
			traceId,
			traceFlags: sampled ? 1 : 0
		};
	}
	/** @inheritdoc */
	setAttribute(key, value) {
		if (value === void 0) delete this._attributes[key];
		else this._attributes[key] = value;
		return this;
	}
	/** @inheritdoc */
	setAttributes(attributes) {
		Object.keys(attributes).forEach((key) => this.setAttribute(key, attributes[key]));
		return this;
	}
	/**
	* This should generally not be used,
	* but we need it for browser tracing where we want to adjust the start time afterwards.
	* USE THIS WITH CAUTION!
	*
	* @hidden
	* @internal
	*/
	updateStartTime(timeInput) {
		this._startTime = spanTimeInputToSeconds(timeInput);
	}
	/**
	* @inheritDoc
	*/
	setStatus(value) {
		this._status = value;
		return this;
	}
	/**
	* @inheritDoc
	*/
	updateName(name) {
		this._name = name;
		if (!spanShouldInferOtelSource(this)) this.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "custom");
		return this;
	}
	/** @inheritdoc */
	end(endTimestamp) {
		if (this._endTime) return;
		this._endTime = spanTimeInputToSeconds(endTimestamp);
		logSpanEnd(this);
		this._onSpanEnded();
	}
	/**
	* Get JSON representation of this span.
	*
	* @hidden
	* @internal This method is purely for internal purposes and should not be used outside
	* of SDK code. If you need to get a JSON representation of a span,
	* use `spanToJSON(span)` instead.
	*/
	getSpanJSON() {
		return {
			data: this._attributes,
			description: this._name,
			op: this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_OP],
			parent_span_id: this._parentSpanId,
			span_id: this._spanId,
			start_timestamp: this._startTime,
			status: getStatusMessage(this._status),
			timestamp: this._endTime,
			trace_id: this._traceId,
			origin: this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
			profile_id: this._attributes[SEMANTIC_ATTRIBUTE_PROFILE_ID],
			exclusive_time: this._attributes[SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME],
			measurements: timedEventsToMeasurements(this._events),
			is_segment: this._isStandaloneSpan && getRootSpan(this) === this || void 0,
			segment_id: this._isStandaloneSpan ? getRootSpan(this).spanContext().spanId : void 0,
			links: convertSpanLinksForEnvelope(this._links)
		};
	}
	/**
	* Get {@link StreamedSpanJSON} representation of this span.
	*
	* @hidden
	* @internal This method is purely for internal purposes and should not be used outside
	* of SDK code. If you need to get a JSON representation of a span,
	* use `spanToStreamedSpanJSON(span)` instead.
	*/
	getStreamedSpanJSON() {
		return {
			name: this._name ?? "",
			span_id: this._spanId,
			trace_id: this._traceId,
			parent_span_id: this._parentSpanId,
			start_timestamp: this._startTime,
			end_timestamp: this._endTime ?? this._startTime,
			is_segment: this._isStandaloneSpan || this === getRootSpan(this),
			status: getSimpleStatusMessage(this._status),
			attributes: this._attributes,
			links: getStreamedSpanLinks(this._links)
		};
	}
	/** @inheritdoc */
	isRecording() {
		return !this._endTime && !!this._sampled;
	}
	/**
	* @inheritdoc
	*/
	addEvent(name, attributesOrStartTime, startTime) {
		DEBUG_BUILD$3 && debug$1.log("[Tracing] Adding an event to span:", name);
		const time = isSpanTimeInput(attributesOrStartTime) ? attributesOrStartTime : startTime || timestampInSeconds();
		const attributes = isSpanTimeInput(attributesOrStartTime) ? {} : attributesOrStartTime || {};
		const event = {
			name,
			time: spanTimeInputToSeconds(time),
			attributes
		};
		this._events.push(event);
		return this;
	}
	/**
	* This method should generally not be used,
	* but for now we need a way to publicly check if the `_isStandaloneSpan` flag is set.
	* USE THIS WITH CAUTION!
	* @internal
	* @hidden
	* @experimental
	*/
	isStandaloneSpan() {
		return !!this._isStandaloneSpan;
	}
	/** Emit `spanEnd` when the span is ended. */
	_onSpanEnded() {
		const client = getClient();
		if (client) {
			client.emit("spanEnd", this);
			if (!this._isStandaloneSpan) client.emit("afterSpanEnd", this);
		}
		if (!(this._isStandaloneSpan || this === getRootSpan(this))) return;
		if (this._isStandaloneSpan) {
			if (this._sampled) sendSpanEnvelope(createSpanEnvelope([this], client));
			else {
				DEBUG_BUILD$3 && debug$1.log("[Tracing] Discarding standalone span because its trace was not chosen to be sampled.");
				if (client) client.recordDroppedEvent("sample_rate", "span");
			}
			return;
		} else if (client && hasSpanStreamingEnabled(client)) {
			client.emit("afterSegmentSpanEnd", this);
			return;
		}
		const transactionEvent = this._convertSpanToTransaction();
		if (transactionEvent) (getCapturedScopesOnSpan(this).scope || getCurrentScope()).captureEvent(transactionEvent);
	}
	/**
	* Finish the transaction & prepare the event to send to Sentry.
	*/
	_convertSpanToTransaction() {
		if (!isFullFinishedSpan(spanToJSON(this))) return;
		if (!this._name) {
			DEBUG_BUILD$3 && debug$1.warn("Transaction has no name, falling back to `<unlabeled transaction>`.");
			this._name = "<unlabeled transaction>";
		}
		const { scope: capturedSpanScope, isolationScope: capturedSpanIsolationScope } = getCapturedScopesOnSpan(this);
		const normalizedRequest = capturedSpanScope?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
		if (this._sampled !== true) return;
		const spans = getSpanDescendants(this).filter((span) => span !== this && !isStandaloneSpan(span)).map((span) => spanToJSON(span)).filter(isFullFinishedSpan);
		const source = this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
		delete this._attributes[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
		let hasGenAiSpans = false;
		spans.forEach((span) => {
			delete span.data[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
			if (span.op?.startsWith("gen_ai.")) hasGenAiSpans = true;
		});
		const transaction = {
			contexts: { trace: spanToTransactionTraceContext(this) },
			spans: spans.length > MAX_SPAN_COUNT ? spans.sort((a, b) => a.start_timestamp - b.start_timestamp).slice(0, MAX_SPAN_COUNT) : spans,
			start_timestamp: this._startTime,
			timestamp: this._endTime,
			transaction: this._name,
			type: "transaction",
			sdkProcessingMetadata: {
				capturedSpanScope,
				capturedSpanIsolationScope,
				dynamicSamplingContext: getDynamicSamplingContextFromSpan(this),
				hasGenAiSpans
			},
			request: normalizedRequest,
			...source && { transaction_info: { source } }
		};
		const measurements = timedEventsToMeasurements(this._events);
		if (measurements && Object.keys(measurements).length) {
			DEBUG_BUILD$3 && debug$1.log("[Measurements] Adding measurements to transaction event", JSON.stringify(measurements, void 0, 2));
			transaction.measurements = measurements;
		}
		return transaction;
	}
};
function isSpanTimeInput(value) {
	return value && typeof value === "number" || value instanceof Date || Array.isArray(value);
}
function isFullFinishedSpan(input) {
	return !!input.start_timestamp && !!input.timestamp && !!input.span_id && !!input.trace_id;
}
function isStandaloneSpan(span) {
	return span instanceof SentrySpan && span.isStandaloneSpan();
}
function sendSpanEnvelope(envelope) {
	const client = getClient();
	if (!client) return;
	const spanItems = envelope[1];
	if (!spanItems || spanItems.length === 0) {
		client.recordDroppedEvent("before_send", "span");
		return;
	}
	client.sendEnvelope(envelope);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/sampling.js
function sampleSpan(options, samplingContext, sampleRand) {
	if (!hasSpansEnabled(options)) return [false];
	let localSampleRateWasApplied = void 0;
	let sampleRate;
	if (typeof options.tracesSampler === "function") {
		sampleRate = options.tracesSampler({
			...samplingContext,
			inheritOrSampleWith: (fallbackSampleRate) => {
				if (typeof samplingContext.parentSampleRate === "number") return samplingContext.parentSampleRate;
				if (typeof samplingContext.parentSampled === "boolean") return Number(samplingContext.parentSampled);
				return fallbackSampleRate;
			}
		});
		localSampleRateWasApplied = true;
	} else if (samplingContext.parentSampled !== void 0) sampleRate = samplingContext.parentSampled;
	else if (typeof options.tracesSampleRate !== "undefined") {
		sampleRate = options.tracesSampleRate;
		localSampleRateWasApplied = true;
	}
	const parsedSampleRate = parseSampleRate(sampleRate);
	if (parsedSampleRate === void 0) {
		DEBUG_BUILD$3 && debug$1.warn(`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(sampleRate)} of type ${JSON.stringify(typeof sampleRate)}.`);
		return [false];
	}
	if (!parsedSampleRate) {
		DEBUG_BUILD$3 && debug$1.log(`[Tracing] Discarding transaction because ${typeof options.tracesSampler === "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`);
		return [
			false,
			parsedSampleRate,
			localSampleRateWasApplied
		];
	}
	const shouldSample = sampleRand < parsedSampleRate;
	if (!shouldSample) DEBUG_BUILD$3 && debug$1.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(sampleRate)})`);
	return [
		shouldSample,
		parsedSampleRate,
		localSampleRateWasApplied
	];
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/trace.js
var SUPPRESS_TRACING_KEY = "__SENTRY_SUPPRESS_TRACING__";
function startInactiveSpan(options) {
	const acs = getAcs();
	if (acs.startInactiveSpan) return acs.startInactiveSpan(options);
	const spanArguments = parseSentrySpanArguments(options);
	const { forceTransaction, parentSpan: customParentSpan } = options;
	return (options.scope ? (callback) => withScope(options.scope, callback) : customParentSpan !== void 0 ? (callback) => withActiveSpan(customParentSpan, callback) : (callback) => callback())(() => {
		const scope = getCurrentScope();
		const parentSpan = getParentSpan(scope, customParentSpan);
		const client = getClient();
		if (options.onlyIfParent && !parentSpan) return startMissingRequiredParentSpan(scope, client);
		return createChildOrRootSpan({
			parentSpan,
			spanArguments,
			forceTransaction,
			scope
		});
	});
}
function withActiveSpan(span, callback) {
	const acs = getAcs();
	if (acs.withActiveSpan) return acs.withActiveSpan(span, callback);
	return withScope((scope) => {
		_setSpanForScope(scope, span || void 0);
		return callback(scope);
	});
}
function startMissingRequiredParentSpan(scope, client) {
	client?.recordDroppedEvent("no_parent_span", "span");
	const span = new SentryNonRecordingSpan({ traceId: scope.getPropagationContext().traceId });
	setCapturedScopesOnSpan(span, scope, getIsolationScope());
	return span;
}
function createChildOrRootSpan({ parentSpan, spanArguments, forceTransaction, scope }) {
	const isolationScope = getIsolationScope();
	if (!hasSpansEnabled()) {
		const scopePropagationContext = {
			...isolationScope.getPropagationContext(),
			...scope.getPropagationContext()
		};
		const span2 = new SentryNonRecordingSpan({ traceId: parentSpan ? parentSpan.spanContext().traceId : scopePropagationContext.traceId });
		if (parentSpan && !forceTransaction) addChildSpanToSpan(parentSpan, span2);
		setCapturedScopesOnSpan(span2, scope, isolationScope);
		return span2;
	}
	const client = getClient();
	if (_shouldIgnoreStreamedSpan(client, spanArguments)) {
		if (!_isTracingSuppressed(scope)) client?.recordDroppedEvent("ignored", "span");
		const ignoredSpan = new SentryNonRecordingSpan({
			dropReason: "ignored",
			traceId: parentSpan?.spanContext().traceId ?? scope.getPropagationContext().traceId
		});
		setCapturedScopesOnSpan(ignoredSpan, scope, isolationScope);
		return ignoredSpan;
	}
	let span;
	if (parentSpan && !forceTransaction) {
		span = _startChildSpan(parentSpan, scope, spanArguments, isolationScope);
		addChildSpanToSpan(parentSpan, span);
	} else if (parentSpan) {
		const dsc = getDynamicSamplingContextFromSpan(parentSpan);
		const { traceId, spanId: parentSpanId } = parentSpan.spanContext();
		const parentSampled = spanIsSampled(parentSpan);
		span = _startRootSpan({
			traceId,
			parentSpanId,
			...spanArguments
		}, scope, isolationScope, parentSampled);
		freezeDscOnSpan(span, dsc);
	} else {
		const { traceId, dsc, parentSpanId, sampled: parentSampled } = {
			...isolationScope.getPropagationContext(),
			...scope.getPropagationContext()
		};
		span = _startRootSpan({
			traceId,
			parentSpanId,
			...spanArguments
		}, scope, isolationScope, parentSampled);
		if (dsc) freezeDscOnSpan(span, dsc);
	}
	logSpanStart(span);
	return span;
}
function parseSentrySpanArguments(options) {
	const initialCtx = {
		isStandalone: (options.experimental || {}).standalone,
		...options
	};
	if (options.startTime) {
		const ctx = { ...initialCtx };
		ctx.startTimestamp = spanTimeInputToSeconds(options.startTime);
		delete ctx.startTime;
		return ctx;
	}
	return initialCtx;
}
function getAcs() {
	return getAsyncContextStrategy(getMainCarrier());
}
function _startRootSpan(spanArguments, scope, isolationScope, parentSampled) {
	const client = getClient();
	const options = client?.getOptions() || {};
	const { name = "" } = spanArguments;
	const mutableSpanSamplingData = {
		spanAttributes: { ...spanArguments.attributes },
		spanName: name,
		parentSampled
	};
	client?.emit("beforeSampling", mutableSpanSamplingData, { decision: false });
	const finalParentSampled = mutableSpanSamplingData.parentSampled ?? parentSampled;
	const finalAttributes = mutableSpanSamplingData.spanAttributes;
	const currentPropagationContext = scope.getPropagationContext();
	const isTracingSuppressed = _isTracingSuppressed(scope);
	const [sampled, sampleRate, localSampleRateWasApplied] = isTracingSuppressed ? [false] : sampleSpan(options, {
		name,
		parentSampled: finalParentSampled,
		attributes: finalAttributes,
		parentSampleRate: parseSampleRate(currentPropagationContext.dsc?.sample_rate)
	}, currentPropagationContext.sampleRand);
	const rootSpan = new SentrySpan({
		...spanArguments,
		attributes: {
			[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "custom",
			[SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]: sampleRate !== void 0 && localSampleRateWasApplied ? sampleRate : void 0,
			...finalAttributes
		},
		sampled
	});
	if (!sampled && client && !isTracingSuppressed) {
		DEBUG_BUILD$3 && debug$1.log("[Tracing] Discarding root span because its trace was not chosen to be sampled.");
		client.recordDroppedEvent("sample_rate", hasSpanStreamingEnabled(client) ? "span" : "transaction");
	}
	setCapturedScopesOnSpan(rootSpan, scope, isolationScope);
	if (client) client.emit("spanStart", rootSpan);
	return rootSpan;
}
function _startChildSpan(parentSpan, scope, spanArguments, isolationScope) {
	const { spanId, traceId } = parentSpan.spanContext();
	const isTracingSuppressed = _isTracingSuppressed(scope);
	const sampled = isTracingSuppressed ? false : spanIsSampled(parentSpan);
	const childSpan = sampled ? new SentrySpan({
		...spanArguments,
		parentSpanId: spanId,
		traceId,
		sampled
	}) : new SentryNonRecordingSpan({ traceId });
	addChildSpanToSpan(parentSpan, childSpan);
	setCapturedScopesOnSpan(childSpan, scope, isolationScope);
	const client = getClient();
	if (!client) return childSpan;
	if (hasSpanStreamingEnabled(client) && spanIsNonRecordingSpan(childSpan)) {
		if (spanIsNonRecordingSpan(parentSpan) && parentSpan.dropReason) {
			childSpan.dropReason = parentSpan.dropReason;
			client.recordDroppedEvent(parentSpan.dropReason, "span");
		} else if (!isTracingSuppressed) {
			childSpan.dropReason = "sample_rate";
			client.recordDroppedEvent("sample_rate", "span");
		}
	}
	client.emit("spanStart", childSpan);
	if (spanArguments.endTimestamp) {
		client.emit("spanEnd", childSpan);
		client.emit("afterSpanEnd", childSpan);
	}
	return childSpan;
}
function getParentSpan(scope, customParentSpan) {
	if (customParentSpan) return customParentSpan;
	if (customParentSpan === null) return;
	const span = _getSpanForScope(scope);
	if (!span) return;
	const client = getClient();
	if ((client ? client.getOptions() : {}).parentSpanIsAlwaysRootSpan) return getRootSpan(span);
	return span;
}
function _shouldIgnoreStreamedSpan(client, spanArguments) {
	const ignoreSpans = client?.getOptions().ignoreSpans;
	if (!client || !hasSpanStreamingEnabled(client) || !ignoreSpans?.length) return false;
	return shouldIgnoreSpan({
		description: spanArguments.name || "",
		op: spanArguments.attributes?.["sentry.op"] || spanArguments.op,
		attributes: spanArguments.attributes
	}, ignoreSpans);
}
function _isTracingSuppressed(scope) {
	return scope.getScopeData().sdkProcessingMetadata[SUPPRESS_TRACING_KEY] === true;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/idleSpan.js
var TRACING_DEFAULTS = {
	idleTimeout: 1e3,
	finalTimeout: 3e4,
	childSpanTimeout: 15e3
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/scopeData.js
function applyScopeDataToEvent(event, data) {
	const { fingerprint, span, breadcrumbs, sdkProcessingMetadata } = data;
	applyDataToEvent(event, data);
	if (span) applySpanToEvent(event, span);
	applyFingerprintToEvent(event, fingerprint);
	applyBreadcrumbsToEvent(event, breadcrumbs);
	applySdkMetadataToEvent(event, sdkProcessingMetadata);
}
function mergeScopeData(data, mergeData) {
	const { extra, tags, attributes, user, contexts, level, sdkProcessingMetadata, breadcrumbs, fingerprint, eventProcessors, attachments, propagationContext, transactionName, span } = mergeData;
	mergeAndOverwriteScopeData(data, "extra", extra);
	mergeAndOverwriteScopeData(data, "tags", tags);
	mergeAndOverwriteScopeData(data, "attributes", attributes);
	mergeAndOverwriteScopeData(data, "user", user);
	mergeAndOverwriteScopeData(data, "contexts", contexts);
	data.sdkProcessingMetadata = merge(data.sdkProcessingMetadata, sdkProcessingMetadata, 2);
	if (level) data.level = level;
	if (transactionName) data.transactionName = transactionName;
	if (span) data.span = span;
	if (breadcrumbs.length) data.breadcrumbs = [...data.breadcrumbs, ...breadcrumbs];
	if (fingerprint.length) data.fingerprint = [...data.fingerprint, ...fingerprint];
	if (eventProcessors.length) data.eventProcessors = [...data.eventProcessors, ...eventProcessors];
	if (attachments.length) data.attachments = [...data.attachments, ...attachments];
	data.propagationContext = {
		...data.propagationContext,
		...propagationContext
	};
}
function mergeAndOverwriteScopeData(data, prop, mergeVal) {
	data[prop] = merge(data[prop], mergeVal, 1);
}
function getCombinedScopeData(isolationScope, currentScope) {
	const scopeData = getGlobalScope().getScopeData();
	isolationScope && mergeScopeData(scopeData, isolationScope.getScopeData());
	currentScope && mergeScopeData(scopeData, currentScope.getScopeData());
	return scopeData;
}
function applyDataToEvent(event, data) {
	const { extra, tags, user, contexts, level, transactionName } = data;
	if (Object.keys(extra).length) event.extra = {
		...extra,
		...event.extra
	};
	if (Object.keys(tags).length) event.tags = {
		...tags,
		...event.tags
	};
	if (Object.keys(user).length) event.user = {
		...user,
		...event.user
	};
	if (Object.keys(contexts).length) event.contexts = {
		...contexts,
		...event.contexts
	};
	if (level) event.level = level;
	if (transactionName && event.type !== "transaction") event.transaction = transactionName;
}
function applyBreadcrumbsToEvent(event, breadcrumbs) {
	const mergedBreadcrumbs = [...event.breadcrumbs || [], ...breadcrumbs];
	event.breadcrumbs = mergedBreadcrumbs.length ? mergedBreadcrumbs : void 0;
}
function applySdkMetadataToEvent(event, sdkProcessingMetadata) {
	event.sdkProcessingMetadata = {
		...event.sdkProcessingMetadata,
		...sdkProcessingMetadata
	};
}
function applySpanToEvent(event, span) {
	event.contexts = {
		trace: spanToTraceContext(span),
		...event.contexts
	};
	event.sdkProcessingMetadata = {
		dynamicSamplingContext: getDynamicSamplingContextFromSpan(span),
		...event.sdkProcessingMetadata
	};
	const transactionName = spanToJSON(getRootSpan(span)).description;
	if (transactionName && !event.transaction && event.type === "transaction") event.transaction = transactionName;
}
function applyFingerprintToEvent(event, fingerprint) {
	event.fingerprint = event.fingerprint ? Array.isArray(event.fingerprint) ? event.fingerprint : [event.fingerprint] : [];
	if (fingerprint) event.fingerprint = event.fingerprint.concat(fingerprint);
	if (!event.fingerprint.length) delete event.fingerprint;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/spans/captureSpan.js
function safeSetSpanJSONAttributes(spanJSON, newAttributes) {
	const originalAttributes = spanJSON.attributes ?? (spanJSON.attributes = {});
	Object.entries(newAttributes).forEach(([key, value]) => {
		if (value != null && !(key in originalAttributes)) originalAttributes[key] = value;
	});
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/syncpromise.js
var STATE_PENDING = 0;
var STATE_RESOLVED = 1;
var STATE_REJECTED = 2;
function resolvedSyncPromise(value) {
	return new SyncPromise((resolve) => {
		resolve(value);
	});
}
function rejectedSyncPromise(reason) {
	return new SyncPromise((_, reject) => {
		reject(reason);
	});
}
var SyncPromise = class SyncPromise {
	constructor(executor) {
		this._state = STATE_PENDING;
		this._handlers = [];
		this._runExecutor(executor);
	}
	/** @inheritdoc */
	then(onfulfilled, onrejected) {
		return new SyncPromise((resolve, reject) => {
			this._handlers.push([
				false,
				(result) => {
					if (!onfulfilled) resolve(result);
					else try {
						resolve(onfulfilled(result));
					} catch (e) {
						reject(e);
					}
				},
				(reason) => {
					if (!onrejected) reject(reason);
					else try {
						resolve(onrejected(reason));
					} catch (e) {
						reject(e);
					}
				}
			]);
			this._executeHandlers();
		});
	}
	/** @inheritdoc */
	catch(onrejected) {
		return this.then((val) => val, onrejected);
	}
	/** @inheritdoc */
	finally(onfinally) {
		return new SyncPromise((resolve, reject) => {
			let val;
			let isRejected;
			return this.then((value) => {
				isRejected = false;
				val = value;
				if (onfinally) onfinally();
			}, (reason) => {
				isRejected = true;
				val = reason;
				if (onfinally) onfinally();
			}).then(() => {
				if (isRejected) {
					reject(val);
					return;
				}
				resolve(val);
			});
		});
	}
	/** Excute the resolve/reject handlers. */
	_executeHandlers() {
		if (this._state === STATE_PENDING) return;
		const cachedHandlers = this._handlers.slice();
		this._handlers = [];
		cachedHandlers.forEach((handler) => {
			if (handler[0]) return;
			if (this._state === STATE_RESOLVED) handler[1](this._value);
			if (this._state === STATE_REJECTED) handler[2](this._value);
			handler[0] = true;
		});
	}
	/** Run the executor for the SyncPromise. */
	_runExecutor(executor) {
		const setResult = (state, value) => {
			if (this._state !== STATE_PENDING) return;
			if (isThenable(value)) {
				value.then(resolve, reject);
				return;
			}
			this._state = state;
			this._value = value;
			this._executeHandlers();
		};
		const resolve = (value) => {
			setResult(STATE_RESOLVED, value);
		};
		const reject = (reason) => {
			setResult(STATE_REJECTED, reason);
		};
		try {
			executor(resolve, reject);
		} catch (e) {
			reject(e);
		}
	}
};
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/eventProcessors.js
function notifyEventProcessors(processors, event, hint, index = 0) {
	try {
		const result = _notifyEventProcessors(event, hint, processors, index);
		return isThenable(result) ? result : resolvedSyncPromise(result);
	} catch (error) {
		return rejectedSyncPromise(error);
	}
}
function _notifyEventProcessors(event, hint, processors, index) {
	const processor = processors[index];
	if (!event || !processor) return event;
	const result = processor({ ...event }, hint);
	DEBUG_BUILD$3 && result === null && debug$1.log(`Event processor "${processor.id || "?"}" dropped event`);
	if (isThenable(result)) return result.then((final) => _notifyEventProcessors(final, hint, processors, index + 1));
	return _notifyEventProcessors(result, hint, processors, index + 1);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/debug-ids.js
var parsedStackResults;
var lastSentryKeysCount;
var lastNativeKeysCount;
var cachedFilenameDebugIds;
function getFilenameToDebugIdMap(stackParser) {
	const sentryDebugIdMap = GLOBAL_OBJ._sentryDebugIds;
	const nativeDebugIdMap = GLOBAL_OBJ._debugIds;
	if (!sentryDebugIdMap && !nativeDebugIdMap) return {};
	const sentryDebugIdKeys = sentryDebugIdMap ? Object.keys(sentryDebugIdMap) : [];
	const nativeDebugIdKeys = nativeDebugIdMap ? Object.keys(nativeDebugIdMap) : [];
	if (cachedFilenameDebugIds && sentryDebugIdKeys.length === lastSentryKeysCount && nativeDebugIdKeys.length === lastNativeKeysCount) return cachedFilenameDebugIds;
	lastSentryKeysCount = sentryDebugIdKeys.length;
	lastNativeKeysCount = nativeDebugIdKeys.length;
	cachedFilenameDebugIds = {};
	if (!parsedStackResults) parsedStackResults = {};
	const processDebugIds = (debugIdKeys, debugIdMap) => {
		for (const key of debugIdKeys) {
			const debugId = debugIdMap[key];
			const result = parsedStackResults?.[key];
			if (result && cachedFilenameDebugIds && debugId) {
				cachedFilenameDebugIds[result[0]] = debugId;
				if (parsedStackResults) parsedStackResults[key] = [result[0], debugId];
			} else if (debugId) {
				const parsedStack = stackParser(key);
				for (let i = parsedStack.length - 1; i >= 0; i--) {
					const filename = parsedStack[i]?.filename;
					if (filename && cachedFilenameDebugIds && parsedStackResults) {
						cachedFilenameDebugIds[filename] = debugId;
						parsedStackResults[key] = [filename, debugId];
						break;
					}
				}
			}
		}
	};
	if (sentryDebugIdMap) processDebugIds(sentryDebugIdKeys, sentryDebugIdMap);
	if (nativeDebugIdMap) processDebugIds(nativeDebugIdKeys, nativeDebugIdMap);
	return cachedFilenameDebugIds;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/prepareEvent.js
function prepareEvent(options, event, hint, scope, client, isolationScope) {
	const { normalizeDepth = 3, normalizeMaxBreadth = 1e3 } = options;
	const prepared = {
		...event,
		event_id: event.event_id || hint.event_id || uuid4(),
		timestamp: event.timestamp || dateTimestampInSeconds()
	};
	const integrations = hint.integrations || options.integrations.map((i) => i.name);
	applyClientOptions(prepared, options);
	applyIntegrationsMetadata(prepared, integrations);
	if (client) client.emit("applyFrameMetadata", event);
	if (event.type === void 0) applyDebugIds(prepared, options.stackParser);
	const finalScope = getFinalScope(scope, hint.captureContext);
	if (hint.mechanism) addExceptionMechanism(prepared, hint.mechanism);
	const clientEventProcessors = client ? client.getEventProcessors() : [];
	const data = getCombinedScopeData(isolationScope, finalScope);
	const attachments = [...hint.attachments || [], ...data.attachments];
	if (attachments.length) hint.attachments = attachments;
	applyScopeDataToEvent(prepared, data);
	const eventProcessors = [...clientEventProcessors, ...data.eventProcessors];
	return (hint.data && hint.data.__sentry__ === true ? resolvedSyncPromise(prepared) : notifyEventProcessors(eventProcessors, prepared, hint)).then((evt) => {
		if (evt) applyDebugMeta(evt);
		if (typeof normalizeDepth === "number" && normalizeDepth > 0) return normalizeEvent(evt, normalizeDepth, normalizeMaxBreadth);
		return evt;
	});
}
function applyClientOptions(event, options) {
	const { environment, release, dist, maxValueLength } = options;
	event.environment = event.environment || environment || "production";
	if (!event.release && release) event.release = release;
	if (!event.dist && dist) event.dist = dist;
	const request = event.request;
	if (request?.url && maxValueLength) request.url = truncate(request.url, maxValueLength);
	if (maxValueLength) event.exception?.values?.forEach((exception) => {
		if (exception.value) exception.value = truncate(exception.value, maxValueLength);
	});
}
function applyDebugIds(event, stackParser) {
	const filenameDebugIdMap = getFilenameToDebugIdMap(stackParser);
	event.exception?.values?.forEach((exception) => {
		exception.stacktrace?.frames?.forEach((frame) => {
			if (frame.filename) frame.debug_id = filenameDebugIdMap[frame.filename];
		});
	});
}
function applyDebugMeta(event) {
	const filenameDebugIdMap = {};
	event.exception?.values?.forEach((exception) => {
		exception.stacktrace?.frames?.forEach((frame) => {
			if (frame.debug_id) {
				if (frame.abs_path) filenameDebugIdMap[frame.abs_path] = frame.debug_id;
				else if (frame.filename) filenameDebugIdMap[frame.filename] = frame.debug_id;
				delete frame.debug_id;
			}
		});
	});
	if (Object.keys(filenameDebugIdMap).length === 0) return;
	event.debug_meta = event.debug_meta || {};
	event.debug_meta.images = event.debug_meta.images || [];
	const images = event.debug_meta.images;
	Object.entries(filenameDebugIdMap).forEach(([filename, debug_id]) => {
		images.push({
			type: "sourcemap",
			code_file: filename,
			debug_id
		});
	});
}
function applyIntegrationsMetadata(event, integrationNames) {
	if (integrationNames.length > 0) {
		event.sdk = event.sdk || {};
		event.sdk.integrations = [...event.sdk.integrations || [], ...integrationNames];
	}
}
function normalizeEvent(event, depth, maxBreadth) {
	if (!event) return null;
	const normalized = {
		...event,
		...event.breadcrumbs && { breadcrumbs: event.breadcrumbs.map((b) => ({
			...b,
			...b.data && { data: normalize(b.data, depth, maxBreadth) }
		})) },
		...event.user && { user: normalize(event.user, depth, maxBreadth) },
		...event.contexts && { contexts: normalize(event.contexts, depth, maxBreadth) },
		...event.extra && { extra: normalize(event.extra, depth, maxBreadth) }
	};
	if (event.contexts?.trace && normalized.contexts) {
		normalized.contexts.trace = event.contexts.trace;
		if (event.contexts.trace.data) normalized.contexts.trace.data = normalize(event.contexts.trace.data, depth, maxBreadth);
	}
	if (event.spans) normalized.spans = event.spans.map((span) => {
		return {
			...span,
			...span.data && { data: normalize(span.data, depth, maxBreadth) }
		};
	});
	if (event.contexts?.flags && normalized.contexts) normalized.contexts.flags = normalize(event.contexts.flags, 3, maxBreadth);
	return normalized;
}
function getFinalScope(scope, captureContext) {
	if (!captureContext) return scope;
	const finalScope = scope ? scope.clone() : new Scope();
	finalScope.update(captureContext);
	return finalScope;
}
function parseEventHintOrCaptureContext(hint) {
	if (!hint) return;
	if (hintIsScopeOrFunction(hint)) return { captureContext: hint };
	if (hintIsScopeContext(hint)) return { captureContext: hint };
	return hint;
}
function hintIsScopeOrFunction(hint) {
	return hint instanceof Scope || typeof hint === "function";
}
var captureContextKeys = [
	"user",
	"level",
	"extra",
	"contexts",
	"tags",
	"fingerprint",
	"propagationContext"
];
function hintIsScopeContext(hint) {
	return Object.keys(hint).some((key) => captureContextKeys.includes(key));
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/exports.js
function captureException(exception, hint) {
	return getCurrentScope().captureException(exception, parseEventHintOrCaptureContext(hint));
}
function captureEvent(event, hint) {
	return getCurrentScope().captureEvent(event, hint);
}
function setContext(name, context) {
	getIsolationScope().setContext(name, context);
}
function lastEventId() {
	return getIsolationScope().lastEventId();
}
function startSession(context) {
	const isolationScope = getIsolationScope();
	const { user } = getCombinedScopeData(isolationScope, getCurrentScope());
	const { userAgent } = GLOBAL_OBJ.navigator || {};
	const session = makeSession({
		user,
		...userAgent && { userAgent },
		...context
	});
	const currentSession = isolationScope.getSession();
	if (currentSession?.status === "ok") updateSession(currentSession, { status: "exited" });
	endSession();
	isolationScope.setSession(session);
	return session;
}
function endSession() {
	const isolationScope = getIsolationScope();
	const session = getCurrentScope().getSession() || isolationScope.getSession();
	if (session) closeSession(session);
	_sendSessionUpdate();
	isolationScope.setSession();
}
function _sendSessionUpdate() {
	const isolationScope = getIsolationScope();
	const client = getClient();
	const session = isolationScope.getSession();
	if (session && client) client.captureSession(session);
}
function captureSession(end = false) {
	if (end) {
		endSession();
		return;
	}
	_sendSessionUpdate();
}
function getBaseApiEndpoint(dsn) {
	const protocol = dsn.protocol ? `${dsn.protocol}:` : "";
	const port = dsn.port ? `:${dsn.port}` : "";
	return `${protocol}//${dsn.host}${port}${dsn.path ? `/${dsn.path}` : ""}/api/`;
}
function _getIngestEndpoint(dsn) {
	return `${getBaseApiEndpoint(dsn)}${dsn.projectId}/envelope/`;
}
function _encodedAuth(dsn, sdkInfo) {
	const params = { sentry_version: "7" };
	if (dsn.publicKey) params.sentry_key = dsn.publicKey;
	if (sdkInfo) params.sentry_client = `${sdkInfo.name}/${sdkInfo.version}`;
	return new URLSearchParams(params).toString();
}
function getEnvelopeEndpointWithUrlEncodedAuth(dsn, tunnel, sdkInfo) {
	return tunnel ? tunnel : `${_getIngestEndpoint(dsn)}?${_encodedAuth(dsn, sdkInfo)}`;
}
function getReportDialogEndpoint(dsnLike, dialogOptions) {
	const dsn = makeDsn(dsnLike);
	if (!dsn) return "";
	const endpoint = `${getBaseApiEndpoint(dsn)}embed/error-page/`;
	let encodedOptions = `dsn=${dsnToString(dsn)}`;
	for (const key in dialogOptions) {
		if (key === "dsn") continue;
		if (key === "onClose") continue;
		if (key === "user") {
			const user = dialogOptions.user;
			if (!user) continue;
			if (user.name) encodedOptions += `&name=${encodeURIComponent(user.name)}`;
			if (user.email) encodedOptions += `&email=${encodeURIComponent(user.email)}`;
		} else encodedOptions += `&${encodeURIComponent(key)}=${encodeURIComponent(dialogOptions[key])}`;
	}
	return `${endpoint}?${encodedOptions}`;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/integration.js
var installedIntegrations = [];
function filterDuplicates(integrations) {
	const integrationsByName = {};
	integrations.forEach((currentInstance) => {
		const { name } = currentInstance;
		const existingInstance = integrationsByName[name];
		if (existingInstance && !existingInstance.isDefaultInstance && currentInstance.isDefaultInstance) return;
		integrationsByName[name] = currentInstance;
	});
	return Object.values(integrationsByName);
}
function getIntegrationsToSetup(options) {
	const defaultIntegrations = options.defaultIntegrations || [];
	const userIntegrations = options.integrations;
	defaultIntegrations.forEach((integration) => {
		integration.isDefaultInstance = true;
	});
	let integrations;
	if (Array.isArray(userIntegrations)) integrations = [...defaultIntegrations, ...userIntegrations];
	else if (typeof userIntegrations === "function") {
		const resolvedUserIntegrations = userIntegrations(defaultIntegrations);
		integrations = Array.isArray(resolvedUserIntegrations) ? resolvedUserIntegrations : [resolvedUserIntegrations];
	} else integrations = defaultIntegrations;
	return filterDuplicates(integrations);
}
function setupIntegrations(client, integrations) {
	const integrationIndex = {};
	integrations.forEach((integration) => {
		if (integration?.beforeSetup) integration.beforeSetup(client);
	});
	integrations.forEach((integration) => {
		if (integration) setupIntegration(client, integration, integrationIndex);
	});
	return integrationIndex;
}
function afterSetupIntegrations(client, integrations) {
	for (const integration of integrations) if (integration?.afterAllSetup) integration.afterAllSetup(client);
}
function setupIntegration(client, integration, integrationIndex) {
	if (integrationIndex[integration.name]) {
		DEBUG_BUILD$3 && debug$1.log(`Integration skipped because it was already installed: ${integration.name}`);
		return;
	}
	integrationIndex[integration.name] = integration;
	if (!installedIntegrations.includes(integration.name) && typeof integration.setupOnce === "function") {
		integration.setupOnce();
		installedIntegrations.push(integration.name);
	}
	if (integration.setup && typeof integration.setup === "function") integration.setup(client);
	if (typeof integration.preprocessEvent === "function") {
		const callback = integration.preprocessEvent.bind(integration);
		client.on("preprocessEvent", (event, hint) => callback(event, hint, client));
	}
	if (typeof integration.processEvent === "function") {
		const callback = integration.processEvent.bind(integration);
		const processor = Object.assign((event, hint) => callback(event, hint, client), { id: integration.name });
		client.addEventProcessor(processor);
	}
	["processSpan", "processSegmentSpan"].forEach((hook) => {
		const callback = integration[hook];
		if (typeof callback === "function") client.on(hook, (span) => callback.call(integration, span, client));
	});
	DEBUG_BUILD$3 && debug$1.log(`Integration installed: ${integration.name}`);
}
function defineIntegration(fn) {
	return fn;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/env.js
function isBrowserBundle() {
	return typeof __SENTRY_BROWSER_BUNDLE__ !== "undefined" && !!__SENTRY_BROWSER_BUNDLE__;
}
function getSDKSource() {
	/*! __SENTRY_SDK_SOURCE__ */
	return "npm";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/node.js
function isNodeEnv() {
	return !isBrowserBundle() && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/isBrowser.js
function isBrowser() {
	return typeof window !== "undefined" && (!isNodeEnv() || isElectronNodeRenderer());
}
function isElectronNodeRenderer() {
	return GLOBAL_OBJ.process?.type === "renderer";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/logs/envelope.js
function createLogContainerEnvelopeItem(items, inferUserData) {
	const inferSetting = inferUserData ? "auto" : "never";
	return [{
		type: "log",
		item_count: items.length,
		content_type: "application/vnd.sentry.items.log+json"
	}, {
		version: 2,
		...isBrowser() && { ingest_settings: {
			infer_ip: inferSetting,
			infer_user_agent: inferSetting
		} },
		items
	}];
}
function createLogEnvelope(logs, metadata, tunnel, dsn, inferUserData) {
	const headers = {};
	if (metadata?.sdk) headers.sdk = {
		name: metadata.sdk.name,
		version: metadata.sdk.version
	};
	if (!!tunnel && !!dsn) headers.dsn = dsnToString(dsn);
	return createEnvelope(headers, [createLogContainerEnvelopeItem(logs, inferUserData)]);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/logs/internal.js
function _INTERNAL_flushLogsBuffer(client, maybeLogBuffer) {
	const logBuffer = maybeLogBuffer ?? _INTERNAL_getLogBuffer(client) ?? [];
	if (logBuffer.length === 0) return;
	const clientOptions = client.getOptions();
	const envelope = createLogEnvelope(logBuffer, clientOptions._metadata, clientOptions.tunnel, client.getDsn(), client.getDataCollectionOptions().userInfo);
	_getBufferMap$1().set(client, []);
	client.emit("flushLogs");
	client.sendEnvelope(envelope);
}
function _INTERNAL_getLogBuffer(client) {
	return _getBufferMap$1().get(client);
}
function _getBufferMap$1() {
	return getGlobalSingleton("clientToLogBufferMap", () => /* @__PURE__ */ new WeakMap());
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/metrics/envelope.js
function createMetricContainerEnvelopeItem(items, inferUserData) {
	const inferSetting = inferUserData ? "auto" : "never";
	return [{
		type: "trace_metric",
		item_count: items.length,
		content_type: "application/vnd.sentry.items.trace-metric+json"
	}, {
		version: 2,
		...isBrowser() && { ingest_settings: {
			infer_ip: inferSetting,
			infer_user_agent: inferSetting
		} },
		items
	}];
}
function createMetricEnvelope(metrics, metadata, tunnel, dsn, inferUserData) {
	const headers = {};
	if (metadata?.sdk) headers.sdk = {
		name: metadata.sdk.name,
		version: metadata.sdk.version
	};
	if (!!tunnel && !!dsn) headers.dsn = dsnToString(dsn);
	return createEnvelope(headers, [createMetricContainerEnvelopeItem(metrics, inferUserData)]);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/metrics/internal.js
function _INTERNAL_flushMetricsBuffer(client, maybeMetricBuffer) {
	const metricBuffer = maybeMetricBuffer ?? _INTERNAL_getMetricBuffer(client) ?? [];
	if (metricBuffer.length === 0) return;
	const clientOptions = client.getOptions();
	const envelope = createMetricEnvelope(metricBuffer, clientOptions._metadata, clientOptions.tunnel, client.getDsn(), client.getDataCollectionOptions().userInfo);
	_getBufferMap().set(client, []);
	client.emit("flushMetrics");
	client.sendEnvelope(envelope);
}
function _INTERNAL_getMetricBuffer(client) {
	return _getBufferMap().get(client);
}
function _getBufferMap() {
	return getGlobalSingleton("clientToMetricBufferMap", () => /* @__PURE__ */ new WeakMap());
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/spans/spanJsonToStreamedSpan.js
function spanJsonToSerializedStreamedSpan(span) {
	return streamedSpanJsonToSerializedSpan({
		trace_id: span.trace_id,
		span_id: span.span_id,
		parent_span_id: span.parent_span_id,
		name: span.description || "",
		start_timestamp: span.start_timestamp,
		end_timestamp: span.timestamp || span.start_timestamp,
		status: !span.status || span.status === "ok" || span.status === "cancelled" ? "ok" : "error",
		is_segment: false,
		attributes: { ...span.data },
		links: span.links
	});
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/tracing/spans/extractGenAiSpans.js
function extractGenAiSpansFromEvent(event, client) {
	if (event.type !== "transaction" || !event.spans?.length || !event.sdkProcessingMetadata?.hasGenAiSpans || !client.getOptions().streamGenAiSpans || hasSpanStreamingEnabled(client)) return;
	const genAiSpans = [];
	const remainingSpans = [];
	for (const span of event.spans) if (span.op?.startsWith("gen_ai.")) genAiSpans.push(spanJsonToSerializedStreamedSpan(span));
	else remainingSpans.push(span);
	if (genAiSpans.length === 0) return;
	event.spans = remainingSpans;
	const inferSetting = client.getDataCollectionOptions().userInfo ? "auto" : "never";
	return [{
		type: "span",
		item_count: genAiSpans.length,
		content_type: "application/vnd.sentry.items.span.v2+json"
	}, {
		version: 2,
		...isBrowser() && { ingest_settings: {
			infer_ip: inferSetting,
			infer_user_agent: inferSetting
		} },
		items: genAiSpans
	}];
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/timer.js
function safeUnref(timer) {
	if (typeof timer === "object" && typeof timer.unref === "function") timer.unref();
	return timer;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/promisebuffer.js
var SENTRY_BUFFER_FULL_ERROR = /* @__PURE__ */ Symbol.for("SentryBufferFullError");
function makePromiseBuffer(limit = 100) {
	const buffer = /* @__PURE__ */ new Set();
	function isReady() {
		return buffer.size < limit;
	}
	function remove(task) {
		buffer.delete(task);
	}
	function add(taskProducer) {
		if (!isReady()) return rejectedSyncPromise(SENTRY_BUFFER_FULL_ERROR);
		const task = taskProducer();
		buffer.add(task);
		task.then(() => remove(task), () => remove(task));
		return task;
	}
	function drain(timeout) {
		if (!buffer.size) return resolvedSyncPromise(true);
		const drainPromise = Promise.allSettled(Array.from(buffer)).then(() => true);
		if (!timeout) return drainPromise;
		const promises = [drainPromise, new Promise((resolve) => safeUnref(setTimeout(() => resolve(false), timeout)))];
		return Promise.race(promises);
	}
	return {
		get $() {
			return Array.from(buffer);
		},
		add,
		drain
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/ratelimit.js
var DEFAULT_RETRY_AFTER = 60 * 1e3;
function parseRetryAfterHeader(header, now = safeDateNow()) {
	const headerDelay = parseInt(`${header}`, 10);
	if (!isNaN(headerDelay)) return headerDelay * 1e3;
	const headerDate = Date.parse(`${header}`);
	if (!isNaN(headerDate)) return headerDate - now;
	return DEFAULT_RETRY_AFTER;
}
function disabledUntil(limits, dataCategory) {
	return limits[dataCategory] || limits.all || 0;
}
function isRateLimited(limits, dataCategory, now = safeDateNow()) {
	return disabledUntil(limits, dataCategory) > now;
}
function updateRateLimits(limits, { statusCode, headers }, now = safeDateNow()) {
	const updatedRateLimits = { ...limits };
	const rateLimitHeader = headers?.["x-sentry-rate-limits"];
	const retryAfterHeader = headers?.["retry-after"];
	if (rateLimitHeader) for (const limit of rateLimitHeader.trim().split(",")) {
		const [retryAfter, categories, , , namespaces] = limit.split(":", 5);
		const headerDelay = parseInt(retryAfter, 10);
		const delay = (!isNaN(headerDelay) ? headerDelay : 60) * 1e3;
		if (!categories) updatedRateLimits.all = now + delay;
		else for (const category of categories.split(";")) if (category === "metric_bucket") {
			if (!namespaces || namespaces.split(";").includes("custom")) updatedRateLimits[category] = now + delay;
		} else updatedRateLimits[category] = now + delay;
	}
	else if (retryAfterHeader) updatedRateLimits.all = now + parseRetryAfterHeader(retryAfterHeader, now);
	else if (statusCode === 429) updatedRateLimits.all = now + 60 * 1e3;
	return updatedRateLimits;
}
function createTransport(options, makeRequest, buffer = makePromiseBuffer(options.bufferSize || 64)) {
	let rateLimits = {};
	const flush = (timeout) => buffer.drain(timeout);
	function send(envelope) {
		const filteredEnvelopeItems = [];
		forEachEnvelopeItem(envelope, (item, type) => {
			const dataCategory = envelopeItemTypeToDataCategory(type);
			if (isRateLimited(rateLimits, dataCategory)) options.recordDroppedEvent("ratelimit_backoff", dataCategory);
			else filteredEnvelopeItems.push(item);
		});
		if (filteredEnvelopeItems.length === 0) return Promise.resolve({});
		const filteredEnvelope = createEnvelope(envelope[0], filteredEnvelopeItems);
		const recordEnvelopeLoss = (reason) => {
			if (envelopeContainsItemType(filteredEnvelope, ["client_report"])) {
				DEBUG_BUILD$3 && debug$1.warn(`Dropping client report. Will not send outcomes (reason: ${reason}).`);
				return;
			}
			forEachEnvelopeItem(filteredEnvelope, (item, type) => {
				options.recordDroppedEvent(reason, envelopeItemTypeToDataCategory(type));
			});
		};
		const requestTask = () => makeRequest({ body: serializeEnvelope(filteredEnvelope) }).then((response) => {
			if (response.statusCode === 413) {
				DEBUG_BUILD$3 && debug$1.error("Sentry responded with status code 413. Envelope was discarded due to exceeding size limits.");
				recordEnvelopeLoss("send_error");
				return response;
			}
			if (DEBUG_BUILD$3 && response.statusCode !== void 0 && (response.statusCode < 200 || response.statusCode >= 300)) debug$1.warn(`Sentry responded with status code ${response.statusCode} to sent event.`);
			rateLimits = updateRateLimits(rateLimits, response);
			return response;
		}, (error) => {
			recordEnvelopeLoss("network_error");
			DEBUG_BUILD$3 && debug$1.error("Encountered error running transport request:", error);
			throw error;
		});
		return buffer.add(requestTask).then((result) => result, (error) => {
			if (error === SENTRY_BUFFER_FULL_ERROR) {
				DEBUG_BUILD$3 && debug$1.error("Skipped sending event because buffer is full.");
				recordEnvelopeLoss("queue_overflow");
				return Promise.resolve({});
			} else throw error;
		});
	}
	return {
		send,
		flush
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/clientreport.js
function createClientReportEnvelope(discarded_events, dsn, timestamp) {
	const clientReportItem = [{ type: "client_report" }, {
		timestamp: timestamp || dateTimestampInSeconds(),
		discarded_events
	}];
	return createEnvelope(dsn ? { dsn } : {}, [clientReportItem]);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/eventUtils.js
function getPossibleEventMessages(event) {
	const possibleMessages = [];
	if (event.message) possibleMessages.push(event.message);
	try {
		const lastException = event.exception.values[event.exception.values.length - 1];
		if (lastException?.value) {
			possibleMessages.push(lastException.value);
			if (lastException.type) possibleMessages.push(`${lastException.type}: ${lastException.value}`);
		}
	} catch {}
	return possibleMessages;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/transactionEvent.js
function convertTransactionEventToSpanJson(event) {
	const { trace_id, parent_span_id, span_id, status, origin, data, op } = event.contexts?.trace ?? {};
	return {
		data: data ?? {},
		description: event.transaction,
		op,
		parent_span_id,
		span_id: span_id ?? "",
		start_timestamp: event.start_timestamp ?? 0,
		status,
		timestamp: event.timestamp,
		trace_id: trace_id ?? "",
		origin,
		profile_id: data?.[SEMANTIC_ATTRIBUTE_PROFILE_ID],
		exclusive_time: data?.[SEMANTIC_ATTRIBUTE_EXCLUSIVE_TIME],
		measurements: event.measurements,
		is_segment: true
	};
}
function convertSpanJsonToTransactionEvent(span) {
	return {
		type: "transaction",
		timestamp: span.timestamp,
		start_timestamp: span.start_timestamp,
		transaction: span.description,
		contexts: { trace: {
			trace_id: span.trace_id,
			span_id: span.span_id,
			parent_span_id: span.parent_span_id,
			op: span.op,
			status: span.status,
			origin: span.origin,
			data: {
				...span.data,
				...span.profile_id && { ["sentry.profile_id"]: span.profile_id },
				...span.exclusive_time && { ["sentry.exclusive_time"]: span.exclusive_time }
			}
		} },
		measurements: span.measurements
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/data-collection/filtering-snippets.js
var PII_HEADER_SNIPPETS = [
	"forwarded",
	"-ip",
	"remote-",
	"via",
	"-user"
];
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/data-collection/defaultPiiToCollectionOptions.js
function defaultPiiToCollectionOptions(sendDefaultPii) {
	return sendDefaultPii === true ? {
		userInfo: true,
		cookies: true,
		httpHeaders: {
			request: true,
			response: true
		},
		httpBodies: [
			"incomingRequest",
			"outgoingRequest",
			"incomingResponse",
			"outgoingResponse"
		],
		queryParams: true,
		genAI: {
			inputs: true,
			outputs: true
		},
		stackFrameVariables: true,
		frameContextLines: 7
	} : {
		userInfo: false,
		cookies: { deny: PII_HEADER_SNIPPETS },
		httpHeaders: {
			request: { deny: PII_HEADER_SNIPPETS },
			response: { deny: PII_HEADER_SNIPPETS }
		},
		httpBodies: [],
		queryParams: { deny: PII_HEADER_SNIPPETS },
		genAI: {
			inputs: false,
			outputs: false
		},
		stackFrameVariables: true,
		frameContextLines: 7
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/data-collection/resolveDataCollectionOptions.js
var DEFAULTS = {
	userInfo: true,
	cookies: true,
	httpHeaders: {
		request: true,
		response: true
	},
	httpBodies: [
		"incomingRequest",
		"outgoingRequest",
		"incomingResponse",
		"outgoingResponse"
	],
	queryParams: true,
	genAI: {
		inputs: true,
		outputs: true
	},
	stackFrameVariables: true,
	frameContextLines: 5
};
function resolveDataCollectionOptions(options) {
	const base = options.dataCollection != null ? DEFAULTS : defaultPiiToCollectionOptions(options.sendDefaultPii);
	const dc = options.dataCollection ?? {};
	return {
		userInfo: dc.userInfo ?? base.userInfo,
		cookies: dc.cookies ?? base.cookies,
		httpHeaders: {
			request: dc.httpHeaders?.request ?? base.httpHeaders.request,
			response: dc.httpHeaders?.response ?? base.httpHeaders.response
		},
		httpBodies: dc.httpBodies ?? base.httpBodies,
		queryParams: dc.queryParams ?? base.queryParams,
		genAI: {
			inputs: dc.genAI?.inputs ?? base.genAI.inputs,
			outputs: dc.genAI?.outputs ?? base.genAI.outputs
		},
		stackFrameVariables: dc.stackFrameVariables ?? base.stackFrameVariables,
		frameContextLines: dc.frameContextLines ?? base.frameContextLines
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/client.js
var ALREADY_SEEN_ERROR = "Not capturing exception because it's already been captured.";
var MISSING_RELEASE_FOR_SESSION_ERROR = "Discarded session because of missing or non-string release";
var INTERNAL_ERROR_SYMBOL = /* @__PURE__ */ Symbol.for("SentryInternalError");
var DO_NOT_SEND_EVENT_SYMBOL = /* @__PURE__ */ Symbol.for("SentryDoNotSendEventError");
var DEFAULT_FLUSH_INTERVAL = 5e3;
function _makeInternalError(message) {
	return {
		message,
		[INTERNAL_ERROR_SYMBOL]: true
	};
}
function _makeDoNotSendEventError(message) {
	return {
		message,
		[DO_NOT_SEND_EVENT_SYMBOL]: true
	};
}
function _isInternalError(error) {
	return !!error && typeof error === "object" && INTERNAL_ERROR_SYMBOL in error;
}
function _isDoNotSendEventError(error) {
	return !!error && typeof error === "object" && DO_NOT_SEND_EVENT_SYMBOL in error;
}
function setupWeightBasedFlushing(client, afterCaptureHook, flushHook, estimateSizeFn, flushFn) {
	let weight = 0;
	let flushTimeout;
	let isTimerActive = false;
	client.on(flushHook, () => {
		weight = 0;
		clearTimeout(flushTimeout);
		isTimerActive = false;
	});
	client.on(afterCaptureHook, (item) => {
		weight += estimateSizeFn(item);
		if (weight >= 8e5) flushFn(client);
		else if (!isTimerActive) {
			const flushInterval = client.getOptions()._flushInterval ?? DEFAULT_FLUSH_INTERVAL;
			if (flushInterval > 0) {
				isTimerActive = true;
				flushTimeout = safeUnref(setTimeout(() => {
					flushFn(client);
				}, flushInterval));
			}
		}
	});
	client.on("flush", () => {
		flushFn(client);
	});
}
var Client = class {
	/**
	* Initializes this client instance.
	*
	* @param options Options for the client.
	*/
	constructor(options) {
		this._options = options;
		this._integrations = {};
		this._numProcessing = 0;
		this._outcomes = {};
		this._hooks = {};
		this._eventProcessors = [];
		this._promiseBuffer = makePromiseBuffer(options.transportOptions?.bufferSize ?? 64);
		this._dataCollection = resolveDataCollectionOptions(options);
		if (options.dsn) this._dsn = makeDsn(options.dsn);
		else DEBUG_BUILD$3 && debug$1.warn("No DSN provided, client will not send events.");
		if (this._dsn) {
			const url = getEnvelopeEndpointWithUrlEncodedAuth(this._dsn, options.tunnel, options._metadata ? options._metadata.sdk : void 0);
			this._transport = options.transport({
				tunnel: this._options.tunnel,
				recordDroppedEvent: this.recordDroppedEvent.bind(this),
				...options.transportOptions,
				url
			});
		}
		this._options.enableLogs = this._options.enableLogs ?? this._options._experiments?.enableLogs;
		if (this._options.enableLogs) setupWeightBasedFlushing(this, "afterCaptureLog", "flushLogs", estimateLogSizeInBytes, _INTERNAL_flushLogsBuffer);
		if (this._options.enableMetrics ?? this._options._experiments?.enableMetrics ?? true) setupWeightBasedFlushing(this, "afterCaptureMetric", "flushMetrics", estimateMetricSizeInBytes, _INTERNAL_flushMetricsBuffer);
	}
	/**
	* Captures an exception event and sends it to Sentry.
	*
	* Unlike `captureException` exported from every SDK, this method requires that you pass it the current scope.
	*/
	captureException(exception, hint, scope) {
		const eventId = uuid4();
		if (checkOrSetAlreadyCaught(exception)) {
			DEBUG_BUILD$3 && debug$1.log(ALREADY_SEEN_ERROR);
			return eventId;
		}
		const hintWithEventId = {
			event_id: eventId,
			...hint
		};
		this._process(() => this.eventFromException(exception, hintWithEventId).then((event) => this._captureEvent(event, hintWithEventId, scope)).then((res) => res), "error");
		return hintWithEventId.event_id;
	}
	/**
	* Captures a message event and sends it to Sentry.
	*
	* Unlike `captureMessage` exported from every SDK, this method requires that you pass it the current scope.
	*/
	captureMessage(message, level, hint, currentScope) {
		const hintWithEventId = {
			event_id: uuid4(),
			...hint
		};
		const eventMessage = isParameterizedString(message) ? message : String(message);
		const isMessage = isPrimitive(message);
		const promisedEvent = isMessage ? this.eventFromMessage(eventMessage, level, hintWithEventId) : this.eventFromException(message, hintWithEventId);
		this._process(() => promisedEvent.then((event) => this._captureEvent(event, hintWithEventId, currentScope)), isMessage ? "unknown" : "error");
		return hintWithEventId.event_id;
	}
	/**
	* Captures a manually created event and sends it to Sentry.
	*
	* Unlike `captureEvent` exported from every SDK, this method requires that you pass it the current scope.
	*/
	captureEvent(event, hint, currentScope) {
		const eventId = uuid4();
		if (hint?.originalException && checkOrSetAlreadyCaught(hint.originalException)) {
			DEBUG_BUILD$3 && debug$1.log(ALREADY_SEEN_ERROR);
			return eventId;
		}
		const hintWithEventId = {
			event_id: eventId,
			...hint
		};
		const sdkProcessingMetadata = event.sdkProcessingMetadata || {};
		const capturedSpanScope = sdkProcessingMetadata.capturedSpanScope;
		const capturedSpanIsolationScope = sdkProcessingMetadata.capturedSpanIsolationScope;
		const dataCategory = getDataCategoryByType(event.type);
		this._process(() => this._captureEvent(event, hintWithEventId, capturedSpanScope || currentScope, capturedSpanIsolationScope), dataCategory);
		return hintWithEventId.event_id;
	}
	/**
	* Captures a session.
	*/
	captureSession(session) {
		this.sendSession(session);
		updateSession(session, { init: false });
	}
	/**
	* Get the current Dsn.
	*/
	getDsn() {
		return this._dsn;
	}
	/**
	* Get the current options.
	*/
	getOptions() {
		return this._options;
	}
	/**
	* Get the resolved data collection configuration.
	*/
	getDataCollectionOptions() {
		return this._dataCollection;
	}
	/**
	* Get the SDK metadata.
	* @see SdkMetadata
	*/
	getSdkMetadata() {
		return this._options._metadata;
	}
	/**
	* Returns the transport that is used by the client.
	* Please note that the transport gets lazy initialized so it will only be there once the first event has been sent.
	*/
	getTransport() {
		return this._transport;
	}
	/**
	* Wait for all events to be sent or the timeout to expire, whichever comes first.
	*
	* @param timeout Maximum time in ms the client should wait for events to be flushed. Omitting this parameter will
	*   cause the client to wait until all events are sent before resolving the promise.
	* @returns A promise that will resolve with `true` if all events are sent before the timeout, or `false` if there are
	* still events in the queue when the timeout is reached.
	*/
	async flush(timeout) {
		const transport = this._transport;
		this.emit("flush");
		if (!transport) return true;
		const clientFinished = await this._isClientDoneProcessing(timeout);
		const transportFlushed = await transport.flush(timeout);
		return clientFinished && transportFlushed;
	}
	/**
	* Flush the event queue and set the client to `enabled = false`. See {@link Client.flush}.
	*
	* @param {number} timeout Maximum time in ms the client should wait before shutting down. Omitting this parameter will cause
	*   the client to wait until all events are sent before disabling itself.
	* @returns {Promise<boolean>} A promise which resolves to `true` if the flush completes successfully before the timeout, or `false` if
	* it doesn't.
	*/
	async close(timeout) {
		_INTERNAL_flushLogsBuffer(this);
		const result = await this.flush(timeout);
		this.getOptions().enabled = false;
		this.emit("close");
		return result;
	}
	/**
	* Get all installed event processors.
	*/
	getEventProcessors() {
		return this._eventProcessors;
	}
	/**
	* Adds an event processor that applies to any event processed by this client.
	*/
	addEventProcessor(eventProcessor) {
		this._eventProcessors.push(eventProcessor);
	}
	/**
	* Initialize this client.
	* Call this after the client was set on a scope.
	*/
	init() {
		if (this._isEnabled() || this._options.integrations.some(({ name }) => name.startsWith("Spotlight"))) this._setupIntegrations();
	}
	/**
	* Gets an installed integration by its name.
	*
	* @returns {Integration|undefined} The installed integration or `undefined` if no integration with that `name` was installed.
	*/
	getIntegrationByName(integrationName) {
		return this._integrations[integrationName];
	}
	/**
	* Returns the names of all installed integrations.
	*/
	getIntegrationNames() {
		return Object.keys(this._integrations);
	}
	/**
	* Add an integration to the client.
	* This can be used to e.g. lazy load integrations.
	* In most cases, this should not be necessary,
	* and you're better off just passing the integrations via `integrations: []` at initialization time.
	* However, if you find the need to conditionally load & add an integration, you can use `addIntegration` to do so.
	*/
	addIntegration(integration) {
		const isAlreadyInstalled = this._integrations[integration.name];
		if (!isAlreadyInstalled && integration.beforeSetup) integration.beforeSetup(this);
		setupIntegration(this, integration, this._integrations);
		if (!isAlreadyInstalled) afterSetupIntegrations(this, [integration]);
	}
	/**
	* Send a fully prepared event to Sentry.
	*/
	sendEvent(event, hint = {}) {
		this.emit("beforeSendEvent", event, hint);
		const genAiSpanItem = extractGenAiSpansFromEvent(event, this);
		let env = createEventEnvelope(event, this._dsn, this._options._metadata, this._options.tunnel);
		for (const attachment of hint.attachments || []) env = addItemToEnvelope(env, createAttachmentEnvelopeItem(attachment));
		if (genAiSpanItem) env = addItemToEnvelope(env, genAiSpanItem);
		this.sendEnvelope(env).then((sendResponse) => this.emit("afterSendEvent", event, sendResponse));
	}
	/**
	* Send a session or session aggregrates to Sentry.
	*/
	sendSession(session) {
		const { release: clientReleaseOption, environment: clientEnvironmentOption = DEFAULT_ENVIRONMENT } = this._options;
		if ("aggregates" in session) {
			const sessionAttrs = session.attrs || {};
			if (!sessionAttrs.release && !clientReleaseOption) {
				DEBUG_BUILD$3 && debug$1.warn(MISSING_RELEASE_FOR_SESSION_ERROR);
				return;
			}
			sessionAttrs.release = sessionAttrs.release || clientReleaseOption;
			sessionAttrs.environment = sessionAttrs.environment || clientEnvironmentOption;
			session.attrs = sessionAttrs;
		} else {
			if (!session.release && !clientReleaseOption) {
				DEBUG_BUILD$3 && debug$1.warn(MISSING_RELEASE_FOR_SESSION_ERROR);
				return;
			}
			session.release = session.release || clientReleaseOption;
			session.environment = session.environment || clientEnvironmentOption;
		}
		this.emit("beforeSendSession", session);
		const env = createSessionEnvelope(session, this._dsn, this._options._metadata, this._options.tunnel);
		this.sendEnvelope(env);
	}
	/**
	* Record on the client that an event got dropped (ie, an event that will not be sent to Sentry).
	*/
	recordDroppedEvent(reason, category, count = 1) {
		if (this._options.sendClientReports) {
			const key = `${reason}:${category}`;
			DEBUG_BUILD$3 && debug$1.log(`Recording outcome: "${key}"${count > 1 ? ` (${count} times)` : ""}`);
			this._outcomes[key] = (this._outcomes[key] || 0) + count;
		}
	}
	/**
	* Register a hook on this client.
	*/
	on(hook, callback) {
		const hookCallbacks = this._hooks[hook] = this._hooks[hook] || /* @__PURE__ */ new Set();
		const uniqueCallback = (...args) => callback(...args);
		hookCallbacks.add(uniqueCallback);
		return () => {
			hookCallbacks.delete(uniqueCallback);
		};
	}
	/**
	* Emit a hook that was previously registered via `on()`.
	*/
	emit(hook, ...rest) {
		const callbacks = this._hooks[hook];
		if (callbacks) callbacks.forEach((callback) => callback(...rest));
	}
	/**
	* Send an envelope to Sentry.
	*/
	async sendEnvelope(envelope) {
		this.emit("beforeEnvelope", envelope);
		if (this._isEnabled() && this._transport) try {
			return await this._transport.send(envelope);
		} catch (reason) {
			DEBUG_BUILD$3 && debug$1.error("Error while sending envelope:", reason);
			return {};
		}
		DEBUG_BUILD$3 && debug$1.error("Transport disabled");
		return {};
	}
	/**
	* Register a cleanup function to be called when the client is disposed.
	* This is useful for integrations that need to clean up global state.
	*
	* NOTE: This is a no-op in the base `Client` class. Subclasses like `ServerRuntimeClient`
	* override this method to actually register and execute cleanup callbacks.
	*/
	registerCleanup(callback) {}
	/**
	* Disposes of the client and releases all resources.
	*
	* Subclasses should override this method to clean up their own resources, including invoking
	* any callbacks registered via {@link Client.registerCleanup}. The base implementation is a
	* no-op and does NOT execute registered cleanup callbacks.
	*
	* After calling dispose(), the client should not be used anymore.
	*/
	dispose() {}
	/** Setup integrations for this client. */
	_setupIntegrations() {
		const { integrations } = this._options;
		this._integrations = setupIntegrations(this, integrations);
		afterSetupIntegrations(this, integrations);
	}
	/** Updates existing session based on the provided event */
	_updateSessionFromEvent(session, event) {
		let crashed = event.level === "fatal";
		let errored = false;
		const exceptions = event.exception?.values;
		if (exceptions) {
			errored = true;
			crashed = false;
			for (const ex of exceptions) if (ex.mechanism?.handled === false) {
				crashed = true;
				break;
			}
		}
		const sessionNonTerminal = session.status === "ok";
		if (sessionNonTerminal && session.errors === 0 || sessionNonTerminal && crashed) {
			updateSession(session, {
				...crashed && { status: "crashed" },
				errors: session.errors || Number(errored || crashed)
			});
			this.captureSession(session);
		}
	}
	/**
	* Determine if the client is finished processing. Returns a promise because it will wait `timeout` ms before saying
	* "no" (resolving to `false`) in order to give the client a chance to potentially finish first.
	*
	* @param timeout The time, in ms, after which to resolve to `false` if the client is still busy. Passing `0` (or not
	* passing anything) will make the promise wait as long as it takes for processing to finish before resolving to
	* `true`.
	* @returns A promise which will resolve to `true` if processing is already done or finishes before the timeout, and
	* `false` otherwise
	*/
	async _isClientDoneProcessing(timeout) {
		let ticked = 0;
		while (!timeout || ticked < timeout) {
			await new Promise((resolve) => setTimeout(resolve, 1));
			if (!this._numProcessing) return true;
			ticked++;
		}
		return false;
	}
	/** Determines whether this SDK is enabled and a transport is present. */
	_isEnabled() {
		return this.getOptions().enabled !== false && this._transport !== void 0;
	}
	/**
	* Adds common information to events.
	*
	* The information includes release and environment from `options`,
	* breadcrumbs and context (extra, tags and user) from the scope.
	*
	* Information that is already present in the event is never overwritten. For
	* nested objects, such as the context, keys are merged.
	*
	* @param event The original event.
	* @param hint May contain additional information about the original exception.
	* @param currentScope A scope containing event metadata.
	* @returns A new event with more information.
	*/
	_prepareEvent(event, hint, currentScope, isolationScope) {
		const options = this.getOptions();
		const integrations = this.getIntegrationNames();
		if (!hint.integrations && integrations.length) hint.integrations = integrations;
		this.emit("preprocessEvent", event, hint);
		if (!event.type) isolationScope.setLastEventId(event.event_id || hint.event_id);
		return prepareEvent(options, event, hint, currentScope, this, isolationScope).then((evt) => {
			if (evt === null) return evt;
			this.emit("postprocessEvent", evt, hint);
			evt.contexts = {
				trace: {
					...evt.contexts?.trace,
					...getTraceContextFromScope(currentScope)
				},
				...evt.contexts
			};
			evt.sdkProcessingMetadata = {
				dynamicSamplingContext: getDynamicSamplingContextFromScope(this, currentScope),
				...evt.sdkProcessingMetadata
			};
			return evt;
		});
	}
	/**
	* Processes the event and logs an error in case of rejection
	* @param event
	* @param hint
	* @param scope
	*/
	_captureEvent(event, hint = {}, currentScope = getCurrentScope(), isolationScope = getIsolationScope()) {
		if (DEBUG_BUILD$3 && isErrorEvent(event)) debug$1.log(`Captured error event \`${getPossibleEventMessages(event)[0] || "<unknown>"}\``);
		return this._processEvent(event, hint, currentScope, isolationScope).then((finalEvent) => {
			return finalEvent.event_id;
		}, (reason) => {
			if (DEBUG_BUILD$3) if (_isDoNotSendEventError(reason)) debug$1.log(reason.message);
			else if (_isInternalError(reason)) debug$1.warn(reason.message);
			else debug$1.warn(reason);
		});
	}
	/**
	* Processes an event (either error or message) and sends it to Sentry.
	*
	* This also adds breadcrumbs and context information to the event. However,
	* platform specific meta data (such as the User's IP address) must be added
	* by the SDK implementor.
	*
	*
	* @param event The event to send to Sentry.
	* @param hint May contain additional information about the original exception.
	* @param currentScope A scope containing event metadata.
	* @returns A SyncPromise that resolves with the event or rejects in case event was/will not be send.
	*/
	_processEvent(event, hint, currentScope, isolationScope) {
		const options = this.getOptions();
		const { sampleRate } = options;
		const isTransaction = isTransactionEvent(event);
		const isError = isErrorEvent(event);
		const beforeSendLabel = `before send for type \`${event.type || "error"}\``;
		const parsedSampleRate = typeof sampleRate === "undefined" ? void 0 : parseSampleRate(sampleRate);
		if (isError && typeof parsedSampleRate === "number" && safeMathRandom() > parsedSampleRate) {
			this.recordDroppedEvent("sample_rate", "error");
			return rejectedSyncPromise(_makeDoNotSendEventError(`Discarding event because it's not included in the random sample (sampling rate = ${sampleRate})`));
		}
		const dataCategory = getDataCategoryByType(event.type);
		return this._prepareEvent(event, hint, currentScope, isolationScope).then((prepared) => {
			if (prepared === null) {
				this.recordDroppedEvent("event_processor", dataCategory);
				throw _makeDoNotSendEventError("An event processor returned `null`, will not send event.");
			}
			if (hint.data?.__sentry__ === true) return prepared;
			return _validateBeforeSendResult(processBeforeSend(this, options, prepared, hint), beforeSendLabel);
		}).then((processedEvent) => {
			if (processedEvent === null) {
				this.recordDroppedEvent("before_send", dataCategory);
				if (isTransaction) {
					const spanCount = 1 + (event.spans || []).length;
					this.recordDroppedEvent("before_send", "span", spanCount);
				}
				throw _makeDoNotSendEventError(`${beforeSendLabel} returned \`null\`, will not send event.`);
			}
			const session = currentScope.getSession() || isolationScope.getSession();
			if (isError && session) this._updateSessionFromEvent(session, processedEvent);
			if (isTransaction) {
				const droppedSpanCount = (processedEvent.sdkProcessingMetadata?.spanCountBeforeProcessing || 0) - (processedEvent.spans ? processedEvent.spans.length : 0);
				if (droppedSpanCount > 0) this.recordDroppedEvent("before_send", "span", droppedSpanCount);
			}
			const transactionInfo = processedEvent.transaction_info;
			if (isTransaction && transactionInfo && processedEvent.transaction !== event.transaction) {
				const source = "custom";
				processedEvent.transaction_info = {
					...transactionInfo,
					source
				};
			}
			this.sendEvent(processedEvent, hint);
			return processedEvent;
		}).then(null, (reason) => {
			if (_isDoNotSendEventError(reason) || _isInternalError(reason)) throw reason;
			this.captureException(reason, {
				mechanism: {
					handled: false,
					type: "internal"
				},
				data: { __sentry__: true },
				originalException: reason
			});
			throw _makeInternalError(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${reason}`);
		});
	}
	/**
	* Occupies the client with processing and event
	*/
	_process(taskProducer, dataCategory) {
		this._numProcessing++;
		this._promiseBuffer.add(taskProducer).then((value) => {
			this._numProcessing--;
			return value;
		}, (reason) => {
			this._numProcessing--;
			if (reason === SENTRY_BUFFER_FULL_ERROR) this.recordDroppedEvent("queue_overflow", dataCategory);
			return reason;
		});
	}
	/**
	* Clears outcomes on this client and returns them.
	*/
	_clearOutcomes() {
		const outcomes = this._outcomes;
		this._outcomes = {};
		return Object.entries(outcomes).map(([key, quantity]) => {
			const [reason, category] = key.split(":");
			return {
				reason,
				category,
				quantity
			};
		});
	}
	/**
	* Sends client reports as an envelope.
	*/
	_flushOutcomes() {
		DEBUG_BUILD$3 && debug$1.log("Flushing outcomes...");
		const outcomes = this._clearOutcomes();
		if (outcomes.length === 0) {
			DEBUG_BUILD$3 && debug$1.log("No outcomes to send");
			return;
		}
		if (!this._dsn) {
			DEBUG_BUILD$3 && debug$1.log("No dsn provided, will not send outcomes");
			return;
		}
		DEBUG_BUILD$3 && debug$1.log("Sending outcomes:", outcomes);
		const envelope = createClientReportEnvelope(outcomes, this._options.tunnel && dsnToString(this._dsn));
		this.sendEnvelope(envelope);
	}
};
function getDataCategoryByType(type) {
	return type === "replay_event" ? "replay" : type || "error";
}
function _validateBeforeSendResult(beforeSendResult, beforeSendLabel) {
	const invalidValueError = `${beforeSendLabel} must return \`null\` or a valid event.`;
	if (isThenable(beforeSendResult)) return beforeSendResult.then((event) => {
		if (!isPlainObject(event) && event !== null) throw _makeInternalError(invalidValueError);
		return event;
	}, (e) => {
		throw _makeInternalError(`${beforeSendLabel} rejected with ${e}`);
	});
	else if (!isPlainObject(beforeSendResult) && beforeSendResult !== null) throw _makeInternalError(invalidValueError);
	return beforeSendResult;
}
function processBeforeSend(client, options, event, hint) {
	const { beforeSend, beforeSendTransaction, ignoreSpans } = options;
	const beforeSendSpan = !isStreamedBeforeSendSpanCallback(options.beforeSendSpan) && options.beforeSendSpan;
	let processedEvent = event;
	if (isErrorEvent(processedEvent) && beforeSend) return beforeSend(processedEvent, hint);
	if (isTransactionEvent(processedEvent)) {
		if (beforeSendSpan || ignoreSpans) {
			const rootSpanJson = convertTransactionEventToSpanJson(processedEvent);
			if (ignoreSpans?.length && shouldIgnoreSpan({
				description: rootSpanJson.description,
				op: rootSpanJson.op,
				attributes: rootSpanJson.data
			}, ignoreSpans)) return null;
			if (beforeSendSpan) {
				const processedRootSpanJson = beforeSendSpan(rootSpanJson);
				if (!processedRootSpanJson) showSpanDropWarning();
				else processedEvent = merge(event, convertSpanJsonToTransactionEvent(processedRootSpanJson));
			}
			if (processedEvent.spans) {
				const processedSpans = [];
				const initialSpans = processedEvent.spans;
				for (const span of initialSpans) {
					if (ignoreSpans?.length && shouldIgnoreSpan({
						description: span.description,
						op: span.op,
						attributes: span.data
					}, ignoreSpans)) {
						reparentChildSpans(initialSpans, span);
						continue;
					}
					if (beforeSendSpan) {
						const processedSpan = beforeSendSpan(span);
						if (!processedSpan) {
							showSpanDropWarning();
							processedSpans.push(span);
						} else processedSpans.push(processedSpan);
					} else processedSpans.push(span);
				}
				const droppedSpans = processedEvent.spans.length - processedSpans.length;
				if (droppedSpans) client.recordDroppedEvent("before_send", "span", droppedSpans);
				processedEvent.spans = processedSpans;
			}
		}
		if (beforeSendTransaction) {
			if (processedEvent.spans) {
				const spanCountBefore = processedEvent.spans.length;
				processedEvent.sdkProcessingMetadata = {
					...event.sdkProcessingMetadata,
					spanCountBeforeProcessing: spanCountBefore
				};
			}
			return beforeSendTransaction(processedEvent, hint);
		}
	}
	return processedEvent;
}
function isErrorEvent(event) {
	return event.type === void 0;
}
function isTransactionEvent(event) {
	return event.type === "transaction";
}
function estimateMetricSizeInBytes(metric) {
	let weight = 0;
	if (metric.name) weight += metric.name.length * 2;
	weight += 8;
	return weight + estimateAttributesSizeInBytes(metric.attributes);
}
function estimateLogSizeInBytes(log) {
	let weight = 0;
	if (log.message) weight += log.message.length * 2;
	return weight + estimateAttributesSizeInBytes(log.attributes);
}
function estimateAttributesSizeInBytes(attributes) {
	if (!attributes) return 0;
	let weight = 0;
	Object.values(attributes).forEach((value) => {
		if (Array.isArray(value)) weight += value.length * estimatePrimitiveSizeInBytes(value[0]);
		else if (isPrimitive(value)) weight += estimatePrimitiveSizeInBytes(value);
		else weight += 100;
	});
	return weight;
}
function estimatePrimitiveSizeInBytes(value) {
	if (typeof value === "string") return value.length * 2;
	else if (typeof value === "number") return 8;
	else if (typeof value === "boolean") return 4;
	return 0;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/sdk.js
function initAndBind(clientClass, options) {
	if (options.debug === true) if (DEBUG_BUILD$3) debug$1.enable();
	else consoleSandbox(() => {
		console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
	});
	getCurrentScope().update(options.initialScope);
	const client = new clientClass(options);
	setCurrentClient(client);
	client.init();
	return client;
}
function setCurrentClient(client) {
	getCurrentScope().setClient(client);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/url.js
function parseUrl(url) {
	if (!url) return {};
	const match = url.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
	if (!match) return {};
	const query = match[6] || "";
	const fragment = match[8] || "";
	return {
		host: match[4],
		path: match[5],
		protocol: match[2],
		search: query,
		hash: fragment,
		relative: match[5] + query + fragment
	};
}
function stripUrlQueryAndFragment(urlPath) {
	return urlPath.split(/[?#]/, 1)[0];
}
function stripDataUrlContent(url, includeDataPrefix = true) {
	if (url.startsWith("data:")) {
		const match = url.match(/^data:([^;,]+)/);
		const mimeType = match ? match[1] : "text/plain";
		const isBase64 = url.includes(";base64,");
		const dataStart = url.indexOf(",");
		let dataPrefix = "";
		if (includeDataPrefix && dataStart !== -1) {
			const data = url.slice(dataStart + 1);
			dataPrefix = data.length > 10 ? `${data.slice(0, 10)}... [truncated]` : data;
		}
		return `data:${mimeType}${isBase64 ? ",base64" : ""}${dataPrefix ? `,${dataPrefix}` : ""}`;
	}
	return url;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/ipAddress.js
function addAutoIpAddressToSession(session) {
	if ("aggregates" in session) {
		if (session.attrs?.["ip_address"] === void 0) session.attrs = {
			...session.attrs,
			ip_address: "{{auto}}"
		};
	} else if (session.ipAddress === void 0) session.ipAddress = "{{auto}}";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/sdkMetadata.js
function applySdkMetadata(options, name, names = [name], source = "npm") {
	const sdk = (options._metadata = options._metadata || {}).sdk = options._metadata.sdk || {};
	if (!sdk.name) {
		sdk.name = `sentry.javascript.${name}`;
		sdk.packages = names.map((name2) => ({
			name: `${source}:@sentry/${name2}`,
			version: SDK_VERSION
		}));
		sdk.version = SDK_VERSION;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/breadcrumbs.js
var DEFAULT_BREADCRUMBS = 100;
function addBreadcrumb(breadcrumb, hint) {
	const client = getClient();
	const isolationScope = getIsolationScope();
	if (!client) return;
	const { beforeBreadcrumb = null, maxBreadcrumbs = DEFAULT_BREADCRUMBS } = client.getOptions();
	if (maxBreadcrumbs <= 0) return;
	const mergedBreadcrumb = {
		timestamp: dateTimestampInSeconds(),
		...breadcrumb
	};
	const finalBreadcrumb = beforeBreadcrumb ? consoleSandbox(() => beforeBreadcrumb(mergedBreadcrumb, hint)) : mergedBreadcrumb;
	if (finalBreadcrumb === null) return;
	if (client.emit) client.emit("beforeAddBreadcrumb", finalBreadcrumb, hint);
	isolationScope.addBreadcrumb(finalBreadcrumb, maxBreadcrumbs);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/integrations/functiontostring.js
var originalFunctionToString;
var INTEGRATION_NAME$10 = "FunctionToString";
var SETUP_CLIENTS = /* @__PURE__ */ new WeakMap();
var _functionToStringIntegration = (() => {
	return {
		name: INTEGRATION_NAME$10,
		setupOnce() {
			originalFunctionToString = Function.prototype.toString;
			try {
				Function.prototype.toString = function(...args) {
					const originalFunction = getOriginalFunction(this);
					const context = SETUP_CLIENTS.has(getClient()) && originalFunction !== void 0 ? originalFunction : this;
					return originalFunctionToString.apply(context, args);
				};
			} catch {}
		},
		setup(client) {
			SETUP_CLIENTS.set(client, true);
		}
	};
});
var functionToStringIntegration = defineIntegration(_functionToStringIntegration);
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/integrations/eventFilters.js
var DEFAULT_IGNORE_ERRORS = [
	/^Script error\.?$/,
	/^Javascript error: Script error\.? on line 0$/,
	/^ResizeObserver loop completed with undelivered notifications.$/,
	/^Cannot redefine property: googletag$/,
	/^Can't find variable: gmo$/,
	/^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
	/can't redefine non-configurable property "solana"/,
	/vv\(\)\.getRestrictions is not a function/,
	/Can't find variable: _AutofillCallbackHandler/,
	/Object Not Found Matching Id:\d+, MethodName:simulateEvent/,
	/^Java exception was raised during method invocation$/
];
var INTEGRATION_NAME$9 = "EventFilters";
var eventFiltersIntegration = defineIntegration((options = {}) => {
	let mergedOptions;
	return {
		name: INTEGRATION_NAME$9,
		setup(client) {
			mergedOptions = _mergeOptions(options, client.getOptions());
		},
		processEvent(event, _hint, client) {
			if (!mergedOptions) mergedOptions = _mergeOptions(options, client.getOptions());
			return _shouldDropEvent$1(event, mergedOptions) ? null : event;
		}
	};
});
var inboundFiltersIntegration = defineIntegration(((options = {}) => {
	return {
		...eventFiltersIntegration(options),
		name: "InboundFilters"
	};
}));
function _mergeOptions(internalOptions = {}, clientOptions = {}) {
	return {
		allowUrls: [...internalOptions.allowUrls || [], ...clientOptions.allowUrls || []],
		denyUrls: [...internalOptions.denyUrls || [], ...clientOptions.denyUrls || []],
		ignoreErrors: [
			...internalOptions.ignoreErrors || [],
			...clientOptions.ignoreErrors || [],
			...internalOptions.disableErrorDefaults ? [] : DEFAULT_IGNORE_ERRORS
		],
		ignoreTransactions: [...internalOptions.ignoreTransactions || [], ...clientOptions.ignoreTransactions || []]
	};
}
function _shouldDropEvent$1(event, options) {
	if (!event.type) {
		if (_isIgnoredError(event, options.ignoreErrors)) {
			DEBUG_BUILD$3 && debug$1.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${getEventDescription(event)}`);
			return true;
		}
		if (_isUselessError(event)) {
			DEBUG_BUILD$3 && debug$1.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${getEventDescription(event)}`);
			return true;
		}
		if (_isDeniedUrl(event, options.denyUrls)) {
			DEBUG_BUILD$3 && debug$1.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${getEventDescription(event)}.
Url: ${_getEventFilterUrl(event)}`);
			return true;
		}
		if (!_isAllowedUrl(event, options.allowUrls)) {
			DEBUG_BUILD$3 && debug$1.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${getEventDescription(event)}.
Url: ${_getEventFilterUrl(event)}`);
			return true;
		}
	} else if (event.type === "transaction") {
		if (_isIgnoredTransaction(event, options.ignoreTransactions)) {
			DEBUG_BUILD$3 && debug$1.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${getEventDescription(event)}`);
			return true;
		}
	}
	return false;
}
function _isIgnoredError(event, ignoreErrors) {
	if (!ignoreErrors?.length) return false;
	return getPossibleEventMessages(event).some((message) => stringMatchesSomePattern(message, ignoreErrors));
}
function _isIgnoredTransaction(event, ignoreTransactions) {
	if (!ignoreTransactions?.length) return false;
	const name = event.transaction;
	return name ? stringMatchesSomePattern(name, ignoreTransactions) : false;
}
function _isDeniedUrl(event, denyUrls) {
	if (!denyUrls?.length) return false;
	const url = _getEventFilterUrl(event);
	return !url ? false : stringMatchesSomePattern(url, denyUrls);
}
function _isAllowedUrl(event, allowUrls) {
	if (!allowUrls?.length) return true;
	const url = _getEventFilterUrl(event);
	return !url ? true : stringMatchesSomePattern(url, allowUrls);
}
function _getLastValidUrl(frames = []) {
	for (let i = frames.length - 1; i >= 0; i--) {
		const frame = frames[i];
		if (frame && frame.filename !== "<anonymous>" && frame.filename !== "[native code]") return frame.filename || null;
	}
	return null;
}
function _getEventFilterUrl(event) {
	try {
		const frames = [...event.exception?.values ?? []].reverse().find((value) => value.mechanism?.parent_id === void 0 && value.stacktrace?.frames?.length)?.stacktrace?.frames;
		return frames ? _getLastValidUrl(frames) : null;
	} catch {
		DEBUG_BUILD$3 && debug$1.error(`Cannot extract url for event ${getEventDescription(event)}`);
		return null;
	}
}
function _isUselessError(event) {
	if (!event.exception?.values?.length) return false;
	return !event.message && !event.exception.values.some((value) => value.stacktrace || value.type && value.type !== "Error" || value.value);
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/aggregate-errors.js
function applyAggregateErrorsToEvent(exceptionFromErrorImplementation, parser, key, limit, event, hint) {
	if (!event.exception?.values || !hint || !isInstanceOf(hint.originalException, Error)) return;
	const originalException = event.exception.values.length > 0 ? event.exception.values[event.exception.values.length - 1] : void 0;
	if (originalException) event.exception.values = aggregateExceptionsFromError(exceptionFromErrorImplementation, parser, limit, hint.originalException, key, event.exception.values, originalException, 0);
}
function aggregateExceptionsFromError(exceptionFromErrorImplementation, parser, limit, error, key, prevExceptions, exception, exceptionId) {
	if (prevExceptions.length >= limit + 1) return prevExceptions;
	let newExceptions = [...prevExceptions];
	if (isInstanceOf(error[key], Error)) {
		applyExceptionGroupFieldsForParentException(exception, exceptionId, error);
		const newException = exceptionFromErrorImplementation(parser, error[key]);
		const newExceptionId = newExceptions.length;
		applyExceptionGroupFieldsForChildException(newException, key, newExceptionId, exceptionId);
		newExceptions = aggregateExceptionsFromError(exceptionFromErrorImplementation, parser, limit, error[key], key, [newException, ...newExceptions], newException, newExceptionId);
	}
	if (isExceptionGroup(error)) error.errors.forEach((childError, i) => {
		if (isInstanceOf(childError, Error)) {
			applyExceptionGroupFieldsForParentException(exception, exceptionId, error);
			const newException = exceptionFromErrorImplementation(parser, childError);
			const newExceptionId = newExceptions.length;
			applyExceptionGroupFieldsForChildException(newException, `errors[${i}]`, newExceptionId, exceptionId);
			newExceptions = aggregateExceptionsFromError(exceptionFromErrorImplementation, parser, limit, childError, key, [newException, ...newExceptions], newException, newExceptionId);
		}
	});
	return newExceptions;
}
function isExceptionGroup(error) {
	return Array.isArray(error.errors);
}
function applyExceptionGroupFieldsForParentException(exception, exceptionId, error) {
	exception.mechanism = {
		handled: true,
		type: "auto.core.linked_errors",
		...isExceptionGroup(error) && { is_exception_group: true },
		...exception.mechanism,
		exception_id: exceptionId
	};
}
function applyExceptionGroupFieldsForChildException(exception, source, exceptionId, parentId) {
	exception.mechanism = {
		handled: true,
		...exception.mechanism,
		type: "chained",
		source,
		exception_id: exceptionId,
		parent_id: parentId
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/eventbuilder.js
function hasSentryFetchUrlHost(error) {
	return isError(error) && "__sentry_fetch_url_host__" in error && typeof error.__sentry_fetch_url_host__ === "string";
}
function _enhanceErrorWithSentryInfo(error) {
	if (hasSentryFetchUrlHost(error)) return `${error.message} (${error.__sentry_fetch_url_host__})`;
	return error.message;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/instrument/console.js
var _filter = /* @__PURE__ */ new Set([]);
function addConsoleInstrumentationHandler(handler) {
	const type = "console";
	const removeHandler = addHandler(type, handler);
	maybeInstrument(type, instrumentConsole);
	return removeHandler;
}
function instrumentConsole() {
	if (!("console" in GLOBAL_OBJ)) return;
	CONSOLE_LEVELS$1.forEach(function(level) {
		if (!(level in GLOBAL_OBJ.console)) return;
		fill(GLOBAL_OBJ.console, level, function(originalConsoleMethod) {
			originalConsoleMethods[level] = originalConsoleMethod;
			return function(...args) {
				const firstArg = args[0];
				const log = originalConsoleMethods[level];
				const isFiltered = _filter.size && typeof firstArg === "string" && stringMatchesSomePattern(firstArg, _filter);
				if (!isFiltered) triggerHandlers("console", {
					args,
					level
				});
				if (!isFiltered || DEBUG_BUILD$3 && debug$1.isEnabled()) log?.apply(GLOBAL_OBJ.console, args);
			};
		});
	});
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/severity.js
function severityLevelFromString(level) {
	return level === "warn" ? "warning" : [
		"fatal",
		"error",
		"warning",
		"log",
		"info",
		"debug"
	].includes(level) ? level : "log";
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/integrations/dedupe.js
var INTEGRATION_NAME$8 = "Dedupe";
var _dedupeIntegration = (() => {
	let previousEvent;
	return {
		name: INTEGRATION_NAME$8,
		processEvent(currentEvent) {
			if (currentEvent.type) return currentEvent;
			try {
				if (_shouldDropEvent(currentEvent, previousEvent)) {
					DEBUG_BUILD$3 && debug$1.warn("Event dropped due to being a duplicate of previously captured event.");
					return null;
				}
			} catch {}
			return previousEvent = currentEvent;
		}
	};
});
var dedupeIntegration = defineIntegration(_dedupeIntegration);
function _shouldDropEvent(currentEvent, previousEvent) {
	if (!previousEvent) return false;
	if (_isSameMessageEvent(currentEvent, previousEvent)) return true;
	if (_isSameExceptionEvent(currentEvent, previousEvent)) return true;
	return false;
}
function _isSameMessageEvent(currentEvent, previousEvent) {
	const currentMessage = currentEvent.message;
	const previousMessage = previousEvent.message;
	if (!currentMessage && !previousMessage) return false;
	if (currentMessage && !previousMessage || !currentMessage && previousMessage) return false;
	if (currentMessage !== previousMessage) return false;
	if (!_isSameFingerprint(currentEvent, previousEvent)) return false;
	if (!_isSameStacktrace(currentEvent, previousEvent)) return false;
	return true;
}
function _isSameExceptionEvent(currentEvent, previousEvent) {
	const previousException = _getExceptionFromEvent(previousEvent);
	const currentException = _getExceptionFromEvent(currentEvent);
	if (!previousException || !currentException) return false;
	if (previousException.type !== currentException.type || previousException.value !== currentException.value) return false;
	if (!_isSameFingerprint(currentEvent, previousEvent)) return false;
	if (!_isSameStacktrace(currentEvent, previousEvent)) return false;
	return true;
}
function _isSameStacktrace(currentEvent, previousEvent) {
	let currentFrames = getFramesFromEvent(currentEvent);
	let previousFrames = getFramesFromEvent(previousEvent);
	if (!currentFrames && !previousFrames) return true;
	if (currentFrames && !previousFrames || !currentFrames && previousFrames) return false;
	currentFrames = currentFrames;
	previousFrames = previousFrames;
	if (previousFrames.length !== currentFrames.length) return false;
	for (let i = 0; i < previousFrames.length; i++) {
		const frameA = previousFrames[i];
		const frameB = currentFrames[i];
		if (frameA.filename !== frameB.filename || frameA.lineno !== frameB.lineno || frameA.colno !== frameB.colno || frameA.function !== frameB.function) return false;
	}
	return true;
}
function _isSameFingerprint(currentEvent, previousEvent) {
	let currentFingerprint = currentEvent.fingerprint;
	let previousFingerprint = previousEvent.fingerprint;
	if (!currentFingerprint && !previousFingerprint) return true;
	if (currentFingerprint && !previousFingerprint || !currentFingerprint && previousFingerprint) return false;
	currentFingerprint = currentFingerprint;
	previousFingerprint = previousFingerprint;
	try {
		return !!(currentFingerprint.join("") === previousFingerprint.join(""));
	} catch {
		return false;
	}
}
function _getExceptionFromEvent(event) {
	return event.exception?.values?.[0];
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/integrations/conversationId.js
var INTEGRATION_NAME$7 = "ConversationId";
var _conversationIdIntegration = (() => {
	return {
		name: INTEGRATION_NAME$7,
		setup(client) {
			client.on("spanStart", (span) => {
				const scopeData = getCurrentScope().getScopeData();
				const isolationScopeData = getIsolationScope().getScopeData();
				const conversationId = scopeData.conversationId || isolationScopeData.conversationId;
				if (conversationId) {
					const { op, data: attributes, description: name } = spanToJSON(span);
					if (!op?.startsWith("gen_ai.") && !attributes["ai.operationId"] && !name?.startsWith("ai.")) return;
					span.setAttribute(GEN_AI_CONVERSATION_ID_ATTRIBUTE, conversationId);
				}
			});
		}
	};
});
var conversationIdIntegration = defineIntegration(_conversationIdIntegration);
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/breadcrumb-log-level.js
function getBreadcrumbLogLevelFromHttpStatusCode(statusCode) {
	if (statusCode === void 0) return;
	else if (statusCode >= 400 && statusCode < 500) return "warning";
	else if (statusCode >= 500) return "error";
	else return;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/supports.js
var WINDOW$4 = GLOBAL_OBJ;
function supportsHistory() {
	return "history" in WINDOW$4 && !!WINDOW$4.history;
}
function _isFetchSupported() {
	if (!("fetch" in WINDOW$4)) return false;
	try {
		new Headers();
		new Request("data:,");
		new Response();
		return true;
	} catch {
		return false;
	}
}
function isNativeFunction(func) {
	return func && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(func.toString());
}
function supportsNativeFetch() {
	if (typeof EdgeRuntime === "string") return true;
	if (!_isFetchSupported()) return false;
	if (isNativeFunction(WINDOW$4.fetch)) return true;
	let result = false;
	const doc = WINDOW$4.document;
	if (doc && typeof doc.createElement === "function") try {
		const sandbox = doc.createElement("iframe");
		sandbox.hidden = true;
		doc.head.appendChild(sandbox);
		if (sandbox.contentWindow?.fetch) result = isNativeFunction(sandbox.contentWindow.fetch);
		doc.head.removeChild(sandbox);
	} catch (err) {
		DEBUG_BUILD$3 && debug$1.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", err);
	}
	return result;
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/instrument/fetch.js
function addFetchInstrumentationHandler(handler, skipNativeFetchCheck) {
	const type = "fetch";
	const removeHandler = addHandler(type, handler);
	maybeInstrument(type, () => instrumentFetch(void 0, skipNativeFetchCheck));
	return removeHandler;
}
function instrumentFetch(onFetchResolved, skipNativeFetchCheck = false) {
	if (skipNativeFetchCheck && !supportsNativeFetch()) return;
	fill(GLOBAL_OBJ, "fetch", function(originalFetch) {
		return function(...args) {
			const virtualError = /* @__PURE__ */ new Error();
			const { method, url } = parseFetchArgs(args);
			const handlerData = {
				args,
				fetchData: {
					method,
					url
				},
				startTimestamp: timestampInSeconds() * 1e3,
				virtualError,
				headers: getHeadersFromFetchArgs(args)
			};
			if (!onFetchResolved) triggerHandlers("fetch", { ...handlerData });
			return originalFetch.apply(GLOBAL_OBJ, args).then(async (response) => {
				if (onFetchResolved) onFetchResolved(response);
				else triggerHandlers("fetch", {
					...handlerData,
					endTimestamp: timestampInSeconds() * 1e3,
					response
				});
				return response;
			}, (error) => {
				triggerHandlers("fetch", {
					...handlerData,
					endTimestamp: timestampInSeconds() * 1e3,
					error
				});
				if (isError(error) && error.stack === void 0) {
					error.stack = virtualError.stack;
					addNonEnumerableProperty(error, "framesToPop", 1);
				}
				const enhanceOption = getClient()?.getOptions().enhanceFetchErrorMessages ?? "always";
				if (enhanceOption !== false && error instanceof TypeError && (error.message === "Failed to fetch" || error.message === "Load failed" || error.message === "NetworkError when attempting to fetch resource.")) try {
					const hostname = new URL(handlerData.fetchData.url).host;
					if (enhanceOption === "always") error.message = `${error.message} (${hostname})`;
					else addNonEnumerableProperty(error, "__sentry_fetch_url_host__", hostname);
				} catch {}
				throw error;
			});
		};
	});
}
function hasProp(obj, prop) {
	return !!obj && typeof obj === "object" && !!obj[prop];
}
function getUrlFromResource(resource) {
	if (typeof resource === "string") return resource;
	if (!resource) return "";
	if (hasProp(resource, "url")) return resource.url;
	if (resource.toString) return resource.toString();
	return "";
}
function parseFetchArgs(fetchArgs) {
	if (fetchArgs.length === 0) return {
		method: "GET",
		url: ""
	};
	if (fetchArgs.length === 2) {
		const [resource, options] = fetchArgs;
		return {
			url: getUrlFromResource(resource),
			method: hasProp(options, "method") ? String(options.method).toUpperCase() : isRequest(resource) && hasProp(resource, "method") ? String(resource.method).toUpperCase() : "GET"
		};
	}
	const arg = fetchArgs[0];
	return {
		url: getUrlFromResource(arg),
		method: hasProp(arg, "method") ? String(arg.method).toUpperCase() : "GET"
	};
}
function getHeadersFromFetchArgs(fetchArgs) {
	const [requestArgument, optionsArgument] = fetchArgs;
	try {
		if (typeof optionsArgument === "object" && optionsArgument !== null && "headers" in optionsArgument && optionsArgument.headers) return new Headers(optionsArgument.headers);
		if (isRequest(requestArgument)) return new Headers(requestArgument.headers);
	} catch {}
}
//#endregion
//#region node_modules/.pnpm/@sentry+core@10.60.0/node_modules/@sentry/core/build/esm/utils/browser.js
var WINDOW$3 = GLOBAL_OBJ;
function getLocationHref() {
	try {
		return WINDOW$3.document.location.href;
	} catch {
		return "";
	}
}
function getComponentName(elem, maxTraverseHeight = 5) {
	if (!WINDOW$3.HTMLElement) return null;
	let currentElem = elem;
	for (let i = 0; i < maxTraverseHeight; i++) {
		if (!currentElem) return null;
		if (currentElem instanceof HTMLElement) {
			if (currentElem.dataset["sentryComponent"]) return currentElem.dataset["sentryComponent"];
			if (currentElem.dataset["sentryElement"]) return currentElem.dataset["sentryElement"];
		}
		currentElem = currentElem.parentNode;
	}
	return null;
}
//#endregion
//#region node_modules/.pnpm/@sentry+feedback@10.60.0/node_modules/@sentry/feedback/build/npm/esm/index.js
var WINDOW$2 = GLOBAL_OBJ;
WINDOW$2.document;
WINDOW$2.navigator;
var n$3;
var l$1;
var u$1;
var i$1$1;
var o$1;
var r$1$1;
var f$1;
var c$1 = {};
var s$1 = [];
var a$1 = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
var h$1 = Array.isArray;
function v$1(n, l) {
	for (var u in l) n[u] = l[u];
	return n;
}
function p$1(n) {
	var l = n.parentNode;
	l && l.removeChild(n);
}
function d$1(n, t, i, o, r) {
	var f = {
		type: n,
		props: t,
		key: i,
		ref: o,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__d: void 0,
		__c: null,
		constructor: void 0,
		__v: null == r ? ++u$1 : r,
		__i: -1,
		__u: 0
	};
	return null == r && null != l$1.vnode && l$1.vnode(f), f;
}
function g$1(n) {
	return n.children;
}
function b$1(n, l) {
	this.props = n, this.context = l;
}
function m$1(n, l) {
	if (null == l) return n.__ ? m$1(n.__, n.__i + 1) : null;
	for (var u; l < n.__k.length; l++) if (null != (u = n.__k[l]) && null != u.__e) return u.__e;
	return "function" == typeof n.type ? m$1(n) : null;
}
function w$1(n, u, t) {
	var i, o = n.__v, r = o.__e, f = n.__P;
	if (f) return (i = v$1({}, o)).__v = o.__v + 1, l$1.vnode && l$1.vnode(i), M$1(f, i, o, n.__n, void 0 !== f.ownerSVGElement, 32 & o.__u ? [r] : null, u, null == r ? m$1(o) : r, !!(32 & o.__u), t), i.__.__k[i.__i] = i, i.__d = void 0, i.__e != r && k$1(i), i;
}
function k$1(n) {
	var l, u;
	if (null != (n = n.__) && null != n.__c) {
		for (n.__e = n.__c.base = null, l = 0; l < n.__k.length; l++) if (null != (u = n.__k[l]) && null != u.__e) {
			n.__e = n.__c.base = u.__e;
			break;
		}
		return k$1(n);
	}
}
function x$1(n) {
	(!n.__d && (n.__d = true) && i$1$1.push(n) && !C$1.__r++ || o$1 !== l$1.debounceRendering) && ((o$1 = l$1.debounceRendering) || r$1$1)(C$1);
}
function C$1() {
	var n, u, t, o = [], r = [];
	for (i$1$1.sort(f$1); n = i$1$1.shift();) n.__d && (t = i$1$1.length, u = w$1(n, o, r) || u, 0 === t || i$1$1.length > t ? (j$1(o, u, r), r.length = o.length = 0, u = void 0, i$1$1.sort(f$1)) : u && l$1.__c && l$1.__c(u, s$1));
	u && j$1(o, u, r), C$1.__r = 0;
}
function P$1(n, l, u, t, i, o, r, f, e, a, h) {
	var v, p, y, d, _, g = t && t.__k || s$1, b = l.length;
	for (u.__d = e, S$1(u, l, g), e = u.__d, v = 0; v < b; v++) null != (y = u.__k[v]) && "boolean" != typeof y && "function" != typeof y && (p = -1 === y.__i ? c$1 : g[y.__i] || c$1, y.__i = v, M$1(n, y, p, i, o, r, f, e, a, h), d = y.__e, y.ref && p.ref != y.ref && (p.ref && N$1(p.ref, null, y), h.push(y.ref, y.__c || d, y)), null == _ && null != d && (_ = d), 65536 & y.__u || p.__k === y.__k ? e = $(y, e, n) : "function" == typeof y.type && void 0 !== y.__d ? e = y.__d : d && (e = d.nextSibling), y.__d = void 0, y.__u &= -196609);
	u.__d = e, u.__e = _;
}
function S$1(n, l, u) {
	var t, i, o, r, f, e = l.length, c = u.length, s = c, a = 0;
	for (n.__k = [], t = 0; t < e; t++) null != (i = n.__k[t] = null == (i = l[t]) || "boolean" == typeof i || "function" == typeof i ? null : "string" == typeof i || "number" == typeof i || "bigint" == typeof i || i.constructor == String ? d$1(null, i, null, null, i) : h$1(i) ? d$1(g$1, { children: i }, null, null, null) : void 0 === i.constructor && i.__b > 0 ? d$1(i.type, i.props, i.key, i.ref ? i.ref : null, i.__v) : i) ? (i.__ = n, i.__b = n.__b + 1, f = I$1(i, u, r = t + a, s), i.__i = f, o = null, -1 !== f && (s--, (o = u[f]) && (o.__u |= 131072)), null == o || null === o.__v ? (-1 == f && a--, "function" != typeof i.type && (i.__u |= 65536)) : f !== r && (f === r + 1 ? a++ : f > r ? s > e - r ? a += f - r : a-- : a = f < r && f == r - 1 ? f - r : 0, f !== t + a && (i.__u |= 65536))) : (o = u[t]) && null == o.key && o.__e && (o.__e == n.__d && (n.__d = m$1(o)), O$1(o, o, false), u[t] = null, s--);
	if (s) for (t = 0; t < c; t++) null != (o = u[t]) && 0 == (131072 & o.__u) && (o.__e == n.__d && (n.__d = m$1(o)), O$1(o, o));
}
function $(n, l, u) {
	var t, i;
	if ("function" == typeof n.type) {
		for (t = n.__k, i = 0; t && i < t.length; i++) t[i] && (t[i].__ = n, l = $(t[i], l, u));
		return l;
	}
	n.__e != l && (u.insertBefore(n.__e, l || null), l = n.__e);
	do
		l = l && l.nextSibling;
	while (null != l && 8 === l.nodeType);
	return l;
}
function I$1(n, l, u, t) {
	var i = n.key, o = n.type, r = u - 1, f = u + 1, e = l[u];
	if (null === e || e && i == e.key && o === e.type) return u;
	if (t > (null != e && 0 == (131072 & e.__u) ? 1 : 0)) for (; r >= 0 || f < l.length;) {
		if (r >= 0) {
			if ((e = l[r]) && 0 == (131072 & e.__u) && i == e.key && o === e.type) return r;
			r--;
		}
		if (f < l.length) {
			if ((e = l[f]) && 0 == (131072 & e.__u) && i == e.key && o === e.type) return f;
			f++;
		}
	}
	return -1;
}
function T$1(n, l, u) {
	"-" === l[0] ? n.setProperty(l, null == u ? "" : u) : n[l] = null == u ? "" : "number" != typeof u || a$1.test(l) ? u : u + "px";
}
function A$1(n, l, u, t, i) {
	var o;
	n: if ("style" === l) if ("string" == typeof u) n.style.cssText = u;
	else {
		if ("string" == typeof t && (n.style.cssText = t = ""), t) for (l in t) u && l in u || T$1(n.style, l, "");
		if (u) for (l in u) t && u[l] === t[l] || T$1(n.style, l, u[l]);
	}
	else if ("o" === l[0] && "n" === l[1]) o = l !== (l = l.replace(/(PointerCapture)$|Capture$/i, "$1")), l = l.toLowerCase() in n ? l.toLowerCase().slice(2) : l.slice(2), n.l || (n.l = {}), n.l[l + o] = u, u ? t ? u.u = t.u : (u.u = Date.now(), n.addEventListener(l, o ? L$1 : D$1, o)) : n.removeEventListener(l, o ? L$1 : D$1, o);
	else {
		if (i) l = l.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if ("width" !== l && "height" !== l && "href" !== l && "list" !== l && "form" !== l && "tabIndex" !== l && "download" !== l && "rowSpan" !== l && "colSpan" !== l && "role" !== l && l in n) try {
			n[l] = null == u ? "" : u;
			break n;
		} catch (n) {}
		"function" == typeof u || (null == u || false === u && "-" !== l[4] ? n.removeAttribute(l) : n.setAttribute(l, u));
	}
}
function D$1(n) {
	if (this.l) {
		var u = this.l[n.type + false];
		if (n.t) {
			if (n.t <= u.u) return;
		} else n.t = Date.now();
		return u(l$1.event ? l$1.event(n) : n);
	}
}
function L$1(n) {
	if (this.l) return this.l[n.type + true](l$1.event ? l$1.event(n) : n);
}
function M$1(n, u, t, i, o, r, f, e, c, s) {
	var a, p, y, d, _, m, w, k, x, C, S, $, H, I, T, A = u.type;
	if (void 0 !== u.constructor) return null;
	128 & t.__u && (c = !!(32 & t.__u), r = [e = u.__e = t.__e]), (a = l$1.__b) && a(u);
	n: if ("function" == typeof A) try {
		if (k = u.props, x = (a = A.contextType) && i[a.__c], C = a ? x ? x.props.value : a.__ : i, t.__c ? w = (p = u.__c = t.__c).__ = p.__E : ("prototype" in A && A.prototype.render ? u.__c = p = new A(k, C) : (u.__c = p = new b$1(k, C), p.constructor = A, p.render = q$1), x && x.sub(p), p.props = k, p.state || (p.state = {}), p.context = C, p.__n = i, y = p.__d = !0, p.__h = [], p._sb = []), p.__s ?? (p.__s = p.state), null != A.getDerivedStateFromProps && (p.__s == p.state && (p.__s = v$1({}, p.__s)), v$1(p.__s, A.getDerivedStateFromProps(k, p.__s))), d = p.props, _ = p.state, p.__v = u, y) null == A.getDerivedStateFromProps && null != p.componentWillMount && p.componentWillMount(), null != p.componentDidMount && p.__h.push(p.componentDidMount);
		else {
			if (null == A.getDerivedStateFromProps && k !== d && null != p.componentWillReceiveProps && p.componentWillReceiveProps(k, C), !p.__e && (null != p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(k, p.__s, C) || u.__v === t.__v)) {
				for (u.__v !== t.__v && (p.props = k, p.state = p.__s, p.__d = !1), u.__e = t.__e, u.__k = t.__k, u.__k.forEach(function(n) {
					n && (n.__ = u);
				}), S = 0; S < p._sb.length; S++) p.__h.push(p._sb[S]);
				p._sb = [], p.__h.length && f.push(p);
				break n;
			}
			null != p.componentWillUpdate && p.componentWillUpdate(k, p.__s, C), null != p.componentDidUpdate && p.__h.push(function() {
				p.componentDidUpdate(d, _, m);
			});
		}
		if (p.context = C, p.props = k, p.__P = n, p.__e = !1, $ = l$1.__r, H = 0, "prototype" in A && A.prototype.render) {
			for (p.state = p.__s, p.__d = !1, $ && $(u), a = p.render(p.props, p.state, p.context), I = 0; I < p._sb.length; I++) p.__h.push(p._sb[I]);
			p._sb = [];
		} else do
			p.__d = !1, $ && $(u), a = p.render(p.props, p.state, p.context), p.state = p.__s;
		while (p.__d && ++H < 25);
		p.state = p.__s, null != p.getChildContext && (i = v$1(v$1({}, i), p.getChildContext())), y || null == p.getSnapshotBeforeUpdate || (m = p.getSnapshotBeforeUpdate(d, _)), P$1(n, h$1(T = null != a && a.type === g$1 && null == a.key ? a.props.children : a) ? T : [T], u, t, i, o, r, f, e, c, s), p.base = u.__e, u.__u &= -161, p.__h.length && f.push(p), w && (p.__E = p.__ = null);
	} catch (n) {
		u.__v = null, c || null != r ? (u.__e = e, u.__u |= c ? 160 : 32, r[r.indexOf(e)] = null) : (u.__e = t.__e, u.__k = t.__k), l$1.__e(n, u, t);
	}
	else null == r && u.__v === t.__v ? (u.__k = t.__k, u.__e = t.__e) : u.__e = z$1(t.__e, u, t, i, o, r, f, c, s);
	(a = l$1.diffed) && a(u);
}
function j$1(n, u, t) {
	for (var i = 0; i < t.length; i++) N$1(t[i], t[++i], t[++i]);
	l$1.__c && l$1.__c(u, n), n.some(function(u) {
		try {
			n = u.__h, u.__h = [], n.some(function(n) {
				n.call(u);
			});
		} catch (n) {
			l$1.__e(n, u.__v);
		}
	});
}
function z$1(l, u, t, i, o, r, f, e, s) {
	var a, v, y, d, _, g, b, w = t.props, k = u.props, x = u.type;
	if ("svg" === x && (o = true), null != r) {
		for (a = 0; a < r.length; a++) if ((_ = r[a]) && "setAttribute" in _ == !!x && (x ? _.localName === x : 3 === _.nodeType)) {
			l = _, r[a] = null;
			break;
		}
	}
	if (null == l) {
		if (null === x) return document.createTextNode(k);
		l = o ? document.createElementNS("http://www.w3.org/2000/svg", x) : document.createElement(x, k.is && k), r = null, e = false;
	}
	if (null === x) w === k || e && l.data === k || (l.data = k);
	else {
		if (r = r && n$3.call(l.childNodes), w = t.props || c$1, !e && null != r) for (w = {}, a = 0; a < l.attributes.length; a++) w[(_ = l.attributes[a]).name] = _.value;
		for (a in w) _ = w[a], "children" == a || ("dangerouslySetInnerHTML" == a ? y = _ : "key" === a || a in k || A$1(l, a, null, _, o));
		for (a in k) _ = k[a], "children" == a ? d = _ : "dangerouslySetInnerHTML" == a ? v = _ : "value" == a ? g = _ : "checked" == a ? b = _ : "key" === a || e && "function" != typeof _ || w[a] === _ || A$1(l, a, _, w[a], o);
		if (v) e || y && (v.__html === y.__html || v.__html === l.innerHTML) || (l.innerHTML = v.__html), u.__k = [];
		else if (y && (l.innerHTML = ""), P$1(l, h$1(d) ? d : [d], u, t, i, o && "foreignObject" !== x, r, f, r ? r[0] : t.__k && m$1(t, 0), e, s), null != r) for (a = r.length; a--;) null != r[a] && p$1(r[a]);
		e || (a = "value", void 0 !== g && (g !== l[a] || "progress" === x && !g || "option" === x && g !== w[a]) && A$1(l, a, g, w[a], false), a = "checked", void 0 !== b && b !== l[a] && A$1(l, a, b, w[a], false));
	}
	return l;
}
function N$1(n, u, t) {
	try {
		"function" == typeof n ? n(u) : n.current = u;
	} catch (n) {
		l$1.__e(n, t);
	}
}
function O$1(n, u, t) {
	var i, o;
	if (l$1.unmount && l$1.unmount(n), (i = n.ref) && (i.current && i.current !== n.__e || N$1(i, null, u)), null != (i = n.__c)) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (n) {
			l$1.__e(n, u);
		}
		i.base = i.__P = null, n.__c = void 0;
	}
	if (i = n.__k) for (o = 0; o < i.length; o++) i[o] && O$1(i[o], u, t || "function" != typeof n.type);
	t || null == n.__e || p$1(n.__e), n.__ = n.__e = n.__d = void 0;
}
function q$1(n, l, u) {
	return this.constructor(n, u);
}
n$3 = s$1.slice, l$1 = { __e: function(n, l, u, t) {
	for (var i, o, r; l = l.__;) if ((i = l.__c) && !i.__) try {
		if ((o = i.constructor) && null != o.getDerivedStateFromError && (i.setState(o.getDerivedStateFromError(n)), r = i.__d), null != i.componentDidCatch && (i.componentDidCatch(n, t || {}), r = i.__d), r) return i.__E = i;
	} catch (l) {
		n = l;
	}
	throw n;
} }, u$1 = 0, b$1.prototype.setState = function(n, l) {
	var u = null != this.__s && this.__s !== this.state ? this.__s : this.__s = v$1({}, this.state);
	"function" == typeof n && (n = n(v$1({}, u), this.props)), n && v$1(u, n), null != n && this.__v && (l && this._sb.push(l), x$1(this));
}, b$1.prototype.forceUpdate = function(n) {
	this.__v && (this.__e = true, n && this.__h.push(n), x$1(this));
}, b$1.prototype.render = g$1, i$1$1 = [], r$1$1 = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, f$1 = function(n, l) {
	return n.__v.__b - l.__v.__b;
}, C$1.__r = 0;
var r$2;
var u$2;
var i$3;
var f$2 = [];
var c$2 = [];
var e$1 = l$1;
var a$2 = e$1.__b;
var v$2 = e$1.__r;
var l$2 = e$1.diffed;
var m$2 = e$1.__c;
var s$2 = e$1.unmount;
var d$2 = e$1.__;
function j$2() {
	for (var n; n = f$2.shift();) if (n.__P && n.__H) try {
		n.__H.__h.forEach(z$2), n.__H.__h.forEach(B$1), n.__H.__h = [];
	} catch (t) {
		n.__H.__h = [], e$1.__e(t, n.__v);
	}
}
e$1.__b = function(n) {
	r$2 = null, a$2 && a$2(n);
}, e$1.__ = function(n, t) {
	t.__k && t.__k.__m && (n.__m = t.__k.__m), d$2 && d$2(n, t);
}, e$1.__r = function(n) {
	v$2 && v$2(n);
	var i = (r$2 = n.__c).__H;
	i && (u$2 === r$2 ? (i.__h = [], r$2.__h = [], i.__.forEach(function(n) {
		n.__N && (n.__ = n.__N), n.__V = c$2, n.__N = n.i = void 0;
	})) : (i.__h.forEach(z$2), i.__h.forEach(B$1), i.__h = [])), u$2 = r$2;
}, e$1.diffed = function(n) {
	l$2 && l$2(n);
	var t = n.__c;
	t && t.__H && (t.__H.__h.length && (1 !== f$2.push(t) && i$3 === e$1.requestAnimationFrame || ((i$3 = e$1.requestAnimationFrame) || w$2)(j$2)), t.__H.__.forEach(function(n) {
		n.i && (n.__H = n.i), n.__V !== c$2 && (n.__ = n.__V), n.i = void 0, n.__V = c$2;
	})), u$2 = r$2 = null;
}, e$1.__c = function(n, t) {
	t.some(function(n) {
		try {
			n.__h.forEach(z$2), n.__h = n.__h.filter(function(n) {
				return !n.__ || B$1(n);
			});
		} catch (r) {
			t.some(function(n) {
				n.__h && (n.__h = []);
			}), t = [], e$1.__e(r, n.__v);
		}
	}), m$2 && m$2(n, t);
}, e$1.unmount = function(n) {
	s$2 && s$2(n);
	var t, r = n.__c;
	r && r.__H && (r.__H.__.forEach(function(n) {
		try {
			z$2(n);
		} catch (n) {
			t = n;
		}
	}), r.__H = void 0, t && e$1.__e(t, r.__v));
};
var k$2 = "function" == typeof requestAnimationFrame;
function w$2(n) {
	var t, r = function() {
		clearTimeout(u), k$2 && cancelAnimationFrame(t), setTimeout(n);
	}, u = setTimeout(r, 100);
	k$2 && (t = requestAnimationFrame(r));
}
function z$2(n) {
	var t = r$2, u = n.__c;
	"function" == typeof u && (n.__c = void 0, u()), r$2 = t;
}
function B$1(n) {
	var t = r$2;
	n.__c = n.__(), r$2 = t;
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/helpers.js
var WINDOW$1 = GLOBAL_OBJ;
var ignoreOnError = 0;
function shouldIgnoreOnError() {
	return ignoreOnError > 0;
}
function ignoreNextOnError() {
	ignoreOnError++;
	setTimeout(() => {
		ignoreOnError--;
	});
}
function wrap(fn, options = {}) {
	function isFunction(fn2) {
		return typeof fn2 === "function";
	}
	if (!isFunction(fn)) return fn;
	try {
		if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
			const wrapper = fn.__sentry_wrapped__;
			if (typeof wrapper === "function") return wrapper;
			else return fn;
		}
		if (getOriginalFunction(fn)) return fn;
	} catch {
		return fn;
	}
	const sentryWrapped = function(...args) {
		GLOBAL_OBJ._sentryWrappedDepth = (GLOBAL_OBJ._sentryWrappedDepth || 0) + 1;
		try {
			const wrappedArguments = args.map((arg) => wrap(arg, options));
			return fn.apply(this, wrappedArguments);
		} catch (ex) {
			ignoreNextOnError();
			withScope((scope) => {
				scope.addEventProcessor((event) => {
					if (options.mechanism) {
						addExceptionTypeValue(event, void 0, void 0);
						addExceptionMechanism(event, options.mechanism);
					}
					event.extra = {
						...event.extra,
						arguments: args
					};
					return event;
				});
				captureException(ex);
			});
			throw ex;
		} finally {
			GLOBAL_OBJ._sentryWrappedDepth = (GLOBAL_OBJ._sentryWrappedDepth || 0) - 1;
		}
	};
	try {
		for (const property in fn) if (Object.prototype.hasOwnProperty.call(fn, property)) sentryWrapped[property] = fn[property];
	} catch {}
	markFunctionWrapped(sentryWrapped, fn);
	addNonEnumerableProperty(fn, "__sentry_wrapped__", sentryWrapped);
	try {
		if (Object.getOwnPropertyDescriptor(sentryWrapped, "name").configurable) Object.defineProperty(sentryWrapped, "name", { get() {
			return fn.name;
		} });
	} catch {}
	return sentryWrapped;
}
function getHttpRequestData() {
	const url = getLocationHref();
	const { referrer } = WINDOW$1.document || {};
	const { userAgent } = WINDOW$1.navigator || {};
	return {
		url,
		headers: {
			...referrer && { Referer: referrer },
			...userAgent && { "User-Agent": userAgent }
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/eventbuilder.js
function exceptionFromError(stackParser, ex) {
	const frames = parseStackFrames(stackParser, ex);
	const exception = {
		type: extractType(ex),
		value: extractMessage(ex)
	};
	if (frames.length) exception.stacktrace = { frames };
	if (exception.type === void 0 && exception.value === "") exception.value = "Unrecoverable error caught";
	return exception;
}
function eventFromPlainObject(stackParser, exception, syntheticException, isUnhandledRejection) {
	const normalizeDepth = getClient()?.getOptions().normalizeDepth;
	const errorFromProp = getErrorPropertyFromObject(exception);
	const extra = { __serialized__: normalizeToSize(exception, normalizeDepth) };
	if (errorFromProp) return {
		exception: { values: [exceptionFromError(stackParser, errorFromProp)] },
		extra
	};
	const event = {
		exception: { values: [{
			type: isEvent(exception) ? exception.constructor.name : isUnhandledRejection ? "UnhandledRejection" : "Error",
			value: getNonErrorObjectExceptionValue(exception, { isUnhandledRejection })
		}] },
		extra
	};
	if (syntheticException) {
		const frames = parseStackFrames(stackParser, syntheticException);
		if (frames.length) event.exception.values[0].stacktrace = { frames };
	}
	return event;
}
function eventFromError(stackParser, ex) {
	return { exception: { values: [exceptionFromError(stackParser, ex)] } };
}
function parseStackFrames(stackParser, ex) {
	const stacktrace = ex.stacktrace || ex.stack || "";
	const skipLines = getSkipFirstStackStringLines(ex);
	const framesToPop = getPopFirstTopFrames(ex);
	try {
		return stackParser(stacktrace, skipLines, framesToPop);
	} catch {}
	return [];
}
var reactMinifiedRegexp = /Minified React error #\d+;/i;
function getSkipFirstStackStringLines(ex) {
	if (ex && reactMinifiedRegexp.test(ex.message)) return 1;
	return 0;
}
function getPopFirstTopFrames(ex) {
	if (typeof ex.framesToPop === "number") return ex.framesToPop;
	return 0;
}
function isWebAssemblyException(exception) {
	if (typeof WebAssembly !== "undefined" && typeof WebAssembly.Exception !== "undefined") return exception instanceof WebAssembly.Exception;
	else return false;
}
function extractType(ex) {
	const name = ex?.name;
	if (!name && isWebAssemblyException(ex)) return ex.message && Array.isArray(ex.message) && ex.message.length == 2 ? ex.message[0] : "WebAssembly.Exception";
	return name;
}
function extractMessage(ex) {
	const message = ex?.message;
	if (isWebAssemblyException(ex)) {
		if (Array.isArray(ex.message) && ex.message.length == 2) return ex.message[1];
		return "wasm exception";
	}
	if (!message) return "No error message";
	if (message.error && typeof message.error.message === "string") return _enhanceErrorWithSentryInfo(message.error);
	return _enhanceErrorWithSentryInfo(ex);
}
function eventFromException(stackParser, exception, hint, attachStacktrace) {
	const event = eventFromUnknownInput(stackParser, exception, hint?.syntheticException || void 0, attachStacktrace);
	addExceptionMechanism(event);
	event.level = "error";
	if (hint?.event_id) event.event_id = hint.event_id;
	return resolvedSyncPromise(event);
}
function eventFromMessage(stackParser, message, level = "info", hint, attachStacktrace) {
	const event = eventFromString(stackParser, message, hint?.syntheticException || void 0, attachStacktrace);
	event.level = level;
	if (hint?.event_id) event.event_id = hint.event_id;
	return resolvedSyncPromise(event);
}
function eventFromUnknownInput(stackParser, exception, syntheticException, attachStacktrace, isUnhandledRejection) {
	let event;
	if (isErrorEvent$1(exception) && exception.error) return eventFromError(stackParser, exception.error);
	if (isDOMError(exception) || isDOMException(exception)) {
		const domException = exception;
		if ("stack" in exception) {
			event = eventFromError(stackParser, exception);
			const firstException = event.exception?.values?.[0];
			if (attachStacktrace && syntheticException && firstException && !firstException.stacktrace) {
				const frames = parseStackFrames(stackParser, syntheticException);
				if (frames.length) {
					firstException.stacktrace = { frames };
					addExceptionMechanism(event, { synthetic: true });
				}
			}
		} else {
			const name = domException.name || (isDOMError(domException) ? "DOMError" : "DOMException");
			const message = domException.message ? `${name}: ${domException.message}` : name;
			event = eventFromString(stackParser, message, syntheticException, attachStacktrace);
			addExceptionTypeValue(event, message);
		}
		if ("code" in domException) event.tags = {
			...event.tags,
			"DOMException.code": `${domException.code}`
		};
		return event;
	}
	if (isError(exception)) return eventFromError(stackParser, exception);
	if (isPlainObject(exception) || isEvent(exception)) {
		event = eventFromPlainObject(stackParser, exception, syntheticException, isUnhandledRejection);
		addExceptionMechanism(event, { synthetic: true });
		return event;
	}
	event = eventFromString(stackParser, exception, syntheticException, attachStacktrace);
	addExceptionTypeValue(event, `${exception}`, void 0);
	addExceptionMechanism(event, { synthetic: true });
	return event;
}
function eventFromString(stackParser, message, syntheticException, attachStacktrace) {
	const event = {};
	if (attachStacktrace && syntheticException) {
		const frames = parseStackFrames(stackParser, syntheticException);
		if (frames.length) event.exception = { values: [{
			value: message,
			stacktrace: { frames }
		}] };
		addExceptionMechanism(event, { synthetic: true });
	}
	if (isParameterizedString(message)) {
		const { __sentry_template_string__, __sentry_template_values__ } = message;
		event.logentry = {
			message: __sentry_template_string__,
			params: __sentry_template_values__
		};
		return event;
	}
	event.message = message;
	return event;
}
function getNonErrorObjectExceptionValue(exception, { isUnhandledRejection }) {
	const keys = extractExceptionKeysForMessage(exception);
	const captureType = isUnhandledRejection ? "promise rejection" : "exception";
	if (isErrorEvent$1(exception)) return `Event \`ErrorEvent\` captured as ${captureType} with message \`${exception.message}\``;
	if (isEvent(exception)) return `Event \`${getObjectClassName(exception)}\` (type=${exception.type}) captured as ${captureType}`;
	return `Object captured as ${captureType} with keys: ${keys}`;
}
function getObjectClassName(obj) {
	try {
		const prototype = Object.getPrototypeOf(obj);
		return prototype ? prototype.constructor.name : void 0;
	} catch {}
}
function getErrorPropertyFromObject(obj) {
	return Object.values(obj).find((v) => v instanceof Error);
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/client.js
var BrowserClient = class extends Client {
	/**
	* Creates a new Browser SDK instance.
	*
	* @param options Configuration options for this SDK.
	*/
	constructor(options) {
		const opts = applyDefaultOptions(options);
		applySdkMetadata(opts, "browser", ["browser"], WINDOW$1.SENTRY_SDK_SOURCE || getSDKSource());
		super(opts);
		const { userInfo } = this.getDataCollectionOptions();
		if (opts._metadata?.sdk) opts._metadata.sdk.settings = {
			infer_ip: userInfo ? "auto" : "never",
			...opts._metadata.sdk.settings
		};
		const { sendClientReports, enableLogs, _experiments, enableMetrics: enableMetricsOption } = this._options;
		const enableMetrics = enableMetricsOption ?? _experiments?.enableMetrics ?? true;
		if (WINDOW$1.document && (sendClientReports || enableLogs || enableMetrics)) WINDOW$1.document.addEventListener("visibilitychange", () => {
			if (WINDOW$1.document.visibilityState === "hidden") {
				if (sendClientReports) this._flushOutcomes();
				if (enableLogs) _INTERNAL_flushLogsBuffer(this);
				if (enableMetrics) _INTERNAL_flushMetricsBuffer(this);
			}
		});
		if (userInfo) this.on("beforeSendSession", addAutoIpAddressToSession);
	}
	/**
	* @inheritDoc
	*/
	eventFromException(exception, hint) {
		return eventFromException(this._options.stackParser, exception, hint, this._options.attachStacktrace);
	}
	/**
	* @inheritDoc
	*/
	eventFromMessage(message, level = "info", hint) {
		return eventFromMessage(this._options.stackParser, message, level, hint, this._options.attachStacktrace);
	}
	/**
	* @inheritDoc
	*/
	_prepareEvent(event, hint, currentScope, isolationScope) {
		event.platform = event.platform || "javascript";
		return super._prepareEvent(event, hint, currentScope, isolationScope);
	}
};
function applyDefaultOptions(optionsArg) {
	return {
		release: typeof __SENTRY_RELEASE__ === "string" ? __SENTRY_RELEASE__ : WINDOW$1.SENTRY_RELEASE?.id,
		sendClientReports: true,
		parentSpanIsAlwaysRootSpan: true,
		...optionsArg
	};
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/debug-build.js
var DEBUG_BUILD$2 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/types.js
var WINDOW = GLOBAL_OBJ;
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/htmlTreeAsString.js
var DEFAULT_MAX_STRING_LENGTH = 80;
var accessors = {};
try {
	if (typeof Node !== "undefined") accessors.parentNode = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode").get;
	if (typeof Element !== "undefined") {
		accessors.tagName = Object.getOwnPropertyDescriptor(Element.prototype, "tagName").get;
		accessors.id = Object.getOwnPropertyDescriptor(Element.prototype, "id").get;
		accessors.className = Object.getOwnPropertyDescriptor(Element.prototype, "className").get;
		accessors.getAttribute = Element.prototype.getAttribute;
	}
	if (typeof HTMLElement !== "undefined") accessors.dataset = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "dataset").get;
} catch {}
function _safeRead(el, prop, arg) {
	const fn = accessors[prop];
	if (fn) try {
		return fn.call(el, arg);
	} catch {}
	const val = el[prop];
	return typeof val === "function" ? val.call(el, arg) : val;
}
function htmlTreeAsString(elem, options = {}) {
	if (!elem) return "<unknown>";
	try {
		let currentElem = elem;
		const MAX_TRAVERSE_HEIGHT = 5;
		const out = [];
		let height = 0;
		let len = 0;
		const separator = " > ";
		const sepLength = 3;
		let nextStr;
		const keyAttrs = Array.isArray(options) ? options : options.keyAttrs;
		const maxStringLength = !Array.isArray(options) && options.maxStringLength || DEFAULT_MAX_STRING_LENGTH;
		while (currentElem && height++ < MAX_TRAVERSE_HEIGHT) {
			nextStr = _htmlElementAsString(currentElem, keyAttrs);
			if (nextStr === "html" || height > 1 && len + out.length * sepLength + nextStr.length >= maxStringLength) break;
			out.push(nextStr);
			len += nextStr.length;
			currentElem = _safeRead(currentElem, "parentNode");
		}
		return out.reverse().join(separator);
	} catch {
		return "<unknown>";
	}
}
function _htmlElementAsString(el, keyAttrs) {
	const out = [];
	const tagName = _safeRead(el, "tagName");
	if (!tagName) return "";
	if (typeof HTMLElement !== "undefined") {
		if (el instanceof HTMLElement) {
			const dataset = _safeRead(el, "dataset");
			if (dataset) {
				if (dataset["sentryComponent"]) return dataset["sentryComponent"];
				if (dataset["sentryElement"]) return dataset["sentryElement"];
			}
		}
	}
	out.push(tagName.toLowerCase());
	const keyAttrPairs = keyAttrs?.length ? keyAttrs.filter((keyAttr) => _safeRead(el, "getAttribute", keyAttr)).map((keyAttr) => [keyAttr, _safeRead(el, "getAttribute", keyAttr)]) : null;
	if (keyAttrPairs?.length) keyAttrPairs.forEach((keyAttrPair) => {
		out.push(`[${keyAttrPair[0]}="${keyAttrPair[1]}"]`);
	});
	else {
		const id = _safeRead(el, "id");
		if (id) out.push(`#${id}`);
		const className = _safeRead(el, "className");
		if (className && isString(className)) {
			const classes = className.split(/\s+/);
			for (const c of classes) out.push(`.${c}`);
		}
	}
	for (const k of [
		"aria-label",
		"type",
		"name",
		"title",
		"alt"
	]) {
		const attr = _safeRead(el, "getAttribute", k);
		if (attr) out.push(`[${k}="${attr}"]`);
	}
	return out.join("");
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/instrument/dom.js
var DEBOUNCE_DURATION = 1e3;
var debounceTimerID;
var lastCapturedEventType;
var lastCapturedEventTargetId;
function addClickKeypressInstrumentationHandler(handler) {
	const type = "dom";
	addHandler(type, handler);
	maybeInstrument(type, instrumentDOM);
}
function instrumentDOM() {
	if (!WINDOW.document) return;
	const triggerDOMHandler = triggerHandlers.bind(null, "dom");
	const globalDOMEventHandler = makeDOMEventHandler(triggerDOMHandler, true);
	WINDOW.document.addEventListener("click", globalDOMEventHandler, false);
	WINDOW.document.addEventListener("keypress", globalDOMEventHandler, false);
	["EventTarget", "Node"].forEach((target) => {
		const proto = WINDOW[target]?.prototype;
		if (!proto?.hasOwnProperty?.("addEventListener")) return;
		fill(proto, "addEventListener", function(originalAddEventListener) {
			return function(type, listener, options) {
				if (type === "click" || type == "keypress") try {
					const handlers = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {};
					const handlerForType = handlers[type] = handlers[type] || { refCount: 0 };
					if (!handlerForType.handler) {
						const handler = makeDOMEventHandler(triggerDOMHandler);
						handlerForType.handler = handler;
						originalAddEventListener.call(this, type, handler, options);
					}
					handlerForType.refCount++;
				} catch {}
				return originalAddEventListener.call(this, type, listener, options);
			};
		});
		fill(proto, "removeEventListener", function(originalRemoveEventListener) {
			return function(type, listener, options) {
				if (type === "click" || type == "keypress") try {
					const handlers = this.__sentry_instrumentation_handlers__ || {};
					const handlerForType = handlers[type];
					if (handlerForType) {
						handlerForType.refCount--;
						if (handlerForType.refCount <= 0) {
							originalRemoveEventListener.call(this, type, handlerForType.handler, options);
							handlerForType.handler = void 0;
							delete handlers[type];
						}
						if (Object.keys(handlers).length === 0) delete this.__sentry_instrumentation_handlers__;
					}
				} catch {}
				return originalRemoveEventListener.call(this, type, listener, options);
			};
		});
	});
}
function isSimilarToLastCapturedEvent(event) {
	if (event.type !== lastCapturedEventType) return false;
	try {
		if (!event.target || event.target._sentryId !== lastCapturedEventTargetId) return false;
	} catch {}
	return true;
}
function shouldSkipDOMEvent(eventType, target) {
	if (eventType !== "keypress") return false;
	if (!target?.tagName) return true;
	if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return false;
	return true;
}
function makeDOMEventHandler(handler, globalListener = false) {
	return (event) => {
		if (!event || event["_sentryCaptured"]) return;
		const target = getEventTarget$1(event);
		if (shouldSkipDOMEvent(event.type, target)) return;
		addNonEnumerableProperty(event, "_sentryCaptured", true);
		if (target && !target._sentryId) addNonEnumerableProperty(target, "_sentryId", uuid4());
		const name = event.type === "keypress" ? "input" : event.type;
		if (!isSimilarToLastCapturedEvent(event)) {
			handler({
				event,
				name,
				global: globalListener
			});
			lastCapturedEventType = event.type;
			lastCapturedEventTargetId = target ? target._sentryId : void 0;
		}
		clearTimeout(debounceTimerID);
		debounceTimerID = WINDOW.setTimeout(() => {
			lastCapturedEventTargetId = void 0;
			lastCapturedEventType = void 0;
		}, DEBOUNCE_DURATION);
	};
}
function getEventTarget$1(event) {
	try {
		return event.target;
	} catch {
		return null;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/instrument/history.js
var lastHref;
function addHistoryInstrumentationHandler(handler) {
	const type = "history";
	addHandler(type, handler);
	maybeInstrument(type, instrumentHistory);
}
function instrumentHistory() {
	WINDOW.addEventListener("popstate", () => {
		const to = WINDOW.location.href;
		const from = lastHref;
		lastHref = to;
		if (from === to) return;
		triggerHandlers("history", {
			from,
			to
		});
	});
	if (!supportsHistory()) return;
	function historyReplacementFunction(originalHistoryFunction) {
		return function(...args) {
			const url = args.length > 2 ? args[2] : void 0;
			if (url) {
				const from = lastHref;
				const to = getAbsoluteUrl(String(url));
				lastHref = to;
				if (from === to) return originalHistoryFunction.apply(this, args);
				triggerHandlers("history", {
					from,
					to
				});
			}
			return originalHistoryFunction.apply(this, args);
		};
	}
	fill(WINDOW.history, "pushState", historyReplacementFunction);
	fill(WINDOW.history, "replaceState", historyReplacementFunction);
}
function getAbsoluteUrl(urlOrPath) {
	try {
		return new URL(urlOrPath, WINDOW.location.origin).toString();
	} catch {
		return urlOrPath;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/getNativeImplementation.js
var cachedImplementations$3 = {};
function getNativeImplementation(name) {
	const cached = cachedImplementations$3[name];
	if (cached) return cached;
	let impl = WINDOW[name];
	if (isNativeFunction(impl)) return cachedImplementations$3[name] = impl.bind(WINDOW);
	const document = WINDOW.document;
	if (document && typeof document.createElement === "function") try {
		const sandbox = document.createElement("iframe");
		sandbox.hidden = true;
		document.head.appendChild(sandbox);
		const contentWindow = sandbox.contentWindow;
		if (contentWindow?.[name]) impl = contentWindow[name];
		document.head.removeChild(sandbox);
	} catch (e) {
		DEBUG_BUILD$2 && debug$1.warn(`Could not create sandbox iframe for ${name} check, bailing to window.${name}: `, e);
	}
	if (!impl) return impl;
	return cachedImplementations$3[name] = impl.bind(WINDOW);
}
function clearCachedImplementation(name) {
	cachedImplementations$3[name] = void 0;
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/instrument/xhr.js
var SENTRY_XHR_DATA_KEY = "__sentry_xhr_v3__";
function addXhrInstrumentationHandler(handler) {
	const type = "xhr";
	addHandler(type, handler);
	maybeInstrument(type, instrumentXHR);
}
function instrumentXHR() {
	if (!WINDOW.XMLHttpRequest) return;
	const xhrproto = XMLHttpRequest.prototype;
	xhrproto.open = new Proxy(xhrproto.open, { apply(originalOpen, xhrOpenThisArg, xhrOpenArgArray) {
		const virtualError = /* @__PURE__ */ new Error();
		const startTimestamp = timestampInSeconds() * 1e3;
		const method = isString(xhrOpenArgArray[0]) ? xhrOpenArgArray[0].toUpperCase() : void 0;
		const url = parseXhrUrlArg(xhrOpenArgArray[1]);
		if (!method || !url) return originalOpen.apply(xhrOpenThisArg, xhrOpenArgArray);
		xhrOpenThisArg[SENTRY_XHR_DATA_KEY] = {
			method,
			url,
			request_headers: {}
		};
		if (method === "POST" && url.match(/sentry_key/)) xhrOpenThisArg.__sentry_own_request__ = true;
		const onreadystatechangeHandler = () => {
			const xhrInfo = xhrOpenThisArg[SENTRY_XHR_DATA_KEY];
			if (!xhrInfo) return;
			if (xhrOpenThisArg.readyState === 4) {
				try {
					xhrInfo.status_code = xhrOpenThisArg.status;
				} catch {}
				triggerHandlers("xhr", {
					endTimestamp: timestampInSeconds() * 1e3,
					startTimestamp,
					xhr: xhrOpenThisArg,
					virtualError
				});
			}
		};
		if ("onreadystatechange" in xhrOpenThisArg && typeof xhrOpenThisArg.onreadystatechange === "function") xhrOpenThisArg.onreadystatechange = new Proxy(xhrOpenThisArg.onreadystatechange, { apply(originalOnreadystatechange, onreadystatechangeThisArg, onreadystatechangeArgArray) {
			onreadystatechangeHandler();
			return originalOnreadystatechange.apply(onreadystatechangeThisArg, onreadystatechangeArgArray);
		} });
		else xhrOpenThisArg.addEventListener("readystatechange", onreadystatechangeHandler);
		xhrOpenThisArg.setRequestHeader = new Proxy(xhrOpenThisArg.setRequestHeader, { apply(originalSetRequestHeader, setRequestHeaderThisArg, setRequestHeaderArgArray) {
			const [header, value] = setRequestHeaderArgArray;
			const xhrInfo = setRequestHeaderThisArg[SENTRY_XHR_DATA_KEY];
			if (xhrInfo && isString(header) && isString(value)) xhrInfo.request_headers[header.toLowerCase()] = value;
			return originalSetRequestHeader.apply(setRequestHeaderThisArg, setRequestHeaderArgArray);
		} });
		return originalOpen.apply(xhrOpenThisArg, xhrOpenArgArray);
	} });
	xhrproto.send = new Proxy(xhrproto.send, { apply(originalSend, sendThisArg, sendArgArray) {
		const sentryXhrData = sendThisArg[SENTRY_XHR_DATA_KEY];
		if (!sentryXhrData) return originalSend.apply(sendThisArg, sendArgArray);
		if (sendArgArray[0] !== void 0) sentryXhrData.body = sendArgArray[0];
		triggerHandlers("xhr", {
			startTimestamp: timestampInSeconds() * 1e3,
			xhr: sendThisArg
		});
		return originalSend.apply(sendThisArg, sendArgArray);
	} });
}
function parseXhrUrlArg(url) {
	if (isString(url)) return url;
	try {
		return url.toString();
	} catch {}
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser-utils@10.60.0/node_modules/@sentry/browser-utils/build/esm/is.js
function isElement(wat) {
	if (typeof Element === "undefined") return false;
	try {
		return wat instanceof Element;
	} catch {
		return false;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/transports/fetch.js
var DEFAULT_BROWSER_TRANSPORT_BUFFER_SIZE = 40;
function makeFetchTransport(options, nativeFetch = getNativeImplementation("fetch")) {
	let pendingBodySize = 0;
	let pendingCount = 0;
	async function makeRequest(request) {
		const requestSize = request.body.length;
		pendingBodySize += requestSize;
		pendingCount++;
		const requestOptions = {
			body: request.body,
			method: "POST",
			referrerPolicy: "strict-origin",
			headers: options.headers,
			keepalive: pendingBodySize <= 6e4 && pendingCount < 15,
			...options.fetchOptions
		};
		try {
			const response = await nativeFetch(options.url, requestOptions);
			return {
				statusCode: response.status,
				headers: {
					"x-sentry-rate-limits": response.headers.get("X-Sentry-Rate-Limits"),
					"retry-after": response.headers.get("Retry-After")
				}
			};
		} catch (e) {
			clearCachedImplementation("fetch");
			throw e;
		} finally {
			pendingBodySize -= requestSize;
			pendingCount--;
		}
	}
	return createTransport(options, makeRequest, makePromiseBuffer(options.bufferSize || DEFAULT_BROWSER_TRANSPORT_BUFFER_SIZE));
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/debug-build.js
var DEBUG_BUILD$1 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/stack-parsers.js
var CHROME_PRIORITY = 30;
var GECKO_PRIORITY = 50;
function createFrame(filename, func, lineno, colno) {
	const frame = {
		filename,
		function: func === "<anonymous>" ? "?" : func,
		in_app: true
	};
	if (lineno !== void 0) frame.lineno = lineno;
	if (colno !== void 0) frame.colno = colno;
	return frame;
}
var chromeRegexNoFnName = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
var chromeRegex = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var chromeEvalRegex = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var chromeDataUriRegex = /at (.+?) ?\(data:(.+?),/;
var chromeStackParserFn = (line) => {
	const dataUriMatch = line.match(chromeDataUriRegex);
	if (dataUriMatch) return {
		filename: `<data:${dataUriMatch[2]}>`,
		function: dataUriMatch[1]
	};
	const noFnParts = chromeRegexNoFnName.exec(line);
	if (noFnParts) {
		const [, filename, line2, col] = noFnParts;
		return createFrame(filename, "?", +line2, +col);
	}
	const parts = chromeRegex.exec(line);
	if (parts) {
		if (parts[2]?.indexOf("eval") === 0) {
			const subMatch = chromeEvalRegex.exec(parts[2]);
			if (subMatch) {
				parts[2] = subMatch[1];
				parts[3] = subMatch[2];
				parts[4] = subMatch[3];
			}
		}
		const [func, filename] = extractSafariExtensionDetails(parts[1] || "?", parts[2]);
		return createFrame(filename, func, parts[3] ? +parts[3] : void 0, parts[4] ? +parts[4] : void 0);
	}
};
var chromeStackLineParser = [CHROME_PRIORITY, chromeStackParserFn];
var geckoREgex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var geckoEvalRegex = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var gecko = (line) => {
	const parts = geckoREgex.exec(line);
	if (parts) {
		if (parts[3] && parts[3].indexOf(" > eval") > -1) {
			const subMatch = geckoEvalRegex.exec(parts[3]);
			if (subMatch) {
				parts[1] = parts[1] || "eval";
				parts[3] = subMatch[1];
				parts[4] = subMatch[2];
				parts[5] = "";
			}
		}
		let filename = parts[3];
		let func = parts[1] || "?";
		[func, filename] = extractSafariExtensionDetails(func, filename);
		return createFrame(filename, func, parts[4] ? +parts[4] : void 0, parts[5] ? +parts[5] : void 0);
	}
};
var defaultStackParser = createStackParser(...[chromeStackLineParser, [GECKO_PRIORITY, gecko]]);
var extractSafariExtensionDetails = (func, filename) => {
	const isSafariExtension = func.indexOf("safari-extension") !== -1;
	const isSafariWebExtension = func.indexOf("safari-web-extension") !== -1;
	return isSafariExtension || isSafariWebExtension ? [func.indexOf("@") !== -1 ? func.split("@")[0] : "?", isSafariExtension ? `safari-extension:${filename}` : `safari-web-extension:${filename}`] : [func, filename];
};
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/breadcrumbs.js
var MAX_ALLOWED_STRING_LENGTH = 1024;
var INTEGRATION_NAME$6 = "Breadcrumbs";
var _breadcrumbsIntegration = ((options = {}) => {
	const _options = {
		console: true,
		dom: true,
		fetch: true,
		history: true,
		sentry: true,
		xhr: true,
		...options
	};
	return {
		name: INTEGRATION_NAME$6,
		setup(client) {
			if (_options.console) addConsoleInstrumentationHandler(_getConsoleBreadcrumbHandler(client));
			if (_options.dom) addClickKeypressInstrumentationHandler(_getDomBreadcrumbHandler(client, _options.dom));
			if (_options.xhr) addXhrInstrumentationHandler(_getXhrBreadcrumbHandler(client));
			if (_options.fetch) addFetchInstrumentationHandler(_getFetchBreadcrumbHandler(client));
			if (_options.history) addHistoryInstrumentationHandler(_getHistoryBreadcrumbHandler(client));
			if (_options.sentry) client.on("beforeSendEvent", _getSentryBreadcrumbHandler(client));
		}
	};
});
var breadcrumbsIntegration = defineIntegration(_breadcrumbsIntegration);
function _getSentryBreadcrumbHandler(client) {
	return function addSentryBreadcrumb(event) {
		if (getClient() !== client) return;
		addBreadcrumb({
			category: `sentry.${event.type === "transaction" ? "transaction" : "event"}`,
			event_id: event.event_id,
			level: event.level,
			message: getEventDescription(event)
		}, { event });
	};
}
function _getDomBreadcrumbHandler(client, dom) {
	return function _innerDomBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		let target;
		let componentName;
		let keyAttrs = typeof dom === "object" ? dom.serializeAttribute : void 0;
		let maxStringLength = typeof dom === "object" && typeof dom.maxStringLength === "number" ? dom.maxStringLength : void 0;
		if (maxStringLength && maxStringLength > MAX_ALLOWED_STRING_LENGTH) {
			DEBUG_BUILD$1 && debug$1.warn(`\`dom.maxStringLength\` cannot exceed ${MAX_ALLOWED_STRING_LENGTH}, but a value of ${maxStringLength} was configured. Sentry will use ${MAX_ALLOWED_STRING_LENGTH} instead.`);
			maxStringLength = MAX_ALLOWED_STRING_LENGTH;
		}
		if (typeof keyAttrs === "string") keyAttrs = [keyAttrs];
		try {
			const event = handlerData.event;
			const element = _isEvent(event) ? event.target : event;
			target = htmlTreeAsString(element, {
				keyAttrs,
				maxStringLength
			});
			componentName = getComponentName(element);
		} catch {
			target = "<unknown>";
		}
		if (target.length === 0) return;
		const breadcrumb = {
			category: `ui.${handlerData.name}`,
			message: target
		};
		if (componentName) breadcrumb.data = { "ui.component_name": componentName };
		addBreadcrumb(breadcrumb, {
			event: handlerData.event,
			name: handlerData.name,
			global: handlerData.global
		});
	};
}
function _getConsoleBreadcrumbHandler(client) {
	return function _consoleBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const breadcrumb = {
			category: "console",
			data: {
				arguments: handlerData.args,
				logger: "console"
			},
			level: severityLevelFromString(handlerData.level),
			message: safeJoin(handlerData.args, " ")
		};
		if (handlerData.level === "assert") if (handlerData.args[0] === false) {
			breadcrumb.message = `Assertion failed: ${safeJoin(handlerData.args.slice(1), " ") || "console.assert"}`;
			breadcrumb.data.arguments = handlerData.args.slice(1);
		} else return;
		addBreadcrumb(breadcrumb, {
			input: handlerData.args,
			level: handlerData.level
		});
	};
}
function _getXhrBreadcrumbHandler(client) {
	return function _xhrBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const { startTimestamp, endTimestamp } = handlerData;
		const sentryXhrData = handlerData.xhr[SENTRY_XHR_DATA_KEY];
		if (!startTimestamp || !endTimestamp || !sentryXhrData) return;
		const { method, url, status_code, body } = sentryXhrData;
		const data = {
			method,
			url,
			status_code
		};
		const hint = {
			xhr: handlerData.xhr,
			input: body,
			startTimestamp,
			endTimestamp
		};
		const breadcrumb = {
			category: "xhr",
			data,
			type: "http",
			level: getBreadcrumbLogLevelFromHttpStatusCode(status_code)
		};
		client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
		addBreadcrumb(breadcrumb, hint);
	};
}
function _getFetchBreadcrumbHandler(client) {
	return function _fetchBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		const { startTimestamp, endTimestamp } = handlerData;
		if (!endTimestamp) return;
		if (handlerData.fetchData.url.match(/sentry_key/) && handlerData.fetchData.method === "POST") return;
		if (handlerData.error) {
			const hint = {
				data: handlerData.error,
				input: handlerData.args,
				startTimestamp,
				endTimestamp
			};
			const breadcrumb = {
				category: "fetch",
				data: handlerData.fetchData,
				level: "error",
				type: "http"
			};
			client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
			addBreadcrumb(breadcrumb, hint);
		} else {
			const response = handlerData.response;
			const data = {
				...handlerData.fetchData,
				status_code: response?.status
			};
			const hint = {
				input: handlerData.args,
				response,
				startTimestamp,
				endTimestamp
			};
			const breadcrumb = {
				category: "fetch",
				data,
				type: "http",
				level: getBreadcrumbLogLevelFromHttpStatusCode(data.status_code)
			};
			client.emit("beforeOutgoingRequestBreadcrumb", breadcrumb, hint);
			addBreadcrumb(breadcrumb, hint);
		}
	};
}
function _getHistoryBreadcrumbHandler(client) {
	return function _historyBreadcrumb(handlerData) {
		if (getClient() !== client) return;
		let from = handlerData.from;
		let to = handlerData.to;
		const parsedLoc = parseUrl(WINDOW$1.location.href);
		let parsedFrom = from ? parseUrl(from) : void 0;
		const parsedTo = parseUrl(to);
		if (!parsedFrom?.path) parsedFrom = parsedLoc;
		if (parsedLoc.protocol === parsedTo.protocol && parsedLoc.host === parsedTo.host) to = parsedTo.relative;
		if (parsedLoc.protocol === parsedFrom.protocol && parsedLoc.host === parsedFrom.host) from = parsedFrom.relative;
		addBreadcrumb({
			category: "navigation",
			data: {
				from,
				to
			}
		});
	};
}
function _isEvent(event) {
	return !!event && !!event.target;
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/browserapierrors.js
var DEFAULT_EVENT_TARGET = "EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(",");
var INTEGRATION_NAME$5 = "BrowserApiErrors";
var _browserApiErrorsIntegration = ((options = {}) => {
	const _options = {
		XMLHttpRequest: true,
		eventTarget: true,
		requestAnimationFrame: true,
		setInterval: true,
		setTimeout: true,
		unregisterOriginalCallbacks: false,
		...options
	};
	return {
		name: INTEGRATION_NAME$5,
		setupOnce() {
			if (_options.setTimeout) fill(WINDOW$1, "setTimeout", _wrapTimeFunction);
			if (_options.setInterval) fill(WINDOW$1, "setInterval", _wrapTimeFunction);
			if (_options.requestAnimationFrame) fill(WINDOW$1, "requestAnimationFrame", _wrapRAF);
			if (_options.XMLHttpRequest && "XMLHttpRequest" in WINDOW$1) fill(XMLHttpRequest.prototype, "send", _wrapXHR);
			const eventTargetOption = _options.eventTarget;
			if (eventTargetOption) (Array.isArray(eventTargetOption) ? eventTargetOption : DEFAULT_EVENT_TARGET).forEach((target) => _wrapEventTarget(target, _options));
		}
	};
});
var browserApiErrorsIntegration = defineIntegration(_browserApiErrorsIntegration);
function _wrapTimeFunction(original) {
	return function(...args) {
		const originalCallback = args[0];
		args[0] = wrap(originalCallback, { mechanism: {
			handled: false,
			type: `auto.browser.browserapierrors.${getFunctionName(original)}`
		} });
		return original.apply(this, args);
	};
}
function _wrapRAF(original) {
	return function(callback) {
		return original.apply(this, [wrap(callback, { mechanism: {
			data: { handler: getFunctionName(original) },
			handled: false,
			type: "auto.browser.browserapierrors.requestAnimationFrame"
		} })]);
	};
}
function _wrapXHR(originalSend) {
	return function(...args) {
		const xhr = this;
		[
			"onload",
			"onerror",
			"onprogress",
			"onreadystatechange"
		].forEach((prop) => {
			if (prop in xhr && typeof xhr[prop] === "function") fill(xhr, prop, function(original) {
				const wrapOptions = { mechanism: {
					data: { handler: getFunctionName(original) },
					handled: false,
					type: `auto.browser.browserapierrors.xhr.${prop}`
				} };
				const originalFunction = getOriginalFunction(original);
				if (originalFunction) wrapOptions.mechanism.data.handler = getFunctionName(originalFunction);
				return wrap(original, wrapOptions);
			});
		});
		return originalSend.apply(this, args);
	};
}
function _wrapEventTarget(target, integrationOptions) {
	const proto = WINDOW$1[target]?.prototype;
	if (!proto?.hasOwnProperty?.("addEventListener")) return;
	fill(proto, "addEventListener", function(original) {
		return function(eventName, fn, options) {
			try {
				if (isEventListenerObject(fn)) fn.handleEvent = wrap(fn.handleEvent, { mechanism: {
					data: {
						handler: getFunctionName(fn),
						target
					},
					handled: false,
					type: "auto.browser.browserapierrors.handleEvent"
				} });
			} catch {}
			if (integrationOptions.unregisterOriginalCallbacks) unregisterOriginalCallback(this, eventName, fn);
			return original.apply(this, [
				eventName,
				wrap(fn, { mechanism: {
					data: {
						handler: getFunctionName(fn),
						target
					},
					handled: false,
					type: "auto.browser.browserapierrors.addEventListener"
				} }),
				options
			]);
		};
	});
	fill(proto, "removeEventListener", function(originalRemoveEventListener) {
		return function(eventName, fn, options) {
			try {
				if (Object.prototype.hasOwnProperty.call(fn, "__sentry_wrapped__")) {
					const originalEventHandler = fn.__sentry_wrapped__;
					if (originalEventHandler) originalRemoveEventListener.call(this, eventName, originalEventHandler, options);
				}
			} catch {}
			return originalRemoveEventListener.call(this, eventName, fn, options);
		};
	});
}
function isEventListenerObject(obj) {
	return typeof obj.handleEvent === "function";
}
function unregisterOriginalCallback(target, eventName, fn) {
	if (target && typeof target === "object" && "removeEventListener" in target && typeof target.removeEventListener === "function") target.removeEventListener(eventName, fn);
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/browsersession.js
var browserSessionIntegration = defineIntegration((options = {}) => {
	const lifecycle = options.lifecycle ?? "route";
	return {
		name: "BrowserSession",
		setupOnce() {
			if (typeof WINDOW$1.document === "undefined") {
				DEBUG_BUILD$1 && debug$1.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
				return;
			}
			startSession({ ignoreDuration: true });
			captureSession();
			const isolationScope = getIsolationScope();
			let previousUser = isolationScope.getUser();
			isolationScope.addScopeListener((scope) => {
				const maybeNewUser = scope.getUser();
				if (previousUser?.id !== maybeNewUser?.id || previousUser?.ip_address !== maybeNewUser?.ip_address) {
					captureSession();
					previousUser = maybeNewUser;
				}
			});
			if (lifecycle === "route") addHistoryInstrumentationHandler(({ from, to }) => {
				if (from !== to) {
					startSession({ ignoreDuration: true });
					captureSession();
				}
			});
		}
	};
});
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/culturecontext.js
var INTEGRATION_NAME$4 = "CultureContext";
var _cultureContextIntegration = (() => {
	return {
		name: INTEGRATION_NAME$4,
		preprocessEvent(event) {
			const culture = getCultureContext();
			if (culture) event.contexts = {
				...event.contexts,
				culture: {
					...culture,
					...event.contexts?.culture
				}
			};
		},
		processSegmentSpan(span) {
			const culture = getCultureContext();
			if (culture) safeSetSpanJSONAttributes(span, {
				"culture.locale": culture.locale,
				"culture.timezone": culture.timezone,
				"culture.calendar": culture.calendar
			});
		}
	};
});
var cultureContextIntegration = defineIntegration(_cultureContextIntegration);
function getCultureContext() {
	try {
		const intl = WINDOW$1.Intl;
		if (!intl) return;
		const options = intl.DateTimeFormat().resolvedOptions();
		return {
			locale: options.locale,
			timezone: options.timeZone,
			calendar: options.calendar
		};
	} catch {
		return;
	}
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/globalhandlers.js
var INTEGRATION_NAME$3 = "GlobalHandlers";
var _globalHandlersIntegration = ((options = {}) => {
	const _options = {
		onerror: true,
		onunhandledrejection: true,
		...options
	};
	return {
		name: INTEGRATION_NAME$3,
		setupOnce() {
			Error.stackTraceLimit = 50;
		},
		setup(client) {
			if (_options.onerror) {
				_installGlobalOnErrorHandler(client);
				globalHandlerLog("onerror");
			}
			if (_options.onunhandledrejection) {
				_installGlobalOnUnhandledRejectionHandler(client);
				globalHandlerLog("onunhandledrejection");
			}
		}
	};
});
var globalHandlersIntegration = defineIntegration(_globalHandlersIntegration);
function _installGlobalOnErrorHandler(client) {
	addGlobalErrorInstrumentationHandler((data) => {
		const { stackParser, attachStacktrace } = getOptions();
		if (getClient() !== client || shouldIgnoreOnError()) return;
		const { msg, url, line, column, error } = data;
		const event = _enhanceEventWithInitialFrame(eventFromUnknownInput(stackParser, error || msg, void 0, attachStacktrace, false), url, line, column);
		event.level = "error";
		captureEvent(event, {
			originalException: error,
			mechanism: {
				handled: false,
				type: "auto.browser.global_handlers.onerror"
			}
		});
	});
}
function _installGlobalOnUnhandledRejectionHandler(client) {
	addGlobalUnhandledRejectionInstrumentationHandler((e) => {
		const { stackParser, attachStacktrace } = getOptions();
		if (getClient() !== client || shouldIgnoreOnError()) return;
		const error = _getUnhandledRejectionError(e);
		const event = isPrimitive(error) ? _eventFromRejectionWithPrimitive(error) : eventFromUnknownInput(stackParser, error, void 0, attachStacktrace, true);
		event.level = "error";
		captureEvent(event, {
			originalException: error,
			mechanism: {
				handled: false,
				type: "auto.browser.global_handlers.onunhandledrejection"
			}
		});
	});
}
function _getUnhandledRejectionError(error) {
	if (isPrimitive(error)) return error;
	try {
		if ("reason" in error) return error.reason;
		if ("detail" in error && "reason" in error.detail) return error.detail.reason;
	} catch {}
	return error;
}
function _eventFromRejectionWithPrimitive(reason) {
	return { exception: { values: [{
		type: "UnhandledRejection",
		value: `Non-Error promise rejection captured with value: ${String(reason)}`
	}] } };
}
function _enhanceEventWithInitialFrame(event, url, lineno, colno) {
	const e = event.exception = event.exception || {};
	const ev = e.values = e.values || [];
	const ev0 = ev[0] = ev[0] || {};
	const ev0s = ev0.stacktrace = ev0.stacktrace || {};
	const ev0sf = ev0s.frames = ev0s.frames || [];
	if (ev0sf.length === 0) ev0sf.push({
		colno,
		lineno,
		filename: getFilenameFromUrl(url) ?? getLocationHref(),
		function: "?",
		in_app: true
	});
	return event;
}
function globalHandlerLog(type) {
	DEBUG_BUILD$1 && debug$1.log(`Global Handler attached: ${type}`);
}
function getOptions() {
	return getClient()?.getOptions() || {
		stackParser: () => [],
		attachStacktrace: false
	};
}
function getFilenameFromUrl(url) {
	if (!isString(url) || url.length === 0) return;
	if (url.startsWith("data:")) return `<${stripDataUrlContent(url, false)}>`;
	return url;
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/httpcontext.js
var httpContextIntegration = defineIntegration(() => {
	return {
		name: "HttpContext",
		preprocessEvent(event) {
			if (!WINDOW$1.navigator && !WINDOW$1.location && !WINDOW$1.document) return;
			const reqData = getHttpRequestData();
			const headers = {
				...reqData.headers,
				...event.request?.headers
			};
			event.request = {
				...reqData,
				...event.request,
				headers
			};
		},
		processSegmentSpan(span) {
			const spanOp = span.attributes?.[SEMANTIC_ATTRIBUTE_SENTRY_OP];
			if (!WINDOW$1.navigator && !WINDOW$1.location && !WINDOW$1.document) return;
			const reqData = getHttpRequestData();
			safeSetSpanJSONAttributes(span, {
				"url.full": spanOp !== "http.client" ? reqData.url : void 0,
				"http.request.header.user_agent": reqData.headers["User-Agent"],
				"http.request.header.referer": reqData.headers["Referer"]
			});
		}
	};
});
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/linkederrors.js
var DEFAULT_KEY = "cause";
var DEFAULT_LIMIT = 5;
var INTEGRATION_NAME$2 = "LinkedErrors";
var _linkedErrorsIntegration = ((options = {}) => {
	const limit = options.limit || DEFAULT_LIMIT;
	const key = options.key || DEFAULT_KEY;
	return {
		name: INTEGRATION_NAME$2,
		preprocessEvent(event, hint, client) {
			applyAggregateErrorsToEvent(exceptionFromError, client.getOptions().stackParser, key, limit, event, hint);
		}
	};
});
var linkedErrorsIntegration = defineIntegration(_linkedErrorsIntegration);
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/integrations/spotlight.js
var INTEGRATION_NAME$1 = "SpotlightBrowser";
var SPOTLIGHT_IGNORE_SPANS = [{
	op: "ui.interaction.click",
	name: "#sentry-spotlight"
}];
var _spotlightIntegration = ((options = {}) => {
	const sidecarUrl = options.sidecarUrl || "http://localhost:8969/stream";
	return {
		name: INTEGRATION_NAME$1,
		setup: () => {
			DEBUG_BUILD$1 && debug$1.log("Using Sidecar URL", sidecarUrl);
		},
		beforeSetup(client) {
			const opts = client.getOptions();
			opts.ignoreSpans = [...opts.ignoreSpans || [], ...SPOTLIGHT_IGNORE_SPANS];
		},
		afterAllSetup: (client) => {
			setupSidecarForwarding(client, sidecarUrl);
		}
	};
});
function setupSidecarForwarding(client, sidecarUrl) {
	const makeFetch = getNativeImplementation("fetch");
	let failCount = 0;
	client.on("beforeEnvelope", (envelope) => {
		if (failCount > 3) {
			debug$1.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests:", failCount);
			return;
		}
		makeFetch(sidecarUrl, {
			method: "POST",
			body: serializeEnvelope(envelope),
			headers: { "Content-Type": "application/x-sentry-envelope" },
			mode: "cors"
		}).then((res) => {
			if (res.status >= 200 && res.status < 400) failCount = 0;
		}, (err) => {
			failCount++;
			debug$1.error("Sentry SDK can't connect to Sidecar is it running? See: https://spotlightjs.com/sidecar/npx/", err);
		});
	});
}
var spotlightBrowserIntegration = defineIntegration(_spotlightIntegration);
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/normalizeStringifyValue.js
var HTML_ELEMENT_CONSTRUCTOR_NAME_REGEX = /^HTML(\w*)Element$/;
function normalizeStringifyValue(value) {
	if (typeof window !== "undefined" && value === window) return "[Window]";
	if (typeof document !== "undefined" && value === document) return "[Document]";
	if (isElement(value)) {
		const objName = getConstructorName(value);
		if (HTML_ELEMENT_CONSTRUCTOR_NAME_REGEX.test(objName)) return `[HTMLElement: ${htmlTreeAsString(value)}]`;
	}
}
function getConstructorName(value) {
	const prototype = Object.getPrototypeOf(value);
	return prototype?.constructor ? prototype.constructor.name : "null prototype";
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/utils/detectBrowserExtension.js
function checkAndWarnIfIsEmbeddedBrowserExtension() {
	if (_isEmbeddedBrowserExtension()) {
		if (DEBUG_BUILD$1) consoleSandbox(() => {
			console.error("[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
		});
		return true;
	}
	return false;
}
function _isEmbeddedBrowserExtension() {
	if (typeof WINDOW$1.window === "undefined") return false;
	const _window = WINDOW$1;
	if (_window.nw) return false;
	if (!(_window["chrome"] || _window["browser"])?.runtime?.id) return false;
	const href = getLocationHref();
	return !(WINDOW$1 === WINDOW$1.top && /^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(href));
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/sdk.js
function getDefaultIntegrations$1(_options) {
	return [
		inboundFiltersIntegration(),
		functionToStringIntegration(),
		conversationIdIntegration(),
		browserApiErrorsIntegration(),
		breadcrumbsIntegration(),
		globalHandlersIntegration(),
		linkedErrorsIntegration(),
		dedupeIntegration(),
		httpContextIntegration(),
		cultureContextIntegration(),
		browserSessionIntegration()
	];
}
function init$1(options = {}) {
	const shouldDisableBecauseIsBrowserExtenstion = !options.skipBrowserExtensionCheck && checkAndWarnIfIsEmbeddedBrowserExtension();
	let defaultIntegrations = options.defaultIntegrations == null ? getDefaultIntegrations$1() : options.defaultIntegrations;
	/*! rollup-include-development-only */
	if (options.spotlight) {
		if (!defaultIntegrations) defaultIntegrations = [];
		const args = typeof options.spotlight === "string" ? { sidecarUrl: options.spotlight } : void 0;
		defaultIntegrations.push(spotlightBrowserIntegration(args));
	}
	/*! rollup-include-development-only-end */
	const clientOptions = {
		...options,
		enabled: shouldDisableBecauseIsBrowserExtenstion ? false : options.enabled,
		stackParser: stackParserFromStackParserOptions(options.stackParser || defaultStackParser),
		integrations: getIntegrationsToSetup({
			integrations: options.integrations,
			defaultIntegrations
		}),
		transport: options.transport || makeFetchTransport
	};
	setNormalizeStringifier(normalizeStringifyValue);
	return initAndBind(BrowserClient, clientOptions);
}
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/report-dialog.js
function showReportDialog(options = {}) {
	const optionalDocument = WINDOW$1.document;
	const injectionPoint = optionalDocument?.head || optionalDocument?.body;
	if (!injectionPoint) {
		DEBUG_BUILD$1 && debug$1.error("[showReportDialog] Global document not defined");
		return;
	}
	const scope = getCurrentScope();
	const dsn = getClient()?.getDsn();
	if (!dsn) {
		DEBUG_BUILD$1 && debug$1.error("[showReportDialog] DSN not configured");
		return;
	}
	const mergedOptions = {
		...options,
		user: {
			...scope.getUser(),
			...options.user
		},
		eventId: options.eventId || lastEventId()
	};
	const script = WINDOW$1.document.createElement("script");
	script.async = true;
	script.crossOrigin = "anonymous";
	script.src = getReportDialogEndpoint(dsn, mergedOptions);
	const { onLoad, onClose } = mergedOptions;
	if (onLoad) script.onload = onLoad;
	if (onClose) {
		const reportDialogClosedMessageHandler = (event) => {
			if (event.data === "__sentry_reportdialog_closed__") try {
				onClose();
			} finally {
				WINDOW$1.removeEventListener("message", reportDialogClosedMessageHandler);
			}
		};
		WINDOW$1.addEventListener("message", reportDialogClosedMessageHandler);
	}
	injectionPoint.appendChild(script);
}
//#endregion
//#region node_modules/.pnpm/@sentry+replay@10.60.0/node_modules/@sentry/replay/build/npm/esm/index.js
var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
var NodeType$1 = /* @__PURE__ */ ((NodeType2) => {
	NodeType2[NodeType2["Document"] = 0] = "Document";
	NodeType2[NodeType2["DocumentType"] = 1] = "DocumentType";
	NodeType2[NodeType2["Element"] = 2] = "Element";
	NodeType2[NodeType2["Text"] = 3] = "Text";
	NodeType2[NodeType2["CDATA"] = 4] = "CDATA";
	NodeType2[NodeType2["Comment"] = 5] = "Comment";
	return NodeType2;
})(NodeType$1 || {});
function isElement$1(n) {
	return n.nodeType === n.ELEMENT_NODE;
}
function isShadowRoot(n) {
	const host = n?.host;
	return Boolean(host?.shadowRoot === n);
}
function isNativeShadowDom(shadowRoot) {
	return Object.prototype.toString.call(shadowRoot) === "[object ShadowRoot]";
}
function fixBrowserCompatibilityIssuesInCSS(cssText) {
	if (cssText.includes(" background-clip: text;") && !cssText.includes(" -webkit-background-clip: text;")) cssText = cssText.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;");
	return cssText;
}
function escapeImportStatement(rule) {
	const { cssText } = rule;
	if (cssText.split("\"").length < 3) return cssText;
	const statement = ["@import", `url(${JSON.stringify(rule.href)})`];
	if (rule.layerName === "") statement.push(`layer`);
	else if (rule.layerName) statement.push(`layer(${rule.layerName})`);
	if (rule.supportsText) statement.push(`supports(${rule.supportsText})`);
	if (rule.media.length) statement.push(rule.media.mediaText);
	return statement.join(" ") + ";";
}
function stringifyStylesheet(s) {
	try {
		const rules = s.rules || s.cssRules;
		return rules ? fixBrowserCompatibilityIssuesInCSS(Array.from(rules, stringifyRule).join("")) : null;
	} catch (error) {
		return null;
	}
}
function fixAllCssProperty(rule) {
	let styles = "";
	for (let i2 = 0; i2 < rule.style.length; i2++) {
		const styleDeclaration = rule.style;
		const attribute = styleDeclaration[i2];
		const isImportant = styleDeclaration.getPropertyPriority(attribute);
		styles += `${attribute}:${styleDeclaration.getPropertyValue(attribute)}${isImportant ? ` !important` : ""};`;
	}
	return `${rule.selectorText} { ${styles} }`;
}
function stringifyRule(rule) {
	let importStringified;
	if (isCSSImportRule(rule)) try {
		importStringified = stringifyStylesheet(rule.styleSheet) || escapeImportStatement(rule);
	} catch (error) {}
	else if (isCSSStyleRule(rule)) {
		let cssText = rule.cssText;
		const needsSafariColonFix = rule.selectorText.includes(":");
		const needsAllFix = typeof rule.style["all"] === "string" && rule.style["all"];
		if (needsAllFix) cssText = fixAllCssProperty(rule);
		if (needsSafariColonFix) cssText = fixSafariColons(cssText);
		if (needsSafariColonFix || needsAllFix) return cssText;
	}
	return importStringified || rule.cssText;
}
function fixSafariColons(cssStringified) {
	return cssStringified.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2");
}
function isCSSImportRule(rule) {
	return "styleSheet" in rule;
}
function isCSSStyleRule(rule) {
	return "selectorText" in rule;
}
var Mirror$1 = class {
	constructor() {
		__publicField$1(this, "idNodeMap", /* @__PURE__ */ new Map());
		__publicField$1(this, "nodeMetaMap", /* @__PURE__ */ new WeakMap());
	}
	getId(n) {
		if (!n) return -1;
		return this.getMeta(n)?.id ?? -1;
	}
	getNode(id) {
		return this.idNodeMap.get(id) || null;
	}
	getIds() {
		return Array.from(this.idNodeMap.keys());
	}
	getMeta(n) {
		return this.nodeMetaMap.get(n) || null;
	}
	removeNodeFromMap(n) {
		const id = this.getId(n);
		this.idNodeMap.delete(id);
		if (n.childNodes) n.childNodes.forEach((childNode) => this.removeNodeFromMap(childNode));
	}
	has(id) {
		return this.idNodeMap.has(id);
	}
	hasNode(node) {
		return this.nodeMetaMap.has(node);
	}
	add(n, meta) {
		const id = meta.id;
		this.idNodeMap.set(id, n);
		this.nodeMetaMap.set(n, meta);
	}
	replace(id, n) {
		const oldNode = this.getNode(id);
		if (oldNode) {
			const meta = this.nodeMetaMap.get(oldNode);
			if (meta) this.nodeMetaMap.set(n, meta);
		}
		this.idNodeMap.set(id, n);
	}
	reset() {
		this.idNodeMap = /* @__PURE__ */ new Map();
		this.nodeMetaMap = /* @__PURE__ */ new WeakMap();
	}
};
function createMirror$1() {
	return new Mirror$1();
}
function shouldMaskInput({ maskInputOptions, tagName, type }) {
	if (tagName === "OPTION") tagName = "SELECT";
	return Boolean(maskInputOptions[tagName.toLowerCase()] || type && maskInputOptions[type] || type === "password" || tagName === "INPUT" && !type && maskInputOptions["text"]);
}
function maskInputValue({ isMasked, element, value, maskInputFn }) {
	let text = value || "";
	if (!isMasked) return text;
	if (maskInputFn) text = maskInputFn(text, element);
	return "*".repeat(text.length);
}
function toLowerCase(str) {
	return str.toLowerCase();
}
function toUpperCase(str) {
	return str.toUpperCase();
}
var ORIGINAL_ATTRIBUTE_NAME = "__rrweb_original__";
function is2DCanvasBlank(canvas) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return true;
	const chunkSize = 50;
	for (let x = 0; x < canvas.width; x += chunkSize) for (let y = 0; y < canvas.height; y += chunkSize) {
		const getImageData = ctx.getImageData;
		const originalGetImageData = ORIGINAL_ATTRIBUTE_NAME in getImageData ? getImageData[ORIGINAL_ATTRIBUTE_NAME] : getImageData;
		if (new Uint32Array(originalGetImageData.call(ctx, x, y, Math.min(chunkSize, canvas.width - x), Math.min(chunkSize, canvas.height - y)).data.buffer).some((pixel) => pixel !== 0)) return false;
	}
	return true;
}
function getInputType(element) {
	const type = element.type;
	return element.hasAttribute("data-rr-is-password") ? "password" : type ? toLowerCase(type) : null;
}
function getInputValue(el, tagName, type) {
	if (tagName === "INPUT" && (type === "radio" || type === "checkbox")) return el.getAttribute("value") || "";
	return el.value;
}
function extractFileExtension(path, baseURL) {
	let url;
	try {
		url = new URL(path, baseURL ?? window.location.href);
	} catch (err) {
		return null;
	}
	return url.pathname.match(/\.([0-9a-z]+)(?:$)/i)?.[1] ?? null;
}
var cachedImplementations$1 = {};
function getImplementation$1(name) {
	const cached = cachedImplementations$1[name];
	if (cached) return cached;
	const document2 = window.document;
	let impl = window[name];
	if (document2 && typeof document2.createElement === "function") try {
		const sandbox = document2.createElement("iframe");
		sandbox.hidden = true;
		document2.head.appendChild(sandbox);
		const contentWindow = sandbox.contentWindow;
		if (contentWindow && contentWindow[name]) impl = contentWindow[name];
		document2.head.removeChild(sandbox);
	} catch (e) {}
	return cachedImplementations$1[name] = impl.bind(window);
}
function setTimeout$1$1(...rest) {
	return getImplementation$1("setTimeout")(...rest);
}
function clearTimeout$1(...rest) {
	return getImplementation$1("clearTimeout")(...rest);
}
function getIFrameContentDocument$1(iframe) {
	try {
		return iframe.contentDocument;
	} catch {}
}
function getIFrameContentWindow$1(iframe) {
	try {
		return iframe.contentWindow;
	} catch {}
}
var _id = 1;
var tagNameRegex = /* @__PURE__ */ new RegExp("[^a-z0-9-_:]");
var IGNORED_NODE = -2;
function genId() {
	return _id++;
}
function getValidTagName(element) {
	if (element instanceof HTMLFormElement) return "form";
	const processedTagName = toLowerCase(element.tagName);
	if (tagNameRegex.test(processedTagName)) return "div";
	return processedTagName;
}
function extractOrigin(url) {
	let origin = "";
	if (url.indexOf("//") > -1) origin = url.split("/").slice(0, 3).join("/");
	else origin = url.split("/")[0];
	origin = origin.split("?")[0];
	return origin;
}
var canvasService;
var canvasCtx;
var URL_IN_CSS_REF = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm;
var URL_PROTOCOL_MATCH = /^(?:[a-z+]+:)?\/\//i;
var URL_WWW_MATCH = /^www\..*/i;
var DATA_URI = /^(data:)([^,]*),(.*)/i;
function filterCSSPropertiesFromInlineStyle(cssText, ignoredProperties) {
	if (!cssText || ignoredProperties.size === 0) return cssText;
	try {
		const properties = cssText.split(";");
		const filteredProperties = [];
		for (let property of properties) {
			property = property.trim();
			if (!property) continue;
			const colonIndex = property.indexOf(":");
			if (colonIndex === -1) {
				filteredProperties.push(property);
				continue;
			}
			const propertyName = property.slice(0, colonIndex).trim();
			if (!ignoredProperties.has(propertyName)) filteredProperties.push(property);
		}
		return filteredProperties.join("; ") + (filteredProperties.length > 0 && cssText.endsWith(";") ? ";" : "");
	} catch (error) {
		console.warn("Error filtering CSS properties:", error);
		return cssText;
	}
}
function absoluteToStylesheet(cssText, href) {
	return (cssText || "").replace(URL_IN_CSS_REF, (origin, quote1, path1, quote2, path2, path3) => {
		const filePath = path1 || path2 || path3;
		const maybeQuote = quote1 || quote2 || "";
		if (!filePath) return origin;
		if (URL_PROTOCOL_MATCH.test(filePath) || URL_WWW_MATCH.test(filePath)) return `url(${maybeQuote}${filePath}${maybeQuote})`;
		if (DATA_URI.test(filePath)) return `url(${maybeQuote}${filePath}${maybeQuote})`;
		if (filePath[0] === "/") return `url(${maybeQuote}${extractOrigin(href) + filePath}${maybeQuote})`;
		const stack = href.split("/");
		const parts = filePath.split("/");
		stack.pop();
		for (const part of parts) if (part === ".") continue;
		else if (part === "..") stack.pop();
		else stack.push(part);
		return `url(${maybeQuote}${stack.join("/")}${maybeQuote})`;
	});
}
var SRCSET_NOT_SPACES = /^[^ \t\n\r\u000c]+/;
var SRCSET_COMMAS_OR_SPACES = /^[, \t\n\r\u000c]+/;
function getAbsoluteSrcsetString(doc, attributeValue) {
	if (attributeValue.trim() === "") return attributeValue;
	let pos = 0;
	function collectCharacters(regEx) {
		let chars2;
		const match = regEx.exec(attributeValue.substring(pos));
		if (match) {
			chars2 = match[0];
			pos += chars2.length;
			return chars2;
		}
		return "";
	}
	const output = [];
	while (true) {
		collectCharacters(SRCSET_COMMAS_OR_SPACES);
		if (pos >= attributeValue.length) break;
		let url = collectCharacters(SRCSET_NOT_SPACES);
		if (url.slice(-1) === ",") {
			url = absoluteToDoc(doc, url.substring(0, url.length - 1));
			output.push(url);
		} else {
			let descriptorsStr = "";
			url = absoluteToDoc(doc, url);
			let inParens = false;
			while (true) {
				const c = attributeValue.charAt(pos);
				if (c === "") {
					output.push((url + descriptorsStr).trim());
					break;
				} else if (!inParens) {
					if (c === ",") {
						pos += 1;
						output.push((url + descriptorsStr).trim());
						break;
					} else if (c === "(") inParens = true;
				} else if (c === ")") inParens = false;
				descriptorsStr += c;
				pos += 1;
			}
		}
	}
	return output.join(", ");
}
var cachedDocument = /* @__PURE__ */ new WeakMap();
function absoluteToDoc(doc, attributeValue) {
	if (!attributeValue || attributeValue.trim() === "") return attributeValue;
	return getHref(doc, attributeValue);
}
function isSVGElement(el) {
	return Boolean(el.tagName === "svg" || el.ownerSVGElement);
}
function getHref(doc, customHref) {
	let a = cachedDocument.get(doc);
	if (!a) {
		a = doc.createElement("a");
		cachedDocument.set(doc, a);
	}
	if (!customHref) customHref = "";
	else if (customHref.startsWith("blob:") || customHref.startsWith("data:")) return customHref;
	a.setAttribute("href", customHref);
	return a.href;
}
function transformAttribute(doc, tagName, name, value, element, maskAttributeFn, ignoreCSSAttributes) {
	if (!value) return value;
	if (name === "src" || name === "href" && !(tagName === "use" && value[0] === "#")) return absoluteToDoc(doc, value);
	else if (name === "xlink:href" && value[0] !== "#") return absoluteToDoc(doc, value);
	else if (name === "background" && (tagName === "table" || tagName === "td" || tagName === "th")) return absoluteToDoc(doc, value);
	else if (name === "srcset") return getAbsoluteSrcsetString(doc, value);
	else if (name === "style") {
		let processedStyle = absoluteToStylesheet(value, getHref(doc));
		if (ignoreCSSAttributes && ignoreCSSAttributes.size > 0) processedStyle = filterCSSPropertiesFromInlineStyle(processedStyle, ignoreCSSAttributes);
		return processedStyle;
	} else if (tagName === "object" && name === "data") return absoluteToDoc(doc, value);
	if (typeof maskAttributeFn === "function") return maskAttributeFn(name, value, element);
	return value;
}
function ignoreAttribute(tagName, name, _value) {
	return (tagName === "video" || tagName === "audio") && name === "autoplay";
}
function _isBlockedElement(element, blockClass, blockSelector, unblockSelector) {
	try {
		if (unblockSelector && element.matches(unblockSelector)) return false;
		if (typeof blockClass === "string") {
			if (element.classList.contains(blockClass)) return true;
		} else for (let eIndex = element.classList.length; eIndex--;) {
			const className = element.classList[eIndex];
			if (blockClass.test(className)) return true;
		}
		if (blockSelector) return element.matches(blockSelector);
	} catch (e) {}
	return false;
}
function elementClassMatchesRegex$1(el, regex) {
	for (let eIndex = el.classList.length; eIndex--;) {
		const className = el.classList[eIndex];
		if (regex.test(className)) return true;
	}
	return false;
}
function distanceToMatch$1(node, matchPredicate, limit = Infinity, distance = 0) {
	if (!node) return -1;
	if (node.nodeType !== node.ELEMENT_NODE) return -1;
	if (distance > limit) return -1;
	if (matchPredicate(node)) return distance;
	return distanceToMatch$1(node.parentNode, matchPredicate, limit, distance + 1);
}
function createMatchPredicate$1(className, selector) {
	return (node) => {
		const el = node;
		if (el === null) return false;
		try {
			if (className) {
				if (typeof className === "string") {
					if (el.matches(`.${className}`)) return true;
				} else if (elementClassMatchesRegex$1(el, className)) return true;
			}
			if (selector && el.matches(selector)) return true;
			return false;
		} catch {
			return false;
		}
	};
}
function needMaskingText(node, maskTextClass, maskTextSelector, unmaskTextClass, unmaskTextSelector, maskAllText) {
	try {
		const el = node.nodeType === node.ELEMENT_NODE ? node : node.parentElement;
		if (el === null) return false;
		if (el.tagName === "INPUT") {
			const autocomplete = el.getAttribute("autocomplete");
			if ([
				"current-password",
				"new-password",
				"cc-number",
				"cc-exp",
				"cc-exp-month",
				"cc-exp-year",
				"cc-csc"
			].includes(autocomplete)) return true;
		}
		let maskDistance = -1;
		let unmaskDistance = -1;
		if (maskAllText) {
			unmaskDistance = distanceToMatch$1(el, createMatchPredicate$1(unmaskTextClass, unmaskTextSelector));
			if (unmaskDistance < 0) return true;
			maskDistance = distanceToMatch$1(el, createMatchPredicate$1(maskTextClass, maskTextSelector), unmaskDistance >= 0 ? unmaskDistance : Infinity);
		} else {
			maskDistance = distanceToMatch$1(el, createMatchPredicate$1(maskTextClass, maskTextSelector));
			if (maskDistance < 0) return false;
			unmaskDistance = distanceToMatch$1(el, createMatchPredicate$1(unmaskTextClass, unmaskTextSelector), maskDistance >= 0 ? maskDistance : Infinity);
		}
		return maskDistance >= 0 ? unmaskDistance >= 0 ? maskDistance <= unmaskDistance : true : unmaskDistance >= 0 ? false : !!maskAllText;
	} catch (e) {}
	return !!maskAllText;
}
function onceIframeLoaded(iframeEl, listener, iframeLoadTimeout) {
	const win = getIFrameContentWindow$1(iframeEl);
	if (!win) return;
	let fired = false;
	let readyState;
	try {
		readyState = win.document.readyState;
	} catch (error) {
		return;
	}
	if (readyState !== "complete") {
		const timer = setTimeout$1$1(() => {
			if (!fired) {
				listener();
				fired = true;
			}
		}, iframeLoadTimeout);
		iframeEl.addEventListener("load", () => {
			clearTimeout$1(timer);
			fired = true;
			listener();
		});
		return;
	}
	const blankUrl = "about:blank";
	if (win.location.href !== blankUrl || iframeEl.src === blankUrl || iframeEl.src === "") {
		setTimeout$1$1(listener, 0);
		return iframeEl.addEventListener("load", listener);
	}
	iframeEl.addEventListener("load", listener);
}
function onceStylesheetLoaded(link, listener, styleSheetLoadTimeout) {
	let fired = false;
	let styleSheetLoaded;
	try {
		styleSheetLoaded = link.sheet;
	} catch (error) {
		styleSheetLoaded = null;
	}
	if (styleSheetLoaded) return;
	const timer = setTimeout$1$1(() => {
		if (!fired) {
			listener();
			fired = true;
		}
	}, styleSheetLoadTimeout);
	link.addEventListener("load", () => {
		clearTimeout$1(timer);
		fired = true;
		listener();
	});
}
function serializeNode(n, options) {
	const { doc, mirror, blockClass, blockSelector, unblockSelector, maskAllText, maskAttributeFn, maskTextClass, unmaskTextClass, maskTextSelector, unmaskTextSelector, inlineStylesheet, maskInputOptions = {}, maskTextFn, maskInputFn, dataURLOptions = {}, inlineImages, recordCanvas, keepIframeSrcFn, newlyAddedElement = false, ignoreCSSAttributes } = options;
	const rootId = getRootId(doc, mirror);
	switch (n.nodeType) {
		case n.DOCUMENT_NODE: if (n.compatMode !== "CSS1Compat") return {
			type: NodeType$1.Document,
			childNodes: [],
			compatMode: n.compatMode
		};
		else return {
			type: NodeType$1.Document,
			childNodes: []
		};
		case n.DOCUMENT_TYPE_NODE: return {
			type: NodeType$1.DocumentType,
			name: n.name,
			publicId: n.publicId,
			systemId: n.systemId,
			rootId
		};
		case n.ELEMENT_NODE: return serializeElementNode(n, {
			doc,
			blockClass,
			blockSelector,
			unblockSelector,
			inlineStylesheet,
			maskAttributeFn,
			maskInputOptions,
			maskInputFn,
			dataURLOptions,
			inlineImages,
			recordCanvas,
			keepIframeSrcFn,
			newlyAddedElement,
			rootId,
			maskTextClass,
			unmaskTextClass,
			maskTextSelector,
			unmaskTextSelector,
			ignoreCSSAttributes
		});
		case n.TEXT_NODE: return serializeTextNode(n, {
			doc,
			maskAllText,
			maskTextClass,
			unmaskTextClass,
			maskTextSelector,
			unmaskTextSelector,
			maskTextFn,
			maskInputOptions,
			maskInputFn,
			rootId
		});
		case n.CDATA_SECTION_NODE: return {
			type: NodeType$1.CDATA,
			textContent: "",
			rootId
		};
		case n.COMMENT_NODE: return {
			type: NodeType$1.Comment,
			textContent: n.textContent || "",
			rootId
		};
		default: return false;
	}
}
function getRootId(doc, mirror) {
	if (!mirror.hasNode(doc)) return void 0;
	const docId = mirror.getId(doc);
	return docId === 1 ? void 0 : docId;
}
function serializeTextNode(n, options) {
	const { maskAllText, maskTextClass, unmaskTextClass, maskTextSelector, unmaskTextSelector, maskTextFn, maskInputOptions, maskInputFn, rootId } = options;
	const parentTagName = n.parentNode && n.parentNode.tagName;
	let textContent = n.textContent;
	const isStyle = parentTagName === "STYLE" ? true : void 0;
	const isScript = parentTagName === "SCRIPT" ? true : void 0;
	const isTextarea = parentTagName === "TEXTAREA" ? true : void 0;
	if (isStyle && textContent) {
		try {
			if (n.nextSibling || n.previousSibling) {} else if (n.parentNode.sheet?.cssRules) textContent = stringifyStylesheet(n.parentNode.sheet);
		} catch (err) {
			console.warn(`Cannot get CSS styles from text's parentNode. Error: ${err}`, n);
		}
		textContent = absoluteToStylesheet(textContent, getHref(options.doc));
	}
	if (isScript) textContent = "SCRIPT_PLACEHOLDER";
	const forceMask = needMaskingText(n, maskTextClass, maskTextSelector, unmaskTextClass, unmaskTextSelector, maskAllText);
	if (!isStyle && !isScript && !isTextarea && textContent && forceMask) textContent = maskTextFn ? maskTextFn(textContent, n.parentElement) : textContent.replace(/[\S]/g, "*");
	if (isTextarea && textContent && (maskInputOptions.textarea || forceMask)) textContent = maskInputFn ? maskInputFn(textContent, n.parentNode) : textContent.replace(/[\S]/g, "*");
	if (parentTagName === "OPTION" && textContent) textContent = maskInputValue({
		isMasked: needMaskingText(n, maskTextClass, maskTextSelector, unmaskTextClass, unmaskTextSelector, shouldMaskInput({
			type: null,
			tagName: parentTagName,
			maskInputOptions
		})),
		element: n,
		value: textContent,
		maskInputFn
	});
	return {
		type: NodeType$1.Text,
		textContent: textContent || "",
		isStyle,
		rootId
	};
}
function serializeElementNode(n, options) {
	const { doc, blockClass, blockSelector, unblockSelector, inlineStylesheet, maskInputOptions = {}, maskAttributeFn, maskInputFn, dataURLOptions = {}, inlineImages, recordCanvas, keepIframeSrcFn, newlyAddedElement = false, rootId, maskTextClass, unmaskTextClass, maskTextSelector, unmaskTextSelector, ignoreCSSAttributes } = options;
	const needBlock = _isBlockedElement(n, blockClass, blockSelector, unblockSelector);
	const tagName = getValidTagName(n);
	let attributes2 = {};
	const len = n.attributes.length;
	for (let i2 = 0; i2 < len; i2++) {
		const attr = n.attributes[i2];
		if (attr.name && !ignoreAttribute(tagName, attr.name, attr.value)) attributes2[attr.name] = transformAttribute(doc, tagName, toLowerCase(attr.name), attr.value, n, maskAttributeFn, ignoreCSSAttributes);
	}
	if (tagName === "link" && inlineStylesheet) {
		const stylesheet = Array.from(doc.styleSheets).find((s) => {
			return s.href === n.href;
		});
		let cssText = null;
		if (stylesheet) cssText = stringifyStylesheet(stylesheet);
		if (cssText) {
			attributes2.rel = null;
			attributes2.href = null;
			attributes2.crossorigin = null;
			attributes2._cssText = absoluteToStylesheet(cssText, stylesheet.href);
		}
	}
	if (tagName === "style" && n.sheet && !(n.innerText || n.textContent || "").trim().length) {
		const cssText = stringifyStylesheet(n.sheet);
		if (cssText) attributes2._cssText = absoluteToStylesheet(cssText, getHref(doc));
	}
	if (tagName === "input" || tagName === "textarea" || tagName === "select" || tagName === "option") {
		const el = n;
		const type = getInputType(el);
		const value = getInputValue(el, toUpperCase(tagName), type);
		const checked = el.checked;
		if (type !== "submit" && type !== "button" && value) {
			const forceMask = needMaskingText(el, maskTextClass, maskTextSelector, unmaskTextClass, unmaskTextSelector, shouldMaskInput({
				type,
				tagName: toUpperCase(tagName),
				maskInputOptions
			}));
			attributes2.value = maskInputValue({
				isMasked: forceMask,
				element: el,
				value,
				maskInputFn
			});
		}
		if (checked) attributes2.checked = checked;
	}
	if (tagName === "option") if (n.selected && !maskInputOptions["select"]) attributes2.selected = true;
	else delete attributes2.selected;
	if (tagName === "canvas" && recordCanvas) {
		if (n.__context === "2d") {
			if (!is2DCanvasBlank(n)) attributes2.rr_dataURL = n.toDataURL(dataURLOptions.type, dataURLOptions.quality);
		} else if (!("__context" in n)) {
			const canvasDataURL = n.toDataURL(dataURLOptions.type, dataURLOptions.quality);
			const blankCanvas = doc.createElement("canvas");
			blankCanvas.width = n.width;
			blankCanvas.height = n.height;
			if (canvasDataURL !== blankCanvas.toDataURL(dataURLOptions.type, dataURLOptions.quality)) attributes2.rr_dataURL = canvasDataURL;
		}
	}
	if (tagName === "img" && inlineImages) {
		if (!canvasService) {
			canvasService = doc.createElement("canvas");
			canvasCtx = canvasService.getContext("2d");
		}
		const image = n;
		const imageSrc = image.currentSrc || image.getAttribute("src") || "<unknown-src>";
		const priorCrossOrigin = image.crossOrigin;
		const recordInlineImage = () => {
			image.removeEventListener("load", recordInlineImage);
			try {
				canvasService.width = image.naturalWidth;
				canvasService.height = image.naturalHeight;
				canvasCtx.drawImage(image, 0, 0);
				attributes2.rr_dataURL = canvasService.toDataURL(dataURLOptions.type, dataURLOptions.quality);
			} catch (err) {
				if (image.crossOrigin !== "anonymous") {
					image.crossOrigin = "anonymous";
					if (image.complete && image.naturalWidth !== 0) recordInlineImage();
					else image.addEventListener("load", recordInlineImage);
					return;
				} else console.warn(`Cannot inline img src=${imageSrc}! Error: ${err}`);
			}
			if (image.crossOrigin === "anonymous") priorCrossOrigin ? attributes2.crossOrigin = priorCrossOrigin : image.removeAttribute("crossorigin");
		};
		if (image.complete && image.naturalWidth !== 0) recordInlineImage();
		else image.addEventListener("load", recordInlineImage);
	}
	if (tagName === "audio" || tagName === "video") {
		attributes2.rr_mediaState = n.paused ? "paused" : "played";
		attributes2.rr_mediaCurrentTime = n.currentTime;
	}
	if (!newlyAddedElement) {
		if (n.scrollLeft) attributes2.rr_scrollLeft = n.scrollLeft;
		if (n.scrollTop) attributes2.rr_scrollTop = n.scrollTop;
	}
	if (needBlock) {
		const { width, height } = n.getBoundingClientRect();
		attributes2 = {
			class: attributes2.class,
			rr_width: `${width}px`,
			rr_height: `${height}px`
		};
	}
	if (tagName === "iframe" && !keepIframeSrcFn(attributes2.src)) {
		if (!needBlock && !getIFrameContentDocument$1(n)) attributes2.rr_src = attributes2.src;
		delete attributes2.src;
	}
	let isCustomElement;
	try {
		if (customElements.get(tagName)) isCustomElement = true;
	} catch (e) {}
	return {
		type: NodeType$1.Element,
		tagName,
		attributes: attributes2,
		childNodes: [],
		isSVG: isSVGElement(n) || void 0,
		needBlock,
		rootId,
		isCustom: isCustomElement
	};
}
function lowerIfExists(maybeAttr) {
	if (maybeAttr === void 0 || maybeAttr === null) return "";
	else return maybeAttr.toLowerCase();
}
function slimDOMExcluded(sn, slimDOMOptions) {
	if (slimDOMOptions.comment && sn.type === NodeType$1.Comment) return true;
	else if (sn.type === NodeType$1.Element) {
		if (slimDOMOptions.script && (sn.tagName === "script" || sn.tagName === "link" && (sn.attributes.rel === "preload" || sn.attributes.rel === "modulepreload") || sn.tagName === "link" && sn.attributes.rel === "prefetch" && typeof sn.attributes.href === "string" && extractFileExtension(sn.attributes.href) === "js")) return true;
		else if (slimDOMOptions.headFavicon && (sn.tagName === "link" && sn.attributes.rel === "shortcut icon" || sn.tagName === "meta" && (lowerIfExists(sn.attributes.name).match(/^msapplication-tile(image|color)$/) || lowerIfExists(sn.attributes.name) === "application-name" || lowerIfExists(sn.attributes.rel) === "icon" || lowerIfExists(sn.attributes.rel) === "apple-touch-icon" || lowerIfExists(sn.attributes.rel) === "shortcut icon"))) return true;
		else if (sn.tagName === "meta") {
			if (slimDOMOptions.headMetaDescKeywords && lowerIfExists(sn.attributes.name).match(/^description|keywords$/)) return true;
			else if (slimDOMOptions.headMetaSocial && (lowerIfExists(sn.attributes.property).match(/^(og|twitter|fb):/) || lowerIfExists(sn.attributes.name).match(/^(og|twitter):/) || lowerIfExists(sn.attributes.name) === "pinterest")) return true;
			else if (slimDOMOptions.headMetaRobots && (lowerIfExists(sn.attributes.name) === "robots" || lowerIfExists(sn.attributes.name) === "googlebot" || lowerIfExists(sn.attributes.name) === "bingbot")) return true;
			else if (slimDOMOptions.headMetaHttpEquiv && sn.attributes["http-equiv"] !== void 0) return true;
			else if (slimDOMOptions.headMetaAuthorship && (lowerIfExists(sn.attributes.name) === "author" || lowerIfExists(sn.attributes.name) === "generator" || lowerIfExists(sn.attributes.name) === "framework" || lowerIfExists(sn.attributes.name) === "publisher" || lowerIfExists(sn.attributes.name) === "progid" || lowerIfExists(sn.attributes.property).match(/^article:/) || lowerIfExists(sn.attributes.property).match(/^product:/))) return true;
			else if (slimDOMOptions.headMetaVerification && (lowerIfExists(sn.attributes.name) === "google-site-verification" || lowerIfExists(sn.attributes.name) === "yandex-verification" || lowerIfExists(sn.attributes.name) === "csrf-token" || lowerIfExists(sn.attributes.name) === "p:domain_verify" || lowerIfExists(sn.attributes.name) === "verify-v1" || lowerIfExists(sn.attributes.name) === "verification" || lowerIfExists(sn.attributes.name) === "shopify-checkout-api-token")) return true;
		}
	}
	return false;
}
function serializeNodeWithId(n, options) {
	const { doc, mirror, blockClass, blockSelector, unblockSelector, maskAllText, maskTextClass, unmaskTextClass, maskTextSelector, unmaskTextSelector, skipChild = false, inlineStylesheet = true, maskInputOptions = {}, maskAttributeFn, maskTextFn, maskInputFn, slimDOMOptions, dataURLOptions = {}, inlineImages = false, recordCanvas = false, onSerialize, onIframeLoad, iframeLoadTimeout = 5e3, onBlockedImageLoad, onStylesheetLoad, stylesheetLoadTimeout = 5e3, keepIframeSrcFn = () => false, newlyAddedElement = false, ignoreCSSAttributes } = options;
	let { preserveWhiteSpace = true } = options;
	const _serializedNode = serializeNode(n, {
		doc,
		mirror,
		blockClass,
		blockSelector,
		maskAllText,
		unblockSelector,
		maskTextClass,
		unmaskTextClass,
		maskTextSelector,
		unmaskTextSelector,
		inlineStylesheet,
		maskInputOptions,
		maskAttributeFn,
		maskTextFn,
		maskInputFn,
		dataURLOptions,
		inlineImages,
		recordCanvas,
		keepIframeSrcFn,
		newlyAddedElement,
		ignoreCSSAttributes
	});
	if (!_serializedNode) {
		console.warn(n, "not serialized");
		return null;
	}
	let id;
	if (mirror.hasNode(n)) id = mirror.getId(n);
	else if (slimDOMExcluded(_serializedNode, slimDOMOptions) || !preserveWhiteSpace && _serializedNode.type === NodeType$1.Text && !_serializedNode.isStyle && !_serializedNode.textContent.trim().length) id = IGNORED_NODE;
	else id = genId();
	const serializedNode2 = Object.assign(_serializedNode, { id });
	mirror.add(n, serializedNode2);
	if (id === IGNORED_NODE) return null;
	if (onSerialize) onSerialize(n);
	let recordChild = !skipChild;
	if (serializedNode2.type === NodeType$1.Element) {
		recordChild = recordChild && !serializedNode2.needBlock;
		const shadowRoot = n.shadowRoot;
		if (shadowRoot && isNativeShadowDom(shadowRoot)) serializedNode2.isShadowHost = true;
	}
	if ((serializedNode2.type === NodeType$1.Document || serializedNode2.type === NodeType$1.Element) && recordChild) {
		if (slimDOMOptions.headWhitespace && serializedNode2.type === NodeType$1.Element && serializedNode2.tagName === "head") preserveWhiteSpace = false;
		const bypassOptions = {
			doc,
			mirror,
			blockClass,
			blockSelector,
			maskAllText,
			unblockSelector,
			maskTextClass,
			unmaskTextClass,
			maskTextSelector,
			unmaskTextSelector,
			skipChild,
			inlineStylesheet,
			maskInputOptions,
			maskAttributeFn,
			maskTextFn,
			maskInputFn,
			slimDOMOptions,
			dataURLOptions,
			inlineImages,
			recordCanvas,
			preserveWhiteSpace,
			onSerialize,
			onIframeLoad,
			iframeLoadTimeout,
			onBlockedImageLoad,
			onStylesheetLoad,
			stylesheetLoadTimeout,
			keepIframeSrcFn,
			ignoreCSSAttributes
		};
		const childNodes = n.childNodes ? Array.from(n.childNodes) : [];
		for (const childN of childNodes) {
			const serializedChildNode = serializeNodeWithId(childN, bypassOptions);
			if (serializedChildNode) serializedNode2.childNodes.push(serializedChildNode);
		}
		if (isElement$1(n) && n.shadowRoot) for (const childN of Array.from(n.shadowRoot.childNodes)) {
			const serializedChildNode = serializeNodeWithId(childN, bypassOptions);
			if (serializedChildNode) {
				isNativeShadowDom(n.shadowRoot) && (serializedChildNode.isShadow = true);
				serializedNode2.childNodes.push(serializedChildNode);
			}
		}
	}
	if (n.parentNode && isShadowRoot(n.parentNode) && isNativeShadowDom(n.parentNode)) serializedNode2.isShadow = true;
	if (serializedNode2.type === NodeType$1.Element && serializedNode2.tagName === "iframe" && !serializedNode2.needBlock) onceIframeLoaded(n, () => {
		const iframeDoc = getIFrameContentDocument$1(n);
		if (iframeDoc && onIframeLoad) {
			const serializedIframeNode = serializeNodeWithId(iframeDoc, {
				doc: iframeDoc,
				mirror,
				blockClass,
				blockSelector,
				unblockSelector,
				maskAllText,
				maskTextClass,
				unmaskTextClass,
				maskTextSelector,
				unmaskTextSelector,
				skipChild: false,
				inlineStylesheet,
				maskInputOptions,
				maskAttributeFn,
				maskTextFn,
				maskInputFn,
				slimDOMOptions,
				dataURLOptions,
				inlineImages,
				recordCanvas,
				preserveWhiteSpace,
				onSerialize,
				onIframeLoad,
				iframeLoadTimeout,
				onStylesheetLoad,
				stylesheetLoadTimeout,
				keepIframeSrcFn,
				ignoreCSSAttributes
			});
			if (serializedIframeNode) onIframeLoad(n, serializedIframeNode);
		}
	}, iframeLoadTimeout);
	if (serializedNode2.type === NodeType$1.Element && serializedNode2.tagName === "img" && !n.complete && serializedNode2.needBlock) {
		const image = n;
		const updateImageDimensions = () => {
			if (image.isConnected && !image.complete && onBlockedImageLoad) try {
				const rect = image.getBoundingClientRect();
				if (rect.width > 0 && rect.height > 0) onBlockedImageLoad(image, serializedNode2, rect);
			} catch (error) {}
			image.removeEventListener("load", updateImageDimensions);
		};
		if (image.isConnected) image.addEventListener("load", updateImageDimensions);
	}
	if (serializedNode2.type === NodeType$1.Element && serializedNode2.tagName === "link" && typeof serializedNode2.attributes.rel === "string" && (serializedNode2.attributes.rel === "stylesheet" || serializedNode2.attributes.rel === "preload" && typeof serializedNode2.attributes.href === "string" && extractFileExtension(serializedNode2.attributes.href) === "css")) onceStylesheetLoaded(n, () => {
		if (onStylesheetLoad) {
			const serializedLinkNode = serializeNodeWithId(n, {
				doc,
				mirror,
				blockClass,
				blockSelector,
				unblockSelector,
				maskAllText,
				maskTextClass,
				unmaskTextClass,
				maskTextSelector,
				unmaskTextSelector,
				skipChild: false,
				inlineStylesheet,
				maskInputOptions,
				maskAttributeFn,
				maskTextFn,
				maskInputFn,
				slimDOMOptions,
				dataURLOptions,
				inlineImages,
				recordCanvas,
				preserveWhiteSpace,
				onSerialize,
				onIframeLoad,
				iframeLoadTimeout,
				onStylesheetLoad,
				stylesheetLoadTimeout,
				keepIframeSrcFn,
				ignoreCSSAttributes
			});
			if (serializedLinkNode) onStylesheetLoad(n, serializedLinkNode);
		}
	}, stylesheetLoadTimeout);
	if (serializedNode2.type === NodeType$1.Element) delete serializedNode2.needBlock;
	return serializedNode2;
}
function snapshot(n, options) {
	const { mirror = new Mirror$1(), blockClass = "rr-block", blockSelector = null, unblockSelector = null, maskAllText = false, maskTextClass = "rr-mask", unmaskTextClass = null, maskTextSelector = null, unmaskTextSelector = null, inlineStylesheet = true, inlineImages = false, recordCanvas = false, maskAllInputs = false, maskAttributeFn, maskTextFn, maskInputFn, slimDOM = false, dataURLOptions, preserveWhiteSpace, onSerialize, onIframeLoad, iframeLoadTimeout, onBlockedImageLoad, onStylesheetLoad, stylesheetLoadTimeout, keepIframeSrcFn = () => false, ignoreCSSAttributes = /* @__PURE__ */ new Set([]) } = options || {};
	return serializeNodeWithId(n, {
		doc: n,
		mirror,
		blockClass,
		blockSelector,
		unblockSelector,
		maskAllText,
		maskTextClass,
		unmaskTextClass,
		maskTextSelector,
		unmaskTextSelector,
		skipChild: false,
		inlineStylesheet,
		maskInputOptions: maskAllInputs === true ? {
			color: true,
			date: true,
			"datetime-local": true,
			email: true,
			month: true,
			number: true,
			range: true,
			search: true,
			tel: true,
			text: true,
			time: true,
			url: true,
			week: true,
			textarea: true,
			select: true
		} : maskAllInputs === false ? {} : maskAllInputs,
		maskAttributeFn,
		maskTextFn,
		maskInputFn,
		slimDOMOptions: slimDOM === true || slimDOM === "all" ? {
			script: true,
			comment: true,
			headFavicon: true,
			headWhitespace: true,
			headMetaDescKeywords: slimDOM === "all",
			headMetaSocial: true,
			headMetaRobots: true,
			headMetaHttpEquiv: true,
			headMetaAuthorship: true,
			headMetaVerification: true
		} : slimDOM === false ? {} : slimDOM,
		dataURLOptions,
		inlineImages,
		recordCanvas,
		preserveWhiteSpace,
		onSerialize,
		onIframeLoad,
		iframeLoadTimeout,
		onBlockedImageLoad,
		onStylesheetLoad,
		stylesheetLoadTimeout,
		keepIframeSrcFn,
		newlyAddedElement: false,
		ignoreCSSAttributes
	});
}
function on$1(type, fn, target = document) {
	const options = {
		capture: true,
		passive: true
	};
	target.addEventListener(type, fn, options);
	return () => target.removeEventListener(type, fn, options);
}
var DEPARTED_MIRROR_ACCESS_WARNING$1 = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
var _mirror$1 = {
	map: {},
	getId() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
		return -1;
	},
	getNode() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
		return null;
	},
	removeNodeFromMap() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
	},
	has() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
		return false;
	},
	reset() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
	}
};
if (typeof window !== "undefined" && window.Proxy && window.Reflect) _mirror$1 = new Proxy(_mirror$1, { get(target, prop, receiver) {
	if (prop === "map") console.error(DEPARTED_MIRROR_ACCESS_WARNING$1);
	return Reflect.get(target, prop, receiver);
} });
function throttle$1(func, wait, options = {}) {
	let timeout = null;
	let previous = 0;
	return function(...args) {
		const now = Date.now();
		if (!previous && options.leading === false) previous = now;
		const remaining = wait - (now - previous);
		const context = this;
		if (remaining <= 0 || remaining > wait) {
			if (timeout) {
				clearTimeout$2(timeout);
				timeout = null;
			}
			previous = now;
			func.apply(context, args);
		} else if (!timeout && options.trailing !== false) timeout = setTimeout$2(() => {
			previous = options.leading === false ? 0 : Date.now();
			timeout = null;
			func.apply(context, args);
		}, remaining);
	};
}
function hookSetter$1(target, key, d, isRevoked, win = window) {
	const original = win.Object.getOwnPropertyDescriptor(target, key);
	win.Object.defineProperty(target, key, isRevoked ? d : { set(value) {
		setTimeout$2(() => {
			d.set.call(this, value);
		}, 0);
		if (original && original.set) original.set.call(this, value);
	} });
	return () => hookSetter$1(target, key, original || {}, true);
}
function patch$1(source, name, replacement) {
	try {
		if (!(name in source)) return () => {};
		const original = source[name];
		const wrapped = replacement(original);
		if (typeof wrapped === "function") {
			wrapped.prototype = wrapped.prototype || {};
			Object.defineProperties(wrapped, { __rrweb_original__: {
				enumerable: false,
				value: original
			} });
		}
		source[name] = wrapped;
		return () => {
			source[name] = original;
		};
	} catch {
		return () => {};
	}
}
var nowTimestamp = Date.now;
if (!/* @__PURE__ */ /[1-9][0-9]{12}/.test(Date.now().toString())) nowTimestamp = () => (/* @__PURE__ */ new Date()).getTime();
function getWindowScroll(win) {
	const doc = win.document;
	return {
		left: doc.scrollingElement ? doc.scrollingElement.scrollLeft : win.pageXOffset !== void 0 ? win.pageXOffset : doc?.documentElement.scrollLeft || doc?.body?.parentElement?.scrollLeft || doc?.body?.scrollLeft || 0,
		top: doc.scrollingElement ? doc.scrollingElement.scrollTop : win.pageYOffset !== void 0 ? win.pageYOffset : doc?.documentElement.scrollTop || doc?.body?.parentElement?.scrollTop || doc?.body?.scrollTop || 0
	};
}
function getWindowHeight() {
	return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
}
function getWindowWidth() {
	return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
}
function closestElementOfNode$1(node) {
	if (!node) return null;
	try {
		return node.nodeType === node.ELEMENT_NODE ? node : node.parentElement;
	} catch (error) {
		return null;
	}
}
function isBlocked$1(node, blockClass, blockSelector, unblockSelector, checkAncestors) {
	if (!node) return false;
	const el = closestElementOfNode$1(node);
	if (!el) return false;
	const blockedPredicate = createMatchPredicate$1(blockClass, blockSelector);
	if (!checkAncestors) {
		const isUnblocked = unblockSelector && el.matches(unblockSelector);
		return blockedPredicate(el) && !isUnblocked;
	}
	const blockDistance = distanceToMatch$1(el, blockedPredicate);
	let unblockDistance = -1;
	if (blockDistance < 0) return false;
	if (unblockSelector) unblockDistance = distanceToMatch$1(el, createMatchPredicate$1(null, unblockSelector));
	if (blockDistance > -1 && unblockDistance < 0) return true;
	return blockDistance < unblockDistance;
}
function isSerialized(n, mirror) {
	return mirror.getId(n) !== -1;
}
function isIgnored(n, mirror) {
	return mirror.getId(n) === IGNORED_NODE;
}
function isAncestorRemoved(target, mirror) {
	if (isShadowRoot(target)) return false;
	const id = mirror.getId(target);
	if (!mirror.has(id)) return true;
	if (target.parentNode && target.parentNode.nodeType === target.DOCUMENT_NODE) return false;
	if (!target.parentNode) return true;
	return isAncestorRemoved(target.parentNode, mirror);
}
function legacy_isTouchEvent(event) {
	return Boolean(event.changedTouches);
}
function polyfill(win = window) {
	if ("NodeList" in win && !win.NodeList.prototype.forEach) win.NodeList.prototype.forEach = Array.prototype.forEach;
	if ("DOMTokenList" in win && !win.DOMTokenList.prototype.forEach) win.DOMTokenList.prototype.forEach = Array.prototype.forEach;
	if (!Node.prototype.contains) Node.prototype.contains = (...args) => {
		let node = args[0];
		if (!(0 in args)) throw new TypeError("1 argument is required");
		do
			if (this === node) return true;
		while (node = node && node.parentNode);
		return false;
	};
}
function isSerializedIframe(n, mirror) {
	return Boolean(n.nodeName === "IFRAME" && mirror.getMeta(n));
}
function isSerializedStylesheet(n, mirror) {
	return Boolean(n.nodeName === "LINK" && n.nodeType === n.ELEMENT_NODE && n.getAttribute && n.getAttribute("rel") === "stylesheet" && mirror.getMeta(n));
}
function hasShadowRoot(n) {
	return Boolean(n?.shadowRoot);
}
var StyleSheetMirror = class {
	constructor() {
		this.id = 1;
		this.styleIDMap = /* @__PURE__ */ new WeakMap();
		this.idStyleMap = /* @__PURE__ */ new Map();
	}
	getId(stylesheet) {
		return this.styleIDMap.get(stylesheet) ?? -1;
	}
	has(stylesheet) {
		return this.styleIDMap.has(stylesheet);
	}
	/**
	* @returns If the stylesheet is in the mirror, returns the id of the stylesheet. If not, return the new assigned id.
	*/
	add(stylesheet, id) {
		if (this.has(stylesheet)) return this.getId(stylesheet);
		let newId;
		if (id === void 0) newId = this.id++;
		else newId = id;
		this.styleIDMap.set(stylesheet, newId);
		this.idStyleMap.set(newId, stylesheet);
		return newId;
	}
	getStyle(id) {
		return this.idStyleMap.get(id) || null;
	}
	reset() {
		this.styleIDMap = /* @__PURE__ */ new WeakMap();
		this.idStyleMap = /* @__PURE__ */ new Map();
		this.id = 1;
	}
	generateId() {
		return this.id++;
	}
};
function getShadowHost(n) {
	let shadowHost = null;
	if (n.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && n.getRootNode().host) shadowHost = n.getRootNode().host;
	return shadowHost;
}
function getRootShadowHost(n) {
	let rootShadowHost = n;
	let shadowHost;
	while (shadowHost = getShadowHost(rootShadowHost)) rootShadowHost = shadowHost;
	return rootShadowHost;
}
function shadowHostInDom(n) {
	const doc = n.ownerDocument;
	if (!doc) return false;
	const shadowHost = getRootShadowHost(n);
	return doc.contains(shadowHost);
}
function inDom(n) {
	const doc = n.ownerDocument;
	if (!doc) return false;
	return doc.contains(n) || shadowHostInDom(n);
}
var cachedImplementations$2 = {};
function getImplementation$2(name) {
	const cached = cachedImplementations$2[name];
	if (cached) return cached;
	const document2 = window.document;
	let impl = window[name];
	if (document2 && typeof document2.createElement === "function") try {
		const sandbox = document2.createElement("iframe");
		sandbox.hidden = true;
		document2.head.appendChild(sandbox);
		const contentWindow = sandbox.contentWindow;
		if (contentWindow && contentWindow[name]) impl = contentWindow[name];
		document2.head.removeChild(sandbox);
	} catch (e) {}
	return cachedImplementations$2[name] = impl.bind(window);
}
function onRequestAnimationFrame$1(...rest) {
	return getImplementation$2("requestAnimationFrame")(...rest);
}
function setTimeout$2(...rest) {
	return getImplementation$2("setTimeout")(...rest);
}
function clearTimeout$2(...rest) {
	return getImplementation$2("clearTimeout")(...rest);
}
var EventType = /* @__PURE__ */ ((EventType2) => {
	EventType2[EventType2["DomContentLoaded"] = 0] = "DomContentLoaded";
	EventType2[EventType2["Load"] = 1] = "Load";
	EventType2[EventType2["FullSnapshot"] = 2] = "FullSnapshot";
	EventType2[EventType2["IncrementalSnapshot"] = 3] = "IncrementalSnapshot";
	EventType2[EventType2["Meta"] = 4] = "Meta";
	EventType2[EventType2["Custom"] = 5] = "Custom";
	EventType2[EventType2["Plugin"] = 6] = "Plugin";
	return EventType2;
})(EventType || {});
var IncrementalSource = /* @__PURE__ */ ((IncrementalSource2) => {
	IncrementalSource2[IncrementalSource2["Mutation"] = 0] = "Mutation";
	IncrementalSource2[IncrementalSource2["MouseMove"] = 1] = "MouseMove";
	IncrementalSource2[IncrementalSource2["MouseInteraction"] = 2] = "MouseInteraction";
	IncrementalSource2[IncrementalSource2["Scroll"] = 3] = "Scroll";
	IncrementalSource2[IncrementalSource2["ViewportResize"] = 4] = "ViewportResize";
	IncrementalSource2[IncrementalSource2["Input"] = 5] = "Input";
	IncrementalSource2[IncrementalSource2["TouchMove"] = 6] = "TouchMove";
	IncrementalSource2[IncrementalSource2["MediaInteraction"] = 7] = "MediaInteraction";
	IncrementalSource2[IncrementalSource2["StyleSheetRule"] = 8] = "StyleSheetRule";
	IncrementalSource2[IncrementalSource2["CanvasMutation"] = 9] = "CanvasMutation";
	IncrementalSource2[IncrementalSource2["Font"] = 10] = "Font";
	IncrementalSource2[IncrementalSource2["Log"] = 11] = "Log";
	IncrementalSource2[IncrementalSource2["Drag"] = 12] = "Drag";
	IncrementalSource2[IncrementalSource2["StyleDeclaration"] = 13] = "StyleDeclaration";
	IncrementalSource2[IncrementalSource2["Selection"] = 14] = "Selection";
	IncrementalSource2[IncrementalSource2["AdoptedStyleSheet"] = 15] = "AdoptedStyleSheet";
	IncrementalSource2[IncrementalSource2["CustomElement"] = 16] = "CustomElement";
	return IncrementalSource2;
})(IncrementalSource || {});
var MouseInteractions = /* @__PURE__ */ ((MouseInteractions2) => {
	MouseInteractions2[MouseInteractions2["MouseUp"] = 0] = "MouseUp";
	MouseInteractions2[MouseInteractions2["MouseDown"] = 1] = "MouseDown";
	MouseInteractions2[MouseInteractions2["Click"] = 2] = "Click";
	MouseInteractions2[MouseInteractions2["ContextMenu"] = 3] = "ContextMenu";
	MouseInteractions2[MouseInteractions2["DblClick"] = 4] = "DblClick";
	MouseInteractions2[MouseInteractions2["Focus"] = 5] = "Focus";
	MouseInteractions2[MouseInteractions2["Blur"] = 6] = "Blur";
	MouseInteractions2[MouseInteractions2["TouchStart"] = 7] = "TouchStart";
	MouseInteractions2[MouseInteractions2["TouchMove_Departed"] = 8] = "TouchMove_Departed";
	MouseInteractions2[MouseInteractions2["TouchEnd"] = 9] = "TouchEnd";
	MouseInteractions2[MouseInteractions2["TouchCancel"] = 10] = "TouchCancel";
	return MouseInteractions2;
})(MouseInteractions || {});
var PointerTypes = /* @__PURE__ */ ((PointerTypes2) => {
	PointerTypes2[PointerTypes2["Mouse"] = 0] = "Mouse";
	PointerTypes2[PointerTypes2["Pen"] = 1] = "Pen";
	PointerTypes2[PointerTypes2["Touch"] = 2] = "Touch";
	return PointerTypes2;
})(PointerTypes || {});
var MediaInteractions = /* @__PURE__ */ ((MediaInteractions2) => {
	MediaInteractions2[MediaInteractions2["Play"] = 0] = "Play";
	MediaInteractions2[MediaInteractions2["Pause"] = 1] = "Pause";
	MediaInteractions2[MediaInteractions2["Seeked"] = 2] = "Seeked";
	MediaInteractions2[MediaInteractions2["VolumeChange"] = 3] = "VolumeChange";
	MediaInteractions2[MediaInteractions2["RateChange"] = 4] = "RateChange";
	return MediaInteractions2;
})(MediaInteractions || {});
var errorHandler$1;
function registerErrorHandler$1(handler) {
	errorHandler$1 = handler;
}
function unregisterErrorHandler() {
	errorHandler$1 = void 0;
}
var callbackWrapper$1 = (cb) => {
	if (!errorHandler$1) return cb;
	const rrwebWrapped = ((...rest) => {
		try {
			return cb(...rest);
		} catch (error) {
			if (errorHandler$1 && errorHandler$1(error) === true) return () => {};
			throw error;
		}
	});
	return rrwebWrapped;
};
var chars$1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var lookup$1 = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);
for (var i$2 = 0; i$2 < chars$1.length; i$2++) lookup$1[chars$1.charCodeAt(i$2)] = i$2;
var CanvasManagerNoop = class {
	reset() {}
	freeze() {}
	unfreeze() {}
	lock() {}
	unlock() {}
	snapshot() {}
	addWindow() {}
	addShadowRoot() {}
	resetShadowRoots() {}
};
function getIFrameContentDocument(iframe) {
	try {
		return iframe.contentDocument;
	} catch (e2) {}
}
function getIFrameContentWindow(iframe) {
	try {
		return iframe.contentWindow;
	} catch (e2) {}
}
var StyleDeclarationParser = class {
	constructor(doc) {
		this.doc = doc;
		this.unattachedDoc = null;
	}
	parse(styleText) {
		return this.parseWithConstructableStylesheet(styleText) || this.parseWithDetachedElement(styleText);
	}
	parseWithConstructableStylesheet(styleText) {
		if (typeof CSSStyleSheet === "undefined" || typeof CSSStyleSheet.prototype.replaceSync !== "function") return null;
		try {
			const sheet = new CSSStyleSheet();
			sheet.replaceSync(`x { ${styleText} }`);
			const rule = sheet.cssRules[0];
			if (!rule || rule.type !== CSSRule.STYLE_RULE) return null;
			return rule.style;
		} catch {
			return null;
		}
	}
	parseWithDetachedElement(styleText) {
		const old = this.getUnattachedDoc().createElement("span");
		old.setAttribute("style", styleText);
		return old.style;
	}
	getUnattachedDoc() {
		if (!this.unattachedDoc) try {
			this.unattachedDoc = document.implementation.createHTMLDocument();
		} catch {
			this.unattachedDoc = this.doc;
		}
		return this.unattachedDoc;
	}
};
function isNodeInLinkedList(n2) {
	return "__ln" in n2;
}
var DoubleLinkedList = class {
	constructor() {
		this.length = 0;
		this.head = null;
		this.tail = null;
	}
	get(position) {
		if (position >= this.length) throw new Error("Position outside of list range");
		let current = this.head;
		for (let index = 0; index < position; index++) current = current?.next || null;
		return current;
	}
	addNode(n2) {
		const node = {
			value: n2,
			previous: null,
			next: null
		};
		n2.__ln = node;
		if (n2.previousSibling && isNodeInLinkedList(n2.previousSibling)) {
			const current = n2.previousSibling.__ln.next;
			node.next = current;
			node.previous = n2.previousSibling.__ln;
			n2.previousSibling.__ln.next = node;
			if (current) current.previous = node;
		} else if (n2.nextSibling && isNodeInLinkedList(n2.nextSibling) && n2.nextSibling.__ln.previous) {
			const current = n2.nextSibling.__ln.previous;
			node.previous = current;
			node.next = n2.nextSibling.__ln;
			n2.nextSibling.__ln.previous = node;
			if (current) current.next = node;
		} else {
			if (this.head) this.head.previous = node;
			node.next = this.head;
			this.head = node;
		}
		if (node.next === null) this.tail = node;
		this.length++;
	}
	removeNode(n2) {
		const current = n2.__ln;
		if (!this.head) return;
		if (!current.previous) {
			this.head = current.next;
			if (this.head) this.head.previous = null;
			else this.tail = null;
		} else {
			current.previous.next = current.next;
			if (current.next) current.next.previous = current.previous;
			else this.tail = current.previous;
		}
		if (n2.__ln) delete n2.__ln;
		this.length--;
	}
};
var moveKey = (id, parentId) => `${id}@${parentId}`;
var MutationBuffer = class {
	constructor() {
		this.frozen = false;
		this.locked = false;
		this.texts = [];
		this.attributes = [];
		this.attributeMap = /* @__PURE__ */ new WeakMap();
		this.removes = [];
		this.mapRemoves = [];
		this.movedMap = {};
		this.addedSet = /* @__PURE__ */ new Set();
		this.movedSet = /* @__PURE__ */ new Set();
		this.droppedSet = /* @__PURE__ */ new Set();
		this.processMutations = (mutations) => {
			mutations.forEach(this.processMutation);
			this.emit();
		};
		this.emit = () => {
			if (this.frozen || this.locked) return;
			const adds = [];
			const addedIds = /* @__PURE__ */ new Set();
			const addList = new DoubleLinkedList();
			const getNextId = (n2) => {
				let ns = n2;
				let nextId = IGNORED_NODE;
				while (nextId === IGNORED_NODE) {
					ns = ns && ns.nextSibling;
					nextId = ns && this.mirror.getId(ns);
				}
				return nextId;
			};
			const pushAdd = (n2) => {
				if (!n2.parentNode || !inDom(n2)) return;
				const parentId = isShadowRoot(n2.parentNode) ? this.mirror.getId(getShadowHost(n2)) : this.mirror.getId(n2.parentNode);
				const nextId = getNextId(n2);
				if (parentId === -1 || nextId === -1) return addList.addNode(n2);
				const sn = serializeNodeWithId(n2, {
					doc: this.doc,
					mirror: this.mirror,
					blockClass: this.blockClass,
					blockSelector: this.blockSelector,
					maskAllText: this.maskAllText,
					unblockSelector: this.unblockSelector,
					maskTextClass: this.maskTextClass,
					unmaskTextClass: this.unmaskTextClass,
					maskTextSelector: this.maskTextSelector,
					unmaskTextSelector: this.unmaskTextSelector,
					skipChild: true,
					newlyAddedElement: true,
					inlineStylesheet: this.inlineStylesheet,
					maskInputOptions: this.maskInputOptions,
					maskAttributeFn: this.maskAttributeFn,
					maskTextFn: this.maskTextFn,
					maskInputFn: this.maskInputFn,
					slimDOMOptions: this.slimDOMOptions,
					dataURLOptions: this.dataURLOptions,
					recordCanvas: this.recordCanvas,
					inlineImages: this.inlineImages,
					onSerialize: (currentN) => {
						if (isSerializedIframe(currentN, this.mirror) && !isBlocked$1(currentN, this.blockClass, this.blockSelector, this.unblockSelector, false)) this.iframeManager.addIframe(currentN);
						if (isSerializedStylesheet(currentN, this.mirror)) this.stylesheetManager.trackLinkElement(currentN);
						if (hasShadowRoot(n2)) this.shadowDomManager.addShadowRoot(n2.shadowRoot, this.doc);
					},
					onIframeLoad: (iframe, childSn) => {
						if (isBlocked$1(iframe, this.blockClass, this.blockSelector, this.unblockSelector, false)) return;
						this.iframeManager.attachIframe(iframe, childSn);
						const contentWindow = getIFrameContentWindow(iframe);
						if (contentWindow) this.canvasManager.addWindow(contentWindow);
						this.shadowDomManager.observeAttachShadow(iframe);
					},
					onStylesheetLoad: (link, childSn) => {
						this.stylesheetManager.attachLinkElement(link, childSn);
					},
					onBlockedImageLoad: (_imageEl, serializedNode, { width, height }) => {
						this.mutationCb({
							adds: [],
							removes: [],
							texts: [],
							attributes: [{
								id: serializedNode.id,
								attributes: { style: {
									width: `${width}px`,
									height: `${height}px`
								} }
							}]
						});
					},
					ignoreCSSAttributes: this.ignoreCSSAttributes
				});
				if (sn) {
					adds.push({
						parentId,
						nextId,
						node: sn
					});
					addedIds.add(sn.id);
				}
			};
			while (this.mapRemoves.length) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
			for (const n2 of this.movedSet) {
				if (isParentRemoved(this.removes, n2, this.mirror) && !this.movedSet.has(n2.parentNode)) continue;
				pushAdd(n2);
			}
			for (const n2 of this.addedSet) if (!isAncestorInSet(this.droppedSet, n2) && !isParentRemoved(this.removes, n2, this.mirror)) pushAdd(n2);
			else if (isAncestorInSet(this.movedSet, n2)) pushAdd(n2);
			else this.droppedSet.add(n2);
			let candidate = null;
			while (addList.length) {
				let node = null;
				if (candidate) {
					const parentId = this.mirror.getId(candidate.value.parentNode);
					const nextId = getNextId(candidate.value);
					if (parentId !== -1 && nextId !== -1) node = candidate;
				}
				if (!node) {
					let tailNode = addList.tail;
					while (tailNode) {
						const _node = tailNode;
						tailNode = tailNode.previous;
						if (_node) {
							const parentId = this.mirror.getId(_node.value.parentNode);
							if (getNextId(_node.value) === -1) continue;
							else if (parentId !== -1) {
								node = _node;
								break;
							} else {
								const unhandledNode = _node.value;
								if (unhandledNode.parentNode && unhandledNode.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
									const shadowHost = unhandledNode.parentNode.host;
									if (this.mirror.getId(shadowHost) !== -1) {
										node = _node;
										break;
									}
								}
							}
						}
					}
				}
				if (!node) {
					while (addList.head) addList.removeNode(addList.head.value);
					break;
				}
				candidate = node.previous;
				addList.removeNode(node.value);
				pushAdd(node.value);
			}
			const payload = {
				texts: this.texts.map((text) => ({
					id: this.mirror.getId(text.node),
					value: text.value
				})).filter((text) => !addedIds.has(text.id)).filter((text) => this.mirror.has(text.id)),
				attributes: this.attributes.map((attribute) => {
					const { attributes } = attribute;
					if (typeof attributes.style === "string") {
						const diffAsStr = JSON.stringify(attribute.styleDiff);
						const unchangedAsStr = JSON.stringify(attribute._unchangedStyles);
						if (diffAsStr.length < attributes.style.length) {
							if ((diffAsStr + unchangedAsStr).split("var(").length === attributes.style.split("var(").length) attributes.style = attribute.styleDiff;
						}
					}
					return {
						id: this.mirror.getId(attribute.node),
						attributes
					};
				}).filter((attribute) => !addedIds.has(attribute.id)).filter((attribute) => this.mirror.has(attribute.id)),
				removes: this.removes,
				adds
			};
			if (!payload.texts.length && !payload.attributes.length && !payload.removes.length && !payload.adds.length) return;
			this.texts = [];
			this.attributes = [];
			this.attributeMap = /* @__PURE__ */ new WeakMap();
			this.removes = [];
			this.addedSet = /* @__PURE__ */ new Set();
			this.movedSet = /* @__PURE__ */ new Set();
			this.droppedSet = /* @__PURE__ */ new Set();
			this.movedMap = {};
			this.mutationCb(payload);
		};
		this.processMutation = (m) => {
			if (isIgnored(m.target, this.mirror)) return;
			switch (m.type) {
				case "characterData": {
					const value = m.target.textContent;
					if (!isBlocked$1(m.target, this.blockClass, this.blockSelector, this.unblockSelector, false) && value !== m.oldValue) this.texts.push({
						value: needMaskingText(m.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, this.maskAllText) && value ? this.maskTextFn ? this.maskTextFn(value, closestElementOfNode$1(m.target)) : value.replace(/[\S]/g, "*") : value,
						node: m.target
					});
					break;
				}
				case "attributes": {
					const target = m.target;
					let attributeName = m.attributeName;
					let value = m.target.getAttribute(attributeName);
					if (attributeName === "value") {
						const type = getInputType(target);
						const tagName = target.tagName;
						value = getInputValue(target, tagName, type);
						const isInputMasked = shouldMaskInput({
							maskInputOptions: this.maskInputOptions,
							tagName,
							type
						});
						value = maskInputValue({
							isMasked: needMaskingText(m.target, this.maskTextClass, this.maskTextSelector, this.unmaskTextClass, this.unmaskTextSelector, isInputMasked),
							element: target,
							value,
							maskInputFn: this.maskInputFn
						});
					}
					if (isBlocked$1(m.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || value === m.oldValue) return;
					let item = this.attributeMap.get(m.target);
					if (target.tagName === "IFRAME" && attributeName === "src" && !this.keepIframeSrcFn(value)) if (!getIFrameContentDocument(target)) attributeName = "rr_src";
					else return;
					if (!item) {
						item = {
							node: m.target,
							attributes: {},
							styleDiff: {},
							_unchangedStyles: {}
						};
						this.attributes.push(item);
						this.attributeMap.set(m.target, item);
					}
					if (attributeName === "type" && target.tagName === "INPUT" && (m.oldValue || "").toLowerCase() === "password") target.setAttribute("data-rr-is-password", "true");
					if (!ignoreAttribute(target.tagName, attributeName)) {
						item.attributes[attributeName] = transformAttribute(this.doc, toLowerCase(target.tagName), toLowerCase(attributeName), value, target, this.maskAttributeFn);
						if (attributeName === "style") {
							const oldStyle = m.oldValue ? this.styleDeclarationParser.parse(m.oldValue) : null;
							for (const pname of Array.from(target.style)) {
								const newValue = target.style.getPropertyValue(pname);
								const newPriority = target.style.getPropertyPriority(pname);
								if (newValue !== (oldStyle?.getPropertyValue(pname) || "") || newPriority !== (oldStyle?.getPropertyPriority(pname) || "")) if (newPriority === "") item.styleDiff[pname] = newValue;
								else item.styleDiff[pname] = [newValue, newPriority];
								else item._unchangedStyles[pname] = [newValue, newPriority];
							}
							if (oldStyle) {
								for (const pname of Array.from(oldStyle)) if (target.style.getPropertyValue(pname) === "") item.styleDiff[pname] = false;
							}
						}
					}
					break;
				}
				case "childList":
					if (isBlocked$1(m.target, this.blockClass, this.blockSelector, this.unblockSelector, true)) return;
					m.addedNodes.forEach((n2) => this.genAdds(n2, m.target));
					m.removedNodes.forEach((n2) => {
						const nodeId = this.mirror.getId(n2);
						const parentId = isShadowRoot(m.target) ? this.mirror.getId(m.target.host) : this.mirror.getId(m.target);
						if (isBlocked$1(m.target, this.blockClass, this.blockSelector, this.unblockSelector, false) || isIgnored(n2, this.mirror) || !isSerialized(n2, this.mirror)) return;
						if (this.addedSet.has(n2)) {
							deepDelete(this.addedSet, n2);
							this.droppedSet.add(n2);
						} else if (this.addedSet.has(m.target) && nodeId === -1);
						else if (isAncestorRemoved(m.target, this.mirror));
						else if (this.movedSet.has(n2) && this.movedMap[moveKey(nodeId, parentId)]) deepDelete(this.movedSet, n2);
						else this.removes.push({
							parentId,
							id: nodeId,
							isShadow: isShadowRoot(m.target) && isNativeShadowDom(m.target) ? true : void 0
						});
						this.mapRemoves.push(n2);
					});
					break;
			}
		};
		this.genAdds = (n2, target) => {
			if (this.processedNodeManager.inOtherBuffer(n2, this)) return;
			if (this.addedSet.has(n2) || this.movedSet.has(n2)) return;
			if (this.mirror.hasNode(n2)) {
				if (isIgnored(n2, this.mirror)) return;
				this.movedSet.add(n2);
				let targetId = null;
				if (target && this.mirror.hasNode(target)) targetId = this.mirror.getId(target);
				if (targetId && targetId !== -1) this.movedMap[moveKey(this.mirror.getId(n2), targetId)] = true;
			} else {
				this.addedSet.add(n2);
				this.droppedSet.delete(n2);
			}
			if (!isBlocked$1(n2, this.blockClass, this.blockSelector, this.unblockSelector, false)) {
				if (n2.childNodes) n2.childNodes.forEach((childN) => this.genAdds(childN));
				if (hasShadowRoot(n2)) n2.shadowRoot.childNodes.forEach((childN) => {
					this.processedNodeManager.add(childN, this);
					this.genAdds(childN, n2);
				});
			}
		};
	}
	init(options) {
		[
			"mutationCb",
			"blockClass",
			"blockSelector",
			"unblockSelector",
			"maskAllText",
			"maskTextClass",
			"unmaskTextClass",
			"maskTextSelector",
			"unmaskTextSelector",
			"inlineStylesheet",
			"maskInputOptions",
			"maskAttributeFn",
			"maskTextFn",
			"maskInputFn",
			"keepIframeSrcFn",
			"recordCanvas",
			"inlineImages",
			"slimDOMOptions",
			"dataURLOptions",
			"doc",
			"mirror",
			"iframeManager",
			"stylesheetManager",
			"shadowDomManager",
			"canvasManager",
			"processedNodeManager",
			"ignoreCSSAttributes"
		].forEach((key) => {
			this[key] = options[key];
		});
		this.styleDeclarationParser = new StyleDeclarationParser(this.doc);
	}
	freeze() {
		this.frozen = true;
		this.canvasManager.freeze();
	}
	unfreeze() {
		this.frozen = false;
		this.canvasManager.unfreeze();
		this.emit();
	}
	isFrozen() {
		return this.frozen;
	}
	lock() {
		this.locked = true;
		this.canvasManager.lock();
	}
	unlock() {
		this.locked = false;
		this.canvasManager.unlock();
		this.emit();
	}
	reset() {
		this.shadowDomManager.reset();
		this.canvasManager.reset();
	}
};
function deepDelete(addsSet, n2) {
	addsSet.delete(n2);
	n2.childNodes?.forEach((childN) => deepDelete(addsSet, childN));
}
function isParentRemoved(removes, n2, mirror2) {
	if (removes.length === 0) return false;
	return _isParentRemoved(removes, n2, mirror2);
}
function _isParentRemoved(removes, n2, mirror2) {
	let node = n2.parentNode;
	while (node) {
		const parentId = mirror2.getId(node);
		if (removes.some((r2) => r2.id === parentId)) return true;
		node = node.parentNode;
	}
	return false;
}
function isAncestorInSet(set, n2) {
	if (set.size === 0) return false;
	return _isAncestorInSet(set, n2);
}
function _isAncestorInSet(set, n2) {
	const { parentNode } = n2;
	if (!parentNode) return false;
	if (set.has(parentNode)) return true;
	return _isAncestorInSet(set, parentNode);
}
var mutationBuffers = [];
function getEventTarget(event) {
	try {
		if ("composedPath" in event) {
			const path = event.composedPath();
			if (path.length) return path[0];
		} else if ("path" in event && event.path.length) return event.path[0];
	} catch {}
	return event && event.target;
}
function initMutationObserver(options, rootEl) {
	const mutationBuffer = new MutationBuffer();
	mutationBuffers.push(mutationBuffer);
	mutationBuffer.init(options);
	let mutationObserverCtor = window.MutationObserver || window.__rrMutationObserver;
	const angularZoneSymbol = window?.Zone?.__symbol__?.("MutationObserver");
	if (angularZoneSymbol && window[angularZoneSymbol]) mutationObserverCtor = window[angularZoneSymbol];
	const observer = new mutationObserverCtor(callbackWrapper$1((mutations) => {
		if (options.onMutation && options.onMutation(mutations) === false) return;
		mutationBuffer.processMutations.bind(mutationBuffer)(mutations);
	}));
	observer.observe(rootEl, {
		attributes: true,
		attributeOldValue: true,
		characterData: true,
		characterDataOldValue: true,
		childList: true,
		subtree: true
	});
	return observer;
}
function initMoveObserver({ mousemoveCb, sampling, doc, mirror: mirror2 }) {
	if (sampling.mousemove === false) return () => {};
	const threshold = typeof sampling.mousemove === "number" ? sampling.mousemove : 50;
	const callbackThreshold = typeof sampling.mousemoveCallback === "number" ? sampling.mousemoveCallback : 500;
	let positions = [];
	let timeBaseline;
	const wrappedCb = throttle$1(callbackWrapper$1((source) => {
		const totalOffset = Date.now() - timeBaseline;
		mousemoveCb(positions.map((p) => {
			p.timeOffset -= totalOffset;
			return p;
		}), source);
		positions = [];
		timeBaseline = null;
	}), callbackThreshold);
	const updatePosition = callbackWrapper$1(throttle$1(callbackWrapper$1((evt) => {
		const target = getEventTarget(evt);
		const { clientX, clientY } = legacy_isTouchEvent(evt) ? evt.changedTouches[0] : evt;
		if (!timeBaseline) timeBaseline = nowTimestamp();
		positions.push({
			x: clientX,
			y: clientY,
			id: mirror2.getId(target),
			timeOffset: nowTimestamp() - timeBaseline
		});
		wrappedCb(typeof DragEvent !== "undefined" && evt instanceof DragEvent ? IncrementalSource.Drag : evt instanceof MouseEvent ? IncrementalSource.MouseMove : IncrementalSource.TouchMove);
	}), threshold, { trailing: false }));
	const handlers = [
		on$1("mousemove", updatePosition, doc),
		on$1("touchmove", updatePosition, doc),
		on$1("drag", updatePosition, doc)
	];
	return callbackWrapper$1(() => {
		handlers.forEach((h) => h());
	});
}
function initMouseInteractionObserver({ mouseInteractionCb, doc, mirror: mirror2, blockClass, blockSelector, unblockSelector, sampling }) {
	if (sampling.mouseInteraction === false) return () => {};
	const disableMap = sampling.mouseInteraction === true || sampling.mouseInteraction === void 0 ? {} : sampling.mouseInteraction;
	const handlers = [];
	let currentPointerType = null;
	const getHandler = (eventKey) => {
		return (event) => {
			const target = getEventTarget(event);
			if (isBlocked$1(target, blockClass, blockSelector, unblockSelector, true)) return;
			let pointerType = null;
			let thisEventKey = eventKey;
			if ("pointerType" in event) {
				switch (event.pointerType) {
					case "mouse":
						pointerType = PointerTypes.Mouse;
						break;
					case "touch":
						pointerType = PointerTypes.Touch;
						break;
					case "pen":
						pointerType = PointerTypes.Pen;
						break;
				}
				if (pointerType === PointerTypes.Touch) {
					if (MouseInteractions[eventKey] === MouseInteractions.MouseDown) thisEventKey = "TouchStart";
					else if (MouseInteractions[eventKey] === MouseInteractions.MouseUp) thisEventKey = "TouchEnd";
				} else if (pointerType === PointerTypes.Pen);
			} else if (legacy_isTouchEvent(event)) pointerType = PointerTypes.Touch;
			if (pointerType !== null) {
				currentPointerType = pointerType;
				if (thisEventKey.startsWith("Touch") && pointerType === PointerTypes.Touch || thisEventKey.startsWith("Mouse") && pointerType === PointerTypes.Mouse) pointerType = null;
			} else if (MouseInteractions[eventKey] === MouseInteractions.Click) {
				pointerType = currentPointerType;
				currentPointerType = null;
			}
			const e2 = legacy_isTouchEvent(event) ? event.changedTouches[0] : event;
			if (!e2) return;
			const id = mirror2.getId(target);
			const { clientX, clientY } = e2;
			callbackWrapper$1(mouseInteractionCb)({
				type: MouseInteractions[thisEventKey],
				id,
				x: clientX,
				y: clientY,
				...pointerType !== null && { pointerType }
			});
		};
	};
	Object.keys(MouseInteractions).filter((key) => Number.isNaN(Number(key)) && !key.endsWith("_Departed") && disableMap[key] !== false).forEach((eventKey) => {
		let eventName = toLowerCase(eventKey);
		const handler = getHandler(eventKey);
		if (window.PointerEvent) switch (MouseInteractions[eventKey]) {
			case MouseInteractions.MouseDown:
			case MouseInteractions.MouseUp:
				eventName = eventName.replace("mouse", "pointer");
				break;
			case MouseInteractions.TouchStart:
			case MouseInteractions.TouchEnd: return;
		}
		handlers.push(on$1(eventName, handler, doc));
	});
	return callbackWrapper$1(() => {
		handlers.forEach((h) => h());
	});
}
function initScrollObserver({ scrollCb, doc, mirror: mirror2, blockClass, blockSelector, unblockSelector, sampling }) {
	return on$1("scroll", callbackWrapper$1(throttle$1(callbackWrapper$1((evt) => {
		const target = getEventTarget(evt);
		if (!target || isBlocked$1(target, blockClass, blockSelector, unblockSelector, true)) return;
		const id = mirror2.getId(target);
		if (target === doc && doc.defaultView) {
			const scrollLeftTop = getWindowScroll(doc.defaultView);
			scrollCb({
				id,
				x: scrollLeftTop.left,
				y: scrollLeftTop.top
			});
		} else scrollCb({
			id,
			x: target.scrollLeft,
			y: target.scrollTop
		});
	}), sampling.scroll || 100)), doc);
}
function initViewportResizeObserver({ viewportResizeCb }, { win }) {
	let lastH = -1;
	let lastW = -1;
	return on$1("resize", callbackWrapper$1(throttle$1(callbackWrapper$1(() => {
		const height = getWindowHeight();
		const width = getWindowWidth();
		if (lastH !== height || lastW !== width) {
			viewportResizeCb({
				width: Number(width),
				height: Number(height)
			});
			lastH = height;
			lastW = width;
		}
	}), 200)), win);
}
var INPUT_TAGS = [
	"INPUT",
	"TEXTAREA",
	"SELECT"
];
var lastInputValueMap = /* @__PURE__ */ new WeakMap();
function initInputObserver({ inputCb, doc, mirror: mirror2, blockClass, blockSelector, unblockSelector, ignoreClass, ignoreSelector, maskInputOptions, maskInputFn, sampling, userTriggeredOnInput, maskTextClass, unmaskTextClass, maskTextSelector, unmaskTextSelector }) {
	function eventHandler(event) {
		let target = getEventTarget(event);
		const userTriggered = event.isTrusted;
		const tagName = target && toUpperCase(target.tagName);
		if (tagName === "OPTION") target = target.parentElement;
		if (!target || !tagName || INPUT_TAGS.indexOf(tagName) < 0 || isBlocked$1(target, blockClass, blockSelector, unblockSelector, true)) return;
		const el = target;
		if (el.classList.contains(ignoreClass) || ignoreSelector && el.matches(ignoreSelector)) return;
		const type = getInputType(target);
		let text = getInputValue(el, tagName, type);
		let isChecked = false;
		const isInputMasked = shouldMaskInput({
			maskInputOptions,
			tagName,
			type
		});
		const forceMask = needMaskingText(target, maskTextClass, maskTextSelector, unmaskTextClass, unmaskTextSelector, isInputMasked);
		if (type === "radio" || type === "checkbox") isChecked = target.checked;
		text = maskInputValue({
			isMasked: forceMask,
			element: target,
			value: text,
			maskInputFn
		});
		cbWithDedup(target, userTriggeredOnInput ? {
			text,
			isChecked,
			userTriggered
		} : {
			text,
			isChecked
		});
		const name = target.name;
		if (type === "radio" && name && isChecked) doc.querySelectorAll(`input[type="radio"][name="${name}"]`).forEach((el2) => {
			if (el2 !== target) {
				const text2 = maskInputValue({
					isMasked: forceMask,
					element: el2,
					value: getInputValue(el2, tagName, type),
					maskInputFn
				});
				cbWithDedup(el2, userTriggeredOnInput ? {
					text: text2,
					isChecked: !isChecked,
					userTriggered: false
				} : {
					text: text2,
					isChecked: !isChecked
				});
			}
		});
	}
	function cbWithDedup(target, v2) {
		const lastInputValue = lastInputValueMap.get(target);
		if (!lastInputValue || lastInputValue.text !== v2.text || lastInputValue.isChecked !== v2.isChecked) {
			lastInputValueMap.set(target, v2);
			const id = mirror2.getId(target);
			callbackWrapper$1(inputCb)({
				...v2,
				id
			});
		}
	}
	const handlers = (sampling.input === "last" ? ["change"] : ["input", "change"]).map((eventName) => on$1(eventName, callbackWrapper$1(eventHandler), doc));
	const currentWindow = doc.defaultView;
	if (!currentWindow) return () => {
		handlers.forEach((h) => h());
	};
	const propertyDescriptor = currentWindow.Object.getOwnPropertyDescriptor(currentWindow.HTMLInputElement.prototype, "value");
	const hookProperties = [
		[currentWindow.HTMLInputElement.prototype, "value"],
		[currentWindow.HTMLInputElement.prototype, "checked"],
		[currentWindow.HTMLSelectElement.prototype, "value"],
		[currentWindow.HTMLTextAreaElement.prototype, "value"],
		[currentWindow.HTMLSelectElement.prototype, "selectedIndex"],
		[currentWindow.HTMLOptionElement.prototype, "selected"]
	];
	if (propertyDescriptor && propertyDescriptor.set) handlers.push(...hookProperties.map((p) => hookSetter$1(p[0], p[1], { set() {
		callbackWrapper$1(eventHandler)({
			target: this,
			isTrusted: false
		});
	} }, false, currentWindow)));
	return callbackWrapper$1(() => {
		handlers.forEach((h) => h());
	});
}
function getNestedCSSRulePositions(rule) {
	const positions = [];
	function recurse(childRule, pos) {
		if (hasNestedCSSRule("CSSGroupingRule") && childRule.parentRule instanceof CSSGroupingRule || hasNestedCSSRule("CSSMediaRule") && childRule.parentRule instanceof CSSMediaRule || hasNestedCSSRule("CSSSupportsRule") && childRule.parentRule instanceof CSSSupportsRule || hasNestedCSSRule("CSSConditionRule") && childRule.parentRule instanceof CSSConditionRule) {
			const index = Array.from(childRule.parentRule.cssRules).indexOf(childRule);
			pos.unshift(index);
		} else if (childRule.parentStyleSheet) {
			const index = Array.from(childRule.parentStyleSheet.cssRules).indexOf(childRule);
			pos.unshift(index);
		}
		return pos;
	}
	return recurse(rule, positions);
}
function getIdAndStyleId(sheet, mirror2, styleMirror) {
	let id, styleId;
	if (!sheet) return {};
	if (sheet.ownerNode) id = mirror2.getId(sheet.ownerNode);
	else styleId = styleMirror.getId(sheet);
	return {
		styleId,
		id
	};
}
function initStyleSheetObserver({ styleSheetRuleCb, mirror: mirror2, stylesheetManager }, { win }) {
	if (!win.CSSStyleSheet || !win.CSSStyleSheet.prototype) return () => {};
	const insertRule = win.CSSStyleSheet.prototype.insertRule;
	win.CSSStyleSheet.prototype.insertRule = new Proxy(insertRule, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
		const [rule, index] = argumentsList;
		const { id, styleId } = getIdAndStyleId(thisArg, mirror2, stylesheetManager.styleMirror);
		if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
			id,
			styleId,
			adds: [{
				rule,
				index
			}]
		});
		return target.apply(thisArg, argumentsList);
	}) });
	const deleteRule = win.CSSStyleSheet.prototype.deleteRule;
	win.CSSStyleSheet.prototype.deleteRule = new Proxy(deleteRule, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
		const [index] = argumentsList;
		const { id, styleId } = getIdAndStyleId(thisArg, mirror2, stylesheetManager.styleMirror);
		if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
			id,
			styleId,
			removes: [{ index }]
		});
		return target.apply(thisArg, argumentsList);
	}) });
	let replace;
	if (win.CSSStyleSheet.prototype.replace) {
		replace = win.CSSStyleSheet.prototype.replace;
		win.CSSStyleSheet.prototype.replace = new Proxy(replace, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
			const [text] = argumentsList;
			const { id, styleId } = getIdAndStyleId(thisArg, mirror2, stylesheetManager.styleMirror);
			if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
				id,
				styleId,
				replace: text
			});
			return target.apply(thisArg, argumentsList);
		}) });
	}
	let replaceSync;
	if (win.CSSStyleSheet.prototype.replaceSync) {
		replaceSync = win.CSSStyleSheet.prototype.replaceSync;
		win.CSSStyleSheet.prototype.replaceSync = new Proxy(replaceSync, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
			const [text] = argumentsList;
			const { id, styleId } = getIdAndStyleId(thisArg, mirror2, stylesheetManager.styleMirror);
			if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
				id,
				styleId,
				replaceSync: text
			});
			return target.apply(thisArg, argumentsList);
		}) });
	}
	const supportedNestedCSSRuleTypes = {};
	if (canMonkeyPatchNestedCSSRule("CSSGroupingRule")) supportedNestedCSSRuleTypes.CSSGroupingRule = win.CSSGroupingRule;
	else {
		if (canMonkeyPatchNestedCSSRule("CSSMediaRule")) supportedNestedCSSRuleTypes.CSSMediaRule = win.CSSMediaRule;
		if (canMonkeyPatchNestedCSSRule("CSSConditionRule")) supportedNestedCSSRuleTypes.CSSConditionRule = win.CSSConditionRule;
		if (canMonkeyPatchNestedCSSRule("CSSSupportsRule")) supportedNestedCSSRuleTypes.CSSSupportsRule = win.CSSSupportsRule;
	}
	const unmodifiedFunctions = {};
	Object.entries(supportedNestedCSSRuleTypes).forEach(([typeKey, type]) => {
		unmodifiedFunctions[typeKey] = {
			insertRule: type.prototype.insertRule,
			deleteRule: type.prototype.deleteRule
		};
		type.prototype.insertRule = new Proxy(unmodifiedFunctions[typeKey].insertRule, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
			const [rule, index] = argumentsList;
			const { id, styleId } = getIdAndStyleId(thisArg.parentStyleSheet, mirror2, stylesheetManager.styleMirror);
			if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
				id,
				styleId,
				adds: [{
					rule,
					index: [...getNestedCSSRulePositions(thisArg), index || 0]
				}]
			});
			return target.apply(thisArg, argumentsList);
		}) });
		type.prototype.deleteRule = new Proxy(unmodifiedFunctions[typeKey].deleteRule, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
			const [index] = argumentsList;
			const { id, styleId } = getIdAndStyleId(thisArg.parentStyleSheet, mirror2, stylesheetManager.styleMirror);
			if (id && id !== -1 || styleId && styleId !== -1) styleSheetRuleCb({
				id,
				styleId,
				removes: [{ index: [...getNestedCSSRulePositions(thisArg), index] }]
			});
			return target.apply(thisArg, argumentsList);
		}) });
	});
	return callbackWrapper$1(() => {
		win.CSSStyleSheet.prototype.insertRule = insertRule;
		win.CSSStyleSheet.prototype.deleteRule = deleteRule;
		replace && (win.CSSStyleSheet.prototype.replace = replace);
		replaceSync && (win.CSSStyleSheet.prototype.replaceSync = replaceSync);
		Object.entries(supportedNestedCSSRuleTypes).forEach(([typeKey, type]) => {
			type.prototype.insertRule = unmodifiedFunctions[typeKey].insertRule;
			type.prototype.deleteRule = unmodifiedFunctions[typeKey].deleteRule;
		});
	});
}
function initAdoptedStyleSheetObserver({ mirror: mirror2, stylesheetManager }, host) {
	let hostId = null;
	if (host.nodeName === "#document") hostId = mirror2.getId(host);
	else hostId = mirror2.getId(host.host);
	const patchTarget = host.nodeName === "#document" ? host.defaultView?.Document : host.ownerDocument?.defaultView?.ShadowRoot;
	const originalPropertyDescriptor = patchTarget?.prototype ? Object.getOwnPropertyDescriptor(patchTarget?.prototype, "adoptedStyleSheets") : void 0;
	if (hostId === null || hostId === -1 || !patchTarget || !originalPropertyDescriptor) return () => {};
	Object.defineProperty(host, "adoptedStyleSheets", {
		configurable: originalPropertyDescriptor.configurable,
		enumerable: originalPropertyDescriptor.enumerable,
		get() {
			return originalPropertyDescriptor.get?.call(this);
		},
		set(sheets) {
			const result = originalPropertyDescriptor.set?.call(this, sheets);
			if (hostId !== null && hostId !== -1) try {
				stylesheetManager.adoptStyleSheets(sheets, hostId);
			} catch (e2) {}
			return result;
		}
	});
	return callbackWrapper$1(() => {
		Object.defineProperty(host, "adoptedStyleSheets", {
			configurable: originalPropertyDescriptor.configurable,
			enumerable: originalPropertyDescriptor.enumerable,
			get: originalPropertyDescriptor.get,
			set: originalPropertyDescriptor.set
		});
	});
}
function initStyleDeclarationObserver({ styleDeclarationCb, mirror: mirror2, ignoreCSSAttributes, stylesheetManager }, { win }) {
	const setProperty = win.CSSStyleDeclaration.prototype.setProperty;
	win.CSSStyleDeclaration.prototype.setProperty = new Proxy(setProperty, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
		const [property, value, priority] = argumentsList;
		if (ignoreCSSAttributes.has(property)) return setProperty.apply(thisArg, [
			property,
			value,
			priority
		]);
		const { id, styleId } = getIdAndStyleId(thisArg.parentRule?.parentStyleSheet, mirror2, stylesheetManager.styleMirror);
		if (id && id !== -1 || styleId && styleId !== -1) styleDeclarationCb({
			id,
			styleId,
			set: {
				property,
				value,
				priority
			},
			index: getNestedCSSRulePositions(thisArg.parentRule)
		});
		return target.apply(thisArg, argumentsList);
	}) });
	const removeProperty = win.CSSStyleDeclaration.prototype.removeProperty;
	win.CSSStyleDeclaration.prototype.removeProperty = new Proxy(removeProperty, { apply: callbackWrapper$1((target, thisArg, argumentsList) => {
		const [property] = argumentsList;
		if (ignoreCSSAttributes.has(property)) return removeProperty.apply(thisArg, [property]);
		const { id, styleId } = getIdAndStyleId(thisArg.parentRule?.parentStyleSheet, mirror2, stylesheetManager.styleMirror);
		if (id && id !== -1 || styleId && styleId !== -1) styleDeclarationCb({
			id,
			styleId,
			remove: { property },
			index: getNestedCSSRulePositions(thisArg.parentRule)
		});
		return target.apply(thisArg, argumentsList);
	}) });
	return callbackWrapper$1(() => {
		win.CSSStyleDeclaration.prototype.setProperty = setProperty;
		win.CSSStyleDeclaration.prototype.removeProperty = removeProperty;
	});
}
function initMediaInteractionObserver({ mediaInteractionCb, blockClass, blockSelector, unblockSelector, mirror: mirror2, sampling, doc }) {
	const handler = callbackWrapper$1((type) => throttle$1(callbackWrapper$1((event) => {
		const target = getEventTarget(event);
		if (!target || isBlocked$1(target, blockClass, blockSelector, unblockSelector, true)) return;
		const { currentTime, volume, muted, playbackRate } = target;
		mediaInteractionCb({
			type,
			id: mirror2.getId(target),
			currentTime,
			volume,
			muted,
			playbackRate
		});
	}), sampling.media || 500));
	const handlers = [
		on$1("play", handler(MediaInteractions.Play), doc),
		on$1("pause", handler(MediaInteractions.Pause), doc),
		on$1("seeked", handler(MediaInteractions.Seeked), doc),
		on$1("volumechange", handler(MediaInteractions.VolumeChange), doc),
		on$1("ratechange", handler(MediaInteractions.RateChange), doc)
	];
	return callbackWrapper$1(() => {
		handlers.forEach((h) => h());
	});
}
function initFontObserver({ fontCb, doc }) {
	const win = doc.defaultView;
	if (!win) return () => {};
	const handlers = [];
	const fontMap = /* @__PURE__ */ new WeakMap();
	const originalFontFace = win.FontFace;
	win.FontFace = function FontFace2(family, source, descriptors) {
		const fontFace = new originalFontFace(family, source, descriptors);
		fontMap.set(fontFace, {
			family,
			buffer: typeof source !== "string",
			descriptors,
			fontSource: typeof source === "string" ? source : JSON.stringify(Array.from(new Uint8Array(source)))
		});
		return fontFace;
	};
	const restoreHandler = patch$1(doc.fonts, "add", function(original) {
		return function(fontFace) {
			setTimeout$2(callbackWrapper$1(() => {
				const p = fontMap.get(fontFace);
				if (p) {
					fontCb(p);
					fontMap.delete(fontFace);
				}
			}), 0);
			return original.apply(this, [fontFace]);
		};
	});
	handlers.push(() => {
		win.FontFace = originalFontFace;
	});
	handlers.push(restoreHandler);
	return callbackWrapper$1(() => {
		handlers.forEach((h) => h());
	});
}
function initSelectionObserver(param) {
	const { doc, mirror: mirror2, blockClass, blockSelector, unblockSelector, selectionCb } = param;
	let collapsed = true;
	const updateSelection = callbackWrapper$1(() => {
		const selection = doc.getSelection();
		if (!selection || collapsed && selection?.isCollapsed) return;
		collapsed = selection.isCollapsed || false;
		const ranges = [];
		const count = selection.rangeCount || 0;
		for (let i2 = 0; i2 < count; i2++) {
			const { startContainer, startOffset, endContainer, endOffset } = selection.getRangeAt(i2);
			if (isBlocked$1(startContainer, blockClass, blockSelector, unblockSelector, true) || isBlocked$1(endContainer, blockClass, blockSelector, unblockSelector, true)) continue;
			ranges.push({
				start: mirror2.getId(startContainer),
				startOffset,
				end: mirror2.getId(endContainer),
				endOffset
			});
		}
		selectionCb({ ranges });
	});
	updateSelection();
	return on$1("selectionchange", updateSelection);
}
function initCustomElementObserver({ doc, customElementCb }) {
	const win = doc.defaultView;
	if (!win || !win.customElements) return () => {};
	return patch$1(win.customElements, "define", function(original) {
		return function(name, constructor, options) {
			try {
				customElementCb({ define: { name } });
			} catch (e2) {}
			return original.apply(this, [
				name,
				constructor,
				options
			]);
		};
	});
}
function initObservers(o2, _hooks = {}) {
	const currentWindow = o2.doc.defaultView;
	if (!currentWindow) return () => {};
	let mutationObserver;
	if (o2.recordDOM) mutationObserver = initMutationObserver(o2, o2.doc);
	const mousemoveHandler = initMoveObserver(o2);
	const mouseInteractionHandler = initMouseInteractionObserver(o2);
	const scrollHandler = initScrollObserver(o2);
	const viewportResizeHandler = initViewportResizeObserver(o2, { win: currentWindow });
	const inputHandler = initInputObserver(o2);
	const mediaInteractionHandler = initMediaInteractionObserver(o2);
	let styleSheetObserver = () => {};
	let adoptedStyleSheetObserver = () => {};
	let styleDeclarationObserver = () => {};
	let fontObserver = () => {};
	if (o2.recordDOM) {
		styleSheetObserver = initStyleSheetObserver(o2, { win: currentWindow });
		adoptedStyleSheetObserver = initAdoptedStyleSheetObserver(o2, o2.doc);
		styleDeclarationObserver = initStyleDeclarationObserver(o2, { win: currentWindow });
		if (o2.collectFonts) fontObserver = initFontObserver(o2);
	}
	const selectionObserver = initSelectionObserver(o2);
	const customElementObserver = initCustomElementObserver(o2);
	const pluginHandlers = [];
	for (const plugin of o2.plugins) pluginHandlers.push(plugin.observer(plugin.callback, currentWindow, plugin.options));
	return callbackWrapper$1(() => {
		mutationBuffers.forEach((b) => b.reset());
		mutationObserver?.disconnect();
		mousemoveHandler();
		mouseInteractionHandler();
		scrollHandler();
		viewportResizeHandler();
		inputHandler();
		mediaInteractionHandler();
		styleSheetObserver();
		adoptedStyleSheetObserver();
		styleDeclarationObserver();
		fontObserver();
		selectionObserver();
		customElementObserver();
		pluginHandlers.forEach((h) => h());
	});
}
function hasNestedCSSRule(prop) {
	return typeof window[prop] !== "undefined";
}
function canMonkeyPatchNestedCSSRule(prop) {
	return Boolean(typeof window[prop] !== "undefined" && window[prop].prototype && "insertRule" in window[prop].prototype && "deleteRule" in window[prop].prototype);
}
var CrossOriginIframeMirror = class {
	constructor(generateIdFn) {
		this.generateIdFn = generateIdFn;
		this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap();
		this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
	}
	getId(iframe, remoteId, idToRemoteMap, remoteToIdMap) {
		const idToRemoteIdMap = idToRemoteMap || this.getIdToRemoteIdMap(iframe);
		const remoteIdToIdMap = remoteToIdMap || this.getRemoteIdToIdMap(iframe);
		let id = idToRemoteIdMap.get(remoteId);
		if (!id) {
			id = this.generateIdFn();
			idToRemoteIdMap.set(remoteId, id);
			remoteIdToIdMap.set(id, remoteId);
		}
		return id;
	}
	getIds(iframe, remoteId) {
		const idToRemoteIdMap = this.getIdToRemoteIdMap(iframe);
		const remoteIdToIdMap = this.getRemoteIdToIdMap(iframe);
		return remoteId.map((id) => this.getId(iframe, id, idToRemoteIdMap, remoteIdToIdMap));
	}
	getRemoteId(iframe, id, map) {
		const remoteIdToIdMap = map || this.getRemoteIdToIdMap(iframe);
		if (typeof id !== "number") return id;
		const remoteId = remoteIdToIdMap.get(id);
		if (!remoteId) return -1;
		return remoteId;
	}
	getRemoteIds(iframe, ids) {
		const remoteIdToIdMap = this.getRemoteIdToIdMap(iframe);
		return ids.map((id) => this.getRemoteId(iframe, id, remoteIdToIdMap));
	}
	reset(iframe) {
		if (!iframe) {
			this.iframeIdToRemoteIdMap = /* @__PURE__ */ new WeakMap();
			this.iframeRemoteIdToIdMap = /* @__PURE__ */ new WeakMap();
			return;
		}
		this.iframeIdToRemoteIdMap.delete(iframe);
		this.iframeRemoteIdToIdMap.delete(iframe);
	}
	getIdToRemoteIdMap(iframe) {
		let idToRemoteIdMap = this.iframeIdToRemoteIdMap.get(iframe);
		if (!idToRemoteIdMap) {
			idToRemoteIdMap = /* @__PURE__ */ new Map();
			this.iframeIdToRemoteIdMap.set(iframe, idToRemoteIdMap);
		}
		return idToRemoteIdMap;
	}
	getRemoteIdToIdMap(iframe) {
		let remoteIdToIdMap = this.iframeRemoteIdToIdMap.get(iframe);
		if (!remoteIdToIdMap) {
			remoteIdToIdMap = /* @__PURE__ */ new Map();
			this.iframeRemoteIdToIdMap.set(iframe, remoteIdToIdMap);
		}
		return remoteIdToIdMap;
	}
};
var IframeManagerNoop = class {
	constructor() {
		this.crossOriginIframeMirror = new CrossOriginIframeMirror(genId);
		this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap();
	}
	addIframe() {}
	addLoadListener() {}
	attachIframe() {}
};
var IframeManager = class {
	constructor(options) {
		this.iframes = /* @__PURE__ */ new WeakMap();
		this.crossOriginIframeMap = /* @__PURE__ */ new WeakMap();
		this.crossOriginIframeMirror = new CrossOriginIframeMirror(genId);
		this.crossOriginIframeRootIdMap = /* @__PURE__ */ new WeakMap();
		this.mutationCb = options.mutationCb;
		this.wrappedEmit = options.wrappedEmit;
		this.stylesheetManager = options.stylesheetManager;
		this.recordCrossOriginIframes = options.recordCrossOriginIframes;
		this.crossOriginIframeStyleMirror = new CrossOriginIframeMirror(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror));
		this.mirror = options.mirror;
		if (this.recordCrossOriginIframes) window.addEventListener("message", this.handleMessage.bind(this));
	}
	addIframe(iframeEl) {
		this.iframes.set(iframeEl, true);
		const contentWindow = getIFrameContentWindow(iframeEl);
		if (contentWindow) this.crossOriginIframeMap.set(contentWindow, iframeEl);
	}
	addLoadListener(cb) {
		this.loadListener = cb;
	}
	attachIframe(iframeEl, childSn) {
		this.mutationCb({
			adds: [{
				parentId: this.mirror.getId(iframeEl),
				nextId: null,
				node: childSn
			}],
			removes: [],
			texts: [],
			attributes: [],
			isAttachIframe: true
		});
		if (this.recordCrossOriginIframes) getIFrameContentWindow(iframeEl)?.addEventListener("message", this.handleMessage.bind(this));
		this.loadListener?.(iframeEl);
		const iframeDoc = getIFrameContentDocument(iframeEl);
		if (iframeDoc && iframeDoc.adoptedStyleSheets && iframeDoc.adoptedStyleSheets.length > 0) this.stylesheetManager.adoptStyleSheets(iframeDoc.adoptedStyleSheets, this.mirror.getId(iframeDoc));
	}
	handleMessage(message) {
		const crossOriginMessageEvent = message;
		if (crossOriginMessageEvent.data.type !== "rrweb" || crossOriginMessageEvent.origin !== crossOriginMessageEvent.data.origin) return;
		if (!message.source) return;
		const iframeEl = this.crossOriginIframeMap.get(message.source);
		if (!iframeEl) return;
		const transformedEvent = this.transformCrossOriginEvent(iframeEl, crossOriginMessageEvent.data.event);
		if (transformedEvent) this.wrappedEmit(transformedEvent, crossOriginMessageEvent.data.isCheckout);
	}
	transformCrossOriginEvent(iframeEl, e2) {
		switch (e2.type) {
			case EventType.FullSnapshot: {
				this.crossOriginIframeMirror.reset(iframeEl);
				this.crossOriginIframeStyleMirror.reset(iframeEl);
				this.replaceIdOnNode(e2.data.node, iframeEl);
				const rootId = e2.data.node.id;
				this.crossOriginIframeRootIdMap.set(iframeEl, rootId);
				this.patchRootIdOnNode(e2.data.node, rootId);
				return {
					timestamp: e2.timestamp,
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.Mutation,
						adds: [{
							parentId: this.mirror.getId(iframeEl),
							nextId: null,
							node: e2.data.node
						}],
						removes: [],
						texts: [],
						attributes: [],
						isAttachIframe: true
					}
				};
			}
			case EventType.Meta:
			case EventType.Load:
			case EventType.DomContentLoaded: return false;
			case EventType.Plugin: return e2;
			case EventType.Custom:
				this.replaceIds(e2.data.payload, iframeEl, [
					"id",
					"parentId",
					"previousId",
					"nextId"
				]);
				return e2;
			case EventType.IncrementalSnapshot: switch (e2.data.source) {
				case IncrementalSource.Mutation:
					e2.data.adds.forEach((n2) => {
						this.replaceIds(n2, iframeEl, [
							"parentId",
							"nextId",
							"previousId"
						]);
						this.replaceIdOnNode(n2.node, iframeEl);
						const rootId = this.crossOriginIframeRootIdMap.get(iframeEl);
						rootId && this.patchRootIdOnNode(n2.node, rootId);
					});
					e2.data.removes.forEach((n2) => {
						this.replaceIds(n2, iframeEl, ["parentId", "id"]);
					});
					e2.data.attributes.forEach((n2) => {
						this.replaceIds(n2, iframeEl, ["id"]);
					});
					e2.data.texts.forEach((n2) => {
						this.replaceIds(n2, iframeEl, ["id"]);
					});
					return e2;
				case IncrementalSource.Drag:
				case IncrementalSource.TouchMove:
				case IncrementalSource.MouseMove:
					e2.data.positions.forEach((p) => {
						this.replaceIds(p, iframeEl, ["id"]);
					});
					return e2;
				case IncrementalSource.ViewportResize: return false;
				case IncrementalSource.MediaInteraction:
				case IncrementalSource.MouseInteraction:
				case IncrementalSource.Scroll:
				case IncrementalSource.CanvasMutation:
				case IncrementalSource.Input:
					this.replaceIds(e2.data, iframeEl, ["id"]);
					return e2;
				case IncrementalSource.StyleSheetRule:
				case IncrementalSource.StyleDeclaration:
					this.replaceIds(e2.data, iframeEl, ["id"]);
					this.replaceStyleIds(e2.data, iframeEl, ["styleId"]);
					return e2;
				case IncrementalSource.Font: return e2;
				case IncrementalSource.Selection:
					e2.data.ranges.forEach((range) => {
						this.replaceIds(range, iframeEl, ["start", "end"]);
					});
					return e2;
				case IncrementalSource.AdoptedStyleSheet:
					this.replaceIds(e2.data, iframeEl, ["id"]);
					this.replaceStyleIds(e2.data, iframeEl, ["styleIds"]);
					e2.data.styles?.forEach((style) => {
						this.replaceStyleIds(style, iframeEl, ["styleId"]);
					});
					return e2;
			}
		}
		return false;
	}
	replace(iframeMirror, obj, iframeEl, keys) {
		for (const key of keys) {
			if (!Array.isArray(obj[key]) && typeof obj[key] !== "number") continue;
			if (Array.isArray(obj[key])) obj[key] = iframeMirror.getIds(iframeEl, obj[key]);
			else obj[key] = iframeMirror.getId(iframeEl, obj[key]);
		}
		return obj;
	}
	replaceIds(obj, iframeEl, keys) {
		return this.replace(this.crossOriginIframeMirror, obj, iframeEl, keys);
	}
	replaceStyleIds(obj, iframeEl, keys) {
		return this.replace(this.crossOriginIframeStyleMirror, obj, iframeEl, keys);
	}
	replaceIdOnNode(node, iframeEl) {
		this.replaceIds(node, iframeEl, ["id", "rootId"]);
		if ("childNodes" in node) node.childNodes.forEach((child) => {
			this.replaceIdOnNode(child, iframeEl);
		});
	}
	patchRootIdOnNode(node, rootId) {
		if (node.type !== NodeType$1.Document && !node.rootId) node.rootId = rootId;
		if ("childNodes" in node) node.childNodes.forEach((child) => {
			this.patchRootIdOnNode(child, rootId);
		});
	}
};
var ShadowDomManagerNoop = class {
	init() {}
	addShadowRoot() {}
	observeAttachShadow() {}
	reset() {}
};
var ShadowDomManager = class {
	constructor(options) {
		this.shadowDoms = /* @__PURE__ */ new WeakSet();
		this.restoreHandlers = [];
		this.mutationCb = options.mutationCb;
		this.scrollCb = options.scrollCb;
		this.bypassOptions = options.bypassOptions;
		this.mirror = options.mirror;
		this.init();
	}
	init() {
		this.reset();
		this.patchAttachShadow(Element, document);
	}
	addShadowRoot(shadowRoot, doc) {
		if (!isNativeShadowDom(shadowRoot)) return;
		if (this.shadowDoms.has(shadowRoot)) return;
		this.shadowDoms.add(shadowRoot);
		this.bypassOptions.canvasManager.addShadowRoot(shadowRoot);
		const observer = initMutationObserver({
			...this.bypassOptions,
			doc,
			mutationCb: this.mutationCb,
			mirror: this.mirror,
			shadowDomManager: this
		}, shadowRoot);
		this.restoreHandlers.push(() => observer.disconnect());
		this.restoreHandlers.push(initScrollObserver({
			...this.bypassOptions,
			scrollCb: this.scrollCb,
			doc: shadowRoot,
			mirror: this.mirror
		}));
		setTimeout$2(() => {
			if (shadowRoot.adoptedStyleSheets && shadowRoot.adoptedStyleSheets.length > 0) this.bypassOptions.stylesheetManager.adoptStyleSheets(shadowRoot.adoptedStyleSheets, this.mirror.getId(shadowRoot.host));
			this.restoreHandlers.push(initAdoptedStyleSheetObserver({
				mirror: this.mirror,
				stylesheetManager: this.bypassOptions.stylesheetManager
			}, shadowRoot));
		}, 0);
	}
	/**
	* Monkey patch 'attachShadow' of an IFrameElement to observe newly added shadow doms.
	*/
	observeAttachShadow(iframeElement) {
		const iframeDoc = getIFrameContentDocument(iframeElement);
		const iframeWindow = getIFrameContentWindow(iframeElement);
		if (!iframeDoc || !iframeWindow) return;
		this.patchAttachShadow(iframeWindow.Element, iframeDoc);
	}
	/**
	* Patch 'attachShadow' to observe newly added shadow doms.
	*/
	patchAttachShadow(element, doc) {
		const manager = this;
		this.restoreHandlers.push(patch$1(element.prototype, "attachShadow", function(original) {
			return function(option) {
				const shadowRoot = original.call(this, option);
				if (this.shadowRoot && inDom(this)) manager.addShadowRoot(this.shadowRoot, doc);
				return shadowRoot;
			};
		}));
	}
	reset() {
		this.restoreHandlers.forEach((handler) => {
			try {
				handler();
			} catch (e2) {}
		});
		this.restoreHandlers = [];
		this.shadowDoms = /* @__PURE__ */ new WeakSet();
		this.bypassOptions.canvasManager.resetShadowRoots();
	}
};
var StylesheetManager = class {
	constructor(options) {
		this.trackedLinkElements = /* @__PURE__ */ new WeakSet();
		this.styleMirror = new StyleSheetMirror();
		this.mutationCb = options.mutationCb;
		this.adoptedStyleSheetCb = options.adoptedStyleSheetCb;
	}
	attachLinkElement(linkEl, childSn) {
		if ("_cssText" in childSn.attributes) this.mutationCb({
			adds: [],
			removes: [],
			texts: [],
			attributes: [{
				id: childSn.id,
				attributes: childSn.attributes
			}]
		});
		this.trackLinkElement(linkEl);
	}
	trackLinkElement(linkEl) {
		if (this.trackedLinkElements.has(linkEl)) return;
		this.trackedLinkElements.add(linkEl);
		this.trackStylesheetInLinkElement(linkEl);
	}
	adoptStyleSheets(sheets, hostId) {
		if (sheets.length === 0) return;
		const adoptedStyleSheetData = {
			id: hostId,
			styleIds: []
		};
		const styles = [];
		for (const sheet of sheets) {
			let styleId;
			if (!this.styleMirror.has(sheet)) {
				styleId = this.styleMirror.add(sheet);
				styles.push({
					styleId,
					rules: Array.from(sheet.rules || CSSRule, (r2, index) => ({
						rule: stringifyRule(r2),
						index
					}))
				});
			} else styleId = this.styleMirror.getId(sheet);
			adoptedStyleSheetData.styleIds.push(styleId);
		}
		if (styles.length > 0) adoptedStyleSheetData.styles = styles;
		this.adoptedStyleSheetCb(adoptedStyleSheetData);
	}
	reset() {
		this.styleMirror.reset();
		this.trackedLinkElements = /* @__PURE__ */ new WeakSet();
	}
	trackStylesheetInLinkElement(_linkEl) {}
};
var ProcessedNodeManager = class {
	constructor() {
		this.nodeMap = /* @__PURE__ */ new WeakMap();
		this.active = false;
	}
	inOtherBuffer(node, thisBuffer) {
		const buffers = this.nodeMap.get(node);
		return buffers && Array.from(buffers).some((buffer) => buffer !== thisBuffer);
	}
	add(node, buffer) {
		if (!this.active) {
			this.active = true;
			onRequestAnimationFrame$1(() => {
				this.nodeMap = /* @__PURE__ */ new WeakMap();
				this.active = false;
			});
		}
		this.nodeMap.set(node, (this.nodeMap.get(node) || /* @__PURE__ */ new Set()).add(buffer));
	}
	destroy() {}
};
var wrappedEmit;
var _takeFullSnapshot;
try {
	if (Array.from([1], (x) => x * 2)[0] !== 2) {
		const cleanFrame = document.createElement("iframe");
		document.body.appendChild(cleanFrame);
		Array.from = cleanFrame.contentWindow?.Array.from || Array.from;
		document.body.removeChild(cleanFrame);
	}
} catch (err) {
	console.debug("Unable to override Array.from", err);
}
var mirror = createMirror$1();
function record(options = {}) {
	const { emit, checkoutEveryNms, checkoutEveryNth, blockClass = "rr-block", blockSelector = null, unblockSelector = null, ignoreClass = "rr-ignore", ignoreSelector = null, maskAllText = false, maskTextClass = "rr-mask", unmaskTextClass = null, maskTextSelector = null, unmaskTextSelector = null, inlineStylesheet = true, maskAllInputs, maskInputOptions: _maskInputOptions, slimDOMOptions: _slimDOMOptions, maskAttributeFn, maskInputFn, maskTextFn, maxCanvasSize = null, packFn, sampling = {}, dataURLOptions = {}, mousemoveWait, recordDOM = true, recordCanvas = false, recordCrossOriginIframes = false, recordAfter = options.recordAfter === "DOMContentLoaded" ? options.recordAfter : "load", userTriggeredOnInput = false, collectFonts = false, inlineImages = false, plugins, keepIframeSrcFn = () => false, ignoreCSSAttributes = /* @__PURE__ */ new Set([]), errorHandler, onMutation, getCanvasManager } = options;
	registerErrorHandler$1(errorHandler);
	const inEmittingFrame = recordCrossOriginIframes ? window.parent === window : true;
	let passEmitsToParent = false;
	if (!inEmittingFrame) try {
		if (window.parent.document) passEmitsToParent = false;
	} catch (e2) {
		passEmitsToParent = true;
	}
	if (inEmittingFrame && !emit) throw new Error("emit function is required");
	if (!inEmittingFrame && !passEmitsToParent) return () => {};
	if (mousemoveWait !== void 0 && sampling.mousemove === void 0) sampling.mousemove = mousemoveWait;
	mirror.reset();
	const maskInputOptions = maskAllInputs === true ? {
		color: true,
		date: true,
		"datetime-local": true,
		email: true,
		month: true,
		number: true,
		range: true,
		search: true,
		tel: true,
		text: true,
		time: true,
		url: true,
		week: true,
		textarea: true,
		select: true,
		radio: true,
		checkbox: true
	} : _maskInputOptions !== void 0 ? _maskInputOptions : {};
	const slimDOMOptions = _slimDOMOptions === true || _slimDOMOptions === "all" ? {
		script: true,
		comment: true,
		headFavicon: true,
		headWhitespace: true,
		headMetaSocial: true,
		headMetaRobots: true,
		headMetaHttpEquiv: true,
		headMetaVerification: true,
		headMetaAuthorship: _slimDOMOptions === "all",
		headMetaDescKeywords: _slimDOMOptions === "all"
	} : _slimDOMOptions ? _slimDOMOptions : {};
	polyfill();
	let lastFullSnapshotEvent;
	let incrementalSnapshotCount = 0;
	const eventProcessor = (e2) => {
		for (const plugin of plugins || []) if (plugin.eventProcessor) e2 = plugin.eventProcessor(e2);
		if (packFn && !passEmitsToParent) e2 = packFn(e2);
		return e2;
	};
	wrappedEmit = (r2, isCheckout) => {
		const e2 = r2;
		e2.timestamp = nowTimestamp();
		if (mutationBuffers[0]?.isFrozen() && e2.type !== EventType.FullSnapshot && !(e2.type === EventType.IncrementalSnapshot && e2.data.source === IncrementalSource.Mutation)) mutationBuffers.forEach((buf) => buf.unfreeze());
		if (inEmittingFrame) emit?.(eventProcessor(e2), isCheckout);
		else if (passEmitsToParent) {
			const message = {
				type: "rrweb",
				event: eventProcessor(e2),
				origin: window.location.origin,
				isCheckout
			};
			window.parent.postMessage(message, "*");
		}
		if (e2.type === EventType.FullSnapshot) {
			lastFullSnapshotEvent = e2;
			incrementalSnapshotCount = 0;
		} else if (e2.type === EventType.IncrementalSnapshot) {
			if (e2.data.source === IncrementalSource.Mutation && e2.data.isAttachIframe) return;
			incrementalSnapshotCount++;
			const exceedCount = checkoutEveryNth && incrementalSnapshotCount >= checkoutEveryNth;
			const exceedTime = checkoutEveryNms && lastFullSnapshotEvent && e2.timestamp - lastFullSnapshotEvent.timestamp > checkoutEveryNms;
			if (exceedCount || exceedTime) takeFullSnapshot2(true);
		}
	};
	const wrappedMutationEmit = (m) => {
		wrappedEmit({
			type: EventType.IncrementalSnapshot,
			data: {
				source: IncrementalSource.Mutation,
				...m
			}
		});
	};
	const wrappedScrollEmit = (p) => wrappedEmit({
		type: EventType.IncrementalSnapshot,
		data: {
			source: IncrementalSource.Scroll,
			...p
		}
	});
	const wrappedCanvasMutationEmit = (p) => wrappedEmit({
		type: EventType.IncrementalSnapshot,
		data: {
			source: IncrementalSource.CanvasMutation,
			...p
		}
	});
	const wrappedAdoptedStyleSheetEmit = (a2) => wrappedEmit({
		type: EventType.IncrementalSnapshot,
		data: {
			source: IncrementalSource.AdoptedStyleSheet,
			...a2
		}
	});
	const stylesheetManager = new StylesheetManager({
		mutationCb: wrappedMutationEmit,
		adoptedStyleSheetCb: wrappedAdoptedStyleSheetEmit
	});
	const iframeManager = typeof __RRWEB_EXCLUDE_IFRAME__ === "boolean" && __RRWEB_EXCLUDE_IFRAME__ ? new IframeManagerNoop() : new IframeManager({
		mirror,
		mutationCb: wrappedMutationEmit,
		stylesheetManager,
		recordCrossOriginIframes,
		wrappedEmit
	});
	for (const plugin of plugins || []) if (plugin.getMirror) plugin.getMirror({
		nodeMirror: mirror,
		crossOriginIframeMirror: iframeManager.crossOriginIframeMirror,
		crossOriginIframeStyleMirror: iframeManager.crossOriginIframeStyleMirror
	});
	const processedNodeManager = new ProcessedNodeManager();
	const canvasManager = _getCanvasManager(getCanvasManager, {
		mirror,
		win: window,
		mutationCb: (p) => wrappedEmit({
			type: EventType.IncrementalSnapshot,
			data: {
				source: IncrementalSource.CanvasMutation,
				...p
			}
		}),
		recordCanvas,
		blockClass,
		blockSelector,
		unblockSelector,
		maxCanvasSize,
		sampling: sampling["canvas"],
		dataURLOptions,
		errorHandler
	});
	const shadowDomManager = typeof __RRWEB_EXCLUDE_SHADOW_DOM__ === "boolean" && __RRWEB_EXCLUDE_SHADOW_DOM__ ? new ShadowDomManagerNoop() : new ShadowDomManager({
		mutationCb: wrappedMutationEmit,
		scrollCb: wrappedScrollEmit,
		bypassOptions: {
			onMutation,
			blockClass,
			blockSelector,
			unblockSelector,
			maskAllText,
			maskTextClass,
			unmaskTextClass,
			maskTextSelector,
			unmaskTextSelector,
			inlineStylesheet,
			maskInputOptions,
			dataURLOptions,
			maskAttributeFn,
			maskTextFn,
			maskInputFn,
			recordCanvas,
			inlineImages,
			sampling,
			slimDOMOptions,
			iframeManager,
			stylesheetManager,
			canvasManager,
			keepIframeSrcFn,
			processedNodeManager,
			ignoreCSSAttributes
		},
		mirror
	});
	const takeFullSnapshot2 = (isCheckout = false) => {
		if (!recordDOM) return;
		wrappedEmit({
			type: EventType.Meta,
			data: {
				href: window.location.href,
				width: getWindowWidth(),
				height: getWindowHeight()
			}
		}, isCheckout);
		stylesheetManager.reset();
		shadowDomManager.init();
		mutationBuffers.forEach((buf) => buf.lock());
		const node = snapshot(document, {
			mirror,
			blockClass,
			blockSelector,
			unblockSelector,
			maskAllText,
			maskTextClass,
			unmaskTextClass,
			maskTextSelector,
			unmaskTextSelector,
			inlineStylesheet,
			maskAllInputs: maskInputOptions,
			maskAttributeFn,
			maskInputFn,
			maskTextFn,
			slimDOM: slimDOMOptions,
			dataURLOptions,
			recordCanvas,
			inlineImages,
			onSerialize: (n2) => {
				if (isSerializedIframe(n2, mirror)) iframeManager.addIframe(n2);
				if (isSerializedStylesheet(n2, mirror)) stylesheetManager.trackLinkElement(n2);
				if (hasShadowRoot(n2)) shadowDomManager.addShadowRoot(n2.shadowRoot, document);
			},
			onIframeLoad: (iframe, childSn) => {
				iframeManager.attachIframe(iframe, childSn);
				const contentWindow = getIFrameContentWindow(iframe);
				if (contentWindow) canvasManager.addWindow(contentWindow);
				shadowDomManager.observeAttachShadow(iframe);
			},
			onStylesheetLoad: (linkEl, childSn) => {
				stylesheetManager.attachLinkElement(linkEl, childSn);
			},
			onBlockedImageLoad: (_imageEl, serializedNode, { width, height }) => {
				wrappedMutationEmit({
					adds: [],
					removes: [],
					texts: [],
					attributes: [{
						id: serializedNode.id,
						attributes: { style: {
							width: `${width}px`,
							height: `${height}px`
						} }
					}]
				});
			},
			keepIframeSrcFn,
			ignoreCSSAttributes
		});
		if (!node) return console.warn("Failed to snapshot the document");
		wrappedEmit({
			type: EventType.FullSnapshot,
			data: {
				node,
				initialOffset: getWindowScroll(window)
			}
		});
		mutationBuffers.forEach((buf) => buf.unlock());
		if (document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0) stylesheetManager.adoptStyleSheets(document.adoptedStyleSheets, mirror.getId(document));
	};
	_takeFullSnapshot = takeFullSnapshot2;
	try {
		const handlers = [];
		const observe = (doc) => {
			return callbackWrapper$1(initObservers)({
				onMutation,
				mutationCb: wrappedMutationEmit,
				mousemoveCb: (positions, source) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source,
						positions
					}
				}),
				mouseInteractionCb: (d) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.MouseInteraction,
						...d
					}
				}),
				scrollCb: wrappedScrollEmit,
				viewportResizeCb: (d) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.ViewportResize,
						...d
					}
				}),
				inputCb: (v2) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.Input,
						...v2
					}
				}),
				mediaInteractionCb: (p) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.MediaInteraction,
						...p
					}
				}),
				styleSheetRuleCb: (r2) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.StyleSheetRule,
						...r2
					}
				}),
				styleDeclarationCb: (r2) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.StyleDeclaration,
						...r2
					}
				}),
				canvasMutationCb: wrappedCanvasMutationEmit,
				fontCb: (p) => wrappedEmit({
					type: EventType.IncrementalSnapshot,
					data: {
						source: IncrementalSource.Font,
						...p
					}
				}),
				selectionCb: (p) => {
					wrappedEmit({
						type: EventType.IncrementalSnapshot,
						data: {
							source: IncrementalSource.Selection,
							...p
						}
					});
				},
				customElementCb: (c2) => {
					wrappedEmit({
						type: EventType.IncrementalSnapshot,
						data: {
							source: IncrementalSource.CustomElement,
							...c2
						}
					});
				},
				blockClass,
				ignoreClass,
				ignoreSelector,
				maskAllText,
				maskTextClass,
				unmaskTextClass,
				maskTextSelector,
				unmaskTextSelector,
				maskInputOptions,
				inlineStylesheet,
				sampling,
				recordDOM,
				recordCanvas,
				inlineImages,
				userTriggeredOnInput,
				collectFonts,
				doc,
				maskAttributeFn,
				maskInputFn,
				maskTextFn,
				keepIframeSrcFn,
				blockSelector,
				unblockSelector,
				slimDOMOptions,
				dataURLOptions,
				mirror,
				iframeManager,
				stylesheetManager,
				shadowDomManager,
				processedNodeManager,
				canvasManager,
				ignoreCSSAttributes,
				plugins: plugins?.filter((p) => p.observer)?.map((p) => ({
					observer: p.observer,
					options: p.options,
					callback: (payload) => wrappedEmit({
						type: EventType.Plugin,
						data: {
							plugin: p.name,
							payload
						}
					})
				})) || []
			}, {});
		};
		iframeManager.addLoadListener((iframeEl) => {
			try {
				handlers.push(observe(iframeEl.contentDocument));
			} catch (error) {
				console.warn(error);
			}
		});
		const init = () => {
			takeFullSnapshot2();
			handlers.push(observe(document));
		};
		if (document.readyState === "interactive" || document.readyState === "complete") init();
		else {
			handlers.push(on$1("DOMContentLoaded", () => {
				wrappedEmit({
					type: EventType.DomContentLoaded,
					data: {}
				});
				if (recordAfter === "DOMContentLoaded") init();
			}));
			handlers.push(on$1("load", () => {
				wrappedEmit({
					type: EventType.Load,
					data: {}
				});
				if (recordAfter === "load") init();
			}, window));
		}
		return () => {
			handlers.forEach((h) => h());
			processedNodeManager.destroy();
			_takeFullSnapshot = void 0;
			unregisterErrorHandler();
		};
	} catch (error) {
		console.warn(error);
	}
}
function takeFullSnapshot(isCheckout) {
	if (!_takeFullSnapshot) throw new Error("please take full snapshot after start recording");
	_takeFullSnapshot(isCheckout);
}
record.mirror = mirror;
record.takeFullSnapshot = takeFullSnapshot;
function _getCanvasManager(getCanvasManagerFn, options) {
	try {
		return getCanvasManagerFn ? getCanvasManagerFn(options) : new CanvasManagerNoop();
	} catch {
		console.warn("Unable to initialize CanvasManager");
		return new CanvasManagerNoop();
	}
}
var n$2;
(function(t2) {
	t2[t2.NotStarted = 0] = "NotStarted", t2[t2.Running = 1] = "Running", t2[t2.Stopped = 2] = "Stopped";
})(n$2 || (n$2 = {}));
IncrementalSource.Mutation, IncrementalSource.StyleSheetRule, IncrementalSource.StyleDeclaration, IncrementalSource.AdoptedStyleSheet, IncrementalSource.CanvasMutation, IncrementalSource.Selection, IncrementalSource.MediaInteraction;
var DEBUG_BUILD = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
var CONSOLE_LEVELS = [
	"log",
	"warn",
	"error"
];
var PREFIX = "[Replay] ";
function _addBreadcrumb(message, level = "info") {
	addBreadcrumb({
		category: "console",
		data: { logger: "replay" },
		level,
		message: `${PREFIX}${message}`
	}, { level });
}
function makeReplayDebugLogger() {
	let _capture = false;
	let _trace = false;
	const _debug = {
		exception: () => void 0,
		infoTick: () => void 0,
		setConfig: (opts) => {
			_capture = !!opts.captureExceptions;
			_trace = !!opts.traceInternals;
		}
	};
	if (DEBUG_BUILD) {
		CONSOLE_LEVELS.forEach((name) => {
			_debug[name] = (...args) => {
				debug$1[name](PREFIX, ...args);
				if (_trace) _addBreadcrumb(args.join(""), severityLevelFromString(name));
			};
		});
		_debug.exception = (error, ...message) => {
			if (message.length && _debug.error) _debug.error(...message);
			debug$1.error(PREFIX, error);
			if (_capture) captureException(error, { mechanism: {
				handled: true,
				type: "auto.function.replay.debug"
			} });
			else if (_trace) _addBreadcrumb(error, "error");
		};
		_debug.infoTick = (...args) => {
			debug$1.log(PREFIX, ...args);
			if (_trace) setTimeout(() => _addBreadcrumb(args[0]), 0);
		};
	} else CONSOLE_LEVELS.forEach((name) => {
		_debug[name] = () => void 0;
	});
	return _debug;
}
makeReplayDebugLogger();
GLOBAL_OBJ.navigator;
//#endregion
//#region node_modules/.pnpm/@sentry+replay-canvas@10.60.0/node_modules/@sentry/replay-canvas/build/npm/esm/index.js
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var Mirror = class {
	constructor() {
		__publicField(this, "idNodeMap", /* @__PURE__ */ new Map());
		__publicField(this, "nodeMetaMap", /* @__PURE__ */ new WeakMap());
	}
	getId(n) {
		if (!n) return -1;
		return this.getMeta(n)?.id ?? -1;
	}
	getNode(id) {
		return this.idNodeMap.get(id) || null;
	}
	getIds() {
		return Array.from(this.idNodeMap.keys());
	}
	getMeta(n) {
		return this.nodeMetaMap.get(n) || null;
	}
	removeNodeFromMap(n) {
		const id = this.getId(n);
		this.idNodeMap.delete(id);
		if (n.childNodes) n.childNodes.forEach((childNode) => this.removeNodeFromMap(childNode));
	}
	has(id) {
		return this.idNodeMap.has(id);
	}
	hasNode(node) {
		return this.nodeMetaMap.has(node);
	}
	add(n, meta) {
		const id = meta.id;
		this.idNodeMap.set(id, n);
		this.nodeMetaMap.set(n, meta);
	}
	replace(id, n) {
		const oldNode = this.getNode(id);
		if (oldNode) {
			const meta = this.nodeMetaMap.get(oldNode);
			if (meta) this.nodeMetaMap.set(n, meta);
		}
		this.idNodeMap.set(id, n);
	}
	reset() {
		this.idNodeMap = /* @__PURE__ */ new Map();
		this.nodeMetaMap = /* @__PURE__ */ new WeakMap();
	}
};
function createMirror() {
	return new Mirror();
}
function distanceToMatch(node, matchPredicate, limit = Infinity, distance = 0) {
	if (!node) return -1;
	if (node.nodeType !== node.ELEMENT_NODE) return -1;
	if (distance > limit) return -1;
	if (matchPredicate(node)) return distance;
	return distanceToMatch(node.parentNode, matchPredicate, limit, distance + 1);
}
var DEPARTED_MIRROR_ACCESS_WARNING = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
var _mirror = {
	map: {},
	getId() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING);
		return -1;
	},
	getNode() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING);
		return null;
	},
	removeNodeFromMap() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING);
	},
	has() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING);
		return false;
	},
	reset() {
		console.error(DEPARTED_MIRROR_ACCESS_WARNING);
	}
};
if (typeof window !== "undefined" && window.Proxy && window.Reflect) _mirror = new Proxy(_mirror, { get(target, prop, receiver) {
	if (prop === "map") console.error(DEPARTED_MIRROR_ACCESS_WARNING);
	return Reflect.get(target, prop, receiver);
} });
function hookSetter(target, key, d, isRevoked, win = window) {
	const original = win.Object.getOwnPropertyDescriptor(target, key);
	win.Object.defineProperty(target, key, isRevoked ? d : { set(value) {
		setTimeout$1(() => {
			d.set.call(this, value);
		}, 0);
		if (original && original.set) original.set.call(this, value);
	} });
	return () => hookSetter(target, key, original || {}, true);
}
if (!/* @__PURE__ */ /[1-9][0-9]{12}/.test(Date.now().toString()));
var cachedImplementations = {};
function getImplementation(name) {
	const cached = cachedImplementations[name];
	if (cached) return cached;
	const document2 = window.document;
	let impl = window[name];
	if (document2 && typeof document2.createElement === "function") try {
		const sandbox = document2.createElement("iframe");
		sandbox.hidden = true;
		document2.head.appendChild(sandbox);
		const contentWindow = sandbox.contentWindow;
		if (contentWindow && contentWindow[name]) impl = contentWindow[name];
		document2.head.removeChild(sandbox);
	} catch (e) {}
	return cachedImplementations[name] = impl.bind(window);
}
function setTimeout$1(...rest) {
	return getImplementation("setTimeout")(...rest);
}
var CanvasContext = /* @__PURE__ */ ((CanvasContext2) => {
	CanvasContext2[CanvasContext2["2D"] = 0] = "2D";
	CanvasContext2[CanvasContext2["WebGL"] = 1] = "WebGL";
	CanvasContext2[CanvasContext2["WebGL2"] = 2] = "WebGL2";
	return CanvasContext2;
})(CanvasContext || {});
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);
for (var i$1 = 0; i$1 < chars.length; i$1++) lookup[chars.charCodeAt(i$1)] = i$1;
var encode$1 = function(arraybuffer) {
	var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";
	for (i2 = 0; i2 < len; i2 += 3) {
		base64 += chars[bytes[i2] >> 2];
		base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];
		base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];
		base64 += chars[bytes[i2 + 2] & 63];
	}
	if (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";
	else if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";
	return base64;
};
var canvasVarMap = /* @__PURE__ */ new Map();
function variableListFor(ctx, ctor) {
	let contextMap = canvasVarMap.get(ctx);
	if (!contextMap) {
		contextMap = /* @__PURE__ */ new Map();
		canvasVarMap.set(ctx, contextMap);
	}
	if (!contextMap.has(ctor)) contextMap.set(ctor, []);
	return contextMap.get(ctor);
}
var saveWebGLVar = (value, win, ctx) => {
	if (!value || !(isInstanceOfWebGLObject(value, win) || typeof value === "object")) return;
	const name = value.constructor.name;
	const list = variableListFor(ctx, name);
	let index = list.indexOf(value);
	if (index === -1) {
		index = list.length;
		list.push(value);
	}
	return index;
};
function serializeArg(value, win, ctx) {
	if (value instanceof Array) return value.map((arg) => serializeArg(arg, win, ctx));
	else if (value === null) return value;
	else if (value instanceof Float32Array || value instanceof Float64Array || value instanceof Int32Array || value instanceof Uint32Array || value instanceof Uint8Array || value instanceof Uint16Array || value instanceof Int16Array || value instanceof Int8Array || value instanceof Uint8ClampedArray) return {
		rr_type: value.constructor.name,
		args: [Object.values(value)]
	};
	else if (value instanceof ArrayBuffer) return {
		rr_type: value.constructor.name,
		base64: encode$1(value)
	};
	else if (value instanceof DataView) return {
		rr_type: value.constructor.name,
		args: [
			serializeArg(value.buffer, win, ctx),
			value.byteOffset,
			value.byteLength
		]
	};
	else if (value instanceof HTMLImageElement) {
		const name = value.constructor.name;
		const { src } = value;
		return {
			rr_type: name,
			src
		};
	} else if (value instanceof HTMLCanvasElement) return {
		rr_type: "HTMLImageElement",
		src: value.toDataURL()
	};
	else if (value instanceof ImageData) return {
		rr_type: value.constructor.name,
		args: [
			serializeArg(value.data, win, ctx),
			value.width,
			value.height
		]
	};
	else if (isInstanceOfWebGLObject(value, win) || typeof value === "object") return {
		rr_type: value.constructor.name,
		index: saveWebGLVar(value, win, ctx)
	};
	return value;
}
var isInstanceOfWebGLObject = (value, win) => {
	const supportedWebGLConstructorNames = [
		"WebGLActiveInfo",
		"WebGLBuffer",
		"WebGLFramebuffer",
		"WebGLProgram",
		"WebGLRenderbuffer",
		"WebGLShader",
		"WebGLShaderPrecisionFormat",
		"WebGLTexture",
		"WebGLUniformLocation",
		"WebGLVertexArrayObject",
		"WebGLVertexArrayObjectOES"
	].filter((name) => typeof win[name] === "function");
	return Boolean(supportedWebGLConstructorNames.find((name) => value instanceof win[name]));
};
try {
	if (Array.from([1], (x) => x * 2)[0] !== 2) {
		const cleanFrame = document.createElement("iframe");
		document.body.appendChild(cleanFrame);
		Array.from = cleanFrame.contentWindow?.Array.from || Array.from;
		document.body.removeChild(cleanFrame);
	}
} catch (err) {
	console.debug("Unable to override Array.from", err);
}
createMirror();
var n$1;
(function(t2) {
	t2[t2.NotStarted = 0] = "NotStarted", t2[t2.Running = 1] = "Running", t2[t2.Stopped = 2] = "Stopped";
})(n$1 || (n$1 = {}));
//#endregion
//#region node_modules/.pnpm/@sentry+browser@10.60.0/node_modules/@sentry/browser/build/npm/esm/dev/tracing/request.js
var defaultRequestInstrumentationOptions = {
	traceFetch: true,
	traceXHR: true,
	enableHTTPTimings: true,
	trackFetchStreamPerformance: false
};
({ ...TRACING_DEFAULTS }), { ...defaultRequestInstrumentationOptions };
function startBrowserTracingNavigationSpan(client, spanOptions, options) {
	const { url, isRedirect: isRedirect2 } = options || {};
	client.emit("beforeStartNavigationSpan", spanOptions, { isRedirect: isRedirect2 });
	client.emit("startNavigationSpan", spanOptions, { isRedirect: isRedirect2 });
	const scope = getCurrentScope();
	scope.setTransactionName(spanOptions.name);
	if (url && !isRedirect2) scope.setSDKProcessingMetadata({ normalizedRequest: {
		...getHttpRequestData(),
		url
	} });
	return getActiveIdleSpan(client);
}
var ACTIVE_IDLE_SPAN_PROPERTY = "_sentry_idleSpan";
function getActiveIdleSpan(client) {
	return client[ACTIVE_IDLE_SPAN_PROPERTY];
}
//#endregion
//#region node_modules/.pnpm/@sentry+angular@10.60.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_ce96b8843836b92738490fbcef56f13e/node_modules/@sentry/angular/fesm2020/sentry-angular.mjs
/** Flag that is true for debug builds, false otherwise. */
var IS_DEBUG_BUILD = typeof __SENTRY_DEBUG__ === "undefined" ? true : __SENTRY_DEBUG__;
/**
* Get the default integrations for the Angular SDK.
*/
function getDefaultIntegrations(_options = {}) {
	return [
		inboundFiltersIntegration(),
		functionToStringIntegration(),
		conversationIdIntegration(),
		breadcrumbsIntegration(),
		globalHandlersIntegration(),
		linkedErrorsIntegration(),
		dedupeIntegration(),
		httpContextIntegration(),
		cultureContextIntegration(),
		browserSessionIntegration()
	];
}
/**
* Inits the Angular SDK
*/
function init(options) {
	const opts = {
		defaultIntegrations: getDefaultIntegrations(),
		...options
	};
	applySdkMetadata(opts, "angular");
	checkAndSetAngularVersion();
	return init$1(opts);
}
function checkAndSetAngularVersion() {
	const ANGULAR_MINIMUM_VERSION = 14;
	const angularVersion = VERSION?.major && parseInt(VERSION.major, 10);
	if (angularVersion) {
		if (angularVersion < ANGULAR_MINIMUM_VERSION) IS_DEBUG_BUILD && debug$1.warn(`This Sentry SDK does not officially support Angular ${angularVersion}.`, `This SDK only supports Angular ${ANGULAR_MINIMUM_VERSION} and above.`, "If you're using lower Angular versions, check the Angular Version Compatibility table in our docs: https://docs.sentry.io/platforms/javascript/guides/angular/#angular-version-compatibility.", "Otherwise, please consider upgrading your Angular version.");
		setContext("angular", { version: angularVersion });
	}
}
var isNgZoneEnabled = typeof Zone !== "undefined" && Zone.root?.run;
/**
* The function that does the same job as `NgZone.runOutsideAngular`.
*
* ⚠️ Note: All of the Sentry functionality called from inside the Angular
* execution context must be wrapped in this function. Angular's rendering
* relies on asynchronous tasks being scheduled within its execution context.
* Since Sentry schedules tasks that do not interact with Angular's rendering,
* it may prevent Angular from functioning reliably. Consequently, it may disrupt
* processes such as server-side rendering or client-side hydration.
*/
function runOutsideAngular(callback) {
	return isNgZoneEnabled ? Zone.root.run(callback) : callback();
}
function tryToUnwrapZonejsError(error) {
	return error?.ngOriginalError ? error.ngOriginalError : error;
}
function extractHttpModuleError(error) {
	if (isErrorOrErrorLikeObject(error.error)) return error.error;
	if (typeof ErrorEvent !== "undefined" && error.error instanceof ErrorEvent && error.error.message) return error.error.message;
	if (typeof error.error === "string") return `Server returned code ${error.status} with body "${error.error}"`;
	return error.message;
}
function isErrorOrErrorLikeObject(value) {
	if (value instanceof Error) return true;
	if (value === null || typeof value !== "object") return false;
	const candidate = value;
	return isString(candidate.name) && isString(candidate.message) && (void 0 === candidate.stack || isString(candidate.stack));
}
/**
* Implementation of Angular's ErrorHandler provider that can be used as a drop-in replacement for the stock one.
*/
var SentryErrorHandler = class {
	constructor(options) {
		this._options = {
			logErrors: true,
			...options
		};
	}
	/**
	* Method executed when the injector is destroyed.
	*/
	ngOnDestroy() {
		if (this._removeAfterSendEventListener) this._removeAfterSendEventListener();
	}
	/**
	* Method called for every value captured through the ErrorHandler
	*/
	handleError(error) {
		const extractedError = this._extractError(error) || "Handled unknown error";
		const eventId = runOutsideAngular(() => captureException(extractedError, { mechanism: {
			type: "auto.function.angular.error_handler",
			handled: false
		} }));
		if (this._options.logErrors) consoleSandbox(() => console.error(extractedError));
		if (this._options.showDialog) {
			const client = getClient();
			if (client && !this._removeAfterSendEventListener) this._removeAfterSendEventListener = client.on("afterSendEvent", (event) => {
				if (!event.type && event.event_id) runOutsideAngular(() => {
					showReportDialog({
						...this._options.dialogOptions,
						eventId: event.event_id
					});
				});
			});
			else if (!client) runOutsideAngular(() => {
				showReportDialog({
					...this._options.dialogOptions,
					eventId
				});
			});
		}
	}
	/**
	* Used to pull a desired value that will be used to capture an event out of the raw value captured by ErrorHandler.
	*/
	_extractError(error) {
		if (this._options.extractor) {
			const defaultExtractor = this._defaultExtractor.bind(this);
			return this._options.extractor(error, defaultExtractor);
		}
		return this._defaultExtractor(error);
	}
	/**
	* Default implementation of error extraction that handles default error wrapping, HTTP responses, ErrorEvent and few other known cases.
	*/
	_defaultExtractor(errorCandidate) {
		const error = tryToUnwrapZonejsError(errorCandidate);
		if (error instanceof HttpErrorResponse) return extractHttpModuleError(error);
		if (typeof error === "string" || isErrorOrErrorLikeObject(error)) return error;
		return null;
	}
};
SentryErrorHandler.ɵfac = function SentryErrorHandler_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || SentryErrorHandler)(ɵɵinject("errorHandlerOptions"));
};
SentryErrorHandler.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
	token: SentryErrorHandler,
	factory: SentryErrorHandler.ɵfac,
	providedIn: "root"
});
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SentryErrorHandler, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [{
			type: void 0,
			decorators: [{
				type: Inject,
				args: ["errorHandlerOptions"]
			}]
		}];
	}, null);
})();
/**
* Factory function that creates an instance of a preconfigured ErrorHandler provider.
*/
function createErrorHandler(config) {
	return new SentryErrorHandler(config);
}
var ANGULAR_ROUTING_OP = "ui.angular.routing";
var ANGULAR_INIT_OP = "ui.angular.init";
var instrumentationInitialized;
/**
* This function is extracted to make unit testing easier.
*/
function _updateSpanAttributesForParametrizedUrl(route, span) {
	const attributes = span && spanToJSON(span).data || {};
	if (span && attributes["sentry.source"] === "url") {
		span.updateName(route);
		span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, "route");
		span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, `auto.${spanToJSON(span).op}.angular`);
	}
}
/**
* Angular's Service responsible for hooking into Angular Router and tracking current navigation process.
* Creates a new transaction for every route change and measures a duration of routing process.
*/
var TraceService = class {
	constructor(_router) {
		this._router = _router;
		this.navStart$ = this._router.events.pipe(filter((event) => event instanceof NavigationStart), tap((navigationEvent) => {
			if (!instrumentationInitialized) {
				IS_DEBUG_BUILD && debug$1.error("Angular integration has tracing enabled, but Tracing integration is not configured");
				return;
			}
			if (this._routingSpan) {
				this._routingSpan.end();
				this._routingSpan = null;
			}
			const client = getClient();
			const strippedUrl = stripUrlQueryAndFragment(navigationEvent.url);
			if (client) {
				if (!this._isPageloadOngoing()) runOutsideAngular(() => {
					startBrowserTracingNavigationSpan(client, {
						name: strippedUrl,
						attributes: {
							[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.navigation.angular",
							[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: "url"
						}
					});
				});
				else this._pageloadOngoing = false;
				this._routingSpan = runOutsideAngular(() => startInactiveSpan({
					name: `${navigationEvent.url}`,
					op: ANGULAR_ROUTING_OP,
					attributes: {
						["sentry.origin"]: "auto.ui.angular",
						["sentry.source"]: "url",
						url: strippedUrl,
						...navigationEvent.navigationTrigger && { navigationTrigger: navigationEvent.navigationTrigger }
					}
				})) || null;
				return;
			}
		}));
		this.resEnd$ = this._router.events.pipe(filter((event) => event instanceof ResolveEnd), tap((event) => {
			const route = getParameterizedRouteFromSnapshot(event.state.root);
			if (route) getCurrentScope().setTransactionName(route);
			const activeSpan = getActiveSpan();
			_updateSpanAttributesForParametrizedUrl(route, activeSpan && getRootSpan(activeSpan));
		}));
		this.navEnd$ = this._router.events.pipe(filter((event) => event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError), tap(() => {
			if (this._routingSpan) {
				runOutsideAngular(() => {
					this._routingSpan.end();
				});
				this._routingSpan = null;
			}
		}));
		this._routingSpan = null;
		this._pageloadOngoing = true;
		this._subscription = new Subscription();
		this._subscription.add(this.navStart$.subscribe());
		this._subscription.add(this.resEnd$.subscribe());
		this._subscription.add(this.navEnd$.subscribe());
	}
	/**
	* This is used to prevent memory leaks when the root view is created and destroyed multiple times,
	* since `subscribe` callbacks capture `this` and prevent many resources from being GC'd.
	*/
	ngOnDestroy() {
		this._subscription.unsubscribe();
	}
	/**
	* We only _avoid_ creating a navigation root span in one case:
	*
	* There is an ongoing pageload span AND the router didn't yet emit the first navigation start event
	*
	* The first navigation start event will create the child routing span
	* and update the pageload root span name on ResolveEnd.
	*
	* There's an edge case we need to avoid here: If the router fires the first navigation start event
	* _after_ the pageload root span finished. This is why we check for the pageload root span.
	* Possible real-world scenario: Angular application and/or router is bootstrapped after the pageload
	* idle root span finished
	*
	* The overall rationale is:
	* - if we already avoided creating a navigation root span once, we don't avoid it again
	*   (i.e. set `_pageloadOngoing` to `false`)
	* - if `_pageloadOngoing` is already `false`, create a navigation root span
	* - if there's no active/pageload root span, create a navigation root span
	* - only if there's an ongoing pageload root span AND `_pageloadOngoing` is still `true,
	*   don't create a navigation root span
	*/
	_isPageloadOngoing() {
		if (!this._pageloadOngoing) return false;
		const activeSpan = getActiveSpan();
		if (!activeSpan) {
			this._pageloadOngoing = false;
			return false;
		}
		const rootSpan = getRootSpan(activeSpan);
		this._pageloadOngoing = spanToJSON(rootSpan).op === "pageload";
		return this._pageloadOngoing;
	}
};
TraceService.ɵfac = function TraceService_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || TraceService)(ɵɵinject(Router));
};
TraceService.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
	token: TraceService,
	factory: TraceService.ɵfac,
	providedIn: "root"
});
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TraceService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], function() {
		return [{ type: Router }];
	}, null);
})();
/**
* Captures the initialization lifecycle of the component this directive is applied to.
* Specifically, this directive measures the time between `ngOnInit` and `ngAfterViewInit`
* of the component.
*
* Falls back to the component's selector if no name is provided.
*
* @example
* ```html
* <app-my-component trace="myComponent"></app-my-component>
* ```
*/
var TraceDirective = class {
	constructor(_host) {
		this._host = _host;
	}
	/**
	* Implementation of OnInit lifecycle method
	* @inheritdoc
	*/
	ngOnInit() {
		if (!this.componentName) this.componentName = this._host.nativeElement.tagName.toLowerCase();
		if (getActiveSpan()) this._tracingSpan = runOutsideAngular(() => startInactiveSpan({
			name: `<${this.componentName}>`,
			op: ANGULAR_INIT_OP,
			attributes: { [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ui.angular.trace_directive" }
		}));
	}
	/**
	* Implementation of AfterViewInit lifecycle method
	* @inheritdoc
	*/
	ngAfterViewInit() {
		const span = this._tracingSpan;
		if (span) runOutsideAngular(() => span.end());
	}
};
TraceDirective.ɵfac = function TraceDirective_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || TraceDirective)(ɵɵdirectiveInject(ElementRef));
};
TraceDirective.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
	type: TraceDirective,
	selectors: [[
		"",
		"trace",
		""
	]],
	inputs: { componentName: [
		0,
		"trace",
		"componentName"
	] },
	standalone: false
});
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TraceDirective, [{
		type: Directive,
		args: [{ selector: "[trace]" }]
	}], function() {
		return [{ type: ElementRef }];
	}, { componentName: [{
		type: Input,
		args: ["trace"]
	}] });
})();
/**
* A module serves as a single compilation unit for the `TraceDirective` and can be re-used by any other module.
*/
var TraceModule = class {};
TraceModule.ɵfac = function TraceModule_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || TraceModule)();
};
TraceModule.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
	type: TraceModule,
	declarations: [TraceDirective],
	exports: [TraceDirective]
});
TraceModule.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({});
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TraceModule, [{
		type: NgModule,
		args: [{
			declarations: [TraceDirective],
			exports: [TraceDirective]
		}]
	}], null, null);
})();
/**
* Takes the parameterized route from a given ActivatedRouteSnapshot and concatenates the snapshot's
* child route with its parent to produce the complete parameterized URL of the activated route.
* This happens recursively until the last child (i.e. the end of the URL) is reached.
*
* @param route the ActivatedRouteSnapshot of which its path and its child's path is concatenated
*
* @returns the concatenated parameterized route string
*/
function getParameterizedRouteFromSnapshot(route) {
	const parts = [];
	let currentRoute = route?.firstChild;
	while (currentRoute) {
		const path = currentRoute?.routeConfig && currentRoute.routeConfig.path;
		if (path === null || path === void 0) break;
		parts.push(path);
		currentRoute = currentRoute.firstChild;
	}
	const fullPath = parts.filter((part) => part).join("/");
	return fullPath ? `/${fullPath}/` : "/";
}
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/chunk-load-error.handler.js
/**
* Delegating {@link ErrorHandler} that reloads the app once when a lazy-loaded
* chunk fails to load, and forwards every other error to an inner handler.
*
* After a deploy, the hash-named lazy chunks are replaced on the server. A tab
* that was already open is still running an older `main.js` that references the
* previous chunk hashes, so navigating to a lazy route fetches a chunk URL that
* now 404s. Firebase Hosting's SPA rewrite then returns `index.html` for the
* missing `.js`, and the browser throws a `ChunkLoadError` /
* "'text/html' is not a valid JavaScript MIME type". A single full reload pulls
* the current `index.html` + matching chunks and transparently recovers.
*
* Non-chunk errors are delegated unchanged, so existing error reporting (e.g.
* the Sentry handler) keeps working. A short time-based guard (in
* `sessionStorage`) prevents a reload loop when a chunk is genuinely broken.
*
* Alternative considered: an Angular service worker (ngsw) + `SwUpdate` would
* largely *prevent* this by caching a consistent version set and prompting on a
* new deploy. We deliberately do NOT add a service worker just for this — the
* apps currently ship without one, and a SW brings its own caching/staleness
* complexity. If a PWA service worker is adopted later (for offline/installable
* support), this handler can stay as a cheap backstop.
*/
var ChunkLoadErrorHandler = class ChunkLoadErrorHandler {
	static {
		this.reloadKey = "sneat:chunk-reload-at";
	}
	static {
		this.reloadGuardMs = 1e4;
	}
	constructor(delegate) {
		this.delegate = delegate;
	}
	handleError(error) {
		if (ChunkLoadErrorHandler.isChunkLoadError(error) && this.reloadOnceWithinGuard()) return;
		this.delegate.handleError(error);
	}
	/** Reloads at most once per guard window; returns true if a reload was triggered. */
	reloadOnceWithinGuard() {
		let lastReloadAt = 0;
		try {
			lastReloadAt = Number(sessionStorage.getItem(ChunkLoadErrorHandler.reloadKey) ?? 0);
		} catch {}
		if (Date.now() - lastReloadAt <= ChunkLoadErrorHandler.reloadGuardMs) return false;
		try {
			sessionStorage.setItem(ChunkLoadErrorHandler.reloadKey, String(Date.now()));
		} catch {}
		location.reload();
		return true;
	}
	static isChunkLoadError(error) {
		const err = error;
		const name = err?.name ?? "";
		const message = err?.message ?? String(error);
		return name === "ChunkLoadError" || /Failed to fetch dynamically imported module/i.test(message) || /error loading dynamically imported module/i.test(message) || /Loading chunk [\w-]+ failed/i.test(message) || /Importing a module script failed/i.test(message) || /is not a valid JavaScript MIME type/i.test(message);
	}
};
/**
* Provides a baseline {@link ChunkLoadErrorHandler} wrapping Angular's default
* `ErrorHandler`. Apps get this via `getStandardSneatProviders`. When Sentry is
* configured its own (also chunk-aware) handler is provided later and wins; this
* baseline covers apps without Sentry.
*/
function provideChunkLoadErrorRecovery() {
	return {
		provide: ErrorHandler,
		useFactory: () => new ChunkLoadErrorHandler(new ErrorHandler())
	};
}
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/sentry-setup.js
var provideSentryAppInitializer = (options) => {
	initSentry(options);
	return [...sentryAppInitializerProviders, provideAppInitializer(() => {
		inject(TraceService);
	})];
};
function initSentry(options) {
	init(options);
}
var sentryAppInitializerProviders = [{
	provide: TraceService,
	deps: [Router]
}, {
	provide: ErrorHandler,
	useValue: new ChunkLoadErrorHandler(createErrorHandler({ showDialog: true }))
}];
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/error-logger.service.js
var defaultErrorToastDuration = 7e3;
var ErrorLoggerService = class ErrorLoggerService {
	constructor(toastController) {
		this.toastController = toastController;
		this.logErrorHandler = (message, options) => (e) => this.logError(e, message, options);
		this.logError = (e, message, options) => {
			console.error(`ErrorLoggerService.logError: ${message || "Error"}:`, e, "; Logging options:", options);
			if (e === true || e === false) try {
				throw new Error(`got boolean value as an error: ${e}: ${message}`);
			} catch (ex) {
				console.error("Argument exception at logError():", ex, options);
				return;
			}
			if (options?.report === void 0 || options.report) {
				if (window.location.hostname !== "localhost") try {
					const eventId = message ? captureException(message, { originalException: e }) : captureException(e);
					if (options?.feedback === void 0 || options.feedback) showReportDialog({ eventId });
				} catch (ex) {
					console.error("Sentry failed to capture or show  error report dialog", ex);
				}
			}
			if (options?.show || options?.show === void 0) this.showError(e, options?.showDuration);
		};
	}
	showError(e, duration) {
		let clientMessage;
		if (e.message) clientMessage = clientMessage && `${clientMessage}: ${e.message}` || e.message;
		else if (!clientMessage) clientMessage = e.toString();
		if (!clientMessage) throw new Error("showError() have not received a message to display");
		if (duration && duration < 0) throw new Error("showError received negative duration");
		let message = clientMessage;
		let serverMessage;
		if (e instanceof HttpErrorResponse) {
			serverMessage = e.error?.error?.message;
			if (serverMessage) message += `.\n\nServer returned error message: ${serverMessage}`;
		}
		if (!this.toastController) {
			console.warn("ToastController not available, cannot show error toast");
			return;
		}
		this.toastController.create({
			message,
			duration: duration || defaultErrorToastDuration,
			keyboardClose: true,
			buttons: [{
				icon: "close",
				side: "end",
				handler: () => this.toastController.dismiss().catch((e) => this.logError(e, "Failed to dismiss error dialog", { show: false }))
			}],
			color: "danger",
			header: "Something went wrong",
			position: "top"
		}).then((toast) => toast.present().catch(this.logErrorHandler("Failed to present toast with error message:", { show: false }))).catch(this.logErrorHandler("Failed to create a toast with error message:", { show: false }));
	}
	static {
		this.ɵfac = function ErrorLoggerService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || ErrorLoggerService)(ɵɵinject(ToastController, 8));
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: ErrorLoggerService,
			factory: ErrorLoggerService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErrorLoggerService, [{ type: Injectable }], () => [{
		type: ToastController,
		decorators: [{ type: Optional }]
	}], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/sneat-logging.module.js
function provideErrorLogger() {
	return {
		provide: ErrorLogger,
		useClass: ErrorLoggerService
	};
}
var SneatLoggingModule = class SneatLoggingModule {
	static {
		this.ɵfac = function SneatLoggingModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatLoggingModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({ type: SneatLoggingModule });
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ providers: [provideErrorLogger()] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatLoggingModule, [{
		type: NgModule,
		args: [{
			imports: [],
			providers: [provideErrorLogger()]
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@firebase+installations@0.6.18_@firebase+app@0.13.2/node_modules/@firebase/installations/dist/esm/index.esm2017.js
var name$1 = "@firebase/installations";
var version$1 = "0.6.18";
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var PENDING_TIMEOUT_MS = 1e4;
var PACKAGE_VERSION = `w:${version$1}`;
var INTERNAL_AUTH_VERSION = "FIS_v2";
var INSTALLATIONS_API_URL = "https://firebaseinstallations.googleapis.com/v1";
var TOKEN_EXPIRATION_BUFFER = 3600 * 1e3;
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ERROR_FACTORY$1 = new ErrorFactory("installations", "Installations", {
	["missing-app-config-values"]: "Missing App configuration value: \"{$valueName}\"",
	["not-registered"]: "Firebase Installation is not registered.",
	["installation-not-found"]: "Firebase Installation not found.",
	["request-failed"]: "{$requestName} request failed with error \"{$serverCode} {$serverStatus}: {$serverMessage}\"",
	["app-offline"]: "Could not process request. Application offline.",
	["delete-pending-registration"]: "Can't delete installation while there is a pending registration request."
});
/** Returns true if error is a FirebaseError that is based on an error from the server. */
function isServerError(error) {
	return error instanceof FirebaseError && error.code.includes("request-failed");
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function getInstallationsEndpoint({ projectId }) {
	return `${INSTALLATIONS_API_URL}/projects/${projectId}/installations`;
}
function extractAuthTokenInfoFromResponse(response) {
	return {
		token: response.token,
		requestStatus: 2,
		expiresIn: getExpiresInFromResponseExpiresIn(response.expiresIn),
		creationTime: Date.now()
	};
}
async function getErrorFromResponse(requestName, response) {
	const errorData = (await response.json()).error;
	return ERROR_FACTORY$1.create("request-failed", {
		requestName,
		serverCode: errorData.code,
		serverMessage: errorData.message,
		serverStatus: errorData.status
	});
}
function getHeaders$1({ apiKey }) {
	return new Headers({
		"Content-Type": "application/json",
		Accept: "application/json",
		"x-goog-api-key": apiKey
	});
}
function getHeadersWithAuth(appConfig, { refreshToken }) {
	const headers = getHeaders$1(appConfig);
	headers.append("Authorization", getAuthorizationHeader(refreshToken));
	return headers;
}
/**
* Calls the passed in fetch wrapper and returns the response.
* If the returned response has a status of 5xx, re-runs the function once and
* returns the response.
*/
async function retryIfServerError(fn) {
	const result = await fn();
	if (result.status >= 500 && result.status < 600) return fn();
	return result;
}
function getExpiresInFromResponseExpiresIn(responseExpiresIn) {
	return Number(responseExpiresIn.replace("s", "000"));
}
function getAuthorizationHeader(refreshToken) {
	return `${INTERNAL_AUTH_VERSION} ${refreshToken}`;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function createInstallationRequest({ appConfig, heartbeatServiceProvider }, { fid }) {
	const endpoint = getInstallationsEndpoint(appConfig);
	const headers = getHeaders$1(appConfig);
	const heartbeatService = heartbeatServiceProvider.getImmediate({ optional: true });
	if (heartbeatService) {
		const heartbeatsHeader = await heartbeatService.getHeartbeatsHeader();
		if (heartbeatsHeader) headers.append("x-firebase-client", heartbeatsHeader);
	}
	const body = {
		fid,
		authVersion: INTERNAL_AUTH_VERSION,
		appId: appConfig.appId,
		sdkVersion: PACKAGE_VERSION
	};
	const request = {
		method: "POST",
		headers,
		body: JSON.stringify(body)
	};
	const response = await retryIfServerError(() => fetch(endpoint, request));
	if (response.ok) {
		const responseValue = await response.json();
		return {
			fid: responseValue.fid || fid,
			registrationStatus: 2,
			refreshToken: responseValue.refreshToken,
			authToken: extractAuthTokenInfoFromResponse(responseValue.authToken)
		};
	} else throw await getErrorFromResponse("Create Installation", response);
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/** Returns a promise that resolves after given time passes. */
function sleep(ms) {
	return new Promise((resolve) => {
		setTimeout(resolve, ms);
	});
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function bufferToBase64UrlSafe(array) {
	return btoa(String.fromCharCode(...array)).replace(/\+/g, "-").replace(/\//g, "_");
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var VALID_FID_PATTERN = /^[cdef][\w-]{21}$/;
var INVALID_FID = "";
/**
* Generates a new FID using random values from Web Crypto API.
* Returns an empty string if FID generation fails for any reason.
*/
function generateFid() {
	try {
		const fidByteArray = /* @__PURE__ */ new Uint8Array(17);
		(self.crypto || self.msCrypto).getRandomValues(fidByteArray);
		fidByteArray[0] = 112 + fidByteArray[0] % 16;
		const fid = encode(fidByteArray);
		return VALID_FID_PATTERN.test(fid) ? fid : INVALID_FID;
	} catch (_a) {
		return INVALID_FID;
	}
}
/** Converts a FID Uint8Array to a base64 string representation. */
function encode(fidByteArray) {
	return bufferToBase64UrlSafe(fidByteArray).substr(0, 22);
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/** Returns a string key that can be used to identify the app. */
function getKey(appConfig) {
	return `${appConfig.appName}!${appConfig.appId}`;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var fidChangeCallbacks = /* @__PURE__ */ new Map();
/**
* Calls the onIdChange callbacks with the new FID value, and broadcasts the
* change to other tabs.
*/
function fidChanged(appConfig, fid) {
	const key = getKey(appConfig);
	callFidChangeCallbacks(key, fid);
	broadcastFidChange(key, fid);
}
function callFidChangeCallbacks(key, fid) {
	const callbacks = fidChangeCallbacks.get(key);
	if (!callbacks) return;
	for (const callback of callbacks) callback(fid);
}
function broadcastFidChange(key, fid) {
	const channel = getBroadcastChannel();
	if (channel) channel.postMessage({
		key,
		fid
	});
	closeBroadcastChannel();
}
var broadcastChannel = null;
/** Opens and returns a BroadcastChannel if it is supported by the browser. */
function getBroadcastChannel() {
	if (!broadcastChannel && "BroadcastChannel" in self) {
		broadcastChannel = new BroadcastChannel("[Firebase] FID Change");
		broadcastChannel.onmessage = (e) => {
			callFidChangeCallbacks(e.data.key, e.data.fid);
		};
	}
	return broadcastChannel;
}
function closeBroadcastChannel() {
	if (fidChangeCallbacks.size === 0 && broadcastChannel) {
		broadcastChannel.close();
		broadcastChannel = null;
	}
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var DATABASE_NAME = "firebase-installations-database";
var DATABASE_VERSION = 1;
var OBJECT_STORE_NAME = "firebase-installations-store";
var dbPromise = null;
function getDbPromise() {
	if (!dbPromise) dbPromise = openDB(DATABASE_NAME, DATABASE_VERSION, { upgrade: (db, oldVersion) => {
		switch (oldVersion) {
			case 0: db.createObjectStore(OBJECT_STORE_NAME);
		}
	} });
	return dbPromise;
}
/** Assigns or overwrites the record for the given key with the given value. */
async function set(appConfig, value) {
	const key = getKey(appConfig);
	const tx = (await getDbPromise()).transaction(OBJECT_STORE_NAME, "readwrite");
	const objectStore = tx.objectStore(OBJECT_STORE_NAME);
	const oldValue = await objectStore.get(key);
	await objectStore.put(value, key);
	await tx.done;
	if (!oldValue || oldValue.fid !== value.fid) fidChanged(appConfig, value.fid);
	return value;
}
/** Removes record(s) from the objectStore that match the given key. */
async function remove(appConfig) {
	const key = getKey(appConfig);
	const tx = (await getDbPromise()).transaction(OBJECT_STORE_NAME, "readwrite");
	await tx.objectStore(OBJECT_STORE_NAME).delete(key);
	await tx.done;
}
/**
* Atomically updates a record with the result of updateFn, which gets
* called with the current value. If newValue is undefined, the record is
* deleted instead.
* @return Updated value
*/
async function update(appConfig, updateFn) {
	const key = getKey(appConfig);
	const tx = (await getDbPromise()).transaction(OBJECT_STORE_NAME, "readwrite");
	const store = tx.objectStore(OBJECT_STORE_NAME);
	const oldValue = await store.get(key);
	const newValue = updateFn(oldValue);
	if (newValue === void 0) await store.delete(key);
	else await store.put(newValue, key);
	await tx.done;
	if (newValue && (!oldValue || oldValue.fid !== newValue.fid)) fidChanged(appConfig, newValue.fid);
	return newValue;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Updates and returns the InstallationEntry from the database.
* Also triggers a registration request if it is necessary and possible.
*/
async function getInstallationEntry(installations) {
	let registrationPromise;
	const installationEntry = await update(installations.appConfig, (oldEntry) => {
		const entryWithPromise = triggerRegistrationIfNecessary(installations, updateOrCreateInstallationEntry(oldEntry));
		registrationPromise = entryWithPromise.registrationPromise;
		return entryWithPromise.installationEntry;
	});
	if (installationEntry.fid === INVALID_FID) return { installationEntry: await registrationPromise };
	return {
		installationEntry,
		registrationPromise
	};
}
/**
* Creates a new Installation Entry if one does not exist.
* Also clears timed out pending requests.
*/
function updateOrCreateInstallationEntry(oldEntry) {
	return clearTimedOutRequest(oldEntry || {
		fid: generateFid(),
		registrationStatus: 0
	});
}
/**
* If the Firebase Installation is not registered yet, this will trigger the
* registration and return an InProgressInstallationEntry.
*
* If registrationPromise does not exist, the installationEntry is guaranteed
* to be registered.
*/
function triggerRegistrationIfNecessary(installations, installationEntry) {
	if (installationEntry.registrationStatus === 0) {
		if (!navigator.onLine) return {
			installationEntry,
			registrationPromise: Promise.reject(ERROR_FACTORY$1.create("app-offline"))
		};
		const inProgressEntry = {
			fid: installationEntry.fid,
			registrationStatus: 1,
			registrationTime: Date.now()
		};
		return {
			installationEntry: inProgressEntry,
			registrationPromise: registerInstallation(installations, inProgressEntry)
		};
	} else if (installationEntry.registrationStatus === 1) return {
		installationEntry,
		registrationPromise: waitUntilFidRegistration(installations)
	};
	else return { installationEntry };
}
/** This will be executed only once for each new Firebase Installation. */
async function registerInstallation(installations, installationEntry) {
	try {
		const registeredInstallationEntry = await createInstallationRequest(installations, installationEntry);
		return set(installations.appConfig, registeredInstallationEntry);
	} catch (e) {
		if (isServerError(e) && e.customData.serverCode === 409) await remove(installations.appConfig);
		else await set(installations.appConfig, {
			fid: installationEntry.fid,
			registrationStatus: 0
		});
		throw e;
	}
}
/** Call if FID registration is pending in another request. */
async function waitUntilFidRegistration(installations) {
	let entry = await updateInstallationRequest(installations.appConfig);
	while (entry.registrationStatus === 1) {
		await sleep(100);
		entry = await updateInstallationRequest(installations.appConfig);
	}
	if (entry.registrationStatus === 0) {
		const { installationEntry, registrationPromise } = await getInstallationEntry(installations);
		if (registrationPromise) return registrationPromise;
		else return installationEntry;
	}
	return entry;
}
/**
* Called only if there is a CreateInstallation request in progress.
*
* Updates the InstallationEntry in the DB based on the status of the
* CreateInstallation request.
*
* Returns the updated InstallationEntry.
*/
function updateInstallationRequest(appConfig) {
	return update(appConfig, (oldEntry) => {
		if (!oldEntry) throw ERROR_FACTORY$1.create("installation-not-found");
		return clearTimedOutRequest(oldEntry);
	});
}
function clearTimedOutRequest(entry) {
	if (hasInstallationRequestTimedOut(entry)) return {
		fid: entry.fid,
		registrationStatus: 0
	};
	return entry;
}
function hasInstallationRequestTimedOut(installationEntry) {
	return installationEntry.registrationStatus === 1 && installationEntry.registrationTime + PENDING_TIMEOUT_MS < Date.now();
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function generateAuthTokenRequest({ appConfig, heartbeatServiceProvider }, installationEntry) {
	const endpoint = getGenerateAuthTokenEndpoint(appConfig, installationEntry);
	const headers = getHeadersWithAuth(appConfig, installationEntry);
	const heartbeatService = heartbeatServiceProvider.getImmediate({ optional: true });
	if (heartbeatService) {
		const heartbeatsHeader = await heartbeatService.getHeartbeatsHeader();
		if (heartbeatsHeader) headers.append("x-firebase-client", heartbeatsHeader);
	}
	const body = { installation: {
		sdkVersion: PACKAGE_VERSION,
		appId: appConfig.appId
	} };
	const request = {
		method: "POST",
		headers,
		body: JSON.stringify(body)
	};
	const response = await retryIfServerError(() => fetch(endpoint, request));
	if (response.ok) return extractAuthTokenInfoFromResponse(await response.json());
	else throw await getErrorFromResponse("Generate Auth Token", response);
}
function getGenerateAuthTokenEndpoint(appConfig, { fid }) {
	return `${getInstallationsEndpoint(appConfig)}/${fid}/authTokens:generate`;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Returns a valid authentication token for the installation. Generates a new
* token if one doesn't exist, is expired or about to expire.
*
* Should only be called if the Firebase Installation is registered.
*/
async function refreshAuthToken(installations, forceRefresh = false) {
	let tokenPromise;
	const entry = await update(installations.appConfig, (oldEntry) => {
		if (!isEntryRegistered(oldEntry)) throw ERROR_FACTORY$1.create("not-registered");
		const oldAuthToken = oldEntry.authToken;
		if (!forceRefresh && isAuthTokenValid(oldAuthToken)) return oldEntry;
		else if (oldAuthToken.requestStatus === 1) {
			tokenPromise = waitUntilAuthTokenRequest(installations, forceRefresh);
			return oldEntry;
		} else {
			if (!navigator.onLine) throw ERROR_FACTORY$1.create("app-offline");
			const inProgressEntry = makeAuthTokenRequestInProgressEntry(oldEntry);
			tokenPromise = fetchAuthTokenFromServer(installations, inProgressEntry);
			return inProgressEntry;
		}
	});
	return tokenPromise ? await tokenPromise : entry.authToken;
}
/**
* Call only if FID is registered and Auth Token request is in progress.
*
* Waits until the current pending request finishes. If the request times out,
* tries once in this thread as well.
*/
async function waitUntilAuthTokenRequest(installations, forceRefresh) {
	let entry = await updateAuthTokenRequest(installations.appConfig);
	while (entry.authToken.requestStatus === 1) {
		await sleep(100);
		entry = await updateAuthTokenRequest(installations.appConfig);
	}
	const authToken = entry.authToken;
	if (authToken.requestStatus === 0) return refreshAuthToken(installations, forceRefresh);
	else return authToken;
}
/**
* Called only if there is a GenerateAuthToken request in progress.
*
* Updates the InstallationEntry in the DB based on the status of the
* GenerateAuthToken request.
*
* Returns the updated InstallationEntry.
*/
function updateAuthTokenRequest(appConfig) {
	return update(appConfig, (oldEntry) => {
		if (!isEntryRegistered(oldEntry)) throw ERROR_FACTORY$1.create("not-registered");
		const oldAuthToken = oldEntry.authToken;
		if (hasAuthTokenRequestTimedOut(oldAuthToken)) return Object.assign(Object.assign({}, oldEntry), { authToken: { requestStatus: 0 } });
		return oldEntry;
	});
}
async function fetchAuthTokenFromServer(installations, installationEntry) {
	try {
		const authToken = await generateAuthTokenRequest(installations, installationEntry);
		const updatedInstallationEntry = Object.assign(Object.assign({}, installationEntry), { authToken });
		await set(installations.appConfig, updatedInstallationEntry);
		return authToken;
	} catch (e) {
		if (isServerError(e) && (e.customData.serverCode === 401 || e.customData.serverCode === 404)) await remove(installations.appConfig);
		else {
			const updatedInstallationEntry = Object.assign(Object.assign({}, installationEntry), { authToken: { requestStatus: 0 } });
			await set(installations.appConfig, updatedInstallationEntry);
		}
		throw e;
	}
}
function isEntryRegistered(installationEntry) {
	return installationEntry !== void 0 && installationEntry.registrationStatus === 2;
}
function isAuthTokenValid(authToken) {
	return authToken.requestStatus === 2 && !isAuthTokenExpired(authToken);
}
function isAuthTokenExpired(authToken) {
	const now = Date.now();
	return now < authToken.creationTime || authToken.creationTime + authToken.expiresIn < now + TOKEN_EXPIRATION_BUFFER;
}
/** Returns an updated InstallationEntry with an InProgressAuthToken. */
function makeAuthTokenRequestInProgressEntry(oldEntry) {
	const inProgressAuthToken = {
		requestStatus: 1,
		requestTime: Date.now()
	};
	return Object.assign(Object.assign({}, oldEntry), { authToken: inProgressAuthToken });
}
function hasAuthTokenRequestTimedOut(authToken) {
	return authToken.requestStatus === 1 && authToken.requestTime + PENDING_TIMEOUT_MS < Date.now();
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Creates a Firebase Installation if there isn't one for the app and
* returns the Installation ID.
* @param installations - The `Installations` instance.
*
* @public
*/
async function getId(installations) {
	const installationsImpl = installations;
	const { installationEntry, registrationPromise } = await getInstallationEntry(installationsImpl);
	if (registrationPromise) registrationPromise.catch(console.error);
	else refreshAuthToken(installationsImpl).catch(console.error);
	return installationEntry.fid;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Returns a Firebase Installations auth token, identifying the current
* Firebase Installation.
* @param installations - The `Installations` instance.
* @param forceRefresh - Force refresh regardless of token expiration.
*
* @public
*/
async function getToken(installations, forceRefresh = false) {
	const installationsImpl = installations;
	await completeInstallationRegistration(installationsImpl);
	return (await refreshAuthToken(installationsImpl, forceRefresh)).token;
}
async function completeInstallationRegistration(installations) {
	const { registrationPromise } = await getInstallationEntry(installations);
	if (registrationPromise) await registrationPromise;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function extractAppConfig(app) {
	if (!app || !app.options) throw getMissingValueError("App Configuration");
	if (!app.name) throw getMissingValueError("App Name");
	for (const keyName of [
		"projectId",
		"apiKey",
		"appId"
	]) if (!app.options[keyName]) throw getMissingValueError(keyName);
	return {
		appName: app.name,
		projectId: app.options.projectId,
		apiKey: app.options.apiKey,
		appId: app.options.appId
	};
}
function getMissingValueError(valueName) {
	return ERROR_FACTORY$1.create("missing-app-config-values", { valueName });
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var INSTALLATIONS_NAME = "installations";
var INSTALLATIONS_NAME_INTERNAL = "installations-internal";
var publicFactory = (container) => {
	const app = container.getProvider("app").getImmediate();
	return {
		app,
		appConfig: extractAppConfig(app),
		heartbeatServiceProvider: _getProvider(app, "heartbeat"),
		_delete: () => Promise.resolve()
	};
};
var internalFactory = (container) => {
	const installations = _getProvider(container.getProvider("app").getImmediate(), INSTALLATIONS_NAME).getImmediate();
	return {
		getId: () => getId(installations),
		getToken: (forceRefresh) => getToken(installations, forceRefresh)
	};
};
function registerInstallations() {
	_registerComponent(new Component(INSTALLATIONS_NAME, publicFactory, "PUBLIC"));
	_registerComponent(new Component(INSTALLATIONS_NAME_INTERNAL, internalFactory, "PRIVATE"));
}
/**
* The Firebase Installations Web SDK.
* This SDK does not work in a Node.js environment.
*
* @packageDocumentation
*/
registerInstallations();
registerVersion(name$1, version$1);
registerVersion(name$1, version$1, "esm2017");
//#endregion
//#region node_modules/.pnpm/@firebase+analytics@0.10.17_@firebase+app@0.13.2/node_modules/@firebase/analytics/dist/esm/index.esm2017.js
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Type constant for Firebase Analytics.
*/
var ANALYTICS_TYPE = "analytics";
var GA_FID_KEY = "firebase_id";
var ORIGIN_KEY = "origin";
var FETCH_TIMEOUT_MILLIS = 60 * 1e3;
var DYNAMIC_CONFIG_URL = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig";
var GTAG_URL = "https://www.googletagmanager.com/gtag/js";
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var logger = new Logger("@firebase/analytics");
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ERROR_FACTORY = new ErrorFactory("analytics", "Analytics", {
	["already-exists"]: "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
	["already-initialized"]: "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.",
	["already-initialized-settings"]: "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
	["interop-component-reg-failed"]: "Firebase Analytics Interop Component failed to instantiate: {$reason}",
	["invalid-analytics-context"]: "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
	["indexeddb-unavailable"]: "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
	["fetch-throttle"]: "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
	["config-fetch-failed"]: "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
	["no-api-key"]: "The \"apiKey\" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.",
	["no-app-id"]: "The \"appId\" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.",
	["no-client-id"]: "The \"client_id\" field is empty.",
	["invalid-gtag-resource"]: "Trusted Types detected an invalid gtag resource: {$gtagURL}."
});
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Verifies and creates a TrustedScriptURL.
*/
function createGtagTrustedTypesScriptURL(url) {
	if (!url.startsWith(GTAG_URL)) {
		const err = ERROR_FACTORY.create("invalid-gtag-resource", { gtagURL: url });
		logger.warn(err.message);
		return "";
	}
	return url;
}
/**
* Makeshift polyfill for Promise.allSettled(). Resolves when all promises
* have either resolved or rejected.
*
* @param promises Array of promises to wait for.
*/
function promiseAllSettled(promises) {
	return Promise.all(promises.map((promise) => promise.catch((e) => e)));
}
/**
* Creates a TrustedTypePolicy object that implements the rules passed as policyOptions.
*
* @param policyName A string containing the name of the policy
* @param policyOptions Object containing implementations of instance methods for TrustedTypesPolicy, see {@link https://developer.mozilla.org/en-US/docs/Web/API/TrustedTypePolicy#instance_methods
* | the TrustedTypePolicy reference documentation}.
*/
function createTrustedTypesPolicy(policyName, policyOptions) {
	let trustedTypesPolicy;
	if (window.trustedTypes) trustedTypesPolicy = window.trustedTypes.createPolicy(policyName, policyOptions);
	return trustedTypesPolicy;
}
/**
* Inserts gtag script tag into the page to asynchronously download gtag.
* @param dataLayerName Name of datalayer (most often the default, "_dataLayer").
*/
function insertScriptTag(dataLayerName, measurementId) {
	const trustedTypesPolicy = createTrustedTypesPolicy("firebase-js-sdk-policy", { createScriptURL: createGtagTrustedTypesScriptURL });
	const script = document.createElement("script");
	const gtagScriptURL = `${GTAG_URL}?l=${dataLayerName}&id=${measurementId}`;
	script.src = trustedTypesPolicy ? trustedTypesPolicy === null || trustedTypesPolicy === void 0 ? void 0 : trustedTypesPolicy.createScriptURL(gtagScriptURL) : gtagScriptURL;
	script.async = true;
	document.head.appendChild(script);
}
/**
* Get reference to, or create, global datalayer.
* @param dataLayerName Name of datalayer (most often the default, "_dataLayer").
*/
function getOrCreateDataLayer(dataLayerName) {
	let dataLayer = [];
	if (Array.isArray(window[dataLayerName])) dataLayer = window[dataLayerName];
	else window[dataLayerName] = dataLayer;
	return dataLayer;
}
/**
* Wrapped gtag logic when gtag is called with 'config' command.
*
* @param gtagCore Basic gtag function that just appends to dataLayer.
* @param initializationPromisesMap Map of appIds to their initialization promises.
* @param dynamicConfigPromisesList Array of dynamic config fetch promises.
* @param measurementIdToAppId Map of GA measurementIDs to corresponding Firebase appId.
* @param measurementId GA Measurement ID to set config for.
* @param gtagParams Gtag config params to set.
*/
async function gtagOnConfig(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId, measurementId, gtagParams) {
	const correspondingAppId = measurementIdToAppId[measurementId];
	try {
		if (correspondingAppId) await initializationPromisesMap[correspondingAppId];
		else {
			const foundConfig = (await promiseAllSettled(dynamicConfigPromisesList)).find((config) => config.measurementId === measurementId);
			if (foundConfig) await initializationPromisesMap[foundConfig.appId];
		}
	} catch (e) {
		logger.error(e);
	}
	gtagCore("config", measurementId, gtagParams);
}
/**
* Wrapped gtag logic when gtag is called with 'event' command.
*
* @param gtagCore Basic gtag function that just appends to dataLayer.
* @param initializationPromisesMap Map of appIds to their initialization promises.
* @param dynamicConfigPromisesList Array of dynamic config fetch promises.
* @param measurementId GA Measurement ID to log event to.
* @param gtagParams Params to log with this event.
*/
async function gtagOnEvent(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementId, gtagParams) {
	try {
		let initializationPromisesToWaitFor = [];
		if (gtagParams && gtagParams["send_to"]) {
			let gaSendToList = gtagParams["send_to"];
			if (!Array.isArray(gaSendToList)) gaSendToList = [gaSendToList];
			const dynamicConfigResults = await promiseAllSettled(dynamicConfigPromisesList);
			for (const sendToId of gaSendToList) {
				const foundConfig = dynamicConfigResults.find((config) => config.measurementId === sendToId);
				const initializationPromise = foundConfig && initializationPromisesMap[foundConfig.appId];
				if (initializationPromise) initializationPromisesToWaitFor.push(initializationPromise);
				else {
					initializationPromisesToWaitFor = [];
					break;
				}
			}
		}
		if (initializationPromisesToWaitFor.length === 0) initializationPromisesToWaitFor = Object.values(initializationPromisesMap);
		await Promise.all(initializationPromisesToWaitFor);
		gtagCore("event", measurementId, gtagParams || {});
	} catch (e) {
		logger.error(e);
	}
}
/**
* Wraps a standard gtag function with extra code to wait for completion of
* relevant initialization promises before sending requests.
*
* @param gtagCore Basic gtag function that just appends to dataLayer.
* @param initializationPromisesMap Map of appIds to their initialization promises.
* @param dynamicConfigPromisesList Array of dynamic config fetch promises.
* @param measurementIdToAppId Map of GA measurementIDs to corresponding Firebase appId.
*/
function wrapGtag(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId) {
	/**
	* Wrapper around gtag that ensures FID is sent with gtag calls.
	* @param command Gtag command type.
	* @param idOrNameOrParams Measurement ID if command is EVENT/CONFIG, params if command is SET.
	* @param gtagParams Params if event is EVENT/CONFIG.
	*/
	async function gtagWrapper(command, ...args) {
		try {
			if (command === "event") {
				const [measurementId, gtagParams] = args;
				await gtagOnEvent(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementId, gtagParams);
			} else if (command === "config") {
				const [measurementId, gtagParams] = args;
				await gtagOnConfig(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId, measurementId, gtagParams);
			} else if (command === "consent") {
				const [consentAction, gtagParams] = args;
				gtagCore("consent", consentAction, gtagParams);
			} else if (command === "get") {
				const [measurementId, fieldName, callback] = args;
				gtagCore("get", measurementId, fieldName, callback);
			} else if (command === "set") {
				const [customParams] = args;
				gtagCore("set", customParams);
			} else gtagCore(command, ...args);
		} catch (e) {
			logger.error(e);
		}
	}
	return gtagWrapper;
}
/**
* Creates global gtag function or wraps existing one if found.
* This wrapped function attaches Firebase instance ID (FID) to gtag 'config' and
* 'event' calls that belong to the GAID associated with this Firebase instance.
*
* @param initializationPromisesMap Map of appIds to their initialization promises.
* @param dynamicConfigPromisesList Array of dynamic config fetch promises.
* @param measurementIdToAppId Map of GA measurementIDs to corresponding Firebase appId.
* @param dataLayerName Name of global GA datalayer array.
* @param gtagFunctionName Name of global gtag function ("gtag" if not user-specified).
*/
function wrapOrCreateGtag(initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId, dataLayerName, gtagFunctionName) {
	let gtagCore = function(..._args) {
		window[dataLayerName].push(arguments);
	};
	if (window[gtagFunctionName] && typeof window[gtagFunctionName] === "function") gtagCore = window[gtagFunctionName];
	window[gtagFunctionName] = wrapGtag(gtagCore, initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId);
	return {
		gtagCore,
		wrappedGtag: window[gtagFunctionName]
	};
}
/**
* Returns the script tag in the DOM matching both the gtag url pattern
* and the provided data layer name.
*/
function findGtagScriptOnPage(dataLayerName) {
	const scriptTags = window.document.getElementsByTagName("script");
	for (const tag of Object.values(scriptTags)) if (tag.src && tag.src.includes(GTAG_URL) && tag.src.includes(dataLayerName)) return tag;
	return null;
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Backoff factor for 503 errors, which we want to be conservative about
* to avoid overloading servers. Each retry interval will be
* BASE_INTERVAL_MILLIS * LONG_RETRY_FACTOR ^ retryCount, so the second one
* will be ~30 seconds (with fuzzing).
*/
var LONG_RETRY_FACTOR = 30;
/**
* Base wait interval to multiplied by backoffFactor^backoffCount.
*/
var BASE_INTERVAL_MILLIS = 1e3;
/**
* Stubbable retry data storage class.
*/
var RetryData = class {
	constructor(throttleMetadata = {}, intervalMillis = BASE_INTERVAL_MILLIS) {
		this.throttleMetadata = throttleMetadata;
		this.intervalMillis = intervalMillis;
	}
	getThrottleMetadata(appId) {
		return this.throttleMetadata[appId];
	}
	setThrottleMetadata(appId, metadata) {
		this.throttleMetadata[appId] = metadata;
	}
	deleteThrottleMetadata(appId) {
		delete this.throttleMetadata[appId];
	}
};
var defaultRetryData = new RetryData();
/**
* Set GET request headers.
* @param apiKey App API key.
*/
function getHeaders(apiKey) {
	return new Headers({
		Accept: "application/json",
		"x-goog-api-key": apiKey
	});
}
/**
* Fetches dynamic config from backend.
* @param app Firebase app to fetch config for.
*/
async function fetchDynamicConfig(appFields) {
	var _a;
	const { appId, apiKey } = appFields;
	const request = {
		method: "GET",
		headers: getHeaders(apiKey)
	};
	const appUrl = DYNAMIC_CONFIG_URL.replace("{app-id}", appId);
	const response = await fetch(appUrl, request);
	if (response.status !== 200 && response.status !== 304) {
		let errorMessage = "";
		try {
			const jsonResponse = await response.json();
			if ((_a = jsonResponse.error) === null || _a === void 0 ? void 0 : _a.message) errorMessage = jsonResponse.error.message;
		} catch (_ignored) {}
		throw ERROR_FACTORY.create("config-fetch-failed", {
			httpStatus: response.status,
			responseMessage: errorMessage
		});
	}
	return response.json();
}
/**
* Fetches dynamic config from backend, retrying if failed.
* @param app Firebase app to fetch config for.
*/
async function fetchDynamicConfigWithRetry(app, retryData = defaultRetryData, timeoutMillis) {
	const { appId, apiKey, measurementId } = app.options;
	if (!appId) throw ERROR_FACTORY.create("no-app-id");
	if (!apiKey) {
		if (measurementId) return {
			measurementId,
			appId
		};
		throw ERROR_FACTORY.create("no-api-key");
	}
	const throttleMetadata = retryData.getThrottleMetadata(appId) || {
		backoffCount: 0,
		throttleEndTimeMillis: Date.now()
	};
	const signal = new AnalyticsAbortSignal();
	setTimeout(async () => {
		signal.abort();
	}, timeoutMillis !== void 0 ? timeoutMillis : FETCH_TIMEOUT_MILLIS);
	return attemptFetchDynamicConfigWithRetry({
		appId,
		apiKey,
		measurementId
	}, throttleMetadata, signal, retryData);
}
/**
* Runs one retry attempt.
* @param appFields Necessary app config fields.
* @param throttleMetadata Ongoing metadata to determine throttling times.
* @param signal Abort signal.
*/
async function attemptFetchDynamicConfigWithRetry(appFields, { throttleEndTimeMillis, backoffCount }, signal, retryData = defaultRetryData) {
	var _a;
	const { appId, measurementId } = appFields;
	try {
		await setAbortableTimeout(signal, throttleEndTimeMillis);
	} catch (e) {
		if (measurementId) {
			logger.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${measurementId} provided in the "measurementId" field in the local Firebase config. [${e === null || e === void 0 ? void 0 : e.message}]`);
			return {
				appId,
				measurementId
			};
		}
		throw e;
	}
	try {
		const response = await fetchDynamicConfig(appFields);
		retryData.deleteThrottleMetadata(appId);
		return response;
	} catch (e) {
		const error = e;
		if (!isRetriableError(error)) {
			retryData.deleteThrottleMetadata(appId);
			if (measurementId) {
				logger.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${measurementId} provided in the "measurementId" field in the local Firebase config. [${error === null || error === void 0 ? void 0 : error.message}]`);
				return {
					appId,
					measurementId
				};
			} else throw e;
		}
		const backoffMillis = Number((_a = error === null || error === void 0 ? void 0 : error.customData) === null || _a === void 0 ? void 0 : _a.httpStatus) === 503 ? calculateBackoffMillis(backoffCount, retryData.intervalMillis, LONG_RETRY_FACTOR) : calculateBackoffMillis(backoffCount, retryData.intervalMillis);
		const throttleMetadata = {
			throttleEndTimeMillis: Date.now() + backoffMillis,
			backoffCount: backoffCount + 1
		};
		retryData.setThrottleMetadata(appId, throttleMetadata);
		logger.debug(`Calling attemptFetch again in ${backoffMillis} millis`);
		return attemptFetchDynamicConfigWithRetry(appFields, throttleMetadata, signal, retryData);
	}
}
/**
* Supports waiting on a backoff by:
*
* <ul>
*   <li>Promisifying setTimeout, so we can set a timeout in our Promise chain</li>
*   <li>Listening on a signal bus for abort events, just like the Fetch API</li>
*   <li>Failing in the same way the Fetch API fails, so timing out a live request and a throttled
*       request appear the same.</li>
* </ul>
*
* <p>Visible for testing.
*/
function setAbortableTimeout(signal, throttleEndTimeMillis) {
	return new Promise((resolve, reject) => {
		const backoffMillis = Math.max(throttleEndTimeMillis - Date.now(), 0);
		const timeout = setTimeout(resolve, backoffMillis);
		signal.addEventListener(() => {
			clearTimeout(timeout);
			reject(ERROR_FACTORY.create("fetch-throttle", { throttleEndTimeMillis }));
		});
	});
}
/**
* Returns true if the {@link Error} indicates a fetch request may succeed later.
*/
function isRetriableError(e) {
	if (!(e instanceof FirebaseError) || !e.customData) return false;
	const httpStatus = Number(e.customData["httpStatus"]);
	return httpStatus === 429 || httpStatus === 500 || httpStatus === 503 || httpStatus === 504;
}
/**
* Shims a minimal AbortSignal (copied from Remote Config).
*
* <p>AbortController's AbortSignal conveniently decouples fetch timeout logic from other aspects
* of networking, such as retries. Firebase doesn't use AbortController enough to justify a
* polyfill recommendation, like we do with the Fetch API, but this minimal shim can easily be
* swapped out if/when we do.
*/
var AnalyticsAbortSignal = class {
	constructor() {
		this.listeners = [];
	}
	addEventListener(listener) {
		this.listeners.push(listener);
	}
	abort() {
		this.listeners.forEach((listener) => listener());
	}
};
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Event parameters to set on 'gtag' during initialization.
*/
var defaultEventParametersForInit;
/**
* Logs an analytics event through the Firebase SDK.
*
* @param gtagFunction Wrapped gtag function that waits for fid to be set before sending an event
* @param eventName Google Analytics event name, choose from standard list or use a custom string.
* @param eventParams Analytics event parameters.
*/
async function logEvent$1(gtagFunction, initializationPromise, eventName, eventParams, options) {
	if (options && options.global) {
		gtagFunction("event", eventName, eventParams);
		return;
	} else {
		const measurementId = await initializationPromise;
		gtagFunction("event", eventName, Object.assign(Object.assign({}, eventParams), { "send_to": measurementId }));
	}
}
/**
* Set screen_name parameter for this Google Analytics ID.
*
* @deprecated Use {@link logEvent} with `eventName` as 'screen_view' and add relevant `eventParams`.
* See {@link https://firebase.google.com/docs/analytics/screenviews | Track Screenviews}.
*
* @param gtagFunction Wrapped gtag function that waits for fid to be set before sending an event
* @param screenName Screen name string to set.
*/
async function setCurrentScreen$1(gtagFunction, initializationPromise, screenName, options) {
	if (options && options.global) {
		gtagFunction("set", { "screen_name": screenName });
		return Promise.resolve();
	} else gtagFunction("config", await initializationPromise, {
		update: true,
		"screen_name": screenName
	});
}
/**
* Set user_id parameter for this Google Analytics ID.
*
* @param gtagFunction Wrapped gtag function that waits for fid to be set before sending an event
* @param id User ID string to set
*/
async function setUserId$1(gtagFunction, initializationPromise, id, options) {
	if (options && options.global) {
		gtagFunction("set", { "user_id": id });
		return Promise.resolve();
	} else gtagFunction("config", await initializationPromise, {
		update: true,
		"user_id": id
	});
}
/**
* Set all other user properties other than user_id and screen_name.
*
* @param gtagFunction Wrapped gtag function that waits for fid to be set before sending an event
* @param properties Map of user properties to set
*/
async function setUserProperties$1(gtagFunction, initializationPromise, properties, options) {
	if (options && options.global) {
		const flatProperties = {};
		for (const key of Object.keys(properties)) flatProperties[`user_properties.${key}`] = properties[key];
		gtagFunction("set", flatProperties);
		return Promise.resolve();
	} else gtagFunction("config", await initializationPromise, {
		update: true,
		"user_properties": properties
	});
}
/**
* Retrieves a unique Google Analytics identifier for the web client.
* See {@link https://developers.google.com/analytics/devguides/collection/ga4/reference/config#client_id | client_id}.
*
* @param gtagFunction Wrapped gtag function that waits for fid to be set before sending an event
*/
async function internalGetGoogleAnalyticsClientId(gtagFunction, initializationPromise) {
	const measurementId = await initializationPromise;
	return new Promise((resolve, reject) => {
		gtagFunction("get", measurementId, "client_id", (clientId) => {
			if (!clientId) reject(ERROR_FACTORY.create("no-client-id"));
			resolve(clientId);
		});
	});
}
/**
* Set whether collection is enabled for this ID.
*
* @param enabled If true, collection is enabled for this ID.
*/
async function setAnalyticsCollectionEnabled$1(initializationPromise, enabled) {
	const measurementId = await initializationPromise;
	window[`ga-disable-${measurementId}`] = !enabled;
}
/**
* Consent parameters to default to during 'gtag' initialization.
*/
var defaultConsentSettingsForInit;
/**
* Sets the variable {@link defaultConsentSettingsForInit} for use in the initialization of
* analytics.
*
* @param consentSettings Maps the applicable end user consent state for gtag.js.
*/
function _setConsentDefaultForInit(consentSettings) {
	defaultConsentSettingsForInit = consentSettings;
}
/**
* Sets the variable `defaultEventParametersForInit` for use in the initialization of
* analytics.
*
* @param customParams Any custom params the user may pass to gtag.js.
*/
function _setDefaultEventParametersForInit(customParams) {
	defaultEventParametersForInit = customParams;
}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function validateIndexedDB() {
	if (!isIndexedDBAvailable()) {
		logger.warn(ERROR_FACTORY.create("indexeddb-unavailable", { errorInfo: "IndexedDB is not available in this environment." }).message);
		return false;
	} else try {
		await validateIndexedDBOpenable();
	} catch (e) {
		logger.warn(ERROR_FACTORY.create("indexeddb-unavailable", { errorInfo: e === null || e === void 0 ? void 0 : e.toString() }).message);
		return false;
	}
	return true;
}
/**
* Initialize the analytics instance in gtag.js by calling config command with fid.
*
* NOTE: We combine analytics initialization and setting fid together because we want fid to be
* part of the `page_view` event that's sent during the initialization
* @param app Firebase app
* @param gtagCore The gtag function that's not wrapped.
* @param dynamicConfigPromisesList Array of all dynamic config promises.
* @param measurementIdToAppId Maps measurementID to appID.
* @param installations _FirebaseInstallationsInternal instance.
*
* @returns Measurement ID.
*/
async function _initializeAnalytics(app, dynamicConfigPromisesList, measurementIdToAppId, installations, gtagCore, dataLayerName, options) {
	var _a;
	const dynamicConfigPromise = fetchDynamicConfigWithRetry(app);
	dynamicConfigPromise.then((config) => {
		measurementIdToAppId[config.measurementId] = config.appId;
		if (app.options.measurementId && config.measurementId !== app.options.measurementId) logger.warn(`The measurement ID in the local Firebase config (${app.options.measurementId}) does not match the measurement ID fetched from the server (${config.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`);
	}).catch((e) => logger.error(e));
	dynamicConfigPromisesList.push(dynamicConfigPromise);
	const fidPromise = validateIndexedDB().then((envIsValid) => {
		if (envIsValid) return installations.getId();
		else return;
	});
	const [dynamicConfig, fid] = await Promise.all([dynamicConfigPromise, fidPromise]);
	if (!findGtagScriptOnPage(dataLayerName)) insertScriptTag(dataLayerName, dynamicConfig.measurementId);
	if (defaultConsentSettingsForInit) {
		gtagCore("consent", "default", defaultConsentSettingsForInit);
		_setConsentDefaultForInit(void 0);
	}
	gtagCore("js", /* @__PURE__ */ new Date());
	const configProperties = (_a = options === null || options === void 0 ? void 0 : options.config) !== null && _a !== void 0 ? _a : {};
	configProperties[ORIGIN_KEY] = "firebase";
	configProperties.update = true;
	if (fid != null) configProperties[GA_FID_KEY] = fid;
	gtagCore("config", dynamicConfig.measurementId, configProperties);
	if (defaultEventParametersForInit) {
		gtagCore("set", defaultEventParametersForInit);
		_setDefaultEventParametersForInit(void 0);
	}
	return dynamicConfig.measurementId;
}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* Analytics Service class.
*/
var AnalyticsService = class {
	constructor(app) {
		this.app = app;
	}
	_delete() {
		delete initializationPromisesMap[this.app.options.appId];
		return Promise.resolve();
	}
};
/**
* Maps appId to full initialization promise. Wrapped gtag calls must wait on
* all or some of these, depending on the call's `send_to` param and the status
* of the dynamic config fetches (see below).
*/
var initializationPromisesMap = {};
/**
* List of dynamic config fetch promises. In certain cases, wrapped gtag calls
* wait on all these to be complete in order to determine if it can selectively
* wait for only certain initialization (FID) promises or if it must wait for all.
*/
var dynamicConfigPromisesList = [];
/**
* Maps fetched measurementIds to appId. Populated when the app's dynamic config
* fetch completes. If already populated, gtag config calls can use this to
* selectively wait for only this app's initialization promise (FID) instead of all
* initialization promises.
*/
var measurementIdToAppId = {};
/**
* Name for window global data layer array used by GA: defaults to 'dataLayer'.
*/
var dataLayerName = "dataLayer";
/**
* Name for window global gtag function used by GA: defaults to 'gtag'.
*/
var gtagName = "gtag";
/**
* Reproduction of standard gtag function or reference to existing
* gtag function on window object.
*/
var gtagCoreFunction;
/**
* Wrapper around gtag function that ensures FID is sent with all
* relevant event and config calls.
*/
var wrappedGtagFunction;
/**
* Flag to ensure page initialization steps (creation or wrapping of
* dataLayer and gtag script) are only run once per page load.
*/
var globalInitDone = false;
/**
* Configures Firebase Analytics to use custom `gtag` or `dataLayer` names.
* Intended to be used if `gtag.js` script has been installed on
* this page independently of Firebase Analytics, and is using non-default
* names for either the `gtag` function or for `dataLayer`.
* Must be called before calling `getAnalytics()` or it won't
* have any effect.
*
* @public
*
* @param options - Custom gtag and dataLayer names.
*/
function settings$1(options) {
	if (globalInitDone) throw ERROR_FACTORY.create("already-initialized");
	if (options.dataLayerName) dataLayerName = options.dataLayerName;
	if (options.gtagName) gtagName = options.gtagName;
}
/**
* Returns true if no environment mismatch is found.
* If environment mismatches are found, throws an INVALID_ANALYTICS_CONTEXT
* error that also lists details for each mismatch found.
*/
function warnOnBrowserContextMismatch() {
	const mismatchedEnvMessages = [];
	if (isBrowserExtension()) mismatchedEnvMessages.push("This is a browser extension environment.");
	if (!areCookiesEnabled()) mismatchedEnvMessages.push("Cookies are not available.");
	if (mismatchedEnvMessages.length > 0) {
		const details = mismatchedEnvMessages.map((message, index) => `(${index + 1}) ${message}`).join(" ");
		const err = ERROR_FACTORY.create("invalid-analytics-context", { errorInfo: details });
		logger.warn(err.message);
	}
}
/**
* Analytics instance factory.
* @internal
*/
function factory(app, installations, options) {
	warnOnBrowserContextMismatch();
	const appId = app.options.appId;
	if (!appId) throw ERROR_FACTORY.create("no-app-id");
	if (!app.options.apiKey) if (app.options.measurementId) logger.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${app.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);
	else throw ERROR_FACTORY.create("no-api-key");
	if (initializationPromisesMap[appId] != null) throw ERROR_FACTORY.create("already-exists", { id: appId });
	if (!globalInitDone) {
		getOrCreateDataLayer(dataLayerName);
		const { wrappedGtag, gtagCore } = wrapOrCreateGtag(initializationPromisesMap, dynamicConfigPromisesList, measurementIdToAppId, dataLayerName, gtagName);
		wrappedGtagFunction = wrappedGtag;
		gtagCoreFunction = gtagCore;
		globalInitDone = true;
	}
	initializationPromisesMap[appId] = _initializeAnalytics(app, dynamicConfigPromisesList, measurementIdToAppId, installations, gtagCoreFunction, dataLayerName, options);
	return new AnalyticsService(app);
}
/**
* Returns an {@link Analytics} instance for the given app.
*
* @public
*
* @param app - The {@link @firebase/app#FirebaseApp} to use.
*/
function getAnalytics$1(app = getApp()) {
	app = getModularInstance(app);
	const analyticsProvider = _getProvider(app, ANALYTICS_TYPE);
	if (analyticsProvider.isInitialized()) return analyticsProvider.getImmediate();
	return initializeAnalytics$1(app);
}
/**
* Returns an {@link Analytics} instance for the given app.
*
* @public
*
* @param app - The {@link @firebase/app#FirebaseApp} to use.
*/
function initializeAnalytics$1(app, options = {}) {
	const analyticsProvider = _getProvider(app, ANALYTICS_TYPE);
	if (analyticsProvider.isInitialized()) {
		const existingInstance = analyticsProvider.getImmediate();
		if (deepEqual(options, analyticsProvider.getOptions())) return existingInstance;
		else throw ERROR_FACTORY.create("already-initialized");
	}
	return analyticsProvider.initialize({ options });
}
/**
* This is a public static method provided to users that wraps four different checks:
*
* 1. Check if it's not a browser extension environment.
* 2. Check if cookies are enabled in current browser.
* 3. Check if IndexedDB is supported by the browser environment.
* 4. Check if the current browser context is valid for using `IndexedDB.open()`.
*
* @public
*
*/
async function isSupported$1() {
	if (isBrowserExtension()) return false;
	if (!areCookiesEnabled()) return false;
	if (!isIndexedDBAvailable()) return false;
	try {
		return await validateIndexedDBOpenable();
	} catch (error) {
		return false;
	}
}
/**
* Use gtag `config` command to set `screen_name`.
*
* @public
*
* @deprecated Use {@link logEvent} with `eventName` as 'screen_view' and add relevant `eventParams`.
* See {@link https://firebase.google.com/docs/analytics/screenviews | Track Screenviews}.
*
* @param analyticsInstance - The {@link Analytics} instance.
* @param screenName - Screen name to set.
*/
function setCurrentScreen$2(analyticsInstance, screenName, options) {
	analyticsInstance = getModularInstance(analyticsInstance);
	setCurrentScreen$1(wrappedGtagFunction, initializationPromisesMap[analyticsInstance.app.options.appId], screenName, options).catch((e) => logger.error(e));
}
/**
* Retrieves a unique Google Analytics identifier for the web client.
* See {@link https://developers.google.com/analytics/devguides/collection/ga4/reference/config#client_id | client_id}.
*
* @public
*
* @param app - The {@link @firebase/app#FirebaseApp} to use.
*/
async function getGoogleAnalyticsClientId$1(analyticsInstance) {
	analyticsInstance = getModularInstance(analyticsInstance);
	return internalGetGoogleAnalyticsClientId(wrappedGtagFunction, initializationPromisesMap[analyticsInstance.app.options.appId]);
}
/**
* Use gtag `config` command to set `user_id`.
*
* @public
*
* @param analyticsInstance - The {@link Analytics} instance.
* @param id - User ID to set.
*/
function setUserId$2(analyticsInstance, id, options) {
	analyticsInstance = getModularInstance(analyticsInstance);
	setUserId$1(wrappedGtagFunction, initializationPromisesMap[analyticsInstance.app.options.appId], id, options).catch((e) => logger.error(e));
}
/**
* Use gtag `config` command to set all params specified.
*
* @public
*/
function setUserProperties$2(analyticsInstance, properties, options) {
	analyticsInstance = getModularInstance(analyticsInstance);
	setUserProperties$1(wrappedGtagFunction, initializationPromisesMap[analyticsInstance.app.options.appId], properties, options).catch((e) => logger.error(e));
}
/**
* Sets whether Google Analytics collection is enabled for this app on this device.
* Sets global `window['ga-disable-analyticsId'] = true;`
*
* @public
*
* @param analyticsInstance - The {@link Analytics} instance.
* @param enabled - If true, enables collection, if false, disables it.
*/
function setAnalyticsCollectionEnabled$2(analyticsInstance, enabled) {
	analyticsInstance = getModularInstance(analyticsInstance);
	setAnalyticsCollectionEnabled$1(initializationPromisesMap[analyticsInstance.app.options.appId], enabled).catch((e) => logger.error(e));
}
/**
* Adds data that will be set on every event logged from the SDK, including automatic ones.
* With gtag's "set" command, the values passed persist on the current page and are passed with
* all subsequent events.
* @public
* @param customParams - Any custom params the user may pass to gtag.js.
*/
function setDefaultEventParameters$1(customParams) {
	if (wrappedGtagFunction) wrappedGtagFunction("set", customParams);
	else _setDefaultEventParametersForInit(customParams);
}
/**
* Sends a Google Analytics event with given `eventParams`. This method
* automatically associates this logged event with this Firebase web
* app instance on this device.
* List of official event parameters can be found in the gtag.js
* reference documentation:
* {@link https://developers.google.com/gtagjs/reference/ga4-events
* | the GA4 reference documentation}.
*
* @public
*/
function logEvent$2(analyticsInstance, eventName, eventParams, options) {
	analyticsInstance = getModularInstance(analyticsInstance);
	logEvent$1(wrappedGtagFunction, initializationPromisesMap[analyticsInstance.app.options.appId], eventName, eventParams, options).catch((e) => logger.error(e));
}
/**
* Sets the applicable end user consent state for this web app across all gtag references once
* Firebase Analytics is initialized.
*
* Use the {@link ConsentSettings} to specify individual consent type values. By default consent
* types are set to "granted".
* @public
* @param consentSettings - Maps the applicable end user consent state for gtag.js.
*/
function setConsent$1(consentSettings) {
	if (wrappedGtagFunction) wrappedGtagFunction("consent", "update", consentSettings);
	else _setConsentDefaultForInit(consentSettings);
}
var name = "@firebase/analytics";
var version = "0.10.17";
/**
* The Firebase Analytics Web SDK.
* This SDK does not work in a Node.js environment.
*
* @packageDocumentation
*/
function registerAnalytics() {
	_registerComponent(new Component(ANALYTICS_TYPE, (container, { options: analyticsOptions }) => {
		return factory(container.getProvider("app").getImmediate(), container.getProvider("installations-internal").getImmediate(), analyticsOptions);
	}, "PUBLIC"));
	_registerComponent(new Component("analytics-internal", internalFactory, "PRIVATE"));
	registerVersion(name, version);
	registerVersion(name, version, "esm2017");
	function internalFactory(container) {
		try {
			const analytics = container.getProvider(ANALYTICS_TYPE).getImmediate();
			return { logEvent: (eventName, eventParams, options) => logEvent$2(analytics, eventName, eventParams, options) };
		} catch (e) {
			throw ERROR_FACTORY.create("interop-component-reg-failed", { reason: e });
		}
	}
}
registerAnalytics();
//#endregion
//#region node_modules/.pnpm/@angular+fire@20.0.1_5ccff33fa3232a0c7a8a7fa07db22724/node_modules/@angular/fire/fesm2022/angular-fire-analytics.mjs
var Analytics = class {
	constructor(analytics) {
		return analytics;
	}
};
var ANALYTICS_PROVIDER_NAME = "analytics";
var AnalyticsInstances = class {
	constructor() {
		return ɵgetAllInstancesOf(ANALYTICS_PROVIDER_NAME);
	}
};
timer(0, 300).pipe(concatMap(() => from(ɵgetAllInstancesOf(ANALYTICS_PROVIDER_NAME))), distinct());
var getAnalytics = ɵzoneWrap(getAnalytics$1, true);
ɵzoneWrap(getGoogleAnalyticsClientId$1, true);
ɵzoneWrap(initializeAnalytics$1, true);
var isSupported = ɵzoneWrap(isSupported$1, false);
var logEvent = ɵzoneWrap(logEvent$2, false, 2);
ɵzoneWrap(setAnalyticsCollectionEnabled$2, true, 2);
ɵzoneWrap(setConsent$1, true, 2);
ɵzoneWrap(setCurrentScreen$2, true, 2);
ɵzoneWrap(setDefaultEventParameters$1, true, 2);
var setUserId = ɵzoneWrap(setUserId$2, true, 2);
var setUserProperties = ɵzoneWrap(setUserProperties$2, true, 2);
ɵzoneWrap(settings$1, true);
var UserTrackingService = class UserTrackingService {
	initialized;
	disposables = [];
	constructor(auth, zone, injector) {
		registerVersion("angularfire", VERSION$1.full, "user-tracking");
		let resolveInitialized;
		this.initialized = zone.runOutsideAngular(() => new Promise((resolve) => {
			resolveInitialized = resolve;
		}));
		isSupported().then(() => {
			const analytics = injector.get(Analytics);
			if (analytics) this.disposables = [authState(auth).subscribe((user) => {
				setUserId(analytics, user?.uid);
				resolveInitialized();
			})];
			else resolveInitialized();
		});
	}
	ngOnDestroy() {
		this.disposables.forEach((it) => it.unsubscribe());
	}
	static ɵfac = function UserTrackingService_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || UserTrackingService)(ɵɵinject(Auth), ɵɵinject(NgZone), ɵɵinject(Injector));
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: UserTrackingService,
		factory: UserTrackingService.ɵfac
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserTrackingService, [{ type: Injectable }], () => [
		{ type: Auth },
		{ type: NgZone },
		{ type: Injector }
	], null);
})();
var FIREBASE_EVENT_ORIGIN_KEY = "firebase_event_origin";
var FIREBASE_PREVIOUS_SCREEN_CLASS_KEY = "firebase_previous_class";
var FIREBASE_PREVIOUS_SCREEN_INSTANCE_ID_KEY = "firebase_previous_id";
var FIREBASE_PREVIOUS_SCREEN_NAME_KEY = "firebase_previous_screen";
var FIREBASE_SCREEN_CLASS_KEY = "firebase_screen_class";
var FIREBASE_SCREEN_INSTANCE_ID_KEY = "firebase_screen_id";
var FIREBASE_SCREEN_NAME_KEY = "firebase_screen";
var OUTLET_KEY = "outlet";
var PAGE_PATH_KEY = "page_path";
var PAGE_TITLE_KEY = "page_title";
var SCREEN_CLASS_KEY = "screen_class";
var SCREEN_NAME_KEY = "screen_name";
var SCREEN_VIEW_EVENT = "screen_view";
var EVENT_ORIGIN_AUTO = "auto";
var SCREEN_INSTANCE_DELIMITER = "#";
var nextScreenInstanceID = Math.floor(Math.random() * (2 ** 32 - 1)) - 2 ** 31;
var knownScreenInstanceIDs = {};
var getScreenInstanceID = (params) => {
	const screenInstanceKey = [params[SCREEN_CLASS_KEY], params[OUTLET_KEY]].join(SCREEN_INSTANCE_DELIMITER);
	if (knownScreenInstanceIDs.hasOwnProperty(screenInstanceKey)) return knownScreenInstanceIDs[screenInstanceKey];
	else {
		const ret = nextScreenInstanceID++;
		knownScreenInstanceIDs[screenInstanceKey] = ret;
		return ret;
	}
};
var ɵscreenViewEvent = (router, title, componentFactoryResolver) => {
	return router.events.pipe(filter((e) => e instanceof ActivationEnd)).pipe(switchMap((activationEnd) => {
		const pagePath = router.parseUrl(router.url.replace(/(?:\().+(?:\))/g, (a) => a.replace("://", ":///"))).root.children[activationEnd.snapshot.outlet]?.toString() || "";
		const actualSnapshot = router.routerState.root.children.map((it) => it).find((it) => it.outlet === activationEnd.snapshot.outlet);
		if (!actualSnapshot) return of(null);
		let actualDeep = actualSnapshot;
		while (actualDeep.firstChild) actualDeep = actualDeep.firstChild;
		const screenName = actualDeep.pathFromRoot.map((s) => s.routeConfig?.path).filter((it) => it).join("/") || "/";
		const params = {
			[SCREEN_NAME_KEY]: screenName,
			[PAGE_PATH_KEY]: `/${pagePath}`,
			[FIREBASE_EVENT_ORIGIN_KEY]: EVENT_ORIGIN_AUTO,
			[FIREBASE_SCREEN_NAME_KEY]: screenName,
			[OUTLET_KEY]: activationEnd.snapshot.outlet
		};
		if (title) params[PAGE_TITLE_KEY] = title.getTitle();
		let component = actualSnapshot.component;
		if (component) {
			if (component === ɵEmptyOutletComponent) {
				let deepSnapshot = activationEnd.snapshot;
				while (deepSnapshot.firstChild) deepSnapshot = deepSnapshot.firstChild;
				component = deepSnapshot.component;
			}
		} else component = activationEnd.snapshot.component;
		if (typeof component === "string") return of({
			...params,
			[SCREEN_CLASS_KEY]: component
		});
		else if (component) {
			const componentFactory = componentFactoryResolver.resolveComponentFactory(component);
			return of({
				...params,
				[SCREEN_CLASS_KEY]: componentFactory.selector
			});
		}
		return of(null);
	}), filter((it) => !!it), map((params) => ({
		[FIREBASE_SCREEN_CLASS_KEY]: params[SCREEN_CLASS_KEY],
		[FIREBASE_SCREEN_INSTANCE_ID_KEY]: getScreenInstanceID(params),
		...params
	})), groupBy((it) => it[OUTLET_KEY]), mergeMap((it) => it.pipe(distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)), startWith(void 0), pairwise(), map(([prior, current]) => prior ? {
		[FIREBASE_PREVIOUS_SCREEN_CLASS_KEY]: prior[SCREEN_CLASS_KEY],
		[FIREBASE_PREVIOUS_SCREEN_NAME_KEY]: prior[SCREEN_NAME_KEY],
		[FIREBASE_PREVIOUS_SCREEN_INSTANCE_ID_KEY]: prior[FIREBASE_SCREEN_INSTANCE_ID_KEY],
		...current
	} : current))));
};
var ScreenTrackingService = class ScreenTrackingService {
	disposable;
	constructor(router, title, componentFactoryResolver, zone, userTrackingService, injector) {
		registerVersion("angularfire", VERSION$1.full, "screen-tracking");
		isSupported().then(() => {
			const analytics = injector.get(Analytics);
			if (!router || !analytics) return;
			zone.runOutsideAngular(() => {
				this.disposable = ɵscreenViewEvent(router, title, componentFactoryResolver).pipe(switchMap(async (params) => {
					if (userTrackingService) await userTrackingService.initialized;
					return logEvent(analytics, SCREEN_VIEW_EVENT, params);
				})).subscribe();
			});
		});
	}
	ngOnDestroy() {
		if (this.disposable) this.disposable.unsubscribe();
	}
	static ɵfac = function ScreenTrackingService_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || ScreenTrackingService)(ɵɵinject(Router, 8), ɵɵinject(Title, 8), ɵɵinject(void 0), ɵɵinject(NgZone), ɵɵinject(UserTrackingService, 8), ɵɵinject(Injector));
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: ScreenTrackingService,
		factory: ScreenTrackingService.ɵfac
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScreenTrackingService, [{ type: Injectable }], () => [
		{
			type: Router,
			decorators: [{ type: Optional }]
		},
		{
			type: Title,
			decorators: [{ type: Optional }]
		},
		{ type: void 0 },
		{ type: NgZone },
		{
			type: UserTrackingService,
			decorators: [{ type: Optional }]
		},
		{ type: Injector }
	], null);
})();
var PROVIDED_ANALYTICS_INSTANCES = new InjectionToken("angularfire2.analytics-instances");
function defaultAnalyticsInstanceFactory(provided, defaultApp, platformId) {
	if (!isPlatformBrowser(platformId)) return null;
	const defaultAnalytics = ɵgetDefaultInstanceOf(ANALYTICS_PROVIDER_NAME, provided, defaultApp);
	return defaultAnalytics && new Analytics(defaultAnalytics);
}
function analyticsInstanceFactory(fn) {
	return (zone, injector, platformId) => {
		if (!isPlatformBrowser(platformId)) return null;
		return new Analytics(zone.runOutsideAngular(() => fn(injector)));
	};
}
var ANALYTICS_INSTANCES_PROVIDER = {
	provide: AnalyticsInstances,
	deps: [[new Optional(), PROVIDED_ANALYTICS_INSTANCES]]
};
var DEFAULT_ANALYTICS_INSTANCE_PROVIDER = {
	provide: Analytics,
	useFactory: defaultAnalyticsInstanceFactory,
	deps: [
		[new Optional(), PROVIDED_ANALYTICS_INSTANCES],
		FirebaseApp,
		PLATFORM_ID
	]
};
var AnalyticsModule = class AnalyticsModule {
	constructor(_screenTrackingService, _userTrackingService) {
		registerVersion("angularfire", VERSION$1.full, "analytics");
	}
	static ɵfac = function AnalyticsModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AnalyticsModule)(ɵɵinject(ScreenTrackingService, 8), ɵɵinject(UserTrackingService, 8));
	};
	static ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({ type: AnalyticsModule });
	static ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ providers: [DEFAULT_ANALYTICS_INSTANCE_PROVIDER, ANALYTICS_INSTANCES_PROVIDER] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnalyticsModule, [{
		type: NgModule,
		args: [{ providers: [DEFAULT_ANALYTICS_INSTANCE_PROVIDER, ANALYTICS_INSTANCES_PROVIDER] }]
	}], () => [{
		type: ScreenTrackingService,
		decorators: [{ type: Optional }]
	}, {
		type: UserTrackingService,
		decorators: [{ type: Optional }]
	}], null);
})();
function provideAnalytics(fn, ...deps) {
	registerVersion("angularfire", VERSION$1.full, "analytics");
	return makeEnvironmentProviders([
		DEFAULT_ANALYTICS_INSTANCE_PROVIDER,
		ANALYTICS_INSTANCES_PROVIDER,
		{
			provide: PROVIDED_ANALYTICS_INSTANCES,
			useFactory: analyticsInstanceFactory(fn),
			multi: true,
			deps: [
				NgZone,
				Injector,
				PLATFORM_ID,
				ɵAngularFireSchedulers,
				FirebaseApps,
				...deps
			]
		}
	]);
}
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/analytics/fire-analytics.service.js
var logErrOptions$1 = {
	show: false,
	feedback: false
};
var FireAnalyticsService = class FireAnalyticsService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.analytics = inject(Analytics);
		this.logError = (e, m) => this.errorLogger.logError(e, m, logErrOptions$1);
		if (!this.errorLogger) console.error(`FireAnalyticsService() - !errorLogger`);
		if (!this.analytics) console.error(`FireAnalyticsService() - !analytics`);
	}
	logEvent(eventName, eventParams, options) {
		try {
			logEvent(this.analytics, eventName, eventParams, options);
		} catch (e) {
			this.logError(e, "Failed to log event to Firebase analytics");
		}
	}
	setCurrentScreen(screenName, options) {
		try {
			const args = { screenName };
			logEvent(this.analytics, "$screen_view", args, options);
		} catch (e) {
			this.logError(e, "Failed to log screen view to Firebase analytics");
		}
	}
	identify(userID, userPropertiesToSet, userPropertiesToSetOnce) {
		try {
			setUserId(this.analytics, userID);
		} catch (e) {
			this.logError(e, "Failed to set user id in Firebase analytics");
		}
		const customProperties = {};
		if (userPropertiesToSet) Object.keys(userPropertiesToSet).forEach((k) => customProperties[k] = userPropertiesToSet[k]);
		if (userPropertiesToSetOnce) Object.keys(userPropertiesToSetOnce).forEach((k) => customProperties[k] = userPropertiesToSetOnce[k]);
		try {
			setUserProperties(this.analytics, customProperties);
		} catch (e) {
			this.logError(e, "Failed to set user props in Firebase analytics");
		}
	}
	loggedOut() {
		try {
			setUserId(this.analytics, null);
		} catch (e) {
			this.logError(e, "Failed to logout user from Firebase analytics");
		}
	}
	static {
		this.ɵfac = function FireAnalyticsService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || FireAnalyticsService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: FireAnalyticsService,
			factory: FireAnalyticsService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FireAnalyticsService, [{ type: Injectable }], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/analytics/gtag-analytics.service.js
var logErrOptions = {
	show: false,
	feedback: false
};
var CONSENT_GATED_REGIONS = [
	"AT",
	"BE",
	"BG",
	"HR",
	"CY",
	"CZ",
	"DK",
	"EE",
	"FI",
	"FR",
	"DE",
	"GR",
	"HU",
	"IE",
	"IT",
	"LV",
	"LT",
	"LU",
	"MT",
	"NL",
	"PL",
	"PT",
	"RO",
	"SK",
	"SI",
	"ES",
	"SE",
	"IS",
	"LI",
	"NO",
	"GB"
];
/**
* Google Analytics (GA4) backend for the Sneat AnalyticsService fan-out.
*
* Uses gtag.js directly (not @angular/fire/analytics) so it can report to the
* app's own per-domain GA4 property — the same property/stream its marketing
* landing already uses — instead of the shared Firebase-linked property. Every
* hit carries `surface: 'app'` so in-app usage is separable from landing
* traffic within the one shared stream while keeping a single client_id (so the
* landing -> app funnel stays intact).
*
* Instantiated by provideSneatAnalytics() with the app's measurement ID.
*/
var GtagAnalyticsService = class {
	constructor(measurementId) {
		this.measurementId = measurementId;
		this.errorLogger = inject(ErrorLogger);
		this.router = inject(Router);
		this.gtag = () => void 0;
		this.logError = (e, m) => this.errorLogger.logError(e, m, logErrOptions);
		this.init();
	}
	init() {
		try {
			const w = window;
			const dataLayer = w.dataLayer = w.dataLayer ?? [];
			this.gtag = (...args) => {
				dataLayer.push(args);
			};
			this.gtag("js", /* @__PURE__ */ new Date());
			this.gtag("consent", "default", { analytics_storage: "granted" });
			this.gtag("consent", "default", {
				analytics_storage: "denied",
				region: CONSENT_GATED_REGIONS
			});
			const script = document.createElement("script");
			script.async = true;
			script.src = "https://www.googletagmanager.com/gtag/js?id=" + this.measurementId;
			document.head.appendChild(script);
			this.gtag("config", this.measurementId, {
				send_page_view: false,
				allow_google_signals: false,
				allow_ad_personalization_signals: false
			});
			this.gtag("set", { surface: "app" });
			this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => this.setCurrentScreen(e.urlAfterRedirects));
		} catch (e) {
			this.logError(e, "Failed to init Google Analytics (gtag)");
		}
	}
	logEvent(eventName, eventParams) {
		try {
			this.gtag("event", eventName, eventParams);
		} catch (e) {
			this.logError(e, "Failed to log event to Google Analytics");
		}
	}
	setCurrentScreen(screenName) {
		try {
			this.gtag("event", "page_view", { page_path: screenName });
		} catch (e) {
			this.logError(e, "Failed to log page_view to Google Analytics");
		}
	}
	identify(userID, userPropertiesToSet, userPropertiesToSetOnce) {
		try {
			this.gtag("config", this.measurementId, { user_id: userID });
			const props = {
				...userPropertiesToSet,
				...userPropertiesToSetOnce
			};
			if (Object.keys(props).length) this.gtag("set", "user_properties", props);
		} catch (e) {
			this.logError(e, "Failed to set user id in Google Analytics");
		}
	}
	loggedOut() {
		try {
			this.gtag("config", this.measurementId, { user_id: void 0 });
		} catch (e) {
			this.logError(e, "Failed to clear user id in Google Analytics");
		}
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/analytics/multi-analytics.service.js
var MultiAnalyticsService = class {
	constructor(as) {
		this.as = as;
		console.log(`MultiAnalyticsService..constructor() as=[${as.map((a) => a.constructor.name).join(",")}]`);
	}
	identify(userID, userPropsToSet, userPropsToSetOnce) {
		this.as.forEach((as) => setTimeout(() => as.identify(userID, userPropsToSet, userPropsToSetOnce)));
	}
	logEvent(eventName, eventParams, options) {
		this.as.forEach((as) => setTimeout(() => as.logEvent(eventName, eventParams, options)));
	}
	setCurrentScreen(screenName, options) {
		this.as.forEach((as) => as.setCurrentScreen(screenName, options));
	}
	loggedOut() {
		this.as.forEach((as) => setTimeout(() => as.loggedOut()));
	}
};
//#endregion
//#region node_modules/.pnpm/posthog-js@1.393.0/node_modules/posthog-js/dist/module.js
var t = "undefined" != typeof window ? window : void 0;
var e = "undefined" != typeof globalThis ? globalThis : t;
"undefined" == typeof self && (e.self = e), "undefined" == typeof File && (e.File = function() {});
var i = null == e ? void 0 : e.navigator;
var r = null == e ? void 0 : e.document;
var s = null == e ? void 0 : e.location;
var n = null == e ? void 0 : e.fetch;
var o = null != e && e.XMLHttpRequest && "withCredentials" in new e.XMLHttpRequest() ? e.XMLHttpRequest : void 0;
var a = null == e ? void 0 : e.AbortController;
var l = null == e ? void 0 : e.CompressionStream;
var u = null == i ? void 0 : i.userAgent;
var h = null != t ? t : {};
var d = "1.393.0";
var v = {
	DEBUG: !1,
	LIB_VERSION: d,
	LIB_NAME: "web",
	JS_SDK_VERSION: d
};
function c(t, e, i, r, s, n, o) {
	try {
		var a = t[n](o), l = a.value;
	} catch (t) {
		i(t);
		return;
	}
	a.done ? e(l) : Promise.resolve(l).then(r, s);
}
function p(t) {
	return function() {
		var e = this, i = arguments;
		return new Promise((function(r, s) {
			var n = t.apply(e, i);
			function o(t) {
				c(n, r, s, o, a, "next", t);
			}
			function a(t) {
				c(n, r, s, o, a, "throw", t);
			}
			o(void 0);
		}));
	};
}
function f() {
	return f = Object.assign ? Object.assign.bind() : function(t) {
		for (var e = 1; arguments.length > e; e++) {
			var i = arguments[e];
			for (var r in i) ({}).hasOwnProperty.call(i, r) && (t[r] = i[r]);
		}
		return t;
	}, f.apply(null, arguments);
}
function _(t, e) {
	if (null == t) return {};
	var i = {};
	for (var r in t) if ({}.hasOwnProperty.call(t, r)) {
		if (-1 !== e.indexOf(r)) continue;
		i[r] = t[r];
	}
	return i;
}
var g = (t) => {
	if ("string" != typeof t) return t;
	try {
		return JSON.parse(t);
	} catch (e) {
		return t;
	}
};
function m(t) {
	return "string" == typeof t || t;
}
function y(t) {
	return "string" == typeof t ? t : void 0;
}
var b;
var w = function(t) {
	return t.AnonymousId = "anonymous_id", t.DistinctId = "distinct_id", t.Props = "props", t.EnablePersonProcessing = "enable_person_processing", t.PersonMode = "person_mode", t.FeatureFlagDetails = "feature_flag_details", t.FeatureFlags = "feature_flags", t.FeatureFlagPayloads = "feature_flag_payloads", t.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", t.BootstrapFeatureFlags = "bootstrap_feature_flags", t.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", t.OverrideFeatureFlags = "override_feature_flags", t.Queue = "queue", t.LogsQueue = "logs_queue", t.OptedOut = "opted_out", t.SessionId = "session_id", t.SessionStartTimestamp = "session_start_timestamp", t.SessionLastTimestamp = "session_timestamp", t.PersonProperties = "person_properties", t.GroupProperties = "group_properties", t.InstalledAppBuild = "installed_app_build", t.InstalledAppVersion = "installed_app_version", t.SessionReplay = "session_replay", t.SurveyLastSeenDate = "survey_last_seen_date", t.SurveysSeen = "surveys_seen", t.Surveys = "surveys", t.RemoteConfig = "remote_config", t.FlagsEndpointWasHit = "flags_endpoint_was_hit", t.DeviceId = "device_id", t;
}({});
var E = function(t) {
	return t.GZipJS = "gzip-js", t.Base64 = "base64", t;
}({});
var x = [
	"$snapshot",
	"$pageview",
	"$pageleave",
	"$set",
	"survey dismissed",
	"survey sent",
	"survey shown",
	"$identify",
	"$groupidentify",
	"$create_alias",
	"$$client_ingestion_warning",
	"$web_experiment_applied",
	"$feature_enrollment_update",
	"$feature_flag_called"
];
var S = ["token"];
var T = "NativeGzipValidationError";
var k = (t) => t.length >= 2 && 31 === t[0] && 139 === t[1];
var R = (t) => !(!t || "object" != typeof t) && "NotReadableError" === ("name" in t ? String(t.name) : "");
var P = (t) => {
	var e = /* @__PURE__ */ new Error("Native gzip produced invalid output: " + t);
	throw e.name = T, e;
};
var I = function() {
	var t = p((function* (t, e) {
		18 > t.size && P("too-short");
		var i = new Uint8Array(yield t.slice(0, 10).arrayBuffer());
		k(i) && 8 === i[2] || P("invalid-header");
		var r = new DataView(yield t.slice(t.size - 8).arrayBuffer());
		r.getUint32(0, !0) !== ((t) => {
			for (var e = (() => {
				if (b) return b;
				b = [];
				for (var t = 0; 256 > t; t++) {
					for (var e = t, i = 0; 8 > i; i++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
					b[t] = e >>> 0;
				}
				return b;
			})(), i = 4294967295, r = 0; t.length > r; r++) i = e[255 & (i ^ t[r])] ^ i >>> 8;
			return (4294967295 ^ i) >>> 0;
		})(e) && P("invalid-crc");
		var s = e.length >>> 0;
		r.getUint32(4, !0) !== s && P("invalid-size");
	}));
	return function(e, i) {
		return t.apply(this, arguments);
	};
}();
function O() {
	return O = p((function* (t, e, i) {
		void 0 === e && (e = !0);
		try {
			var r = new TextEncoder().encode(t), s = new CompressionStream("gzip"), n = s.writable.getWriter(), o = n.write(r).then((() => n.close())).catch(function() {
				var t = p((function* (t) {
					try {
						yield n.abort(t);
					} catch (t) {}
					throw t;
				}));
				return function(e) {
					return t.apply(this, arguments);
				};
			}()), a = new Response(s.readable).blob(), [l] = yield Promise.all([a, o]);
			return yield I(l, r), l;
		} catch (t) {
			if (null != i && i.rethrow) throw t;
			return e && console.error("Failed to gzip compress data", t), null;
		}
	})), O.apply(this, arguments);
}
var C = [
	"amazonbot",
	"amazonproductbot",
	"app.hypefactors.com",
	"applebot",
	"archive.org_bot",
	"awariobot",
	"backlinksextendedbot",
	"baiduspider",
	"bingbot",
	"bingpreview",
	"chrome-lighthouse",
	"dataforseobot",
	"deepscan",
	"duckduckbot",
	"facebookexternal",
	"facebookcatalog",
	"http://yandex.com/bots",
	"hubspot",
	"ia_archiver",
	"leikibot",
	"linkedinbot",
	"meta-externalagent",
	"mj12bot",
	"msnbot",
	"nessus",
	"petalbot",
	"pinterest",
	"prerender",
	"rogerbot",
	"screaming frog",
	"sebot-wa",
	"sitebulb",
	"slackbot",
	"slurp",
	"trendictionbot",
	"turnitin",
	"twitterbot",
	"vercel-screenshot",
	"vercelbot",
	"yahoo! slurp",
	"yandexbot",
	"zoombot",
	"bot.htm",
	"bot.php",
	"(bot;",
	"bot/",
	"crawler",
	"ahrefsbot",
	"ahrefssiteaudit",
	"semrushbot",
	"siteauditbot",
	"splitsignalbot",
	"gptbot",
	"oai-searchbot",
	"chatgpt-user",
	"perplexitybot",
	"better uptime bot",
	"sentryuptimebot",
	"uptimerobot",
	"headlesschrome",
	"cypress",
	"google-hoteladsverifier",
	"adsbot-google",
	"apis-google",
	"duplexweb-google",
	"feedfetcher-google",
	"google favicon",
	"google web preview",
	"google-read-aloud",
	"googlebot",
	"googleother",
	"google-cloudvertexbot",
	"googleweblight",
	"mediapartners-google",
	"storebot-google",
	"google-inspectiontool",
	"bytespider"
];
var A = function(t, e) {
	if (void 0 === e && (e = []), !t) return !1;
	var i = t.toLowerCase();
	return C.concat(e).some(((t) => {
		var e = t.toLowerCase();
		return -1 !== i.indexOf(e);
	}));
};
function F(t, e) {
	return -1 !== t.indexOf(e);
}
var M = function(t) {
	return t.trim();
};
var D = function(t) {
	return t.replace(/^\$/, "");
};
var L = Object.prototype;
var N = L.hasOwnProperty;
var U = L.toString;
var j = Array.isArray || function(t) {
	return "[object Array]" === U.call(t);
};
var B = (t) => "function" == typeof t;
var z = (t) => t === Object(t) && !j(t);
var H = (t) => {
	if (z(t)) {
		for (var e in t) if (N.call(t, e)) return !1;
		return !0;
	}
	return !1;
};
var q = (t) => void 0 === t;
var V = (t) => "[object String]" == U.call(t);
var G = (t) => V(t) && 0 === t.trim().length;
var W = (t) => null === t;
var Y = (t) => q(t) || W(t);
var K = (t) => "[object Number]" == U.call(t) && t == t;
var J = (t) => K(t) && t > 0;
var Q = (t) => "[object Boolean]" === U.call(t);
var X = (t) => t instanceof FormData;
var Z = (t) => F(x, t);
var tt = (t) => F(S, t);
function et(t) {
	return null === t || "object" != typeof t;
}
function it(t, e) {
	return {}.toString.call(t) === "[object " + e + "]";
}
function rt(t) {
	return "undefined" != typeof Event && function(t, e) {
		try {
			return t instanceof e;
		} catch (t) {
			return !1;
		}
	}(t, Event);
}
var st = [
	!0,
	"true",
	1,
	"1",
	"yes"
];
var nt = (t) => F(st, t);
var ot = [
	!1,
	"false",
	0,
	"0",
	"no"
];
function at(t, e, i, r, s) {
	return e > i && (r.warn("min cannot be greater than max."), e = i), K(t) ? t > i ? (r.warn(" cannot be  greater than max: " + i + ". Using max value instead."), i) : e > t ? (r.warn(" cannot be less than min: " + e + ". Using min value instead."), e) : t : (r.warn(" must be a number. using max or fallback. max: " + i + ", fallback: " + s), at(s || i, e, i, r));
}
var lt = class {
	constructor(t) {
		this.Ee = {}, this.Pe = t.Pe, this.Fe = at(t.bucketSize, 0, 100, t.Ae), this.$e = at(t.refillRate, 0, this.Fe, t.Ae), this.De = at(t.refillInterval, 0, 864e5, t.Ae);
	}
	Ne(t, e) {
		var i = Math.floor((e - t.lastAccess) / this.De);
		i > 0 && (t.tokens = Math.min(t.tokens + i * this.$e, this.Fe), t.lastAccess = t.lastAccess + i * this.De);
	}
	consumeRateLimit(t) {
		var e, i = Date.now(), r = String(t), s = this.Ee[r];
		return s ? this.Ne(s, i) : this.Ee[r] = s = {
			tokens: this.Fe,
			lastAccess: i
		}, 0 === s.tokens || (s.tokens--, 0 === s.tokens && (null == (e = this.Pe) || e.call(this, t)), 0 === s.tokens);
	}
	stop() {
		this.Ee = {};
	}
};
var ut = "Mobile";
var ht = "iOS";
var dt = "Android";
var vt = "Tablet";
var ct = dt + " " + vt;
var pt = "iPad";
var ft = "Apple";
var _t = ft + " Watch";
var gt = "Safari";
var mt = "BlackBerry";
var yt = "Samsung";
var bt = yt + "Browser";
var wt = yt + " Internet";
var Et = "Chrome";
var xt = Et + " OS";
var St = Et + " " + ht;
var Tt = "Internet Explorer";
var $t = Tt + " " + ut;
var kt = "Opera";
var Rt = kt + " Mini";
var Pt = "Edge";
var It = "Microsoft " + Pt;
var Ot = "Firefox";
var Ct = Ot + " " + ht;
var At = "Nintendo";
var Ft = "PlayStation";
var Mt = "Xbox";
var Dt = dt + " " + ut;
var Lt = ut + " " + gt;
var Nt = "Windows";
var Ut = Nt + " Phone";
var jt = "Nokia";
var Bt = "Ouya";
var zt = "Generic";
var Ht = zt + " " + ut.toLowerCase();
var qt = zt + " " + vt.toLowerCase();
var Vt = "Konqueror";
var Gt = "Oculus Browser";
var Wt = "Vivaldi";
var Yt = "Yandex";
var Kt = "Whale";
var Jt = "DuckDuckGo";
var Qt = "Pale Moon";
var Xt = "Waterfox";
var Zt = "Brave";
var te = "Google Search App";
var ee = "(\\d+(\\.\\d+)?)";
var ie = new RegExp("Version/" + ee);
var re = new RegExp(Mt, "i");
var se = new RegExp(Ft + " \\w+", "i");
var ne = new RegExp(At + " \\w+", "i");
var oe = new RegExp(mt + "|PlayBook|BB10", "i");
var ae = {
	"NT3.51": "NT 3.11",
	"NT4.0": "NT 4.0",
	"5.0": "2000",
	5.1: "XP",
	5.2: "XP",
	"6.0": "Vista",
	6.1: "7",
	6.2: "8",
	6.3: "8.1",
	6.4: "10",
	"10.0": "10"
};
var le = function(t, e, i, r) {
	e = e || "";
	return function(t) {
		return null != t && t.brave ? Zt : null;
	}(i) || (null != r && r.detectGoogleSearchApp && F(t, "GSA/") ? te : F(t, " OPR/") && F(t, "Mini") ? Rt : F(t, " OPR/") ? kt : oe.test(t) ? mt : F(t, "IE" + ut) || F(t, "WPDesktop") ? $t : F(t, "OculusBrowser") ? Gt : F(t, bt) ? wt : F(t, Pt) || F(t, "Edg/") ? It : F(t, Wt + "/") ? Wt : F(t, "YaBrowser/") ? Yt : F(t, Kt + "/") ? Kt : F(t, Jt + "/") || F(t, "Ddg/") ? Jt : F(t, "FBIOS") ? "Facebook " + ut : F(t, "UCWEB") || F(t, "UCBrowser") ? "UC Browser" : F(t, "CriOS") ? St : F(t, "CrMo") || F(t, Et) ? Et : F(t, dt) && F(t, gt) ? Dt : F(t, "FxiOS") ? Ct : F(t.toLowerCase(), Vt.toLowerCase()) ? Vt : F(t, Zt + "/") ? Zt : ((t, e) => e && F(e, ft) || function(t) {
		return F(t, gt) && !F(t, Et) && !F(t, dt);
	}(t))(t, e) ? F(t, ut) ? Lt : gt : F(t, "PaleMoon/") ? Qt : F(t, Xt + "/") ? Xt : F(t, Ot) ? Ot : F(t, "MSIE") || F(t, "Trident/") ? Tt : F(t, "Gecko") ? Ot : "");
};
var ue = {
	[$t]: [new RegExp("rv:" + ee)],
	[It]: [new RegExp(Pt + "?\\/" + ee)],
	[Et]: [new RegExp("(" + Et + "|CrMo)\\/" + ee)],
	[St]: [new RegExp("CriOS\\/" + ee)],
	"UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/" + ee)],
	[gt]: [ie],
	[Lt]: [ie],
	[kt]: [new RegExp("(Opera|OPR)\\/" + ee)],
	[Ot]: [new RegExp(Ot + "\\/" + ee)],
	[Ct]: [new RegExp("FxiOS\\/" + ee)],
	[Vt]: [new RegExp("Konqueror[:/]?" + ee, "i")],
	[mt]: [new RegExp(mt + " " + ee), ie],
	[Dt]: [new RegExp("android\\s" + ee, "i")],
	[wt]: [new RegExp(bt + "\\/" + ee)],
	[Gt]: [new RegExp("OculusBrowser\\/" + ee)],
	[Wt]: [new RegExp(Wt + "\\/" + ee)],
	[Yt]: [new RegExp("YaBrowser\\/" + ee)],
	[Kt]: [new RegExp(Kt + "\\/" + ee)],
	[Zt]: [new RegExp(Zt + "\\/" + ee)],
	[Jt]: [new RegExp("(DuckDuckGo|Ddg)\\/" + ee)],
	[Qt]: [new RegExp("PaleMoon\\/" + ee)],
	[Xt]: [new RegExp(Xt + "\\/" + ee)],
	[te]: [new RegExp("GSA\\/" + ee)],
	[Tt]: [new RegExp("(rv:|MSIE )" + ee)],
	Mozilla: [new RegExp("rv:" + ee)]
};
var he = function(t, e, i, r) {
	var n = ue[le(t, e, i, r)];
	if (q(n)) return null;
	for (var o = 0; n.length > o; o++) {
		var a = t.match(n[o]);
		if (a) return parseFloat(a[a.length - 2]);
	}
	return null;
};
var de = [
	[new RegExp(Mt + "; " + Mt + " (.*?)[);]", "i"), (t) => [Mt, t && t[1] || ""]],
	[new RegExp(At, "i"), [At, ""]],
	[new RegExp(Ft, "i"), [Ft, ""]],
	[oe, [mt, ""]],
	[new RegExp(Nt, "i"), (t, e) => {
		if (/Phone/.test(e) || /WPDesktop/.test(e)) return [Ut, ""];
		if (new RegExp(ut).test(e) && !/IEMobile\b/.test(e)) return [Nt + " " + ut, ""];
		var i = /Windows NT ([0-9.]+)/i.exec(e);
		if (i && i[1]) {
			var r = ae[i[1]] || "";
			return /arm/i.test(e) && (r = "RT"), [Nt, r];
		}
		return [Nt, ""];
	}],
	[/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (t) => t && t[3] ? [ht, [
		t[3],
		t[4],
		t[5] || "0"
	].join(".")] : [ht, ""]],
	[/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (t) => {
		var e = "";
		return t && t.length >= 3 && (e = q(t[2]) ? t[3] : t[2]), ["watchOS", e];
	}],
	[new RegExp("(" + dt + " (\\d+)\\.(\\d+)\\.?(\\d+)?|" + dt + ")", "i"), (t) => t && t[2] ? [dt, [
		t[2],
		t[3],
		t[4] || "0"
	].join(".")] : [dt, ""]],
	[/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (t) => {
		var e = ["Mac OS X", ""];
		return t && t[1] && (e[1] = [
			t[1],
			t[2],
			t[3] || "0"
		].join(".")), e;
	}],
	[/Mac/i, ["Mac OS X", ""]],
	[/CrOS/, [xt, ""]],
	[/Linux|debian/i, ["Linux", ""]]
];
var ve = function(t) {
	return ne.test(t) ? At : se.test(t) ? Ft : re.test(t) ? Mt : new RegExp(Bt, "i").test(t) ? Bt : new RegExp("(" + Ut + "|WPDesktop)", "i").test(t) ? Ut : /iPad/.test(t) ? pt : /iPod/.test(t) ? "iPod Touch" : /iPhone/.test(t) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(t) ? _t : oe.test(t) ? mt : /(kobo)\s(ereader|touch)/i.test(t) ? "Kobo" : new RegExp(jt, "i").test(t) ? jt : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(t) || /(kf[a-z]+)( bui|\)).+silk\//i.test(t) ? "Kindle Fire" : /(Android|ZTE)/i.test(t) ? new RegExp(ut).test(t) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(t) || /pixel[\daxl ]{1,6}/i.test(t) && !/pixel c/i.test(t) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(t) || /lmy47v/i.test(t) && !/QTAQZ3/i.test(t) ? dt : ct : new RegExp("(pda|" + ut + ")", "i").test(t) ? Ht : new RegExp(vt, "i").test(t) && !new RegExp(vt + " pc", "i").test(t) ? qt : "";
};
var ce = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function pe(t, e) {
	return "string" == typeof (i = t) && ce.test(i) ? t : e();
	var i;
}
function fe(t) {
	return t ? t.split("#")[0] : t;
}
function _e(t, e) {
	var i = setTimeout(t, e);
	return null != i && i.unref && i?.unref(), i;
}
var ge = (t) => t instanceof Error;
var me = {
	trace: {
		text: "TRACE",
		number: 1
	},
	debug: {
		text: "DEBUG",
		number: 5
	},
	info: {
		text: "INFO",
		number: 9
	},
	warn: {
		text: "WARN",
		number: 13
	},
	error: {
		text: "ERROR",
		number: 17
	},
	fatal: {
		text: "FATAL",
		number: 21
	}
};
var ye = me.info;
function be(t) {
	if (Q(t)) return { boolValue: t };
	if ("number" == typeof t) return Number.isFinite(t) ? Number.isInteger(t) ? { intValue: t } : { doubleValue: t } : { stringValue: String(t) };
	if ("string" == typeof t) return { stringValue: t };
	if (j(t)) return { arrayValue: { values: t.map(((t) => be(t))) } };
	try {
		return { stringValue: JSON.stringify(t) };
	} catch (e) {
		return { stringValue: String(t) };
	}
}
function we(t) {
	var e = [];
	for (var i in t) {
		var r = t[i];
		W(r) || q(r) || e.push({
			key: i,
			value: be(r)
		});
	}
	return e;
}
function Ee(t, e) {
	var { text: r, number: s } = me[t.level || "info"] || ye, n = String(Date.now()) + "000000", o = {};
	e.distinctId && (o.posthogDistinctId = e.distinctId), e.sessionId && (o.sessionId = e.sessionId), e.currentUrl && (o["url.full"] = e.currentUrl), e.screenName && (o["screen.name"] = e.screenName), e.appState && (o["app.state"] = e.appState), e.activeFeatureFlags && e.activeFeatureFlags.length > 0 && (o.feature_flags = e.activeFeatureFlags);
	var a = f({}, o, t.attributes || {}), l = {
		timeUnixNano: n,
		observedTimeUnixNano: n,
		severityNumber: s,
		severityText: r,
		body: { stringValue: t.body },
		attributes: we(a)
	};
	return t.trace_id && (l.traceId = t.trace_id), t.span_id && (l.spanId = t.span_id), q(t.trace_flags) || (l.flags = t.trace_flags), l;
}
function xe(t, e, i) {
	return f({}, t.resourceAttributes, { "service.name": t.serviceName || "unknown_service" }, t.environment && { "deployment.environment": t.environment }, t.serviceVersion && { "service.version": t.serviceVersion }, {
		"telemetry.sdk.name": e,
		"telemetry.sdk.version": i
	});
}
function Se(t, e, i, r) {
	return { resourceLogs: [{
		resource: { attributes: we(e) },
		scopeLogs: [{
			scope: {
				name: i,
				version: r
			},
			logRecords: t
		}]
	}] };
}
var Te = class {
	constructor(t, e, i, r, s, n, o) {
		var a;
		void 0 === n && (n = () => Promise.resolve()), this._instance = t, this.Se = e, this.Ae = i, this.qe = r, this.je = s, this.Be = n, this.He = o, this.Ue = null, this.ze = 0, this.Ve = 0, this.We = 0, this.Ge = 0, this.Ze = !1, this.Qe = e.maxBufferSize, this.Je = Math.max(null !== (a = e.maxQueueSize) && void 0 !== a ? a : e.maxBufferSize, e.maxBufferSize), this.Ye = e.flushIntervalMs, this.Ke = e.maxBatchRecordsPerPost, this.Xe = e.rateCapWindowMs, this.et = e.maxLogsPerInterval;
	}
	reset() {
		this.tt(), this.Ue = null, this.We = 0, this.Ge = 0, this.Ze = !1, this.ze = 0, this.Ve = 0, this.Ke = this.Se.maxBatchRecordsPerPost;
	}
	onReconnect() {
		this.Ve = 0, this.rt();
	}
	captureLog(t) {
		if (!this._instance.isDisabled && !this._instance.optedOut && null != t && t.body) {
			var e = this.it(t);
			if (null !== e) if (e.body) {
				if (this.nt()) {
					var i = { record: Ee(e, this.qe()) };
					this.je((() => this.st(i)));
				}
			} else this.Ae.info("Log was rejected in beforeSend function");
		}
	}
	it(t) {
		var e = this.Se.beforeSend;
		if (!e) return t;
		var i = j(e) ? e : [e], r = t;
		for (var s of i) try {
			var n = s(r);
			if (!n) return this.Ae.info("Log was rejected in beforeSend function"), null;
			r = n;
		} catch (t) {
			return this.Ae.error("Error in beforeSend function for log:", t), null;
		}
		return r;
	}
	nt() {
		if (void 0 === this.et) return !0;
		var t = Date.now(), e = t - this.We;
		return this.Xe > e && e >= 0 || (this.We = t, this.Ge = 0, this.Ze = !1), this.et > this.Ge ? (this.Ge++, !0) : (this.Ze || (this.Ae.warn("captureLog dropping logs: exceeded " + this.et + " logs per " + this.Xe + "ms"), this.Ze = !0), !1);
	}
	flush() {
		var t = this;
		return p((function* () {
			if (!t._instance.isDisabled) return t.Ue || (t.Ue = t.ot().finally((() => {
				t.Ue = null;
			}))), t.Ue;
		}))();
	}
	ot() {
		var t = this;
		return p((function* () {
			var e;
			t.tt();
			var i = null !== (e = t._instance.getPersistedProperty(w.LogsQueue)) && void 0 !== e ? e : [];
			if (0 !== i.length) for (var r = i.length, s = 0; i.length > 0 && r > s;) {
				var n, o;
				t.ze = 0;
				var a = Math.min(i.length, t.Ke), l = i.slice(0, a), u = Se(l.map(((t) => t.record)), t.ut(), null !== (n = t.He) && void 0 !== n ? n : t._instance.getLibraryId(), t._instance.getLibraryVersion()), h = yield t._instance.ht(u);
				if ("too-large" === h.kind && l.length > 1) t.Ke = Math.max(1, Math.floor(l.length / 2)), t.Ae.warn("Received 413 when sending logs batch of size " + l.length + ", reducing batch size to " + t.Ke);
				else {
					if ("retry-later" === h.kind) throw h.error;
					if ("too-large" === h.kind ? t.Ae.warn("Dropping a single log record after 413 with batch size 1 — the record is larger than the server cap and cannot be split further.") : "ok" === h.kind && t.Se.maxBatchRecordsPerPost > t.Ke && (t.Ke = Math.min(t.Se.maxBatchRecordsPerPost, t.Ke + 1)), yield t.dt(l.length), i = null !== (o = t._instance.getPersistedProperty(w.LogsQueue)) && void 0 !== o ? o : [], s += l.length, "fatal" === h.kind) throw h.error;
				}
			}
		}))();
	}
	dt(t) {
		var e = this;
		return p((function* () {
			var i, r = Math.max(0, t - e.ze), s = null !== (i = e._instance.getPersistedProperty(w.LogsQueue)) && void 0 !== i ? i : [];
			e._instance.setPersistedProperty(w.LogsQueue, s.slice(r)), yield e.Be();
		}))();
	}
	ut() {
		return xe(this.Se, this._instance.getLibraryId(), this._instance.getLibraryVersion());
	}
	st(t) {
		var e;
		if (!this._instance.optedOut) {
			var i = null !== (e = this._instance.getPersistedProperty(w.LogsQueue)) && void 0 !== e ? e : [];
			this.Je > i.length || (i.shift(), this.ze++, this.Ae.info("Logs queue is full, dropping oldest record.")), i.push(t), this._instance.setPersistedProperty(w.LogsQueue, i), this.Qe > i.length ? this.ct() : this.rt();
		}
	}
	ct(t) {
		void 0 === t && (t = this.Ye), this.vt || (this.vt = _e((() => {
			this.vt = void 0, this.rt();
		}), t));
	}
	ft() {
		var t = Math.min(Math.max(0, this.Ve - 1), 6);
		return this.Ye * Math.pow(2, t);
	}
	yt() {
		var t = this._instance.getPersistedProperty(w.LogsQueue);
		return !!t && t.length > 0;
	}
	shutdown(t) {
		var e = this;
		return p((function* () {
			e.tt();
			var i = e.flush().catch((() => {}));
			void 0 !== t ? yield Promise.race([i, new Promise(((e) => _e(e, t)))]) : yield i;
		}))();
	}
	flushWithTimeout(t) {
		var e = this;
		return p((function* () {
			var i = !1, r = e.flush(), s = new Promise(((e) => _e((() => {
				i = !0, e();
			}), t)));
			try {
				yield Promise.race([r, s]);
			} finally {
				i && r.catch((() => {}));
			}
		}))();
	}
	rt() {
		this.flush().then((() => {
			this.Ve = 0;
		}), ((t) => {
			this.Ve++, this.Ae.error("PostHog logs flush failed:", t);
		})).finally((() => {
			!this._instance.isDisabled && this.yt() && this.ct(this.ft());
		}));
	}
	tt() {
		this.vt && (clearTimeout(this.vt), this.vt = void 0);
	}
};
var $e;
var ke;
var Re;
function Pe(t) {
	var e = globalThis._posthogChunkIds;
	if (e) {
		var i = Object.keys(e);
		return Re && i.length === ke || (ke = i.length, Re = i.reduce(((i, r) => {
			$e || ($e = {});
			var s = $e[r];
			if (s) i[s[0]] = s[1];
			else for (var n = t(r), o = n.length - 1; o >= 0; o--) {
				var a = n[o], l = null == a ? void 0 : a.filename, u = e[r];
				if (l && u) {
					i[l] = u, $e[r] = [l, u];
					break;
				}
			}
			return i;
		}), {})), Re;
	}
}
var Ie = class {
	constructor(t, e, i) {
		void 0 === i && (i = []), this.coercers = t, this.stackParser = e, this.modifiers = i;
	}
	buildFromUnknown(t, e) {
		void 0 === e && (e = {});
		var i = e && e.mechanism || {
			handled: !0,
			type: "generic"
		}, r = this.buildCoercingContext(i, e, 0).apply(t), s = this.buildParsingContext(e), n = this.parseStacktrace(r, s);
		return {
			$exception_list: this.convertToExceptionList(n, i),
			$exception_level: "error"
		};
	}
	modifyFrames(t) {
		var e = this;
		return p((function* () {
			for (var i of t) i.stacktrace && i.stacktrace.frames && j(i.stacktrace.frames) && (i.stacktrace.frames = yield e.applyModifiers(i.stacktrace.frames));
			return t;
		}))();
	}
	coerceFallback(t) {
		var e;
		return {
			type: "Error",
			value: "Unknown error",
			stack: null == (e = t.syntheticException) ? void 0 : e.stack,
			synthetic: !0
		};
	}
	parseStacktrace(t, e) {
		var i, r;
		return null != t.cause && (i = this.parseStacktrace(t.cause, e)), "" != t.stack && null != t.stack && (r = this.applyChunkIds(this.stackParser(t.stack, t.synthetic ? e.skipFirstLines : 0), e.chunkIdMap)), f({}, t, {
			cause: i,
			stack: r
		});
	}
	applyChunkIds(t, e) {
		return t.map(((t) => (t.filename && e && (t.chunk_id = e[t.filename]), t)));
	}
	applyCoercers(t, e) {
		for (var i of this.coercers) if (i.match(t)) return i.coerce(t, e);
		return this.coerceFallback(e);
	}
	applyModifiers(t) {
		var e = this;
		return p((function* () {
			var i = t;
			for (var r of e.modifiers) i = yield r(i);
			return i;
		}))();
	}
	convertToExceptionList(t, e) {
		var i, r, s, n = {
			type: t.type,
			value: t.value,
			mechanism: {
				type: null !== (i = e.type) && void 0 !== i ? i : "generic",
				handled: null === (r = e.handled) || void 0 === r || r,
				synthetic: null !== (s = t.synthetic) && void 0 !== s && s
			}
		};
		t.stack && (n.stacktrace = {
			type: "raw",
			frames: t.stack
		});
		var o = [n];
		return null != t.cause && o.push(...this.convertToExceptionList(t.cause, f({}, e, { handled: !0 }))), o;
	}
	buildParsingContext(t) {
		var e;
		return {
			chunkIdMap: Pe(this.stackParser),
			skipFirstLines: null !== (e = t.skipFirstLines) && void 0 !== e ? e : 1
		};
	}
	buildCoercingContext(t, e, i) {
		void 0 === i && (i = 0);
		var r = (i, r) => {
			if (4 >= r) {
				var s = this.buildCoercingContext(t, e, r);
				return this.applyCoercers(i, s);
			}
		};
		return f({}, e, {
			syntheticException: 0 == i ? e.syntheticException : void 0,
			mechanism: t,
			apply: (t) => r(t, i),
			next: (t) => r(t, i + 1)
		});
	}
};
var Oe = "?";
function Ce(t, e, i, r, s) {
	var n = {
		platform: t,
		filename: e,
		function: "<anonymous>" === i ? Oe : i,
		in_app: !0
	};
	return q(r) || (n.lineno = r), q(s) || (n.colno = s), n;
}
var Ae = (t, e) => {
	var i = -1 !== t.indexOf("safari-extension"), r = -1 !== t.indexOf("safari-web-extension");
	return i || r ? [-1 !== t.indexOf("@") ? t.split("@")[0] : Oe, i ? "safari-extension:" + e : "safari-web-extension:" + e] : [t, e];
};
var Fe = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
var Me = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var De = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var Le = (t, e) => {
	var i = Fe.exec(t);
	if (i) {
		var [, r, s, n] = i;
		return Ce(e, r, Oe, +s, +n);
	}
	var o = Me.exec(t);
	if (o) {
		if (o[2] && 0 === o[2].indexOf("eval")) {
			var a = De.exec(o[2]);
			a && (o[2] = a[1], o[3] = a[2], o[4] = a[3]);
		}
		var [l, u] = Ae(o[1] || Oe, o[2]);
		return Ce(e, u, l, o[3] ? +o[3] : void 0, o[4] ? +o[4] : void 0);
	}
};
var Ne = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var Ue = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var je = (t, e) => {
	var i = Ne.exec(t);
	if (i) {
		if (i[3] && i[3].indexOf(" > eval") > -1) {
			var r = Ue.exec(i[3]);
			r && (i[1] = i[1] || "eval", i[3] = r[1], i[4] = r[2], i[5] = "");
		}
		var s = i[3], n = i[1] || Oe;
		return [n, s] = Ae(n, s), Ce(e, s, n, i[4] ? +i[4] : void 0, i[5] ? +i[5] : void 0);
	}
};
var Be = /\(error: (.*)\)/;
var ze = class {
	match(t) {
		return this.isDOMException(t) || this.isDOMError(t);
	}
	coerce(t, e) {
		var i = V(t.stack);
		return {
			type: this.getType(t),
			value: this.getValue(t),
			stack: i ? t.stack : void 0,
			cause: t.cause ? e.next(t.cause) : void 0,
			synthetic: !1
		};
	}
	getType(t) {
		return this.isDOMError(t) ? "DOMError" : "DOMException";
	}
	getValue(t) {
		var e = t.name || (this.isDOMError(t) ? "DOMError" : "DOMException");
		return t.message ? e + ": " + t.message : e;
	}
	isDOMException(t) {
		return it(t, "DOMException");
	}
	isDOMError(t) {
		return it(t, "DOMError");
	}
};
var He = class {
	match(t) {
		return ((t) => t instanceof Error)(t);
	}
	coerce(t, e) {
		return {
			type: this.getType(t),
			value: this.getMessage(t, e),
			stack: this.getStack(t),
			cause: t.cause ? e.next(t.cause) : void 0,
			synthetic: !1
		};
	}
	getType(t) {
		return t.name || t.constructor.name;
	}
	getMessage(t, e) {
		var i = t.message;
		return String(i.error && "string" == typeof i.error.message ? i.error.message : i);
	}
	getStack(t) {
		return t.stacktrace || t.stack || void 0;
	}
};
var qe = class {
	constructor() {}
	match(t) {
		return it(t, "ErrorEvent") && null != t.error;
	}
	coerce(t, e) {
		var i;
		return e.apply(t.error) || {
			type: "ErrorEvent",
			value: t.message,
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		};
	}
};
var Ve = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
var Ge = class {
	match(t) {
		return "string" == typeof t;
	}
	coerce(t, e) {
		var i, [r, s] = this.getInfos(t);
		return {
			type: null != r ? r : "Error",
			value: null != s ? s : t,
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		};
	}
	getInfos(t) {
		var e = "Error", i = t, r = t.match(Ve);
		return r && (e = r[1], i = r[2]), [e, i];
	}
};
var We = [
	"fatal",
	"error",
	"warning",
	"log",
	"info",
	"debug"
];
function Ye(t, e) {
	void 0 === e && (e = 40);
	var i = Object.keys(t);
	if (i.sort(), !i.length) return "[object has no keys]";
	for (var r = i.length; r > 0; r--) {
		var s = i.slice(0, r).join(", ");
		if (e >= s.length) return r === i.length ? s : s.length > e ? s.slice(0, e) + "..." : s;
	}
	return "";
}
var Ke = class {
	match(t) {
		return "object" == typeof t && null !== t;
	}
	coerce(t, e) {
		var i, r = this.getErrorPropertyFromObject(t);
		return r ? e.apply(r) : {
			type: this.getType(t),
			value: this.getValue(t),
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			level: this.isSeverityLevel(t.level) ? t.level : "error",
			synthetic: !0
		};
	}
	getType(t) {
		return rt(t) ? t.constructor.name : "Error";
	}
	getValue(t) {
		if ("name" in t && "string" == typeof t.name) {
			var e = "'" + t.name + "' captured as exception";
			return "message" in t && "string" == typeof t.message && (e += " with message: '" + t.message + "'"), e;
		}
		if ("message" in t && "string" == typeof t.message) return t.message;
		var i = this.getObjectClassName(t);
		return (i && "Object" !== i ? "'" + i + "'" : "Object") + " captured as exception with keys: " + Ye(t);
	}
	isSeverityLevel(t) {
		return V(t) && !G(t) && We.indexOf(t) >= 0;
	}
	getErrorPropertyFromObject(t) {
		for (var e in t) if ({}.hasOwnProperty.call(t, e)) {
			var i = t[e];
			if (ge(i)) return i;
		}
	}
	getObjectClassName(t) {
		try {
			var e = Object.getPrototypeOf(t);
			return e ? e.constructor.name : void 0;
		} catch (t) {
			return;
		}
	}
};
var Je = class {
	match(t) {
		return rt(t);
	}
	coerce(t, e) {
		var i, r = t.constructor.name;
		return {
			type: r,
			value: r + " captured as exception with keys: " + Ye(t),
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		};
	}
};
var Qe = class {
	match(t) {
		return et(t);
	}
	coerce(t, e) {
		var i;
		return {
			type: "Error",
			value: "Primitive value captured as exception: " + String(t),
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		};
	}
};
var Xe = class {
	match(t) {
		return it(t, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(t);
	}
	isCustomEventWrappingRejection(t) {
		if (!rt(t)) return !1;
		try {
			var e = t.detail;
			return null != e && "object" == typeof e && "reason" in e;
		} catch (t) {
			return !1;
		}
	}
	coerce(t, e) {
		var i, r = this.getUnhandledRejectionReason(t);
		return et(r) ? {
			type: "UnhandledRejection",
			value: "Non-Error promise rejection captured with value: " + String(r),
			stack: null == (i = e.syntheticException) ? void 0 : i.stack,
			synthetic: !0
		} : e.apply(r);
	}
	getUnhandledRejectionReason(t) {
		try {
			if ("reason" in t) return t.reason;
			if ("detail" in t && null != t.detail && "object" == typeof t.detail && "reason" in t.detail) return t.detail.reason;
		} catch (t) {}
		return t;
	}
};
var Ze = "$message";
var ti = "$timestamp";
var ei = /* @__PURE__ */ new Set([Ze, ti]);
var ii = {
	enabled: !0,
	max_bytes: 32768
};
function ri(t) {
	var e;
	return t ? {
		enabled: null !== (e = t.enabled) && void 0 !== e ? e : ii.enabled,
		max_bytes: ni(t.max_bytes, ii.max_bytes)
	} : f({}, ii);
}
var si = class {
	constructor(t) {
		this.bt = [], this._t = 0, this.Se = ri(t);
	}
	setConfig(t) {
		this.Se = ri(t), this.wt();
	}
	add(t) {
		var e = function(t) {
			var e = function(t) {
				var e = /* @__PURE__ */ new WeakSet();
				try {
					return JSON.stringify(t, ((t, i) => {
						if ("bigint" == typeof i) return i.toString();
						if ("function" != typeof i && "symbol" != typeof i) {
							if (i instanceof Date) return i.toISOString();
							if (i instanceof Error) return {
								name: i.name,
								message: i.message,
								stack: i.stack
							};
							if (i && "object" == typeof i) {
								if (e.has(i)) return "[Circular]";
								e.add(i);
							}
							return i;
						}
					}));
				} catch (t) {
					return;
				}
			}(t);
			if (e) try {
				var i = JSON.parse(e);
				if (!z(i)) return;
				var r = i, s = r[Ze], n = r[ti];
				if (!V(s) || 0 === s.trim().length) return;
				if (!V(n) && !K(n)) return;
				return {
					step: r,
					json: e
				};
			} catch (t) {
				return;
			}
		}(t);
		if (e) {
			var i = function(t) {
				if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(t).length;
				for (var e = encodeURIComponent(t), i = 0, r = 0; e.length > r; r++) "%" === e[r] ? (i += 1, r += 2) : i += 1;
				return i;
			}(e.json);
			i > this.Se.max_bytes || (this.bt.push({
				step: e.step,
				bytes: i
			}), this._t += i, this.wt());
		}
	}
	getAttachable() {
		return this.bt.map(((t) => t.step));
	}
	clear() {
		this.bt = [], this._t = 0;
	}
	size() {
		return this.bt.length;
	}
	wt() {
		for (; this._t > this.Se.max_bytes && this.bt.length > 0;) {
			var t = this.bt.shift();
			t && (this._t -= t.bytes);
		}
	}
};
function ni(t, e) {
	if (!K(t) || t === Infinity || t === -Infinity) return e;
	var i = Math.floor(t);
	return 0 > i ? e : i;
}
var oi = function(e, i) {
	var { debugEnabled: r } = void 0 === i ? {} : i, s = {
		k(i) {
			if (t && (v.DEBUG || h.POSTHOG_DEBUG || r) && !q(t.console) && t.console) {
				for (var s = ("__rrweb_original__" in t.console[i]) ? t.console[i].__rrweb_original__ : t.console[i], n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), a = 1; n > a; a++) o[a - 1] = arguments[a];
				s(e, ...o);
			}
		},
		debug() {
			for (var t = arguments.length, e = new Array(t), i = 0; t > i; i++) e[i] = arguments[i];
			s.k("debug", ...e);
		},
		info() {
			for (var t = arguments.length, e = new Array(t), i = 0; t > i; i++) e[i] = arguments[i];
			s.k("log", ...e);
		},
		warn() {
			for (var t = arguments.length, e = new Array(t), i = 0; t > i; i++) e[i] = arguments[i];
			s.k("warn", ...e);
		},
		error() {
			for (var t = arguments.length, e = new Array(t), i = 0; t > i; i++) e[i] = arguments[i];
			s.k("error", ...e);
		},
		critical() {
			for (var t = arguments.length, i = new Array(t), r = 0; t > r; r++) i[r] = arguments[r];
			console.error(e, ...i);
		},
		uninitializedWarning(t) {
			s.error("You must initialize PostHog before calling " + t);
		},
		createLogger: (t, i) => oi(e + " " + t, i)
	};
	return s;
};
var ai = oi("[PostHog.js]");
var li = ai.createLogger;
var ui = li("[ExternalScriptsLoader]");
var hi = (t, e, i) => {
	if (t.config.disable_external_dependency_loading) return ui.warn(e + " was requested but loading of external scripts is disabled."), i("Loading of external scripts is disabled");
	var s = null == r ? void 0 : r.querySelectorAll("script");
	if (s) {
		for (var n, o = function() {
			if (s[a].src === e) {
				var t = s[a];
				return t.__posthog_loading_callback_fired ? { v: i() } : (t.addEventListener("load", ((e) => {
					t.__posthog_loading_callback_fired = !0, i(void 0, e);
				})), t.onerror = (t) => i(t), { v: void 0 });
			}
		}, a = 0; s.length > a; a++) if (n = o()) return n.v;
	}
	var l = () => {
		if (!r) return i("document not found");
		var s = r.createElement("script");
		if (s.type = "text/javascript", s.crossOrigin = "anonymous", s.src = e, s.onload = (t) => {
			s.__posthog_loading_callback_fired = !0, i(void 0, t);
		}, s.onerror = (t) => i(t), t.config.prepare_external_dependency_script && (s = t.config.prepare_external_dependency_script(s)), !s) return i("prepare_external_dependency_script returned null");
		if ("head" === t.config.external_scripts_inject_target) r.head.appendChild(s);
		else {
			var n, o = r.querySelectorAll("body > script");
			o.length > 0 ? null == (n = o[0].parentNode) || n.insertBefore(s, o[0]) : r.body.appendChild(s);
		}
	};
	null != r && r.body ? l() : r?.addEventListener("DOMContentLoaded", l);
};
h.__PosthogExtensions__ = h.__PosthogExtensions__ || {}, h.__PosthogExtensions__.loadExternalDependency = (t, e, i) => {
	if ("remote-config" !== e) {
		var r;
		if (t.config.strict_script_versioning) r = t.requestRouter.endpointFor("assets", "/static/" + t.version + "/" + e + ".js");
		else {
			var s = "/static/" + e + ".js?v=" + t.version;
			if ("toolbar" === e) {
				var n = 3e5;
				s = s + "&t=" + Math.floor(Date.now() / n) * n;
			}
			r = t.requestRouter.endpointFor("assets", s);
		}
		hi(t, r, i);
	} else hi(t, t.requestRouter.endpointFor("assets", "/array/" + t.config.token + "/config.js"), i);
}, h.__PosthogExtensions__.loadSiteApp = (t, e, i) => {
	hi(t, t.requestRouter.endpointFor("api", e), i);
};
var di = "$people_distinct_id";
var vi = "$device_id";
var ci = "__alias";
var pi = "__timers";
var fi = "$autocapture_disabled_server_side";
var _i = "$heatmaps_enabled_server_side";
var gi = "$exception_capture_enabled_server_side";
var mi = "$error_tracking_suppression_rules";
var yi = "$error_tracking_capture_extension_exceptions";
var bi = "$web_vitals_enabled_server_side";
var wi = "$dead_clicks_enabled_server_side";
var Ei = "$product_tours_enabled_server_side";
var xi = "$web_vitals_allowed_metrics";
var Si = "$session_recording_remote_config";
var Ti = "$replay_sample_rate";
var $i = "$replay_override_sampling";
var ki = "$replay_override_linked_flag";
var Ri = "$replay_override_url_trigger";
var Pi = "$replay_override_event_trigger";
var Ii = "$sesid";
var Oi = "$session_is_sampled";
var Ci = "$enabled_feature_flags";
var Ai = "$active_feature_flags";
var Fi = "$early_access_features";
var Mi = "$feature_flag_details";
var Di = "$feature_flag_payloads";
var Li = "$feature_flag_request_id";
var Ni = "$override_feature_flags";
var Ui = "$override_feature_flag_payloads";
var ji = "$stored_person_properties";
var Bi = "$stored_group_properties";
var zi = "$surveys";
var Hi = "$surveys_loaded_at";
var qi = "$surveys_activated";
var Vi = "ph_product_tours";
var Gi = "$flag_call_reported";
var Wi = "$flag_call_reported_session_id";
var Yi = "$feature_flag_errors";
var Ki = "$feature_flag_evaluated_at";
var Ji = "$user_state";
var Qi = "$client_session_props";
var Xi = "$capture_rate_limit";
var Zi = "$initial_campaign_params";
var tr = "$initial_referrer_info";
var er = "$initial_person_info";
var ir = "$epp";
var rr = "__POSTHOG_TOOLBAR__";
var sr = "$posthog_cookieless";
var nr = "$sdk_debug_extensions_init_method";
var or = "$sdk_debug_extensions_init_time_ms";
var ar = "$sdk_debug_recording_script_not_loaded";
var lr = "PostHog loadExternalDependency extension not found.";
var ur = "on_reject";
var hr = "always";
var dr = "anonymous";
var vr = "identified";
var cr = "identified_only";
var pr = "visibilitychange";
var fr = "beforeunload";
var _r = "$pageview";
var gr = "$pageleave";
var mr = "$identify";
var yr = "$groupidentify";
function br(t, e) {
	j(t) && t.forEach(e);
}
function wr(t, e) {
	if (!Y(t)) if (j(t)) t.forEach(e);
	else if (X(t)) t.forEach(((t, i) => e(t, i)));
	else for (var i in t) N.call(t, i) && e(t[i], i);
}
var Er = function(t) {
	for (var e = arguments.length, i = new Array(e > 1 ? e - 1 : 0), r = 1; e > r; r++) i[r - 1] = arguments[r];
	for (var s of i) for (var n in s) void 0 !== s[n] && (t[n] = s[n]);
	return t;
};
function xr(t) {
	for (var e = Object.keys(t), i = e.length, r = new Array(i); i--;) r[i] = [e[i], t[e[i]]];
	return r;
}
var Sr = function(t) {
	try {
		return t();
	} catch (t) {
		return;
	}
};
var Tr = function(t) {
	return function() {
		try {
			for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
			return t.apply(this, i);
		} catch (t) {
			ai.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ai.critical(t);
		}
	};
};
var $r = function(t) {
	var e = {};
	return wr(t, (function(t, i) {
		(V(t) && t.length > 0 || K(t)) && (e[i] = t);
	})), e;
};
var kr = [
	"herokuapp.com",
	"vercel.app",
	"netlify.app"
];
function Rr(t) {
	var e = null == t ? void 0 : t.hostname;
	if (!V(e)) return !1;
	var i = e.split(".").slice(-2).join(".");
	for (var r of kr) if (i === r) return !1;
	return !0;
}
function Pr(t, e, i, r) {
	var { capture: s = !1, passive: n = !0 } = null != r ? r : {};
	t?.addEventListener(e, i, {
		capture: s,
		passive: n
	});
}
function Ir(t) {
	return "ph_toolbar_internal" === t.name;
}
Math.trunc || (Math.trunc = function(t) {
	return 0 > t ? Math.ceil(t) : Math.floor(t);
}), Number.isInteger || (Number.isInteger = function(t) {
	return K(t) && isFinite(t) && Math.floor(t) === t;
});
var Or = class Or {
	constructor(t) {
		if (this.bytes = t, 16 !== t.length) throw new TypeError("not 128-bit length");
	}
	static fromFieldsV7(t, e, i, r) {
		if (!Number.isInteger(t) || !Number.isInteger(e) || !Number.isInteger(i) || !Number.isInteger(r) || 0 > t || 0 > e || 0 > i || 0 > r || t > 0xffffffffffff || e > 4095 || i > 1073741823 || r > 4294967295) throw new RangeError("invalid field value");
		var s = /* @__PURE__ */ new Uint8Array(16);
		return s[0] = t / Math.pow(2, 40), s[1] = t / Math.pow(2, 32), s[2] = t / Math.pow(2, 24), s[3] = t / Math.pow(2, 16), s[4] = t / Math.pow(2, 8), s[5] = t, s[6] = 112 | e >>> 8, s[7] = e, s[8] = 128 | i >>> 24, s[9] = i >>> 16, s[10] = i >>> 8, s[11] = i, s[12] = r >>> 24, s[13] = r >>> 16, s[14] = r >>> 8, s[15] = r, new Or(s);
	}
	toString() {
		for (var t = "", e = 0; this.bytes.length > e; e++) t = t + (this.bytes[e] >>> 4).toString(16) + (15 & this.bytes[e]).toString(16), 3 !== e && 5 !== e && 7 !== e && 9 !== e || (t += "-");
		if (36 !== t.length) throw new Error("Invalid UUIDv7 was generated");
		return t;
	}
	clone() {
		return new Or(this.bytes.slice(0));
	}
	equals(t) {
		return 0 === this.compareTo(t);
	}
	compareTo(t) {
		for (var e = 0; 16 > e; e++) {
			var i = this.bytes[e] - t.bytes[e];
			if (0 !== i) return Math.sign(i);
		}
		return 0;
	}
};
var Cr = class {
	constructor() {
		this.S = 0, this.C = 0, this.I = new Mr();
	}
	generate() {
		var t = this.generateOrAbort();
		if (q(t)) {
			this.S = 0;
			var e = this.generateOrAbort();
			if (q(e)) throw new Error("Could not generate UUID after timestamp reset");
			return e;
		}
		return t;
	}
	generateOrAbort() {
		var t = Date.now();
		if (t > this.S) this.S = t, this.M();
		else {
			if (this.S >= t + 1e4) return;
			this.C++, this.C > 4398046511103 && (this.S++, this.M());
		}
		return Or.fromFieldsV7(this.S, Math.trunc(this.C / Math.pow(2, 30)), this.C & Math.pow(2, 30) - 1, this.I.nextUint32());
	}
	M() {
		this.C = 1024 * this.I.nextUint32() + (1023 & this.I.nextUint32());
	}
};
var Ar;
var Fr = (t) => {
	if ("undefined" != typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
	for (var e = 0; t.length > e; e++) t[e] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
	return t;
};
t && !q(t.crypto) && crypto.getRandomValues && (Fr = (t) => crypto.getRandomValues(t));
var Mr = class {
	constructor() {
		this.R = /* @__PURE__ */ new Uint32Array(8), this.O = Infinity;
	}
	nextUint32() {
		return this.R.length > this.O || (Fr(this.R), this.O = 0), this.R[this.O++];
	}
};
var Dr = () => Lr().toString();
var Lr = () => (Ar || (Ar = new Cr())).generate();
var Nr = "";
var Ur = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
var jr = {
	N: () => !!r,
	D(t) {
		ai.error("cookieStore error: " + t);
	},
	A(t) {
		if (r) {
			try {
				for (var e = t + "=", i = r.cookie.split(";").filter(((t) => t.length)), s = 0; i.length > s; s++) {
					for (var n = i[s]; " " == n.charAt(0);) n = n.substring(1, n.length);
					if (0 === n.indexOf(e)) return decodeURIComponent(n.substring(e.length, n.length));
				}
			} catch (t) {}
			return null;
		}
	},
	F(t) {
		var e;
		try {
			e = JSON.parse(jr.A(t)) || {};
		} catch (t) {}
		return e;
	},
	q(t, e, i, s, n) {
		if (!r) return !1;
		try {
			var o = "", a = "", l = function(t, e) {
				if (e) {
					var i = function(t, e) {
						if (void 0 === e && (e = r), Nr) return Nr;
						if (!e) return "";
						if (["localhost", "127.0.0.1"].includes(t)) return "";
						for (var i = t.split("."), s = Math.min(i.length, 8), n = "dmn_chk_" + Dr(); !Nr && s--;) {
							var o = i.slice(s).join("."), a = n + "=1;domain=." + o + ";path=/";
							e.cookie = a + ";max-age=3", e.cookie.includes(n) && (e.cookie = a + ";max-age=0", Nr = o);
						}
						return Nr;
					}(t);
					if (!i) {
						var s = ((t) => {
							var e = t.match(Ur);
							return e ? e[0] : "";
						})(t);
						s !== i && ai.info("Warning: cookie subdomain discovery mismatch", s, i), i = s;
					}
					return i ? "; domain=." + i : "";
				}
				return "";
			}(r.location.hostname, s);
			if (i) {
				var u = /* @__PURE__ */ new Date();
				u.setTime(u.getTime() + 864e5 * i), o = "; expires=" + u.toUTCString();
			}
			n && (a = "; secure");
			var h = t + "=" + encodeURIComponent(JSON.stringify(e)) + o + "; SameSite=Lax; path=/" + l + a;
			return h.length > 3686.4 && ai.warn("cookieStore warning: large cookie, len=" + h.length), r.cookie = h, !0;
		} catch (t) {
			return !1;
		}
	},
	P(t, e) {
		if (null != r && r.cookie) try {
			jr.q(t, "", -1, e);
		} catch (t) {
			return;
		}
	}
};
var Br = null;
var zr = {
	N() {
		if (!W(Br)) return Br;
		var e = !0;
		if (q(t)) e = !1;
		else try {
			var i = "__mplssupport__";
			zr.q(i, "xyz"), "\"xyz\"" !== zr.A(i) && (e = !1), zr.P(i);
		} catch (t) {
			e = !1;
		}
		return e || ai.error("localStorage unsupported; falling back to cookie store"), Br = e, e;
	},
	D(t) {
		ai.error("localStorage error: " + t);
	},
	A(e) {
		try {
			return null == t ? void 0 : t.localStorage.getItem(e);
		} catch (t) {
			zr.D(t);
		}
		return null;
	},
	F(t) {
		try {
			return JSON.parse(zr.A(t)) || {};
		} catch (t) {}
		return null;
	},
	q(e, i) {
		try {
			return t?.localStorage.setItem(e, JSON.stringify(i)), !0;
		} catch (t) {
			zr.D(t);
		}
		return !1;
	},
	P(e) {
		try {
			t?.localStorage.removeItem(e);
		} catch (t) {
			zr.D(t);
		}
	}
};
var Hr = [
	vi,
	"distinct_id",
	Ii,
	Oi,
	ir,
	er,
	Ji
];
var qr = {};
var Vr = {
	N: () => !0,
	D(t) {
		ai.error("memoryStorage error: " + t);
	},
	A: (t) => qr[t] || null,
	F: (t) => qr[t] || null,
	q: (t, e) => (qr[t] = e, !0),
	P(t) {
		delete qr[t];
	}
};
var Gr = null;
var Wr = {
	N() {
		if (!W(Gr)) return Gr;
		if (Gr = !0, q(t)) Gr = !1;
		else try {
			var e = "__support__";
			Wr.q(e, "xyz"), "\"xyz\"" !== Wr.A(e) && (Gr = !1), Wr.P(e);
		} catch (t) {
			Gr = !1;
		}
		return Gr;
	},
	D(t) {
		ai.error("sessionStorage error: ", t);
	},
	A(e) {
		try {
			return null == t ? void 0 : t.sessionStorage.getItem(e);
		} catch (t) {
			Wr.D(t);
		}
		return null;
	},
	F(t) {
		try {
			return JSON.parse(Wr.A(t)) || null;
		} catch (t) {}
		return null;
	},
	q(e, i) {
		try {
			return t?.sessionStorage.setItem(e, JSON.stringify(i)), !0;
		} catch (t) {
			Wr.D(t);
		}
		return !1;
	},
	P(e) {
		try {
			t?.sessionStorage.removeItem(e);
		} catch (t) {
			Wr.D(t);
		}
	}
};
var Yr = class {
	constructor(t) {
		this._instance = t;
	}
	get Se() {
		return this._instance.config;
	}
	get consent() {
		return this.kt() ? 0 : this.St;
	}
	isOptedOut() {
		return this.Se.cookieless_mode === hr || this.isRejected() || -1 === this.consent && this.Se.cookieless_mode === ur;
	}
	isOptedIn() {
		return !this.isOptedOut();
	}
	isExplicitlyOptedOut() {
		return 0 === this.consent;
	}
	isRejected() {
		return 0 === this.consent || -1 === this.consent && this.Se.opt_out_capturing_by_default;
	}
	optInOut(t) {
		this.Ct.q(this.It, t ? 1 : 0, this.Se.cookie_expiration, this.Se.cross_subdomain_cookie, this.Se.secure_cookie);
	}
	reset() {
		this.Ct.P(this.It, this.Se.cross_subdomain_cookie);
	}
	get It() {
		var { token: t, opt_out_capturing_cookie_prefix: e, consent_persistence_name: i } = this._instance.config;
		return i || (e ? e + t : "__ph_opt_in_out_" + t);
	}
	get St() {
		var t = this.Ct.A(this.It);
		return nt(t) ? 1 : F(ot, t) ? 0 : -1;
	}
	get Ct() {
		var t = this.Se.opt_out_capturing_persistence_type, e = "localStorage" === t ? zr : jr;
		if (!this.Tt || this.Tt !== e) {
			this.Tt = e;
			var i = "localStorage" === t ? jr : zr;
			i.A(this.It) && (this.Tt.A(this.It) || this.optInOut(nt(i.A(this.It))), i.P(this.It, this.Se.cross_subdomain_cookie));
		}
		return this.Tt;
	}
	kt() {
		return !!this.Se.respect_dnt && [
			null == i ? void 0 : i.doNotTrack,
			null == i ? void 0 : i.msDoNotTrack,
			h.doNotTrack
		].some(((t) => nt(t)));
	}
};
var Kr = 1;
var Jr = 3;
var Qr = 11;
function Xr(t) {
	return t instanceof Element && (t.id === rr || !(null == t.closest || !t.closest(".toolbar-global-fade-container")));
}
function Zr(t) {
	return !!t && t.nodeType === Kr;
}
function ts(t, e) {
	return !!t && !!t.tagName && t.tagName.toLowerCase() === e.toLowerCase();
}
function es(t) {
	return !!t && t.nodeType === Jr;
}
function is(t) {
	return !!t && t.nodeType === Qr && Zr(t.host);
}
function rs(t) {
	return t ? M(t).split(/\s+/) : [];
}
function ss(e) {
	var i = null == t ? void 0 : t.location.href;
	return !!(i && e && e.some(((t) => i.match(t))));
}
function ns(t) {
	var e = "";
	switch (typeof t.className) {
		case "string":
			e = t.className;
			break;
		case "object":
			e = (t.className && "baseVal" in t.className ? t.className.baseVal : null) || t.getAttribute("class") || "";
			break;
		default: e = "";
	}
	return rs(e);
}
function os(t) {
	return Y(t) ? null : M(t).split(/(\s+)/).filter(((t) => Ps(t))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function as(t) {
	var e = "";
	return ws(t) && !Es(t) && t.childNodes && t.childNodes.length && wr(t.childNodes, (function(t) {
		var i;
		es(t) && t.textContent && (e += null !== (i = os(t.textContent)) && void 0 !== i ? i : "");
	})), M(e);
}
function ls(t) {
	return q(t.target) ? t.srcElement || null : null != (e = t.target) && e.shadowRoot ? t.composedPath()[0] || null : t.target || null;
	var e;
}
var us = [
	"a",
	"button",
	"form",
	"input",
	"select",
	"textarea",
	"label"
];
function hs(t, e) {
	if (q(e)) return !0;
	var i, r = function(t) {
		if (e.some(((e) => function(t, e) {
			var i = t.matches || t.matchesSelector || t.msMatchesSelector || t.mozMatchesSelector || t.webkitMatchesSelector || t.oMatchesSelector;
			try {
				return !!i && i.call(t, e);
			} catch (t) {
				return !1;
			}
		}(t, e)))) return { v: !0 };
	};
	for (var s of t) if (i = r(s)) return i.v;
	return !1;
}
function ds(t) {
	var e = t.parentNode;
	return !(!e || !Zr(e)) && e;
}
var vs = [".ph-no-autocapture", "[data-ph-no-autocapture]"];
var cs = [
	"next",
	"previous",
	"prev",
	">",
	"<"
];
var ps = [
	...cs,
	"+",
	"-",
	"−",
	"–"
];
var fs = (t, e) => /[a-z0-9]/i.test(e) ? t.includes(e) : t === e;
var _s = [".ph-no-rageclick", ".ph-no-capture"];
var gs = [
	"",
	"text",
	"search",
	"email",
	"password",
	"url",
	"tel",
	"number"
];
function ms(e, i) {
	if (!t || ys(e)) return !1;
	var r, s, n, o, a;
	if (Q(i) ? (r = !!i && _s, s = void 0, n = !1) : (r = null !== (o = null == i ? void 0 : i.css_selector_ignorelist) && void 0 !== o ? o : _s, s = null == i ? void 0 : i.content_ignorelist, n = null !== (a = null == i ? void 0 : i.ignore_text_selection) && void 0 !== a && a), !1 === r) return !1;
	if (n && function(t) {
		return !(!t || !Zr(t)) && (!!ts(t, "textarea") || (ts(t, "input") ? F(gs, (t.getAttribute("type") || "").toLowerCase()) : function(t) {
			if (t.isContentEditable) return !0;
			var e = null == t.getAttribute ? void 0 : t.getAttribute("contenteditable");
			return "true" === e || "" === e;
		}(t)));
	}(e)) return !1;
	var { targetElementList: l } = bs(e, !1);
	return !function(t, e) {
		if (!1 === t || q(t)) return !1;
		var i;
		if (!0 === t) i = cs;
		else {
			if (!j(t)) return !1;
			if (t.length > 10) return ai.error("[PostHog] content_ignorelist array cannot exceed 10 items. Use css_selector_ignorelist for more complex matching."), !1;
			i = t.map(((t) => t.toLowerCase()));
		}
		return e.some(((t) => {
			var { safeText: e, ariaLabel: r } = t;
			return i.some(((t) => fs(e, t) || fs(r, t)));
		}));
	}(s, l.map(((t) => {
		var e;
		return {
			safeText: as(t).toLowerCase(),
			ariaLabel: (null == (e = t.getAttribute("aria-label")) ? void 0 : e.toLowerCase().trim()) || ""
		};
	}))) && !hs(l, r);
}
var ys = (t) => !t || ts(t, "html") || !Zr(t);
var bs = (e, i) => {
	if (!t || ys(e)) return {
		parentIsUsefulElement: !1,
		targetElementList: []
	};
	for (var r = !1, s = [e], n = e; n.parentNode && !ts(n, "body");) if (is(n.parentNode)) s.push(n.parentNode.host), n = n.parentNode.host;
	else {
		var o = ds(n);
		if (!o) break;
		if (i || us.indexOf(o.tagName.toLowerCase()) > -1) r = !0;
		else {
			var a = t.getComputedStyle(o);
			a && "pointer" === a.getPropertyValue("cursor") && (r = !0);
		}
		s.push(o), n = o;
	}
	return {
		parentIsUsefulElement: r,
		targetElementList: s
	};
};
function ws(t) {
	for (var e = t; e.parentNode && !ts(e, "body"); e = e.parentNode) {
		var i = ns(e);
		if (F(i, "ph-sensitive") || F(i, "ph-no-capture")) return !1;
	}
	if (F(ns(t), "ph-include")) return !0;
	var r = t.type || "";
	if (V(r)) switch (r.toLowerCase()) {
		case "hidden":
		case "password": return !1;
	}
	var s = t.name || t.id || "";
	return !V(s) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(s.replace(/[^a-zA-Z0-9]/g, ""));
}
function Es(t) {
	return !!(ts(t, "input") && ![
		"button",
		"checkbox",
		"submit",
		"reset"
	].includes(t.type) || ts(t, "select") || ts(t, "textarea") || "true" === t.getAttribute("contenteditable"));
}
var xs = "(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})";
var Ss = new RegExp("^(?:" + xs + ")$");
var Ts = new RegExp(xs);
var $s = "\\d{3}-?\\d{2}-?\\d{4}";
var ks = new RegExp("^(" + $s + ")$");
var Rs = new RegExp("(" + $s + ")");
function Ps(t, e) {
	if (void 0 === e && (e = !0), Y(t)) return !1;
	if (V(t)) {
		if (t = M(t), (e ? Ss : Ts).test((t || "").replace(/[- ]/g, ""))) return !1;
		if ((e ? ks : Rs).test(t)) return !1;
	}
	return !0;
}
function Is(t) {
	var e = as(t);
	return Ps(e = (e + " " + Os(t)).trim()) ? e : "";
}
function Os(t) {
	var e = "";
	return t && t.childNodes && t.childNodes.length && wr(t.childNodes, (function(t) {
		var i;
		if (t && "span" === (null == (i = t.tagName) ? void 0 : i.toLowerCase())) try {
			var r = as(t);
			e = (e + " " + r).trim(), t.childNodes && t.childNodes.length && (e = (e + " " + Os(t)).trim());
		} catch (t) {
			ai.error("[AutoCapture]", t);
		}
	})), e;
}
function Cs(t) {
	return t.replace(/"|\\"/g, "\\\"");
}
function As(t) {
	var e = t.attr__class;
	return e ? j(e) ? e : rs(e) : void 0;
}
var Fs = li("[Dead Clicks]");
var Ms = () => !0;
var Ds = (t) => {
	var e, i = !(null == (e = t.instance.persistence) || !e.get_property(wi)), r = t.instance.config.capture_dead_clicks;
	return Q(r) ? r : !!z(r) || i;
};
var Ls = class {
	get lazyLoadedDeadClicksAutocapture() {
		return this.Et;
	}
	constructor(t, e, i) {
		this.instance = t, this.isEnabled = e, this.onCapture = i, this.startIfEnabledOrStop();
	}
	onRemoteConfig(t) {
		"captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({ [wi]: t.captureDeadClicks }), this.startIfEnabledOrStop());
	}
	startIfEnabledOrStop() {
		this.isEnabled(this) ? this.Mt((() => {
			this.Pt();
		})) : this.stop();
	}
	Mt(t) {
		var e, i;
		null != (e = h.__PosthogExtensions__) && e.initDeadClicksAutocapture ? t() : null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this.instance, "dead-clicks-autocapture", ((e) => {
			e ? Fs.error("failed to load script", e) : t();
		}));
	}
	Pt() {
		var t;
		if (r) {
			if (!this.Et && null != (t = h.__PosthogExtensions__) && t.initDeadClicksAutocapture) {
				var e = z(this.instance.config.capture_dead_clicks) ? this.instance.config.capture_dead_clicks : {};
				e.__onCapture = this.onCapture, this.Et = h.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, e), this.Et.start(r), Fs.info("starting...");
			}
		} else Fs.error("`document` not found. Cannot start.");
	}
	stop() {
		this.Et && (this.Et.stop(), this.Et = void 0, Fs.info("stopping..."));
	}
};
var Ns = li("[SegmentIntegration]");
var Us = "posthog-js";
function js(t, e) {
	var { organization: i, projectId: r, prefix: s, severityAllowList: n = ["error"], sendExceptionsToPostHog: o = !0 } = void 0 === e ? {} : e;
	return (e) => {
		var a, l, u, h, d;
		if ("*" !== n && !n.includes(e.level) || !t.__loaded) return e;
		e.tags || (e.tags = {});
		var v = t.requestRouter.endpointFor("ui", "/project/" + t.config.token + "/person/" + t.get_distinct_id());
		e.tags["PostHog Person URL"] = v, t.sessionRecordingStarted() && (e.tags["PostHog Recording URL"] = t.get_session_replay_url({ withTimestamp: !0 }));
		var c, p = (null == (a = e.exception) ? void 0 : a.values) || [], _ = p.map(((t) => f({}, t, { stacktrace: t.stacktrace ? f({}, t.stacktrace, {
			type: "raw",
			frames: (t.stacktrace.frames || []).map(((t) => f({}, t, { platform: "web:javascript" })))
		}) : void 0 }))), g = {
			$exception_message: (null == (l = p[0]) ? void 0 : l.value) || e.message,
			$exception_type: null == (u = p[0]) ? void 0 : u.type,
			$exception_level: e.level,
			$exception_list: _,
			$sentry_event_id: e.event_id,
			$sentry_exception: e.exception,
			$sentry_exception_message: (null == (h = p[0]) ? void 0 : h.value) || e.message,
			$sentry_exception_type: null == (d = p[0]) ? void 0 : d.type,
			$sentry_tags: e.tags
		};
		return i && r && (g.$sentry_url = (s || "https://sentry.io/organizations/") + i + "/issues/?project=" + r + "&query=" + e.event_id), o && (null == (c = t.exceptions) || c.sendExceptionEvent(g)), e;
	};
}
var Bs = class {
	constructor(t, e, i, r, s, n) {
		this.name = Us, this.setupOnce = function(o) {
			o(js(t, {
				organization: e,
				projectId: i,
				prefix: r,
				severityAllowList: s,
				sendExceptionsToPostHog: null == n || n
			}));
		};
	}
};
var zs = class {
	constructor(t) {
		this.Rt = (t, e, i) => {
			i && (i.noSessionId || i.activityTimeout || i.sessionPastMaximumLength || i.crossTabAdoption) && (ai.info("[PageViewManager] Session rotated, clearing pageview state", {
				sessionId: t,
				changeReason: i
			}), this.Ot = void 0, this._instance.scrollManager.resetContext());
		}, this._instance = t, this.Lt();
	}
	Lt() {
		var t;
		this.Ft = null == (t = this._instance.sessionManager) ? void 0 : t.onSessionId(this.Rt);
	}
	destroy() {
		var t;
		null == (t = this.Ft) || t.call(this), this.Ft = void 0;
	}
	doPageView(e, i) {
		var r, s = this.At(e, i);
		return this.Ot = {
			pathname: null !== (r = null == t ? void 0 : t.location.pathname) && void 0 !== r ? r : "",
			pageViewId: i,
			timestamp: e
		}, this._instance.scrollManager.resetContext(), s;
	}
	doPageLeave(t) {
		var e;
		return this.At(t, null == (e = this.Ot) ? void 0 : e.pageViewId);
	}
	doEvent() {
		var t;
		return { $pageview_id: null == (t = this.Ot) ? void 0 : t.pageViewId };
	}
	At(t, e) {
		var i = this.Ot;
		if (!i) return { $pageview_id: e };
		var r = {
			$pageview_id: e,
			$prev_pageview_id: i.pageViewId
		}, s = this._instance.scrollManager.getContext();
		if (s && !this._instance.config.disable_scroll_properties) {
			var { maxScrollHeight: n, lastScrollY: o, maxScrollY: a, maxContentHeight: l, lastContentY: u, maxContentY: h } = s;
			if (!(q(n) || q(o) || q(a) || q(l) || q(u) || q(h))) {
				n = Math.ceil(n), o = Math.ceil(o), a = Math.ceil(a), l = Math.ceil(l), u = Math.ceil(u), h = Math.ceil(h);
				var d = n > 1 ? at(o / n, 0, 1, ai) : 1, v = n > 1 ? at(a / n, 0, 1, ai) : 1, c = l > 1 ? at(u / l, 0, 1, ai) : 1, p = l > 1 ? at(h / l, 0, 1, ai) : 1;
				r = Er(r, {
					$prev_pageview_last_scroll: o,
					$prev_pageview_last_scroll_percentage: d,
					$prev_pageview_max_scroll: a,
					$prev_pageview_max_scroll_percentage: v,
					$prev_pageview_last_content: u,
					$prev_pageview_last_content_percentage: c,
					$prev_pageview_max_content: h,
					$prev_pageview_max_content_percentage: p
				});
			}
		}
		return i.pathname && (r.$prev_pageview_pathname = i.pathname), i.timestamp && (r.$prev_pageview_duration = (t.getTime() - i.timestamp.getTime()) / 1e3), r;
	}
};
var Hs = ["flags", "surveys"];
var qs = {
	[di]: { exposure: "hidden" },
	[ci]: { exposure: "hidden" },
	__cmpns: { exposure: "hidden" },
	[pi]: { exposure: "hidden" },
	[fi]: { exposure: "event" },
	[_i]: { exposure: "hidden" },
	[gi]: { exposure: "event" },
	[mi]: { exposure: "hidden" },
	[yi]: { exposure: "event" },
	[bi]: { exposure: "event" },
	[wi]: { exposure: "event" },
	[Ei]: { exposure: "hidden" },
	[xi]: { exposure: "event" },
	[Si]: { exposure: "hidden" },
	$session_recording_enabled_server_side: { exposure: "hidden" },
	[Ii]: { exposure: "hidden" },
	[Oi]: { exposure: "event" },
	[Ti]: {
		exposure: "event",
		shouldSkipFromEventProperties: (t) => W(t)
	},
	$session_past_minimum_duration: { exposure: "event" },
	$session_recording_url_trigger_activated_session: { exposure: "event" },
	$session_recording_event_trigger_activated_session: { exposure: "event" },
	$debug_first_full_snapshot_timestamp: { exposure: "event" },
	$sess_rec_flush_size: { exposure: "hidden" },
	[Ci]: {
		exposure: "derived",
		storageGroup: "flags",
		shouldSkipFromEventProperties: (t, e) => e(),
		transformToEventProperties(t) {
			if (!z(t)) return {};
			for (var e = {}, i = Object.keys(t), r = 0; i.length > r; r++) e["$feature/" + i[r]] = t[i[r]];
			return e;
		}
	},
	[Ai]: {
		exposure: "event",
		storageGroup: "flags"
	},
	[Fi]: { exposure: "hidden" },
	[Mi]: {
		exposure: "hidden",
		storageGroup: "flags"
	},
	[Di]: {
		exposure: "event",
		storageGroup: "flags"
	},
	[Li]: {
		exposure: "event",
		storageGroup: "flags",
		volatile: !0
	},
	[Ni]: { exposure: "event" },
	[Ui]: { exposure: "hidden" },
	[ji]: { exposure: "hidden" },
	[Bi]: { exposure: "hidden" },
	[zi]: {
		exposure: "hidden",
		storageGroup: "surveys"
	},
	[Hi]: {
		exposure: "hidden",
		storageGroup: "surveys",
		volatile: !0
	},
	[qi]: { exposure: "event" },
	[Vi]: { exposure: "hidden" },
	$product_tours_activated: { exposure: "hidden" },
	$conversations_widget_session_id: { exposure: "event" },
	$conversations_ticket_id: { exposure: "event" },
	$conversations_widget_state: { exposure: "event" },
	$conversations_user_traits: { exposure: "event" },
	[Gi]: { exposure: "hidden" },
	[Wi]: { exposure: "hidden" },
	[Yi]: { exposure: "hidden" },
	[Ki]: {
		exposure: "hidden",
		storageGroup: "flags",
		volatile: !0
	},
	[Ji]: { exposure: "hidden" },
	[Qi]: { exposure: "hidden" },
	[Xi]: { exposure: "hidden" },
	[Zi]: { exposure: "hidden" },
	[tr]: { exposure: "hidden" },
	[er]: { exposure: "hidden" },
	[ir]: { exposure: "hidden" },
	[$i]: { exposure: "event" },
	[ki]: { exposure: "event" },
	[Ri]: { exposure: "event" },
	[Pi]: { exposure: "event" },
	[nr]: { exposure: "event" },
	[or]: { exposure: "event" },
	[ar]: { exposure: "event" },
	$sdk_debug_replay_event_trigger_status: { exposure: "event" },
	$sdk_debug_replay_linked_flag_trigger_status: { exposure: "event" },
	$sdk_debug_replay_matched_recording_trigger_groups: { exposure: "event" },
	$sdk_debug_replay_remote_trigger_matching_config: { exposure: "event" },
	$sdk_debug_replay_trigger_groups_count: { exposure: "event" },
	$sdk_debug_replay_url_trigger_status: { exposure: "event" },
	$session_recording_start_reason: { exposure: "event" }
};
var Vs = [
	["$posthog_sr_group_event_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_url_trigger_", { exposure: "hidden" }],
	["$posthog_sr_group_sampling_", { exposure: "hidden" }]
];
var Gs = (t) => {
	var e = qs[t];
	if (e) return e;
	for (var [i, r] of Vs) if (0 === t.indexOf(i)) return r;
};
var Ws = (t) => {
	var e = null == r ? void 0 : r.createElement("a");
	return q(e) ? null : (e.href = t, e);
};
var Ys = function(t, e) {
	for (var i, r = ((t.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), s = 0; r.length > s; s++) {
		var n = r[s].split("=");
		if (n[0] === e) {
			i = n;
			break;
		}
	}
	if (!j(i) || 2 > i.length) return "";
	var o = i[1];
	try {
		o = decodeURIComponent(o);
	} catch (t) {
		ai.error("Skipping decoding for malformed query param: " + o);
	}
	return o.replace(/\+/g, " ");
};
var Ks = function(t, e, i) {
	if (!t || !e || !e.length) return t;
	for (var r = t.split("#"), s = r[1], n = (r[0] || "").split("?"), o = n[1], a = n[0], l = (o || "").split("&"), u = [], h = 0; l.length > h; h++) {
		var d = l[h].split("=");
		j(d) && (e.includes(d[0]) ? u.push(d[0] + "=" + i) : u.push(l[h]));
	}
	var v = a;
	return null != o && (v += "?" + u.join("&")), null != s && (v += "#" + s), v;
};
var Js = function(t, e) {
	var i = t.match(new RegExp(e + "=([^&]*)"));
	return i ? i[1] : null;
};
var Qs = "https?://(.*)";
var Xs = [
	"gclid",
	"gclsrc",
	"dclid",
	"gbraid",
	"wbraid",
	"fbclid",
	"msclkid",
	"twclid",
	"li_fat_id",
	"igshid",
	"ttclid",
	"rdt_cid",
	"epik",
	"qclid",
	"sccid",
	"irclid",
	"_kx"
];
var Zs = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"gad_source",
	"mc_cid",
	...Xs
];
var tn = "<masked>";
var en = ["li_fat_id"];
function rn(t, e, i) {
	if (!r) return {};
	var s, n = e ? [...Xs, ...i || []] : [], o = sn(Ks(r.URL, n, tn), t);
	return Er((s = {}, wr(en, (function(t) {
		var e = jr.A(t);
		s[t] = e || null;
	})), s), o);
}
function sn(t, e) {
	var i = Zs.concat(e || []), r = {};
	return wr(i, (function(e) {
		r[e] = Ys(t, e) || null;
	})), r;
}
function nn(t) {
	var e = function(t) {
		return t ? 0 === t.search(Qs + "google.([^/?]*)") ? "google" : 0 === t.search(Qs + "bing.com") ? "bing" : 0 === t.search(Qs + "yahoo.com") ? "yahoo" : 0 === t.search(Qs + "duckduckgo.com") ? "duckduckgo" : null : null;
	}(t), i = "yahoo" != e ? "q" : "p", s = {};
	if (!W(e)) {
		s.$search_engine = e;
		var n = r ? Ys(r.referrer, i) : "";
		n.length && (s.ph_keyword = n);
	}
	return s;
}
function on() {
	return navigator.language || navigator.userLanguage;
}
var an = "$direct";
function ln() {
	return (null == r ? void 0 : r.referrer) || an;
}
function un(t, e, i) {
	void 0 === i && (i = !1);
	var r = t ? [...Xs, ...e || []] : [], n = i ? fe(null == s ? void 0 : s.href) : null == s ? void 0 : s.href, o = null == n ? void 0 : n.substring(0, 1e3);
	return {
		r: ln().substring(0, 1e3),
		u: o ? Ks(o, r, tn) : void 0
	};
}
function hn(t, e) {
	var i;
	void 0 === e && (e = !1);
	var { r, u: s } = t, n = e ? fe(s) : s, o = {
		$referrer: r,
		$referring_domain: null == r ? void 0 : r == an ? an : null == (i = Ws(r)) ? void 0 : i.host
	};
	if (n) {
		o.$current_url = n;
		var a = Ws(n);
		o.$host = null == a ? void 0 : a.host, o.$pathname = null == a ? void 0 : a.pathname;
		Er(o, sn(n));
	}
	if (r) Er(o, nn(r));
	return o;
}
function dn() {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch (t) {
		return;
	}
}
function vn() {
	try {
		return (/* @__PURE__ */ new Date()).getTimezoneOffset();
	} catch (t) {
		return;
	}
}
var cn = {
	flags: Ki,
	surveys: Hi
};
var pn = [
	"cookie",
	"localstorage",
	"localstorage+cookie",
	"sessionstorage",
	"memory"
];
var fn = "main";
var _n = class {
	constructor(e, i, r) {
		if (void 0 === r && (r = !0), this.$t = {}, this.Dt = !1, this.Nt = !1, this.Se = e, this.qt = r, this.props = {}, this.jt = !1, this.Bt = ((t) => {
			var e = "";
			return t.token && (e = t.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), t.persistence_name ? "ph_" + t.persistence_name : "ph_" + e + "_posthog";
		})(e), this.Ct = this.Ht(e), this.Nt = this.Ut(e), this.load(), e.debug && ai.info("Persistence loaded", e.persistence, f({}, this.props)), this.update_config(e, e, i), this.save(), t) {
			var s = () => this.flush();
			Pr(t, "beforeunload", s, { capture: !1 }), Pr(t, "pagehide", s, { capture: !1 });
		}
	}
	zt() {
		var t, e = null == (t = this.Se) ? void 0 : t.persistence_save_debounce_ms;
		return K(e) && e > 0 ? e : 0;
	}
	isDisabled() {
		return !!this.Vt;
	}
	Ht(e) {
		-1 === pn.indexOf(e.persistence.toLowerCase()) && (ai.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
		var i, r = function(e, i) {
			void 0 === e && (e = []), void 0 === i && (i = !1);
			var r = [...Hr, ...e];
			return f({}, zr, {
				F(t) {
					try {
						var e = {};
						try {
							e = jr.F(t) || {};
						} catch (t) {}
						var r, s = JSON.parse(zr.A(t) || "{}");
						if (i) {
							var n = {};
							for (var o in e) {
								var a = e[o];
								W(a) || "" === a || (n[o] = a);
							}
							r = Er(s, n);
						} else r = Er(e, s);
						return zr.q(t, r), r;
					} catch (t) {}
					return null;
				},
				q(t, e, i, s, n, o) {
					var a = zr.q(t, e, void 0, void 0, o);
					try {
						var l = {};
						r.forEach(((t) => {
							e[t] && (l[t] = e[t]);
						})), Object.keys(l).length && jr.q(t, l, i, s, n, o);
					} catch (t) {
						zr.D(t);
					}
					return a;
				},
				P(e, i) {
					try {
						t?.localStorage.removeItem(e), jr.P(e, i);
					} catch (t) {
						zr.D(t);
					}
				}
			});
		}(e.cookie_persisted_properties || [], e.__preview_cookie_wins_on_conflict || !1), s = !1, n = e.persistence.toLowerCase();
		return "localstorage" === n && zr.N() ? (i = zr, s = !0) : "localstorage+cookie" === n && r.N() ? (i = r, s = !0) : "sessionstorage" === n && Wr.N() ? i = Wr : "memory" === n ? i = Vr : "cookie" === n ? i = jr : r.N() ? (i = r, s = !0) : i = jr, this.Dt = s, i;
	}
	Wt(t) {
		return this.Bt + "__" + t;
	}
	Ut(t) {
		return this.Dt && !!t.split_storage;
	}
	Gt(t) {
		var e = null != t ? t : this.Se.feature_flag_cache_ttl_ms;
		if (!e || 0 >= e) return !1;
		var i = this.props[Ki];
		return !i || "number" != typeof i || Date.now() - i > e;
	}
	properties() {
		var t = {};
		return wr(this.props, ((e, i) => {
			var r = Gs(i);
			if ("derived" === (null == r ? void 0 : r.exposure)) {
				if (null != r.shouldSkipFromEventProperties && r.shouldSkipFromEventProperties(e, i === Ci ? () => this.Gt() : () => !1)) return;
				r.transformToEventProperties && Er(t, r.transformToEventProperties(e));
			} else if (!r || "event" === r.exposure) {
				if (null != r && null != r.shouldSkipFromEventProperties && r.shouldSkipFromEventProperties(e, (() => !1))) return;
				t[i] = e;
			}
		})), t;
	}
	load() {
		if (!this.Vt) {
			var t = this.Ct.F(this.Bt);
			t && (this.props = Er({}, t)), this.Nt && this.Zt();
		}
	}
	Zt() {
		for (var t of Hs) {
			var e = zr.F(this.Wt(t));
			if (e && !H(e)) {
				var i = this.Qt(t);
				i.persisted = !0, this.Jt(t) || (i.fingerprint = this.Yt(e, t)), this.Kt(t, e) || Er(this.props, e);
			}
		}
	}
	Jt(t) {
		return Object.keys(this.props).some(((e) => {
			var i;
			return (null == (i = Gs(e)) ? void 0 : i.storageGroup) === t;
		}));
	}
	Kt(t, e) {
		var i = cn[t];
		if (!i) return !1;
		var r = e[i], s = this.props[i];
		return K(r) && K(s) && s > r;
	}
	refreshKey(t) {
		var e;
		if (!this.Vt) {
			var i = this.Nt ? null == (e = Gs(t)) ? void 0 : e.storageGroup : void 0, r = i ? zr.F(this.Wt(i)) : this.Ct.F(this.Bt);
			if (r && t in r) this.Xt(t, r[t]);
			else {
				if (i) {
					var s = this.Ct.F(this.Bt);
					if (s && t in s) return void this.Xt(t, s[t]);
				}
				this.er(t);
			}
		}
	}
	save() {
		if (!this.Vt) {
			var t = this.zt();
			t > 0 ? q(this.tr) && (this.tr = setTimeout((() => {
				this.tr = void 0, this.rr();
			}), t)) : this.rr();
		}
	}
	flush() {
		q(this.tr) || (clearTimeout(this.tr), this.tr = void 0, this.rr());
	}
	rr() {
		this.Vt || (this.Nt ? this.ir() : this.nr(this.Ct, this.Bt, this.props, fn));
	}
	ir() {
		var { main: t, groups: e } = this.sr();
		for (var i of (this.nr(this.Ct, this.Bt, t, fn), Hs)) {
			var r, s = e[i];
			(!H(s) || null != (r = this.$t[i]) && r.persisted) && this.nr(zr, this.Wt(i), s, i);
		}
	}
	sr() {
		var t = {}, e = {};
		for (var i of Hs) e[i] = {};
		return wr(this.props, ((i, r) => {
			var s, n = null == (s = Gs(r)) ? void 0 : s.storageGroup;
			n ? e[n][r] = i : t[r] = i;
		})), {
			main: t,
			groups: e
		};
	}
	Yt(t, e) {
		if (e === fn) return JSON.stringify(t) + "|" + this.ar + "|" + this.lr + "|" + this.ur;
		var i = {};
		return wr(t, ((t, e) => {
			var r;
			i[e] = null != (r = Gs(e)) && r.volatile ? "__volatile__" : t;
		})), JSON.stringify(i);
	}
	nr(t, e, i, r) {
		var s = this.Qt(r);
		if (r === fn || s.dirty || q(s.fingerprint)) {
			var n;
			try {
				if ((n = this.Yt(i, r)) === s.fingerprint) return void (s.dirty = !1);
			} catch (t) {
				n = void 0;
			}
			t.q(e, i, this.ar, this.lr, this.ur, this.Se.debug) ? (s.dirty = !1, r !== fn && (s.persisted = !0), q(n) || (s.fingerprint = n)) : this.Se.debug && ai.warn("failed to persist storage entry \"" + e + "\"; will retry on next save");
		}
	}
	remove(t) {
		var { keepGroupEntries: e = !1 } = void 0 === t ? {} : t;
		if (q(this.tr) || (clearTimeout(this.tr), this.tr = void 0), this.Ct.P(this.Bt, !1), this.Ct.P(this.Bt, !0), !e && this.qt) for (var i of Hs) zr.P(this.Wt(i));
		e ? delete this.$t[fn] : this.$t = {};
	}
	clear() {
		this.remove(), this.props = {};
	}
	register_once(t, e, i) {
		if (z(t)) {
			q(e) && (e = "None"), this.ar = q(i) ? this.hr : i;
			var r = !1;
			if (wr(t, ((t, i) => {
				this.props.hasOwnProperty(i) && this.props[i] !== e || (this.Xt(i, t), r = !0);
			})), r) return this.save(), !0;
		}
		return !1;
	}
	register(t, e) {
		if (z(t)) {
			this.ar = q(e) ? this.hr : e;
			var i = !1;
			if (wr(t, ((e, r) => {
				t.hasOwnProperty(r) && this.props[r] !== e && (this.Xt(r, e), i = !0);
			})), i) return this.save(), !0;
		}
		return !1;
	}
	unregister(t) {
		t in this.props && (this.er(t), this.save());
	}
	update_campaign_params() {
		if (!this.jt) {
			var t = rn(this.Se.custom_campaign_params, this.Se.mask_personal_data_properties, this.Se.custom_personal_data_properties);
			H($r(t)) || this.register(t), this.jt = !0;
		}
	}
	update_search_keyword() {
		var t;
		this.register((t = null == r ? void 0 : r.referrer) ? nn(t) : {});
	}
	update_referrer_info() {
		var t;
		this.register_once({
			$referrer: ln(),
			$referring_domain: null != r && r.referrer && (null == (t = Ws(r.referrer)) ? void 0 : t.host) || an
		}, void 0);
	}
	set_initial_person_info() {
		this.props[Zi] || this.props[tr] || this.register_once({ [er]: un(this.Se.mask_personal_data_properties, this.Se.custom_personal_data_properties, this.Se.disable_capture_url_hashes) }, void 0);
	}
	get_initial_props() {
		var t = {};
		wr([tr, Zi], ((e) => {
			var i = this.props[e];
			i && wr(i, (function(e, i) {
				t["$initial_" + D(i)] = e;
			}));
		}));
		var e = this.props[er];
		if (e) Er(t, function(t, e) {
			void 0 === e && (e = !1);
			var i = hn(t, e), r = {};
			return wr(i, (function(t, e) {
				r["$initial_" + D(e)] = t;
			})), r;
		}(e, this.Se.disable_capture_url_hashes));
		return t;
	}
	safe_merge(t) {
		return wr(this.props, (function(e, i) {
			i in t || (t[i] = e);
		})), t;
	}
	update_config(t, e, i) {
		this.hr = this.ar = t.cookie_expiration, this.set_disabled(t.disable_persistence || !!i), this.set_cross_subdomain(t.cross_subdomain_cookie), this.set_secure(t.secure_cookie);
		var r = t.persistence !== e.persistence || !((t, e) => {
			if (t.length !== e.length) return !1;
			var i = [...t].sort(), r = [...e].sort();
			return i.every(((t, e) => t === r[e]));
		})(t.cookie_persisted_properties || [], e.cookie_persisted_properties || []), s = r ? this.Ht(t) : this.Ct, n = this.Ut(t);
		if (r || n !== this.Nt) {
			var o = this.props;
			this.clear(), this.Ct = s, this.Nt = n, this.props = o, this.save();
		}
	}
	set_disabled(t) {
		this.Vt = t, this.Vt ? this.remove() : this.save();
	}
	set_cross_subdomain(t) {
		t !== this.lr && (this.lr = t, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_secure(t) {
		t !== this.ur && (this.ur = t, this.remove({ keepGroupEntries: !0 }), this.save());
	}
	set_event_timer(t, e) {
		var i = this.props[pi] || {};
		i[t] = e, this.Xt(pi, i), this.save();
	}
	remove_event_timer(t) {
		var e = this.props[pi] || {}, i = e[t];
		return q(i) || (delete e[t], this.Xt(pi, e), this.save()), i;
	}
	get_property(t) {
		return this.props[t];
	}
	set_property(t, e) {
		this.Xt(t, e), this.save();
	}
	Xt(t, e) {
		var i;
		this.props[t] = e, null != (i = Gs(t)) && i.volatile || this.dr(t);
	}
	er(t) {
		delete this.props[t], this.dr(t);
	}
	dr(t) {
		var e, i = null == (e = Gs(t)) ? void 0 : e.storageGroup;
		i && (this.Qt(i).dirty = !0);
	}
	Qt(t) {
		return this.$t[t] || (this.$t[t] = {});
	}
};
var gn = {
	Activation: "events",
	Cancellation: "cancelEvents"
};
var wn = {
	Popover: "popover",
	API: "api",
	Widget: "widget",
	ExternalSurvey: "external_survey"
};
var Sn = {
	Once: "once",
	Recurring: "recurring",
	Always: "always"
};
var Tn = {
	SHOWN: "survey shown",
	DISMISSED: "survey dismissed",
	SENT: "survey sent",
	ABANDONED: "survey abandoned"
};
var $n = {
	SURVEY_ID: "$survey_id",
	SURVEY_NAME: "$survey_name",
	SURVEY_RESPONSE: "$survey_response",
	SURVEY_ITERATION: "$survey_iteration",
	SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date",
	SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed",
	SURVEY_SUBMISSION_ID: "$survey_submission_id",
	SURVEY_QUESTIONS: "$survey_questions",
	SURVEY_COMPLETED: "$survey_completed",
	PRODUCT_TOUR_ID: "$product_tour_id",
	SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date",
	SURVEY_LANGUAGE: "$survey_language"
};
var kn = {
	Popover: "popover",
	Inline: "inline"
};
var Pn = {
	SHOWN: "product tour shown",
	DISMISSED: "product tour dismissed",
	COMPLETED: "product tour completed",
	STEP_SHOWN: "product tour step shown",
	STEP_COMPLETED: "product tour step completed",
	BUTTON_CLICKED: "product tour button clicked",
	STEP_SELECTOR_FAILED: "product tour step selector failed",
	BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed",
	BANNER_ACTION_CLICKED: "product tour banner action clicked"
};
var In = {
	TOUR_ID: "$product_tour_id",
	TOUR_NAME: "$product_tour_name",
	TOUR_ITERATION: "$product_tour_iteration",
	TOUR_RENDER_REASON: "$product_tour_render_reason",
	TOUR_STEP_ID: "$product_tour_step_id",
	TOUR_STEP_ORDER: "$product_tour_step_order",
	TOUR_STEP_TYPE: "$product_tour_step_type",
	TOUR_DISMISS_REASON: "$product_tour_dismiss_reason",
	TOUR_BUTTON_TEXT: "$product_tour_button_text",
	TOUR_BUTTON_ACTION: "$product_tour_button_action",
	TOUR_BUTTON_LINK: "$product_tour_button_link",
	TOUR_BUTTON_TOUR_ID: "$product_tour_button_tour_id",
	TOUR_STEPS_COUNT: "$product_tour_steps_count",
	TOUR_STEP_SELECTOR: "$product_tour_step_selector",
	TOUR_STEP_SELECTOR_FOUND: "$product_tour_step_selector_found",
	TOUR_STEP_ELEMENT_TAG: "$product_tour_step_element_tag",
	TOUR_STEP_ELEMENT_ID: "$product_tour_step_element_id",
	TOUR_STEP_ELEMENT_CLASSES: "$product_tour_step_element_classes",
	TOUR_STEP_ELEMENT_TEXT: "$product_tour_step_element_text",
	TOUR_ERROR: "$product_tour_error",
	TOUR_MATCHES_COUNT: "$product_tour_matches_count",
	TOUR_FAILURE_PHASE: "$product_tour_failure_phase",
	TOUR_WAITED_FOR_ELEMENT: "$product_tour_waited_for_element",
	TOUR_WAIT_DURATION_MS: "$product_tour_wait_duration_ms",
	TOUR_BANNER_SELECTOR: "$product_tour_banner_selector",
	TOUR_LINKED_SURVEY_ID: "$product_tour_linked_survey_id",
	USE_MANUAL_SELECTOR: "$use_manual_selector",
	INFERENCE_DATA_PRESENT: "$inference_data_present",
	TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date",
	TOUR_TYPE: "$product_tour_type"
};
var On = li("[RateLimiter]");
var Cn = class {
	constructor(t) {
		this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (t) => {
			var e = t.text;
			if (e && e.length) try {
				(JSON.parse(e).quota_limited || []).forEach(((t) => {
					On.info((t || "events") + " is quota limited."), this.serverLimits[t] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
				}));
			} catch (t) {
				On.warn("could not rate limit - continuing. Error: \"" + (null == t ? void 0 : t.message) + "\"", { text: e });
				return;
			}
		}, this.instance = t, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited;
	}
	get captureEventsPerSecond() {
		var t;
		return (null == (t = this.instance.config.rate_limiting) ? void 0 : t.events_per_second) || 10;
	}
	get captureEventsBurstLimit() {
		var t;
		return Math.max((null == (t = this.instance.config.rate_limiting) ? void 0 : t.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
	}
	clientRateLimitContext(t) {
		var e, i, r;
		void 0 === t && (t = !1);
		var { captureEventsBurstLimit: s, captureEventsPerSecond: n } = this, o = (/* @__PURE__ */ new Date()).getTime(), a = null !== (e = null == (i = this.instance.persistence) ? void 0 : i.get_property(Xi)) && void 0 !== e ? e : {
			tokens: s,
			last: o
		};
		a.tokens += (o - a.last) / 1e3 * n, a.last = o, a.tokens > s && (a.tokens = s);
		var l = 1 > a.tokens;
		return l || t || (a.tokens = Math.max(0, a.tokens - 1)), !l || this.lastEventRateLimited || t || this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: "posthog-js client rate limited. Config is set to " + n + " events per second and " + s + " events burst limit." }, { skip_client_rate_limiting: !0 }), this.lastEventRateLimited = l, null == (r = this.instance.persistence) || r.set_property(Xi, a), {
			isRateLimited: l,
			remainingTokens: a.tokens
		};
	}
	isServerRateLimited(t) {
		var e = this.serverLimits[t || "events"] || !1;
		return !1 !== e && (/* @__PURE__ */ new Date()).getTime() < e;
	}
};
var An = li("[RemoteConfig]");
var Fn = class {
	constructor(t) {
		this._instance = t;
	}
	get remoteConfig() {
		var t;
		return null == (t = h._POSTHOG_REMOTE_CONFIG) || null == (t = t[this._instance.config.token]) ? void 0 : t.config;
	}
	cr(t) {
		var e, i;
		null != (e = h.__PosthogExtensions__) && e.loadExternalDependency ? null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "remote-config", (() => t(this.remoteConfig))) : t();
	}
	vr(t) {
		this._instance._send_request({
			method: "GET",
			url: this._instance.requestRouter.endpointFor("assets", "/array/" + this._instance.config.token + "/config"),
			callback(e) {
				t(e.json);
			}
		});
	}
	load() {
		try {
			if (this.remoteConfig) return An.info("Using preloaded remote config", this.remoteConfig), this.pr(this.remoteConfig), void this.gr();
			if (this._instance.mr()) return void An.warn("Remote config is disabled. Falling back to local config.");
			this.cr(((t) => {
				if (!t) return An.info("No config found after loading remote JS config. Falling back to JSON."), void this.vr(((t) => {
					this.pr(t), this.gr();
				}));
				this.pr(t), this.gr();
			}));
		} catch (t) {
			An.error("Error loading remote config", t);
		}
	}
	stop() {
		this.yr && (clearInterval(this.yr), this.yr = void 0);
	}
	refresh() {
		!this._instance.mr() && r && "hidden" !== r.visibilityState && this._instance.reloadFeatureFlags();
	}
	gr() {
		var t;
		if (!this.yr) {
			var e = null !== (t = this._instance.config.remote_config_refresh_interval_ms) && void 0 !== t ? t : 3e5;
			0 !== e && (this.yr = setInterval((() => {
				this.refresh();
			}), e));
		}
	}
	pr(t) {
		var e;
		t || An.error("Failed to fetch remote config from PostHog."), this._instance.pr(null != t ? t : {}), !1 !== (null == t ? void 0 : t.hasFeatureFlags) && (this._instance.config.advanced_disable_feature_flags_on_first_load || null == (e = this._instance.featureFlags) || e.ensureFlagsLoaded());
	}
};
var Dn = {
	GZipJS: "gzip-js",
	Base64: "base64"
};
var Ln = Uint8Array;
var Nn = Uint16Array;
var Un = Uint32Array;
var jn = new Ln([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]);
var Bn = new Ln([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]);
var zn = new Ln([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]);
var Hn = function(t, e) {
	for (var i = new Nn(31), r = 0; 31 > r; ++r) i[r] = e += 1 << t[r - 1];
	var s = new Un(i[30]);
	for (r = 1; 30 > r; ++r) for (var n = i[r]; i[r + 1] > n; ++n) s[n] = n - i[r] << 5 | r;
	return [i, s];
};
var qn = Hn(jn, 2);
var Vn = qn[1];
qn[0][28] = 258, Vn[258] = 28;
for (var Gn = Hn(Bn, 0)[1], Wn = new Nn(32768), Yn = 0; 32768 > Yn; ++Yn) {
	var Kn = (43690 & Yn) >>> 1 | (21845 & Yn) << 1;
	Wn[Yn] = ((65280 & (Kn = (61680 & (Kn = (52428 & Kn) >>> 2 | (13107 & Kn) << 2)) >>> 4 | (3855 & Kn) << 4)) >>> 8 | (255 & Kn) << 8) >>> 1;
}
var Jn = function(t, e, i) {
	for (var r = t.length, s = 0, n = new Nn(e); r > s; ++s) ++n[t[s] - 1];
	var o, a = new Nn(e);
	for (s = 0; e > s; ++s) a[s] = a[s - 1] + n[s - 1] << 1;
	if (i) {
		o = new Nn(1 << e);
		var l = 15 - e;
		for (s = 0; r > s; ++s) if (t[s]) for (var u = s << 4 | t[s], h = e - t[s], d = a[t[s] - 1]++ << h, v = d | (1 << h) - 1; v >= d; ++d) o[Wn[d] >>> l] = u;
	} else for (o = new Nn(r), s = 0; r > s; ++s) o[s] = Wn[a[t[s] - 1]++] >>> 15 - t[s];
	return o;
};
var Qn = new Ln(288);
for (Yn = 0; 144 > Yn; ++Yn) Qn[Yn] = 8;
for (Yn = 144; 256 > Yn; ++Yn) Qn[Yn] = 9;
for (Yn = 256; 280 > Yn; ++Yn) Qn[Yn] = 7;
for (Yn = 280; 288 > Yn; ++Yn) Qn[Yn] = 8;
var Xn = new Ln(32);
for (Yn = 0; 32 > Yn; ++Yn) Xn[Yn] = 5;
var Zn = Jn(Qn, 9, 0);
var to = Jn(Xn, 5, 0);
var eo = function(t) {
	return (t / 8 >> 0) + (7 & t && 1);
};
var io = function(t, e, i) {
	(null == i || i > t.length) && (i = t.length);
	var r = new (t instanceof Nn ? Nn : t instanceof Un ? Un : Ln)(i - e);
	return r.set(t.subarray(e, i)), r;
};
var ro = function(t, e, i) {
	var r = e / 8 >> 0;
	t[r] |= i <<= 7 & e, t[r + 1] |= i >>> 8;
};
var so = function(t, e, i) {
	var r = e / 8 >> 0;
	t[r] |= i <<= 7 & e, t[r + 1] |= i >>> 8, t[r + 2] |= i >>> 16;
};
var no = function(t, e) {
	for (var i = [], r = 0; t.length > r; ++r) t[r] && i.push({
		s: r,
		f: t[r]
	});
	var s = i.length, n = i.slice();
	if (!s) return [new Ln(0), 0];
	if (1 == s) {
		var o = new Ln(i[0].s + 1);
		return o[i[0].s] = 1, [o, 1];
	}
	i.sort((function(t, e) {
		return t.f - e.f;
	})), i.push({
		s: -1,
		f: 25001
	});
	var a = i[0], l = i[1], u = 0, h = 1, d = 2;
	for (i[0] = {
		s: -1,
		f: a.f + l.f,
		l: a,
		r: l
	}; h != s - 1;) a = i[i[d].f > i[u].f ? u++ : d++], l = i[u != h && i[d].f > i[u].f ? u++ : d++], i[h++] = {
		s: -1,
		f: a.f + l.f,
		l: a,
		r: l
	};
	var v = n[0].s;
	for (r = 1; s > r; ++r) n[r].s > v && (v = n[r].s);
	var c = new Nn(v + 1), p = oo(i[h - 1], c, 0);
	if (p > e) {
		r = 0;
		var f = 0, _ = p - e, g = 1 << _;
		for (n.sort((function(t, e) {
			return c[e.s] - c[t.s] || t.f - e.f;
		})); s > r; ++r) {
			var m = n[r].s;
			if (e >= c[m]) break;
			f += g - (1 << p - c[m]), c[m] = e;
		}
		for (f >>>= _; f > 0;) {
			var y = n[r].s;
			e > c[y] ? f -= 1 << e - c[y]++ - 1 : ++r;
		}
		for (; r >= 0 && f; --r) {
			var b = n[r].s;
			c[b] == e && (--c[b], ++f);
		}
		p = e;
	}
	return [new Ln(c), p];
};
var oo = function(t, e, i) {
	return -1 == t.s ? Math.max(oo(t.l, e, i + 1), oo(t.r, e, i + 1)) : e[t.s] = i;
};
var ao = function(t) {
	for (var e = t.length; e && !t[--e];);
	for (var i = new Nn(++e), r = 0, s = t[0], n = 1, o = function(t) {
		i[r++] = t;
	}, a = 1; e >= a; ++a) if (t[a] == s && a != e) ++n;
	else {
		if (!s && n > 2) {
			for (; n > 138; n -= 138) o(32754);
			n > 2 && (o(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305), n = 0);
		} else if (n > 3) {
			for (o(s), --n; n > 6; n -= 6) o(8304);
			n > 2 && (o(n - 3 << 5 | 8208), n = 0);
		}
		for (; n--;) o(s);
		n = 1, s = t[a];
	}
	return [i.subarray(0, r), e];
};
var lo = function(t, e) {
	for (var i = 0, r = 0; e.length > r; ++r) i += t[r] * e[r];
	return i;
};
var uo = function(t, e, i) {
	var r = i.length, s = eo(e + 2);
	t[s] = 255 & r, t[s + 1] = r >>> 8, t[s + 2] = 255 ^ t[s], t[s + 3] = 255 ^ t[s + 1];
	for (var n = 0; r > n; ++n) t[s + n + 4] = i[n];
	return 8 * (s + 4 + r);
};
var ho = function(t, e, i, r, s, n, o, a, l, u, h) {
	ro(e, h++, i), ++s[256];
	for (var d = no(s, 15), v = d[0], c = d[1], p = no(n, 15), f = p[0], _ = p[1], g = ao(v), m = g[0], y = g[1], b = ao(f), w = b[0], E = b[1], x = new Nn(19), S = 0; m.length > S; ++S) x[31 & m[S]]++;
	for (S = 0; w.length > S; ++S) x[31 & w[S]]++;
	for (var T = no(x, 7), k = T[0], R = T[1], P = 19; P > 4 && !k[zn[P - 1]]; --P);
	var I, O, C, A, F = u + 5 << 3, M = lo(s, Qn) + lo(n, Xn) + o, D = lo(s, v) + lo(n, f) + o + 14 + 3 * P + lo(x, k) + (2 * x[16] + 3 * x[17] + 7 * x[18]);
	if (M >= F && D >= F) return uo(e, h, t.subarray(l, l + u));
	if (ro(e, h, 1 + (M > D)), h += 2, M > D) {
		I = Jn(v, c, 0), O = v, C = Jn(f, _, 0), A = f;
		var L = Jn(k, R, 0);
		for (ro(e, h, y - 257), ro(e, h + 5, E - 1), ro(e, h + 10, P - 4), h += 14, S = 0; P > S; ++S) ro(e, h + 3 * S, k[zn[S]]);
		h += 3 * P;
		for (var N = [m, w], U = 0; 2 > U; ++U) {
			var j = N[U];
			for (S = 0; j.length > S; ++S) ro(e, h, L[B = 31 & j[S]]), h += k[B], B > 15 && (ro(e, h, j[S] >>> 5 & 127), h += j[S] >>> 12);
		}
	} else I = Zn, O = Qn, C = to, A = Xn;
	for (S = 0; a > S; ++S) if (r[S] > 255) {
		var B;
		so(e, h, I[257 + (B = r[S] >>> 18 & 31)]), h += O[B + 257], B > 7 && (ro(e, h, r[S] >>> 23 & 31), h += jn[B]);
		var z = 31 & r[S];
		so(e, h, C[z]), h += A[z], z > 3 && (so(e, h, r[S] >>> 5 & 8191), h += Bn[z]);
	} else so(e, h, I[r[S]]), h += O[r[S]];
	return so(e, h, I[256]), h + O[256];
};
var vo = new Un([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]);
var co = function() {
	for (var t = new Un(256), e = 0; 256 > e; ++e) {
		for (var i = e, r = 9; --r;) i = (1 & i && 3988292384) ^ i >>> 1;
		t[e] = i;
	}
	return t;
}();
var po = function(t, e, i) {
	for (; i; ++e) t[e] = i, i >>>= 8;
};
function fo(t, e) {
	void 0 === e && (e = {});
	var i = function() {
		var t = 4294967295;
		return {
			p(e) {
				for (var i = t, r = 0; e.length > r; ++r) i = co[255 & i ^ e[r]] ^ i >>> 8;
				t = i;
			},
			d() {
				return 4294967295 ^ t;
			}
		};
	}(), r = t.length;
	i.p(t);
	var s, n, o, a, l, u = (a = 10 + ((s = e).filename && s.filename.length + 1 || 0), l = 8, function(t, e, i, r, s, n) {
		var o = t.length, a = new Ln(r + o + 5 * (1 + Math.floor(o / 7e3)) + s), l = a.subarray(r, a.length - s), u = 0;
		if (!e || 8 > o) for (var h = 0; o >= h; h += 65535) {
			var d = h + 65535;
			o > d ? u = uo(l, u, t.subarray(h, d)) : (l[h] = !0, u = uo(l, u, t.subarray(h, o)));
		}
		else {
			for (var v = vo[e - 1], c = v >>> 13, p = 8191 & v, f = (1 << i) - 1, _ = new Nn(32768), g = new Nn(f + 1), m = Math.ceil(i / 3), y = 2 * m, b = function(e) {
				return (t[e] ^ t[e + 1] << m ^ t[e + 2] << y) & f;
			}, w = new Un(25e3), E = new Nn(288), x = new Nn(32), S = 0, T = 0, k = (h = 0, 0), R = 0, P = 0; o > h; ++h) {
				var I = b(h), O = 32767 & h, C = g[I];
				if (_[O] = C, g[I] = O, h >= R) {
					var A = o - h;
					if ((S > 7e3 || k > 24576) && A > 423) {
						u = ho(t, l, 0, w, E, x, T, k, P, h - P, u), k = S = T = 0, P = h;
						for (var F = 0; 286 > F; ++F) E[F] = 0;
						for (F = 0; 30 > F; ++F) x[F] = 0;
					}
					var M = 2, D = 0, L = p, N = O - C & 32767;
					if (A > 2 && I == b(h - N)) for (var U = Math.min(c, A) - 1, j = Math.min(32767, h), B = Math.min(258, A); j >= N && --L && O != C;) {
						if (t[h + M] == t[h + M - N]) {
							for (var z = 0; B > z && t[h + z] == t[h + z - N]; ++z);
							if (z > M) {
								if (M = z, D = N, z > U) break;
								var H = Math.min(N, z - 2), q = 0;
								for (F = 0; H > F; ++F) {
									var V = h - N + F + 32768 & 32767, G = V - _[V] + 32768 & 32767;
									G > q && (q = G, C = V);
								}
							}
						}
						N += (O = C) - (C = _[O]) + 32768 & 32767;
					}
					if (D) {
						w[k++] = 268435456 | Vn[M] << 18 | Gn[D];
						var W = 31 & Vn[M], Y = 31 & Gn[D];
						T += jn[W] + Bn[Y], ++E[257 + W], ++x[Y], R = h + M, ++S;
					} else w[k++] = t[h], ++E[t[h]];
				}
			}
			u = ho(t, l, !0, w, E, x, T, k, P, h - P, u);
		}
		return io(a, 0, r + eo(u) + s);
	}(n = t, null == (o = e).level ? 6 : o.level, null == o.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(n.length)))) : 12 + o.mem, a, l)), h = u.length;
	return function(t, e) {
		var i = e.filename;
		if (t[0] = 31, t[1] = 139, t[2] = 8, t[8] = 2 > e.level ? 4 : 9 == e.level ? 2 : 0, t[9] = 3, 0 != e.mtime && po(t, 4, Math.floor(new Date(e.mtime || Date.now()) / 1e3)), i) {
			t[3] = 8;
			for (var r = 0; i.length >= r; ++r) t[r + 10] = i.charCodeAt(r);
		}
	}(u, e), po(u, h - 8, i.d()), po(u, h - 4, r), u;
}
var _o = !!o || !!n;
var go = "text/plain";
var mo = !1;
var yo = (t, e) => {
	var [i, r] = t.split("#"), [s, n] = i.split("?");
	if (!n) return t;
	var o = n.split("&").filter(((t) => t.split("=")[0] !== e)).join("&");
	return s + (o ? "?" + o : "") + (r ? "#" + r : "");
};
var bo = function(t, e, i) {
	var r;
	void 0 === i && (i = !0);
	var [s, n] = t.split("?"), o = f({}, e), a = null !== (r = null == n ? void 0 : n.split("&").map(((t) => {
		var e, [r, s] = t.split("="), n = i && null !== (e = o[r]) && void 0 !== e ? e : s;
		return delete o[r], r + "=" + n;
	}))) && void 0 !== r ? r : [], l = function(t, e) {
		var i, r;
		void 0 === e && (e = "&");
		var s = [];
		return wr(t, (function(t, e) {
			q(t) || q(e) || "undefined" === e || (i = encodeURIComponent(((t) => t instanceof File)(t) ? t.name : t.toString()), r = encodeURIComponent(e), s[s.length] = r + "=" + i);
		})), s.join(e);
	}(o);
	return l && a.push(l), s + "?" + a.join("&");
};
var wo = (t, e) => JSON.stringify(t, ((t, e) => "bigint" == typeof e ? e.toString() : e), e);
var Eo = (t) => {
	if (t.xt) return t.xt;
	var { data: e, compression: i } = t;
	if (e) {
		if (i === Dn.GZipJS) {
			var r = fo(function(t, e) {
				var i = t.length;
				if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(t);
				for (var r = new Ln(t.length + (t.length >>> 1)), s = 0, n = function(t) {
					r[s++] = t;
				}, o = 0; i > o; ++o) {
					if (s + 5 > r.length) {
						var a = new Ln(s + 8 + (i - o << 1));
						a.set(r), r = a;
					}
					var l = t.charCodeAt(o);
					128 > l ? n(l) : 2048 > l ? (n(192 | l >>> 6), n(128 | 63 & l)) : l > 55295 && 57344 > l ? (n(240 | (l = 65536 + (1047552 & l) | 1023 & t.charCodeAt(++o)) >>> 18), n(128 | l >>> 12 & 63), n(128 | l >>> 6 & 63), n(128 | 63 & l)) : (n(224 | l >>> 12), n(128 | l >>> 6 & 63), n(128 | 63 & l));
				}
				return io(r, 0, s);
			}(wo(e)), { mtime: 0 });
			return {
				contentType: go,
				body: r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
				estimatedSize: r.byteLength
			};
		}
		if (i === Dn.Base64) {
			var n = ((t) => "data=" + encodeURIComponent("string" == typeof t ? t : wo(t)))(function(t) {
				return t ? btoa(encodeURIComponent(t).replace(/%([0-9A-F]{2})/g, ((t, e) => String.fromCharCode(parseInt(e, 16))))) : t;
			}(wo(e)));
			return {
				contentType: "application/x-www-form-urlencoded",
				body: n,
				estimatedSize: new Blob([n]).size
			};
		}
		var o = wo(e);
		return {
			contentType: "application/json",
			body: o,
			estimatedSize: new Blob([o]).size
		};
	}
};
var xo = (t) => {
	var e, i, r, s = Eo(t);
	return !s || (i = t.compression, r = Ys(t.url, "compression"), i !== E.GZipJS && r !== E.GZipJS && "gzip" !== r) || ((e = s.body) instanceof ArrayBuffer ? k(new Uint8Array(e)) : ArrayBuffer.isView(e) && k(new Uint8Array(e.buffer, e.byteOffset, e.byteLength))) ? {
		url: t.url,
		encodedBody: s
	} : (mo = !0, {
		url: yo(t.url, "compression"),
		encodedBody: Eo(f({}, t, {
			compression: void 0,
			xt: void 0
		}))
	});
};
var So = function() {
	var t = p((function* (t) {
		var i = yield function(t, e, i) {
			return O.apply(this, arguments);
		}(wo(t.data), v.DEBUG, { rethrow: !0 });
		if (!i) return t;
		var r = yield i.arrayBuffer();
		return f({}, t, { xt: {
			contentType: go,
			body: r,
			estimatedSize: r.byteLength
		} });
	}));
	return function(e) {
		return t.apply(this, arguments);
	};
}();
var To = (t, e) => bo(t, {
	_: (/* @__PURE__ */ new Date()).getTime().toString(),
	ver: v.JS_SDK_VERSION,
	compression: e
});
var $o = [];
n && $o.push({
	transport: "fetch",
	method(t) {
		var e, { url: i, encodedBody: r } = xo(t), { contentType: s, body: o, estimatedSize: l } = null != r ? r : {}, u = new Headers();
		wr(t.headers, (function(t, e) {
			u.append(e, t);
		})), s && u.append("Content-Type", s);
		var h = null, d = null;
		if (a) {
			var v = new a();
			h = {
				signal: v.signal,
				timeout: setTimeout((() => {
					var e = t.timeout, i;
					(i = /* @__PURE__ */ new Error("PostHog request timed out" + (e ? " after " + e + "ms" : ""))).name = "AbortError", v.abort(d = i);
				}), t.timeout)
			};
		}
		n(i, f({
			method: (null == t ? void 0 : t.method) || "GET",
			headers: u,
			keepalive: "POST" === t.method && 52428.8 > (l || 0),
			body: o,
			signal: null == (e = h) ? void 0 : e.signal
		}, t.fetchOptions)).then(((e) => e.text().then(((i) => {
			var r = {
				statusCode: e.status,
				text: i
			};
			if (200 === e.status) try {
				r.json = JSON.parse(i);
			} catch (t) {
				ai.error(t);
			}
			null == t.callback || t.callback(r);
		})))).catch(((e) => {
			e === d ? ai.warn(e) : ai.error(e), null == t.callback || t.callback({
				statusCode: 0,
				error: e
			});
		})).finally((() => h ? clearTimeout(h.timeout) : null));
	}
}), o && $o.push({
	transport: "XHR",
	method(t) {
		var e = new o(), { url: i, encodedBody: r } = xo(t);
		e.open(t.method || "GET", i, !0);
		var { contentType: s, body: n } = null != r ? r : {};
		wr(t.headers, (function(t, i) {
			e.setRequestHeader(i, t);
		})), s && e.setRequestHeader("Content-Type", s), t.timeout && (e.timeout = t.timeout), e.onreadystatechange = () => {
			if (4 === e.readyState) {
				var i = {
					statusCode: e.status,
					text: e.responseText
				};
				if (200 === e.status) try {
					i.json = JSON.parse(e.responseText);
				} catch (t) {}
				null == t.callback || t.callback(i);
			}
		}, e.send(n);
	}
}), null != i && i.sendBeacon && $o.push({
	transport: "sendBeacon",
	method(t) {
		try {
			var { url: e, encodedBody: r } = xo(t), { contentType: s, body: n } = null != r ? r : {};
			if (!n) return;
			var o = n instanceof Blob ? n : new Blob([n], { type: s });
			i.sendBeacon(e, o);
		} catch (t) {}
	}
});
var ko = 3e3;
var Ro = class {
	constructor(t, e) {
		this.br = !0, this._r = [], this.wr = at((null == e ? void 0 : e.flush_interval_ms) || ko, 250, 5e3, ai.createLogger("flush interval"), ko), this.kr = t;
	}
	enqueue(t) {
		this._r.push(t), this.Sr || this.Cr();
	}
	unload() {
		this.Ir();
		var t = this._r.length > 0 ? this.Tr() : {}, e = Object.values(t);
		[...e.filter(((t) => 0 === t.url.indexOf("/e"))), ...e.filter(((t) => 0 !== t.url.indexOf("/e")))].map(((t) => {
			this.kr(f({}, t, { transport: "sendBeacon" }));
		}));
	}
	enable() {
		this.br = !1, this.Cr();
	}
	Cr() {
		var t = this;
		this.br || (this.Sr = setTimeout((() => {
			if (this.Ir(), this._r.length > 0) {
				var e = this.Tr(), i = function() {
					var i = e[r], s = (/* @__PURE__ */ new Date()).getTime();
					i.data && j(i.data) && wr(i.data, ((t) => {
						t.offset = Math.abs(t.timestamp - s), delete t.timestamp;
					})), t.kr(i);
				};
				for (var r in e) i();
			}
		}), this.wr));
	}
	Ir() {
		clearTimeout(this.Sr), this.Sr = void 0;
	}
	Tr() {
		var t = {};
		return wr(this._r, ((e) => {
			var i, r = e, s = (r ? r.batchKey : null) || r.url;
			q(t[s]) && (t[s] = f({}, r, { data: [] })), null == (i = t[s].data) || i.push(r.data);
		})), this._r = [], t;
	}
};
var Po = ["retriesPerformedSoFar"];
var Io = class {
	constructor(e) {
		this.Er = !1, this.Mr = 3e3, this._r = [], this._instance = e, this._r = [], this.Pr = !0, !q(t) && "onLine" in t.navigator && (this.Pr = t.navigator.onLine, this.Rr = () => {
			this.Pr = !0, this.Or();
		}, this.Lr = () => {
			this.Pr = !1;
		}, Pr(t, "online", this.Rr), Pr(t, "offline", this.Lr));
	}
	get length() {
		return this._r.length;
	}
	retriableRequest(t) {
		var { retriesPerformedSoFar: e } = t, i = _(t, Po);
		J(e) && (i.url = bo(i.url, { retry_count: e })), this._instance._send_request(f({}, i, { callback: (t) => {
			if (200 !== t.statusCode && (400 > t.statusCode || t.statusCode >= 500)) {
				if ((0 === t.statusCode ? 3 : 10) > (null != e ? e : 0)) return void this.st(f({ retriesPerformedSoFar: e }, i));
				0 === t.statusCode && ai.warn("Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after " + (null != e ? e : 0) + " retries.");
			}
			null == i.callback || i.callback(t);
		} }));
	}
	st(t) {
		var e = t.retriesPerformedSoFar || 0;
		t.retriesPerformedSoFar = e + 1;
		var i = function(t) {
			var e = 3e3 * Math.pow(2, t), i = e / 2, r = Math.min(18e5, e), s = Math.random() - .5;
			return Math.ceil(r + s * (r - i));
		}(e), r = Date.now() + i;
		this._r.push({
			retryAt: r,
			requestOptions: t
		});
		var s = "Enqueued failed request for retry in " + i;
		navigator.onLine || (s += " (Browser is offline)"), ai.warn(s), this.Er || (this.Er = !0, this.Fr());
	}
	Fr() {
		if (this.Ar && clearTimeout(this.Ar), 0 === this._r.length) return this.Er = !1, void (this.Ar = void 0);
		this.Ar = setTimeout((() => {
			this.Pr && this._r.length > 0 && this.Or(), this.Fr();
		}), this.Mr);
	}
	Or() {
		var t = Date.now(), e = [], i = this._r.filter(((i) => t > i.retryAt || (e.push(i), !1)));
		if (this._r = e, i.length > 0) for (var { requestOptions: r } of i) this.retriableRequest(r);
	}
	unload() {
		for (var { requestOptions: e } of (this.Ar && (clearTimeout(this.Ar), this.Ar = void 0), this.Er = !1, q(t) || (this.Rr && (t.removeEventListener("online", this.Rr), this.Rr = void 0), this.Lr && (t.removeEventListener("offline", this.Lr), this.Lr = void 0)), this._r)) try {
			this._instance._send_request(f({}, e, { transport: "sendBeacon" }));
		} catch (t) {
			ai.error(t);
		}
		this._r = [];
	}
};
var Oo = class {
	constructor(t) {
		this.$r = () => {
			var t, e, i, r;
			this.Dr || (this.Dr = {});
			var s = this.scrollElement(), n = this.scrollY(), o = s ? Math.max(0, s.scrollHeight - s.clientHeight) : 0, a = n + ((null == s ? void 0 : s.clientHeight) || 0), l = (null == s ? void 0 : s.scrollHeight) || 0;
			this.Dr.lastScrollY = Math.ceil(n), this.Dr.maxScrollY = Math.max(n, null !== (t = this.Dr.maxScrollY) && void 0 !== t ? t : 0), this.Dr.maxScrollHeight = Math.max(o, null !== (e = this.Dr.maxScrollHeight) && void 0 !== e ? e : 0), this.Dr.lastContentY = a, this.Dr.maxContentY = Math.max(a, null !== (i = this.Dr.maxContentY) && void 0 !== i ? i : 0), this.Dr.maxContentHeight = Math.max(l, null !== (r = this.Dr.maxContentHeight) && void 0 !== r ? r : 0);
		}, this._instance = t;
	}
	get Nr() {
		return this._instance.config.scroll_root_selector;
	}
	getContext() {
		return this.Dr;
	}
	resetContext() {
		var t = this.Dr;
		return setTimeout(this.$r, 0), t;
	}
	startMeasuringScrollPosition() {
		Pr(t, "scroll", this.$r, { capture: !0 }), Pr(t, "scrollend", this.$r, { capture: !0 }), Pr(t, "resize", this.$r);
	}
	scrollElement() {
		if (!this.Nr) return null == t ? void 0 : t.document.documentElement;
		for (var i of j(this.Nr) ? this.Nr : [this.Nr]) {
			var r = null == t ? void 0 : t.document.querySelector(i);
			if (r) return r;
		}
	}
	qr(e) {
		var i = "y" === e ? "scrollTop" : "scrollLeft";
		if (this.Nr) {
			var r = this.scrollElement();
			return r && r[i] || 0;
		}
		return t ? "y" === e ? t.scrollY || t.pageYOffset || t.document.documentElement.scrollTop || 0 : t.scrollX || t.pageXOffset || t.document.documentElement.scrollLeft || 0 : 0;
	}
	scrollY() {
		return this.qr("y");
	}
	scrollX() {
		return this.qr("x");
	}
};
var Co = (t) => un(null == t ? void 0 : t.config.mask_personal_data_properties, null == t ? void 0 : t.config.custom_personal_data_properties, null == t ? void 0 : t.config.disable_capture_url_hashes);
var Ao = class {
	constructor(t, e, i, r) {
		this.jr = (t) => {
			var e = this.Br();
			if (!e || e.sessionId !== t) {
				var i = {
					sessionId: t,
					props: this.Hr(this._instance)
				};
				this.Ur.register({ [Qi]: i });
			}
		}, this._instance = t, this.zr = e, this.Ur = i, this.Hr = r || Co, this.zr.onSessionId(this.jr);
	}
	Br() {
		return this.Ur.props[Qi];
	}
	getSetOnceProps() {
		var t, e = null == (t = this.Br()) ? void 0 : t.props;
		return e ? "r" in e ? hn(e, this._instance.config.disable_capture_url_hashes) : {
			$referring_domain: e.referringDomain,
			$pathname: e.initialPathName,
			utm_source: e.utm_source,
			utm_campaign: e.utm_campaign,
			utm_medium: e.utm_medium,
			utm_content: e.utm_content,
			utm_term: e.utm_term
		} : {};
	}
	getSessionProps() {
		var t = {};
		return wr($r(this.getSetOnceProps()), ((e, i) => {
			"$current_url" === i && (i = "url"), t["$session_entry_" + D(i)] = e;
		})), t;
	}
};
var Fo = class {
	constructor() {
		this.Vr = {};
	}
	on(t, e) {
		return this.Vr[t] || (this.Vr[t] = []), this.Vr[t].push(e), () => {
			this.Vr[t] = this.Vr[t].filter(((t) => t !== e));
		};
	}
	emit(t, e) {
		for (var i of this.Vr[t] || []) i(e);
		for (var r of this.Vr["*"] || []) r(t, e);
	}
};
var Mo = li("[SessionId]");
var Do = class {
	on(t, e) {
		return this.Wr.on(t, e);
	}
	constructor(t, e, i) {
		var r;
		if (this.Gr = null, this.Zr = [], this.Qr = void 0, this.Jr = !1, this.Wr = new Fo(), this.Yr = (t, e) => !(!J(t) || !J(e)) && Math.abs(t - e) > this.sessionTimeoutMs, !t.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
		if (t.config.cookieless_mode === hr) throw new Error("SessionIdManager cannot be used with cookieless_mode=\"always\"");
		this.Se = t.config, this.Ur = t.persistence, this.Kr = void 0, this.Xr = void 0, this._sessionStartTimestamp = null, this._sessionActivityTimestamp = null, this.ei = e || Dr, this.ti = i || Dr;
		var s = this.Se.persistence_name || this.Se.token;
		if (this._sessionTimeoutMs = 1e3 * at(this.Se.session_idle_timeout_seconds || 1800, 60, 36e3, Mo.createLogger("session_idle_timeout_seconds"), 1800), t.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.ri(), this.ii = "ph_" + s + "_window_id", this.ni = "ph_" + s + "_primary_window_exists", this.si()) {
			var n = Wr.F(this.ii), o = Wr.F(this.ni);
			n && !o ? this.Kr = n : Wr.P(this.ii), Wr.q(this.ni, !0);
		}
		if (null != (r = this.Se.bootstrap) && r.sessionID) try {
			var a = ((t) => {
				var e = this.Se.bootstrap.sessionID.replace(/-/g, "");
				if (32 !== e.length) throw new Error("Not a valid UUID");
				if ("7" !== e[12]) throw new Error("Not a UUIDv7");
				return parseInt(e.substring(0, 12), 16);
			})();
			this.oi(this.Se.bootstrap.sessionID, (/* @__PURE__ */ new Date()).getTime(), a);
		} catch (t) {
			Mo.error("Invalid sessionID in bootstrap", t);
		}
		this.ai();
	}
	get sessionTimeoutMs() {
		return this._sessionTimeoutMs;
	}
	onSessionId(t) {
		return q(this.Zr) && (this.Zr = []), this.Zr.push(t), this.Xr && t(this.Xr, this.Kr), () => {
			this.Zr = this.Zr.filter(((e) => e !== t));
		};
	}
	si() {
		return "memory" !== this.Se.persistence && !this.Ur.Vt && Wr.N();
	}
	li(t) {
		t !== this.Kr && (this.Kr = t, this.si() && Wr.q(this.ii, t));
	}
	ui() {
		return this.Kr ? this.Kr : this.si() ? Wr.F(this.ii) : null;
	}
	hi(t) {
		var e = this.Gr;
		return !W(e) && !W(t) && 5e3 > Math.abs(t - e);
	}
	oi(t, e, i) {
		var r = e !== this._sessionActivityTimestamp, s = !(t !== this.Xr || i !== this._sessionStartTimestamp);
		this._sessionStartTimestamp = i, this._sessionActivityTimestamp = e, this.Xr = t, s && !r || s && this.hi(e) || (this.Gr = e, this.Ur.register({ [Ii]: [
			e,
			t,
			i
		] }));
	}
	di() {
		var t, e = null == (t = this.Se) ? void 0 : t.persistence_save_debounce_ms;
		return J(e) && e > 0;
	}
	ci() {
		this.di() ? this.Ur.refreshKey(Ii) : (this.Ur.flush(), this.Ur.load());
	}
	vi() {
		var t;
		if (!W(this._sessionActivityTimestamp) && this._sessionActivityTimestamp !== this.Gr) {
			this.ci();
			var [, e, i] = this.fi();
			e === this.Xr && i === this._sessionStartTimestamp && (this.Gr = this._sessionActivityTimestamp, this.Ur.register({ [Ii]: [
				this._sessionActivityTimestamp,
				null !== (t = this.Xr) && void 0 !== t ? t : null,
				this._sessionStartTimestamp
			] }), this.Ur.flush());
		}
	}
	pi() {
		var [t] = this.fi(), e = J(t) ? t : 0, i = J(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
		return Math.max(e, i);
	}
	gi(t) {
		return this.ci(), this.Yr(t, this.pi());
	}
	fi() {
		var t = this.Ur.props[Ii];
		return j(t) && 2 === t.length && t.push(t[0]), t || [
			0,
			null,
			0
		];
	}
	resetSessionId() {
		this.Gr = null, clearTimeout(this.mi), this.mi = void 0, this.oi(null, null, null);
	}
	destroy() {
		this.Jr = !0, this.vi(), clearTimeout(this.mi), this.mi = void 0, this.Qr && t && (t.removeEventListener(fr, this.Qr, { capture: !1 }), this.Qr = void 0), this.Zr = [];
	}
	ai() {
		this.Qr = () => {
			this.vi(), this.si() && Wr.P(this.ni);
		}, Pr(t, fr, this.Qr, { capture: !1 });
	}
	checkAndGetSessionAndWindowId(t, e) {
		if (void 0 === t && (t = !1), void 0 === e && (e = null), this.Se.cookieless_mode === hr) throw new Error("checkAndGetSessionAndWindowId should not be called with cookieless_mode=\"always\"");
		var i = e || (/* @__PURE__ */ new Date()).getTime(), [, r, s] = this.fi(), n = this.pi(), o = this.ui(), a = J(s) && Math.abs(i - s) > 864e5, l = !1, u = !1, h = !r, d = r, v = !h && !t && this.Yr(i, n);
		v && ((v = this.gi(i)) || Mo.info("cross-tab refresh kept the session alive", { sessionId: r }), [, r, s] = this.fi()), h || v || a ? (r = this.ei(), o = this.ti(), Mo.info("new session ID generated", {
			sessionId: r,
			windowId: o,
			changeReason: {
				noSessionId: h,
				activityTimeout: v,
				sessionPastMaximumLength: a
			}
		}), s = i, l = !0) : (o || (o = this.ti(), l = !0), (u = r !== d) && (Mo.info("adopted cross-tab session id", {
			sessionId: r,
			windowId: o
		}), l = !0));
		var c = J(n) && t && !a ? n : i, p = J(s) ? s : (/* @__PURE__ */ new Date()).getTime();
		this.li(o), this.oi(r, c, p), t || this.ri();
		var f = {
			noSessionId: h,
			activityTimeout: v,
			sessionPastMaximumLength: a,
			crossTabAdoption: u
		};
		return l && this.Zr.forEach(((t) => t(r, o, f))), {
			sessionId: r,
			windowId: o,
			sessionStartTimestamp: p,
			changeReason: l ? f : void 0,
			lastActivityTimestamp: n
		};
	}
	ri() {
		this.Jr || (clearTimeout(this.mi), this.mi = setTimeout((() => {
			if (!this.Jr) if (this.gi((/* @__PURE__ */ new Date()).getTime())) {
				var t = this.Xr;
				this.resetSessionId(), this.Wr.emit("forcedIdleReset", { idleSessionId: t });
			} else this.ri();
		}), 1.1 * this.sessionTimeoutMs));
	}
};
var Lo = function(t, e) {
	if (!t) return !1;
	var i = t.userAgent;
	if (i && A(i, e)) return !0;
	try {
		var r = null == t ? void 0 : t.userAgentData;
		if (null != r && r.brands && r.brands.some(((t) => A(null == t ? void 0 : t.brand, e)))) return !0;
	} catch (t) {}
	return !!t.webdriver;
};
var No = function(t, e) {
	if (!function(t) {
		try {
			new RegExp(t);
		} catch (t) {
			return !1;
		}
		return !0;
	}(e)) return !1;
	try {
		return new RegExp(e).test(t);
	} catch (t) {
		return !1;
	}
};
function Uo(t, e, i) {
	return wo({
		distinct_id: t,
		userPropertiesToSet: e,
		userPropertiesToSetOnce: i
	});
}
var jo = {
	exact: (t, e) => e.some(((e) => t.some(((t) => e === t)))),
	is_not: (t, e) => e.every(((e) => t.every(((t) => e !== t)))),
	regex: (t, e) => e.some(((e) => t.some(((t) => No(e, t))))),
	not_regex: (t, e) => e.every(((e) => t.every(((t) => !No(e, t))))),
	icontains: (t, e) => e.map(Bo).some(((e) => t.map(Bo).some(((t) => e.includes(t))))),
	not_icontains: (t, e) => e.map(Bo).every(((e) => t.map(Bo).every(((t) => !e.includes(t))))),
	gt: (t, e) => e.some(((e) => {
		var i = parseFloat(e);
		return !isNaN(i) && t.some(((t) => i > parseFloat(t)));
	})),
	lt: (t, e) => e.some(((e) => {
		var i = parseFloat(e);
		return !isNaN(i) && t.some(((t) => i < parseFloat(t)));
	}))
};
var Bo = (t) => t.toLowerCase();
function zo(t, e) {
	return !t || Object.entries(t).every(((t) => {
		var [i, r] = t, s = null == e ? void 0 : e[i];
		if (q(s) || W(s)) return !1;
		var n = [String(s)], o = jo[r.operator];
		return !!o && o(r.values, n);
	}));
}
var Ho = "custom";
var qo = "i.posthog.com";
var Vo = /^\/static\//;
var Go = class {
	constructor(t) {
		this.yi = {}, this.instance = t;
	}
	get apiHost() {
		var t = this.instance.config.api_host.trim().replace(/\/$/, "");
		return "https://app.posthog.com" === t ? "https://us.i.posthog.com" : t;
	}
	get flagsApiHost() {
		var t = this.instance.config.flags_api_host;
		return t ? t.trim().replace(/\/$/, "") : this.apiHost;
	}
	get uiHost() {
		var t, e = null == (t = this.instance.config.ui_host) ? void 0 : t.replace(/\/$/, "");
		return e || (e = this.apiHost.replace("." + qo, ".posthog.com")), "https://app.posthog.com" === e ? "https://us.posthog.com" : e;
	}
	get region() {
		return this.yi[this.apiHost] || (this.yi[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Ho), this.yi[this.apiHost];
	}
	bi(t) {
		if (Vo.test(t)) {
			var e = this.instance.config.asset_host;
			if ("string" == typeof e) return e.trim().replace(/\/$/, "") || void 0;
		}
	}
	endpointFor(t, e) {
		if (void 0 === e && (e = ""), e && (e = "/" === e[0] ? e : "/" + e), "ui" === t) return this.uiHost + e;
		if ("flags" === t) return this.flagsApiHost + e;
		if ("assets" === t) {
			var i = this.bi(e);
			if (i) return "" + i + e;
		}
		if (this.region === Ho) return this.apiHost + e;
		var r = qo + e;
		switch (t) {
			case "assets": return "https://" + this.region + "-assets." + r;
			case "api": return "https://" + this.region + "." + r;
		}
	}
};
var Wo = li("[Surveys]");
var Yo = "seenSurvey_";
var Ko = [
	wn.Popover,
	wn.Widget,
	wn.API
];
var Jo = {
	ignoreConditions: !1,
	ignoreDelay: !1,
	displayType: kn.Popover
};
var Qo = li("[PostHog ExternalIntegrations]");
var Xo = {
	intercom: "intercom-integration",
	crispChat: "crisp-chat-integration"
};
var Zo = class {
	constructor(t) {
		this._instance = t;
	}
	Mt(t, e) {
		var i;
		null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, t, ((t) => {
			if (t) return Qo.error("failed to load script", t);
			e();
		}));
	}
	startIfEnabledOrStop() {
		var t = this, e = function(e) {
			var i, s, n;
			!r || null != (i = h.__PosthogExtensions__) && null != (i = i.integrations) && i[e] || t.Mt(Xo[e], (() => {
				var i;
				null == (i = h.__PosthogExtensions__) || null == (i = i.integrations) || null == (i = i[e]) || i.start(t._instance);
			})), !r && null != (s = h.__PosthogExtensions__) && null != (s = s.integrations) && s[e] && (null == (n = h.__PosthogExtensions__) || null == (n = n.integrations) || null == (n = n[e]) || n.stop());
		};
		for (var [i, r] of Object.entries(null !== (s = this._instance.config.integrations) && void 0 !== s ? s : {})) {
			var s;
			e(i);
		}
	}
};
var ta;
var ea = {};
var ia = 0;
var ra = () => {};
var sa = "Consent opt in/out is not valid with cookieless_mode=\"always\" and will be ignored";
var na = "Surveys module not available";
var oa = "sanitize_properties is deprecated. Use before_send instead";
var aa = "Invalid value for property_denylist config: ";
var la = "posthog";
var ua = !_o && -1 === (null == u ? void 0 : u.indexOf("MSIE")) && -1 === (null == u ? void 0 : u.indexOf("Mozilla"));
var ha = (e) => {
	var i;
	return f({
		api_host: "https://us.i.posthog.com",
		flags_api_host: null,
		ui_host: null,
		asset_host: null,
		token: "",
		autocapture: !0,
		cross_subdomain_cookie: Rr(null == r ? void 0 : r.location),
		persistence: "localStorage+cookie",
		persistence_name: "",
		cookie_persisted_properties: [],
		loaded: ra,
		save_campaign_params: !0,
		custom_campaign_params: [],
		custom_blocked_useragents: [],
		save_referrer: !0,
		capture_pageleave: "if_capture_pageview",
		defaults: null != e ? e : "unset",
		__preview_deferred_init_extensions: !1,
		__preview_external_dependency_versioned_paths: !1,
		__preview_cookie_wins_on_conflict: !1,
		debug: s && V(null == s ? void 0 : s.search) && -1 !== s.search.indexOf("__posthog_debug=true") || !1,
		cookie_expiration: 365,
		upgrade: !1,
		disable_session_recording: !1,
		disable_persistence: !1,
		disable_web_experiments: !0,
		disable_surveys: !1,
		disable_surveys_automatic_display: !1,
		disable_conversations: !1,
		disable_product_tours: !1,
		disable_external_dependency_loading: !1,
		strict_script_versioning: !1,
		enable_recording_console_log: void 0,
		secure_cookie: "https:" === (null == t || null == (i = t.location) ? void 0 : i.protocol),
		ip: !1,
		opt_out_capturing_by_default: !1,
		opt_out_persistence_by_default: !1,
		opt_out_useragent_filter: !1,
		opt_out_capturing_persistence_type: "localStorage",
		consent_persistence_name: null,
		opt_out_capturing_cookie_prefix: null,
		opt_in_site_apps: !1,
		property_denylist: [],
		respect_dnt: !1,
		sanitize_properties: null,
		request_headers: {},
		request_batching: !0,
		properties_string_max_length: 65535,
		mask_all_element_attributes: !1,
		mask_all_text: !1,
		mask_personal_data_properties: !1,
		custom_personal_data_properties: [],
		advanced_disable_flags: !1,
		advanced_disable_decide: !1,
		advanced_disable_feature_flags: !1,
		advanced_disable_feature_flags_on_first_load: !1,
		advanced_only_evaluate_survey_feature_flags: !1,
		advanced_feature_flags_dedup_per_session: !1,
		advanced_enable_surveys: !1,
		advanced_disable_toolbar_metrics: !1,
		feature_flag_request_timeout_ms: 3e3,
		surveys_request_timeout_ms: 1e4,
		on_request_error(t) {
			ai.error("Bad HTTP status: " + t.statusCode + " " + t.text);
		},
		get_device_id: (t) => t,
		capture_performance: void 0,
		name: "posthog",
		bootstrap: {},
		disable_compression: !1,
		session_idle_timeout_seconds: 1800,
		person_profiles: cr,
		before_send: void 0,
		request_queue_config: { flush_interval_ms: ko },
		error_tracking: {},
		_onCapture: ra
	}, ((t) => ({
		rageclick: t && t >= "2026-05-30" ? {
			content_ignorelist: ps,
			ignore_text_selection: !0
		} : !t || "2025-11-30" > t || { content_ignorelist: !0 },
		capture_pageview: !t || "2025-05-24" > t || "history_change",
		session_recording: t && t >= "2026-05-30" ? {
			strictMinimumDuration: !0,
			canvasCapture: { resolutionScale: .6 }
		} : t && t >= "2025-11-30" ? { strictMinimumDuration: !0 } : {},
		external_scripts_inject_target: t && t >= "2026-01-30" ? "head" : "body",
		internal_or_test_user_hostname: t && t >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
		persistence_save_debounce_ms: t && t >= "2026-05-30" ? 250 : 0,
		split_storage: !(!t || "2026-05-30" > t),
		detect_google_search_app: !(!t || "2026-05-30" > t),
		disable_capture_url_hashes: !(!t || "2026-06-25" > t)
	}))(e));
};
var da = [
	["process_person", "person_profiles"],
	["xhr_headers", "request_headers"],
	["cookie_name", "persistence_name"],
	["disable_cookie", "disable_persistence"],
	["__preview_disable_beacon", "disable_beacon"],
	["store_google", "save_campaign_params"],
	["verbose", "debug"]
];
var va = (t) => {
	var e = {};
	for (var [i, r] of da) q(t[i]) || (e[r] = t[i]);
	var s = Er({}, e, t), n = t.__preview_external_dependency_versioned_paths;
	return q(n) || (q(t.strict_script_versioning) && (s.strict_script_versioning = !!n), V(n) && q(t.asset_host) && (s.asset_host = n)), j(t.property_blacklist) && (q(t.property_denylist) ? s.property_denylist = t.property_blacklist : j(t.property_denylist) ? s.property_denylist = [...t.property_blacklist, ...t.property_denylist] : ai.error(aa + t.property_denylist)), s;
};
var ca = class {
	constructor() {
		this.__forceAllowLocalhost = !1;
	}
	get wi() {
		return this.__forceAllowLocalhost;
	}
	set wi(t) {
		ai.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = t;
	}
};
var pa = class pa {
	xi(t, e) {
		if (t) {
			var i = this.ki.indexOf(t);
			-1 !== i && this.ki.splice(i, 1);
		}
		return this.ki.push(e), null == e.initialize || e.initialize(), e;
	}
	Si() {
		return this.config.cookieless_mode === hr || this.config.cookieless_mode === ur && this.consent.isRejected();
	}
	get decideEndpointWasHit() {
		var t, e;
		return null !== (t = null == (e = this.featureFlags) ? void 0 : e.hasLoadedFlags) && void 0 !== t && t;
	}
	get flagsEndpointWasHit() {
		var t, e;
		return null !== (t = null == (e = this.featureFlags) ? void 0 : e.hasLoadedFlags) && void 0 !== t && t;
	}
	constructor() {
		var t;
		this.webPerformance = new ca(), this.Ci = !1, this.version = v.LIB_VERSION, this.Ii = new Fo(), this.ki = [], this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ha(), this.SentryIntegration = Bs, this.sentryIntegration = (t) => function(t, e) {
			var i = js(t, e);
			return {
				name: Us,
				processEvent: (t) => i(t)
			};
		}(this, t), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this.Ti = !1, this.Ei = null, this.Mi = null, this.Pi = null, this.scrollManager = new Oo(this), this.pageViewManager = new zs(this), this.rateLimiter = new Cn(this), this.requestRouter = new Go(this), this.consent = new Yr(this), this.externalIntegrations = new Zo(this);
		var e = null !== (t = pa.__defaultExtensionClasses) && void 0 !== t ? t : {};
		this.featureFlags = e.featureFlags && new e.featureFlags(this), this.toolbar = e.toolbar && new e.toolbar(this), this.surveys = e.surveys && new e.surveys(this), this.conversations = e.conversations && new e.conversations(this), this.logs = e.logs && new e.logs(this), this.experiments = e.experiments && new e.experiments(this), this.exceptions = e.exceptions && new e.exceptions(this), this.people = {
			set: (t, e, i) => {
				var r = V(t) ? { [t]: e } : t;
				this.setPersonProperties(r), i?.({});
			},
			set_once: (t, e, i) => {
				var r = V(t) ? { [t]: e } : t;
				this.setPersonProperties(void 0, r), i?.({});
			}
		}, this.on("eventCaptured", ((t) => ai.info("send \"" + (null == t ? void 0 : t.event) + "\"", t)));
	}
	init(t, e, i) {
		if (i && i !== la) {
			var r, s = null !== (r = ea[i]) && void 0 !== r ? r : new pa();
			return s._init(t, e, i), ea[i] = s, ea[la][i] = s, s;
		}
		return this._init(t, e, i);
	}
	_init(e, i, r) {
		var s, n;
		void 0 === i && (i = {});
		var o = V(e) ? e.trim() : "";
		if (!o) return ai.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
		if (this.__loaded) return console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
		this.__loaded = !0, this.config = {}, i.debug = this.Ri(i.debug), this.Oi = i, this.Li = [], i.person_profiles ? this.Mi = i.person_profiles : i.process_person && (this.Mi = i.process_person);
		var a = ha(i.defaults), l = va(i), u = Er({}, a, l, {
			name: r,
			token: o
		});
		z(a.rageclick) && z(l.rageclick) && (u.rageclick = Er({}, a.rageclick, l.rageclick)), z(a.session_recording) && z(l.session_recording) && (u.session_recording = Er({}, a.session_recording, l.session_recording)), this.set_config(u), this.config.on_xhr_error && ai.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = i.disable_compression ? void 0 : Dn.GZipJS;
		var h = this.Fi();
		this.persistence = new _n(this.config, h), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new _n(f({}, this.config, { persistence: "sessionStorage" }), h, !1);
		var d = f({}, this.persistence.props), c = f({}, this.sessionPersistence.props);
		this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this.Ai = new Ro(((t) => this.$i(t)), this.config.request_queue_config), this.Di = new Io(this), this.__request_queue = [];
		var p = this.Si();
		if (p || (this.sessionManager = new Do(this), this.sessionPropsManager = new Ao(this, this.sessionManager, this.persistence)), this.config.__preview_deferred_init_extensions ? (ai.info("Deferring extension initialization to improve startup performance"), setTimeout((() => {
			this.Ni(p);
		}), 0)) : (ai.info("Initializing extensions synchronously"), this.Ni(p)), v.DEBUG = v.DEBUG || this.config.debug, v.DEBUG && ai.info("Starting in debug mode", {
			this: this,
			config: i,
			thisC: f({}, this.config),
			p: d,
			s: c
		}), !this.config.identity_distinct_id || null != (s = i.bootstrap) && s.distinctID || (i.bootstrap = f({}, i.bootstrap, {
			distinctID: this.config.identity_distinct_id,
			isIdentifiedID: !0
		})), void 0 !== (null == (n = i.bootstrap) ? void 0 : n.distinctID)) {
			var _ = i.bootstrap.distinctID, g = this.get_distinct_id(), m = this.persistence.get_property(Ji);
			if (i.bootstrap.isIdentifiedID && null != g && g !== _ && m === dr) this.identify(_);
			else if (i.bootstrap.isIdentifiedID && null != g && g !== _ && m === vr) ai.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
			else {
				var y = this.config.get_device_id(Dr()), b = i.bootstrap.isIdentifiedID ? y : _;
				this.persistence.set_property(Ji, i.bootstrap.isIdentifiedID ? vr : dr), this.register({
					distinct_id: _,
					$device_id: b
				});
			}
		}
		if (p) this.register_once({
			distinct_id: sr,
			$device_id: null
		}, "");
		else if (!this.get_distinct_id()) {
			var w = this.config.get_device_id(Dr());
			this.register_once({
				distinct_id: w,
				$device_id: w
			}, ""), this.persistence.set_property(Ji, dr);
		}
		return Pr(t, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), i.segment ? function(t, e) {
			var i = t.config.segment;
			if (!i) return e();
			(function(t, e) {
				var i = t.config.segment;
				if (!i) return e();
				var r = (i) => {
					var r = () => i.anonymousId() || Dr();
					t.config.get_device_id = r, i.id() && (t.register({
						distinct_id: i.id(),
						$device_id: r()
					}), t.persistence.set_property(Ji, vr)), e();
				}, s = i.user();
				"then" in s && B(s.then) ? s.then(r) : r(s);
			})(t, (() => {
				i.register(((t) => {
					Promise && Promise.resolve || Ns.warn("This browser does not have Promise support, and can not use the segment integration");
					var e = (e, i) => {
						if (!i) return e;
						e.event.userId || e.event.anonymousId === t.get_distinct_id() || (Ns.info("No userId set, resetting PostHog"), t.reset()), e.event.userId && e.event.userId !== t.get_distinct_id() && (Ns.info("UserId set, identifying with PostHog"), t.identify(e.event.userId));
						var r = t.calculateEventProperties(i, e.event.properties);
						return e.event.properties = Object.assign({}, r, e.event.properties), e;
					};
					return {
						name: "PostHog JS",
						type: "enrichment",
						version: "1.0.0",
						isLoaded: () => !0,
						load: () => Promise.resolve(),
						track: (t) => e(t, t.event.event),
						page: (t) => e(t, _r),
						identify: (t) => e(t, mr),
						screen: (t) => e(t, "$screen")
					};
				})(t)).then((() => {
					e();
				}));
			}));
		}(this, (() => this.qi())) : this.qi(), B(this.config._onCapture) && this.config._onCapture !== ra && (ai.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", ((t) => this.config._onCapture(t.event, t)))), this.config.ip && ai.warn("The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or \"Discard IP data\" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information."), this;
	}
	Ni(t) {
		var e, i, r, s, n, o, a, l = performance.now(), u = f({}, pa.__defaultExtensionClasses, this.config.__extensionClasses), h = [];
		u.featureFlags && this.ki.push(this.featureFlags = null !== (e = this.featureFlags) && void 0 !== e ? e : new u.featureFlags(this)), u.exceptions && this.ki.push(this.exceptions = null !== (i = this.exceptions) && void 0 !== i ? i : new u.exceptions(this)), u.historyAutocapture && this.ki.push(this.historyAutocapture = new u.historyAutocapture(this)), u.tracingHeaders && this.ki.push(this.tracingHeaders = new u.tracingHeaders(this)), u.siteApps && this.ki.push(this.siteApps = new u.siteApps(this)), u.sessionRecording && !t && this.ki.push(this.sessionRecording = new u.sessionRecording(this)), this.config.disable_scroll_properties || h.push((() => {
			this.scrollManager.startMeasuringScrollPosition();
		})), u.autocapture && this.ki.push(this.autocapture = new u.autocapture(this)), u.surveys && this.ki.push(this.surveys = null !== (r = this.surveys) && void 0 !== r ? r : new u.surveys(this)), u.logs && this.ki.push(this.logs = null !== (s = this.logs) && void 0 !== s ? s : new u.logs(this)), u.conversations && this.ki.push(this.conversations = null !== (n = this.conversations) && void 0 !== n ? n : new u.conversations(this)), u.productTours && this.ki.push(this.productTours = new u.productTours(this)), u.heatmaps && this.ki.push(this.heatmaps = new u.heatmaps(this)), u.webVitalsAutocapture && this.ki.push(this.webVitalsAutocapture = new u.webVitalsAutocapture(this)), u.exceptionObserver && this.ki.push(this.exceptionObserver = new u.exceptionObserver(this)), u.deadClicksAutocapture && this.ki.push(this.deadClicksAutocapture = new u.deadClicksAutocapture(this, Ds)), u.toolbar && this.ki.push(this.toolbar = null !== (o = this.toolbar) && void 0 !== o ? o : new u.toolbar(this)), u.experiments && this.ki.push(this.experiments = null !== (a = this.experiments) && void 0 !== a ? a : new u.experiments(this)), this.ki.forEach(((t) => {
			t.initialize && h.push((() => {
				null == t.initialize || t.initialize();
			}));
		})), h.push((() => {
			if (this.ji) {
				var t = this.ji;
				this.ji = void 0, this.pr(t);
			}
		})), this.Bi(h, l);
	}
	Bi(t, e) {
		for (; t.length > 0;) {
			if (this.config.__preview_deferred_init_extensions && performance.now() - e >= 30 && t.length > 0) return void setTimeout((() => {
				this.Bi(t, e);
			}), 0);
			var i = t.shift();
			if (i) try {
				i();
			} catch (t) {
				ai.error("Error initializing extension:", t);
			}
		}
		var r = Math.round(performance.now() - e);
		this.register_for_session({
			[nr]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
			[or]: r
		}), this.config.__preview_deferred_init_extensions && ai.info("PostHog extensions initialized (" + r + "ms)");
	}
	pr(t) {
		var e;
		if (!r || !r.body) return ai.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
			this.pr(t);
		}), 500);
		this.config.__preview_deferred_init_extensions && (this.ji = t), this.Hi = t, this.compression = void 0, t.supportedCompression && !this.config.disable_compression && (this.compression = F(t.supportedCompression, Dn.GZipJS) ? Dn.GZipJS : F(t.supportedCompression, Dn.Base64) ? Dn.Base64 : void 0), null != (e = t.analytics) && e.endpoint && (this.analyticsDefaultEndpoint = t.analytics.endpoint), this.set_config({ person_profiles: this.Mi ? this.Mi : cr }), this.ki.forEach(((e) => null == e.onRemoteConfig ? void 0 : e.onRemoteConfig(t)));
	}
	qi() {
		try {
			this.config.loaded(this);
		} catch (t) {
			ai.critical("`loaded` function failed", t);
		}
		if (this.Ui(), this.config.internal_or_test_user_hostname && null != s && s.hostname) {
			var t = s.hostname, e = this.config.internal_or_test_user_hostname;
			("string" == typeof e ? t === e : e.test(t)) && this.setInternalOrTestUser();
		}
		this.config.capture_pageview && setTimeout((() => {
			(this.consent.isOptedIn() || this.Si()) && this.zi();
		}), 1), this.Vi = new Fn(this), this.Vi.load();
	}
	Ui() {
		var t;
		this.is_capturing() && this.config.request_batching && (null == (t = this.Ai) || t.enable());
	}
	_dom_loaded() {
		this.is_capturing() && br(this.__request_queue, ((t) => this.$i(t))), this.__request_queue = [], this.Ui();
	}
	_handle_unload() {
		var t, e, i, r;
		null == (t = this.surveys) || t.handlePageUnload(), this.config.request_batching ? (this.Wi() && this.capture(gr), null == (e = this.logs) || e.flushLogs("sendBeacon"), null == (i = this.Ai) || i.unload(), null == (r = this.Di) || r.unload()) : this.Wi() && this.capture(gr, null, { transport: "sendBeacon" });
	}
	_send_request(t) {
		this.__loaded ? ua ? this.__request_queue.push(t) : this.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && (null == t.callback || t.callback({ statusCode: 429 })) : (t.transport = t.transport || this.config.api_transport, t.headers = f({}, this.config.request_headers, t.headers), t.compression = "best-available" === t.compression ? this.compression : t.compression, (q(this.config.disable_beacon) ? this.config.__preview_disable_beacon : this.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]), t.fetchOptions = t.fetchOptions || this.config.fetch_options, ((t) => {
			var e, i, r, s = f({}, t);
			s.timeout = s.timeout || 6e4, s.url = To(s.url, s.compression);
			var n = null !== (e = s.transport) && void 0 !== e ? e : "fetch", o = $o.filter(((t) => !s.disableTransport || !t.transport || !s.disableTransport.includes(t.transport))), a = null !== (i = null == (r = function(t, e) {
				for (var i = 0; t.length > i; i++) if (t[i].transport === n) return t[i];
			}(o)) ? void 0 : r.method) && void 0 !== i ? i : o[0].method;
			if (!a) throw new Error("No available transport method");
			"sendBeacon" !== n && s.data && s.compression === Dn.GZipJS && l && !mo ? So(s).then(((t) => {
				a(t);
			})).catch(((e) => {
				if (R(e)) return mo = !0, void a(f({}, s, {
					compression: void 0,
					url: To(t.url, void 0)
				}));
				((t) => {
					if (!t || "object" != typeof t) return !1;
					var e = "name" in t ? String(t.name) : "";
					return R(t) || e === T;
				})(e) && (mo = !0), a(s);
			})) : a(s);
		})(f({}, t, { callback: (e) => {
			var i, r;
			this.rateLimiter.checkForLimiting(e), 400 > e.statusCode || null == (i = (r = this.config).on_request_error) || i.call(r, e), null == t.callback || t.callback(e);
		} }))) : t.fireCallbackOnDrop && (null == t.callback || t.callback({ statusCode: 0 }));
	}
	$i(t) {
		this.Di ? this.Di.retriableRequest(t) : this._send_request(t);
	}
	_execute_array(t) {
		ia++;
		try {
			var e, i = [], r = [], s = [];
			br(t, ((t) => {
				if (t) if (j(e = t[0])) s.push(t);
				else if (B(t)) try {
					t.call(this);
				} catch (e) {
					ai.error("Error executing queued PostHog call", t, e);
				}
				else j(t) && "alias" === e ? i.push(t) : j(t) && -1 !== e.indexOf("capture") && B(this[e]) ? s.push(t) : r.push(t);
			}));
			var n = function(t, e) {
				br(t, (function(t) {
					try {
						if (j(t[0])) {
							var i = e;
							wr(t, (function(t) {
								i = i[t[0]].apply(i, t.slice(1));
							}));
						} else e[t[0]].apply(e, t.slice(1));
					} catch (e) {
						ai.error("Error executing queued PostHog call", t, e);
					}
				}));
			};
			n(i, this), n(r, this), n(s, this);
		} finally {
			ia--;
		}
	}
	push(t) {
		if (ia > 0 && j(t) && V(t[0])) {
			var e = pa.prototype[t[0]];
			B(e) && e.apply(this, t.slice(1));
		} else this._execute_array([t]);
	}
	capture(t, e, i) {
		var r, s, n, o, a;
		if (this.__loaded && this.persistence && this.sessionPersistence && this.Ai) {
			if (this.is_capturing()) if (!q(t) && V(t)) {
				var l = !this.config.opt_out_useragent_filter && this._is_bot();
				if (!l || this.config.__preview_capture_bot_pageviews) {
					var u = null != i && i.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
					if (null == u || !u.isRateLimited) {
						null != e && e.$current_url && !V(null == e ? void 0 : e.$current_url) && (ai.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == e || delete e.$current_url), "$exception" !== t || null != i && i.Gi || ai.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && this.sessionPersistence.update_campaign_params(), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
						var h = /* @__PURE__ */ new Date(), d = (null == i ? void 0 : i.timestamp) || h, v = pe(null == i ? void 0 : i.uuid, Dr), c = {
							uuid: v,
							event: t,
							properties: this.calculateEventProperties(t, e || {}, d, v)
						};
						t === _r && this.config.__preview_capture_bot_pageviews && l && (c.event = "$bot_pageview", c.properties.$browser_type = "bot"), u && (c.properties.$lib_rate_limit_remaining_tokens = u.remainingTokens), null != i && i.$set && (c.$set = null == i ? void 0 : i.$set);
						var p = null == i ? void 0 : i.$unset;
						p && (c.$unset = p);
						var _, g, m, y = this.Zi(null == i ? void 0 : i.$set_once, t !== yr, t === mr);
						if (y && (c.$set_once = y), null != i && i._noTruncate || (s = this.config.properties_string_max_length, n = c, o = (t) => V(t) ? t.slice(0, s) : t, a = /* @__PURE__ */ new Set(), c = function t(e, i) {
							return e !== Object(e) ? o ? o(e) : e : a.has(e) ? void 0 : (a.add(e), j(e) ? (r = [], br(e, ((e) => {
								r.push(t(e));
							}))) : (r = {}, wr(e, ((e, i) => {
								a.has(e) || (r[i] = t(e, i));
							}))), r);
							var r;
						}(n)), c.timestamp = d, q(null == i ? void 0 : i.timestamp) || (c.properties.$event_time_override_provided = !0, c.properties.$event_time_override_system_time = h), t === Tn.DISMISSED || t === Tn.SENT) {
							var b = null == e ? void 0 : e[$n.SURVEY_ID], w = null == e ? void 0 : e[$n.SURVEY_ITERATION];
							((t) => {
								try {
									var e = ((t) => ((t, e) => {
										var i = "" + Yo + e.id;
										return e.current_iteration && e.current_iteration > 0 && (i = "" + Yo + e.id + "_" + e.current_iteration), i;
									})(0, t))(t);
									if (localStorage.getItem(e)) return;
									localStorage.setItem(e, "true");
								} catch (t) {
									Wo.error("Failed to persist survey seen state", t);
								}
							})({
								id: b,
								current_iteration: w
							}), c.$set = f({}, c.$set, { [(_ = {
								id: b,
								current_iteration: w
							}, g = t === Tn.SENT ? "responded" : "dismissed", m = "$survey_" + g + "/" + _.id, _.current_iteration && _.current_iteration > 0 && (m = "$survey_" + g + "/" + _.id + "/" + _.current_iteration), m)]: !0 });
						} else t === Tn.SHOWN && (c.$set = f({}, c.$set, { [$n.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
						if (t === Pn.SHOWN) {
							var E = null == e ? void 0 : e[In.TOUR_TYPE];
							E && (c.$set = f({}, c.$set, { [In.TOUR_LAST_SEEN_DATE + "/" + E]: (/* @__PURE__ */ new Date()).toISOString() }));
						}
						var x = f({}, c.properties.$set, c.$set);
						if (H(x) || this.setPersonPropertiesForFlags(x), !Y(this.config.before_send)) {
							var S = this.it(c);
							if (!S) return;
							(c = S).uuid = pe(c.uuid, Dr);
						}
						this.Ii.emit("eventCaptured", c);
						var T = {
							method: "POST",
							url: null !== (r = null == i ? void 0 : i._url) && void 0 !== r ? r : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
							data: c,
							compression: "best-available",
							batchKey: null == i ? void 0 : i._batchKey,
							transport: null == i ? void 0 : i.transport
						};
						return !this.config.request_batching || i && (null == i || !i._batchKey) || null != i && i.send_instantly ? this.$i(T) : this.Ai.enqueue(T), c;
					}
					ai.critical("This capture call is ignored due to client rate limiting.");
				}
			} else ai.error("No event name provided to posthog.capture");
		} else ai.uninitializedWarning("posthog.capture");
	}
	_addCaptureHook(t) {
		return this.on("eventCaptured", ((e) => t(e.event, e)));
	}
	calculateEventProperties(e, i, n, o, a) {
		if (n = n || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return i;
		var l = a ? void 0 : this.persistence.remove_event_timer(e), h = f({}, i);
		if (h.token = this.config.token, h.$config_defaults = this.config.defaults, this.Si() && (h.$cookieless_mode = !0), "$snapshot" === e) {
			var d = f({}, this.persistence.properties(), this.sessionPersistence.properties());
			return h.distinct_id = d.distinct_id, (!V(h.distinct_id) && !K(h.distinct_id) || G(h.distinct_id)) && ai.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), h;
		}
		var c, p = function(e, i, r, n) {
			var o, a, l, h;
			if (void 0 === n && (n = !1), !u) return {};
			var d, c, p, f, _, g, m, y, b, w = e ? [...Xs, ...i || []] : [], [E, x] = function(t) {
				for (var e = 0; de.length > e; e++) {
					var [i, r] = de[e], s = i.exec(t), n = s && (B(r) ? r(s, t) : r);
					if (n) return n;
				}
				return ["", ""];
			}(u), S = null != (d = "undefined" != typeof navigator ? navigator : void 0) && d.brave ? { brave: !0 } : {}, T = { detectGoogleSearchApp: r }, k = Er($r({
				$os: E,
				$os_version: x,
				$browser: le(u, navigator.vendor, S, T),
				$device: ve(u),
				$device_type: (p = u, f = {
					userAgentDataPlatform: null == (o = navigator) || null == (o = o.userAgentData) ? void 0 : o.platform,
					maxTouchPoints: null == (a = navigator) ? void 0 : a.maxTouchPoints,
					screenWidth: null == t || null == (l = t.screen) ? void 0 : l.width,
					screenHeight: null == t || null == (h = t.screen) ? void 0 : h.height,
					devicePixelRatio: null == t ? void 0 : t.devicePixelRatio
				}, b = ve(p), b === pt || b === ct || "Kobo" === b || "Kindle Fire" === b || b === qt ? vt : b === At || b === Mt || b === Ft || b === Bt ? "Console" : b === _t ? "Wearable" : b ? ut : "Android" === (null == f ? void 0 : f.userAgentDataPlatform) && (null !== (_ = null == f ? void 0 : f.maxTouchPoints) && void 0 !== _ ? _ : 0) > 0 ? 600 > Math.min(null !== (g = null == f ? void 0 : f.screenWidth) && void 0 !== g ? g : 0, null !== (m = null == f ? void 0 : f.screenHeight) && void 0 !== m ? m : 0) / (null !== (y = null == f ? void 0 : f.devicePixelRatio) && void 0 !== y ? y : 1) ? ut : vt : "Desktop"),
				$timezone: dn(),
				$timezone_offset: vn()
			}), {
				$current_url: Ks(n ? fe(null == s ? void 0 : s.href) : null == s ? void 0 : s.href, w, tn),
				$host: null == s ? void 0 : s.host,
				$pathname: null == s ? void 0 : s.pathname,
				$raw_user_agent: u.length > 1e3 ? u.substring(0, 997) + "..." : u,
				$browser_version: he(u, navigator.vendor, S, T),
				$browser_language: on(),
				$browser_language_prefix: (c = on(), "string" == typeof c ? c.split("-")[0] : void 0),
				$screen_height: null == t ? void 0 : t.screen.height,
				$screen_width: null == t ? void 0 : t.screen.width,
				$viewport_height: null == t ? void 0 : t.innerHeight,
				$viewport_width: null == t ? void 0 : t.innerWidth,
				$lib: v.LIB_NAME,
				$lib_version: v.LIB_VERSION,
				$insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
				$time: Date.now() / 1e3
			});
			return v.SDK_DIST_CHANNEL && (k.$sdk_dist_channel = v.SDK_DIST_CHANNEL), k;
		}(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
		if (this.sessionManager) {
			var { sessionId: _, windowId: g } = this.sessionManager.checkAndGetSessionAndWindowId(a, n.getTime());
			h.$session_id = _, h.$window_id = g;
		}
		this.sessionPropsManager && Er(h, this.sessionPropsManager.getSessionProps());
		try {
			var m;
			this.sessionRecording && Er(h, this.sessionRecording.sdkDebugProperties), h.$sdk_debug_retry_queue_size = null == (m = this.Di) ? void 0 : m.length;
		} catch (t) {
			h.$sdk_debug_error_capturing_properties = String(t);
		}
		if (this.requestRouter.region === Ho && (h.$lib_custom_api_host = this.config.api_host), c = e !== _r || a ? e !== gr || a ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(n) : this.pageViewManager.doPageView(n, o), h = Er(h, c), e === _r && r && (h.title = r.title), !q(l)) {
			var y = n.getTime() - l;
			h.$duration = parseFloat((y / 1e3).toFixed(3));
		}
		u && this.config.opt_out_useragent_filter && (h.$browser_type = this._is_bot() ? "bot" : "browser"), (h = Er({}, p, this.persistence.properties(), this.sessionPersistence.properties(), h)).$is_identified = this._isIdentified(), j(this.config.property_denylist) ? wr(this.config.property_denylist, (function(t) {
			delete h[t];
		})) : ai.error(aa + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
		var b = this.config.sanitize_properties;
		b && (ai.error(oa), h = b(h, e));
		var w = this.Qi();
		return h.$process_person_profile = w, w && !a && this.Ji("_calculate_event_properties"), h;
	}
	Zi(t, e, i) {
		var r;
		if (void 0 === e && (e = !0), void 0 === i && (i = !1), !this.persistence || !this.Qi()) return t;
		if (this.Ci && !i) return t;
		var o = Er({}, this.persistence.get_initial_props(), (null == (r = this.sessionPropsManager) ? void 0 : r.getSetOnceProps()) || {}, t || {}), a = this.config.sanitize_properties;
		return a && (ai.error(oa), o = a(o, "$set_once")), e && (this.Ci = !0), H(o) ? void 0 : o;
	}
	register(t, e) {
		var i;
		null == (i = this.persistence) || i.register(t, e);
	}
	register_once(t, e, i) {
		var r;
		null == (r = this.persistence) || r.register_once(t, e, i);
	}
	register_for_session(t) {
		var e;
		null == (e = this.sessionPersistence) || e.register(t);
	}
	unregister(t) {
		var e;
		null == (e = this.persistence) || e.unregister(t);
	}
	unregister_for_session(t) {
		var e;
		null == (e = this.sessionPersistence) || e.unregister(t);
	}
	Yi(t, e) {
		this.register({ [t]: e });
	}
	getFeatureFlag(t, e) {
		var i;
		return null == (i = this.featureFlags) ? void 0 : i.getFeatureFlag(t, e);
	}
	getFeatureFlagPayload(t) {
		var e;
		return null == (e = this.featureFlags) ? void 0 : e.getFeatureFlagPayload(t);
	}
	getFeatureFlagResult(t, e) {
		var i;
		return null == (i = this.featureFlags) ? void 0 : i.getFeatureFlagResult(t, e);
	}
	isFeatureEnabled(t, e) {
		var i;
		return null == (i = this.featureFlags) ? void 0 : i.isFeatureEnabled(t, e);
	}
	reloadFeatureFlags() {
		var t;
		null == (t = this.featureFlags) || t.reloadFeatureFlags();
	}
	updateFlags(t, e, i) {
		var r;
		null == (r = this.featureFlags) || r.updateFlags(t, e, i);
	}
	updateEarlyAccessFeatureEnrollment(t, e, i) {
		var r;
		null == (r = this.featureFlags) || r.updateEarlyAccessFeatureEnrollment(t, e, i);
	}
	getEarlyAccessFeatures(t, e, i) {
		var r;
		return void 0 === e && (e = !1), null == (r = this.featureFlags) ? void 0 : r.getEarlyAccessFeatures(t, e, i);
	}
	on(t, e) {
		return this.Ii.on(t, e);
	}
	onFeatureFlags(t) {
		return this.featureFlags ? this.featureFlags.onFeatureFlags(t) : (t([], {}, { errorsLoading: !0 }), () => {});
	}
	onSurveysLoaded(t) {
		return this.surveys ? this.surveys.onSurveysLoaded(t) : (t([], {
			isLoaded: !1,
			error: na
		}), () => {});
	}
	onSessionId(t) {
		var e, i;
		return null !== (e = null == (i = this.sessionManager) ? void 0 : i.onSessionId(t)) && void 0 !== e ? e : () => {};
	}
	getSurveys(t, e) {
		void 0 === e && (e = !1), this.surveys ? this.surveys.getSurveys(t, e) : t([], {
			isLoaded: !1,
			error: na
		});
	}
	getActiveMatchingSurveys(t, e) {
		void 0 === e && (e = !1), this.surveys ? this.surveys.getActiveMatchingSurveys(t, e) : t([], {
			isLoaded: !1,
			error: na
		});
	}
	renderSurvey(t, e) {
		var i;
		null == (i = this.surveys) || i.renderSurvey(t, e);
	}
	displaySurvey(t, e) {
		var i;
		void 0 === e && (e = Jo), null == (i = this.surveys) || i.displaySurvey(t, e);
	}
	cancelPendingSurvey(t) {
		var e;
		null == (e = this.surveys) || e.cancelPendingSurvey(t);
	}
	canRenderSurvey(t) {
		var e, i;
		return null !== (e = null == (i = this.surveys) ? void 0 : i.canRenderSurvey(t)) && void 0 !== e ? e : {
			visible: !1,
			disabledReason: na
		};
	}
	canRenderSurveyAsync(t, e) {
		var i, r;
		return void 0 === e && (e = !1), null !== (i = null == (r = this.surveys) ? void 0 : r.canRenderSurveyAsync(t, e)) && void 0 !== i ? i : Promise.resolve({
			visible: !1,
			disabledReason: na
		});
	}
	Ki(t) {
		return !t || G(t) ? (ai.critical("Unique user id has not been set in posthog.identify"), !1) : t === sr ? (ai.critical("The string \"" + t + "\" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value."), !1) : !["distinct_id", "distinctid"].includes(t.toLowerCase()) && !["undefined", "null"].includes(t.toLowerCase()) || (ai.critical("The string \"" + t + "\" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string."), !1);
	}
	identify(t, e, i) {
		if (!this.__loaded || !this.persistence) return ai.uninitializedWarning("posthog.identify");
		if (K(t) && (t = t.toString(), ai.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), this.Ki(t) && this.Ji("posthog.identify")) {
			var r = this.get_distinct_id();
			this.register({ $user_id: t }), this.get_property(vi) || this.register_once({
				$had_persisted_distinct_id: !0,
				$device_id: r
			}, ""), t !== r && t !== this.get_property(ci) && (this.unregister(ci), this.register({ distinct_id: t }));
			var s, n = (this.persistence.get_property(Ji) || dr) === dr;
			t !== r && n ? (this.persistence.set_property(Ji, vr), this.setPersonPropertiesForFlags({
				$set: e || {},
				$set_once: i || {}
			}, !1), this.capture(mr, {
				distinct_id: t,
				$anon_distinct_id: r
			}, {
				$set: e || {},
				$set_once: i || {}
			}), this.Pi = Uo(t, e, i), null == (s = this.featureFlags) || s.setAnonymousDistinctId(r)) : (e || i) && this.setPersonProperties(e, i), t !== r && (this.reloadFeatureFlags(), this.unregister(Gi));
		}
	}
	setPersonProperties(t, e) {
		if ((t || e) && this.Ji("posthog.setPersonProperties")) {
			var i = Uo(this.get_distinct_id(), t, e);
			this.Pi !== i ? (this.setPersonPropertiesForFlags({
				$set: t || {},
				$set_once: e || {}
			}, !0), this.capture("$set", {
				$set: t || {},
				$set_once: e || {}
			}), this.Pi = i) : ai.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.");
		}
	}
	unsetPersonProperties(t) {
		var e, i = (j(t) ? t : [t]).filter(((t) => V(t) && t.length > 0));
		0 !== i.length && this.Ji("posthog.unsetPersonProperties") && (null == (e = this.featureFlags) || e.unsetPersonPropertiesForFlags(i, !0), this.capture("$set", { $unset: i }), this.Pi = null);
	}
	group(t, e, i) {
		if (t && e) {
			var r = this.getGroups(), s = r[t] !== e;
			if (s && this.resetGroupPropertiesForFlags(t), this.register({ $groups: f({}, r, { [t]: e }) }), s || i) {
				var n = {
					$group_type: t,
					$group_key: e
				};
				i && (n.$group_set = i), this.capture(yr, n);
			}
			i && this.setGroupPropertiesForFlags({ [t]: i }), s && !i && this.reloadFeatureFlags();
		} else ai.error("posthog.group requires a group type and group key");
	}
	resetGroups() {
		this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
	}
	setPersonPropertiesForFlags(t, e) {
		var i;
		void 0 === e && (e = !0), null == (i = this.featureFlags) || i.setPersonPropertiesForFlags(t, e);
	}
	resetPersonPropertiesForFlags(t) {
		var e;
		void 0 === t && (t = !0), null == (e = this.featureFlags) || e.resetPersonPropertiesForFlags(t);
	}
	setGroupPropertiesForFlags(t, e) {
		var i;
		void 0 === e && (e = !0), this.Ji("posthog.setGroupPropertiesForFlags") && (null == (i = this.featureFlags) || i.setGroupPropertiesForFlags(t, e));
	}
	resetGroupPropertiesForFlags(t) {
		var e;
		null == (e = this.featureFlags) || e.resetGroupPropertiesForFlags(t);
	}
	reset(t) {
		var e, i, r, s, n, o, a, l, u;
		if (ai.info("reset"), !this.__loaded) return ai.uninitializedWarning("posthog.reset");
		var h, d = this.get_property(vi), v = this.get_property(Si);
		if (this.consent.reset(), null == (e = this.persistence) || e.clear(), null == (i = this.sessionPersistence) || i.clear(), q(v) || null == (h = this.persistence) || h.register({ [Si]: v }), null == (r = this.surveys) || r.reset(), null == (s = this.Vi) || s.stop(), null == (n = this.featureFlags) || n.reset(), null == (o = this.conversations) || o.reset(), null == (a = this.logs) || a.reset(), null == (l = this.persistence) || l.set_property(Ji, dr), null == (u = this.sessionManager) || u.resetSessionId(), this.Pi = null, this.config.cookieless_mode === hr) this.register_once({
			distinct_id: sr,
			$device_id: null
		}, "");
		else {
			var c = this.config.get_device_id(Dr());
			this.register_once({
				distinct_id: c,
				$device_id: t ? c : d
			}, "");
		}
		this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), delete this.config.identity_distinct_id, delete this.config.identity_hash, this.reloadFeatureFlags();
	}
	setIdentity(t, e) {
		var i;
		this.config.identity_distinct_id = t, this.config.identity_hash = e, this.alias(t), null == (i = this.conversations) || i.Xi();
	}
	clearIdentity() {
		var t;
		delete this.config.identity_distinct_id, delete this.config.identity_hash, null == (t = this.conversations) || t.en();
	}
	get_distinct_id() {
		return this.get_property("distinct_id");
	}
	getGroups() {
		return this.get_property("$groups") || {};
	}
	get_session_id() {
		var t, e;
		return null !== (t = null == (e = this.sessionManager) ? void 0 : e.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== t ? t : "";
	}
	get_session_replay_url(t) {
		if (!this.sessionManager) return "";
		var { sessionId: e, sessionStartTimestamp: i } = this.sessionManager.checkAndGetSessionAndWindowId(!0), r = this.requestRouter.endpointFor("ui", "/project/" + this.config.token + "/replay/" + e);
		if (null != t && t.withTimestamp && i) {
			var s, n = null !== (s = t.timestampLookBack) && void 0 !== s ? s : 10;
			if (!i) return r;
			r += "?t=" + Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - i) / 1e3) - n, 0);
		}
		return r;
	}
	alias(t, e) {
		return t === this.get_property(di) ? (ai.critical("Attempting to create alias for existing People user - aborting."), -2) : this.Ji("posthog.alias") ? (q(e) && (e = this.get_distinct_id()), t !== e ? (this.Yi(ci, t), this.capture("$create_alias", {
			alias: t,
			distinct_id: e
		})) : (ai.warn("alias matches current distinct_id - skipping api call."), this.identify(t), -1)) : void 0;
	}
	set_config(t) {
		var e = f({}, this.config);
		if (z(t)) {
			var i, r, s, n, o, a, l, u, h, d, c;
			Er(this.config, va(t));
			var p = this.Fi();
			null == (i = this.persistence) || i.update_config(this.config, e, p), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new _n(f({}, this.config, { persistence: "sessionStorage" }), p, !1);
			var _ = this.Ri(this.config.debug);
			Q(_) && (this.config.debug = _), Q(this.config.debug) && (this.config.debug ? (v.DEBUG = !0, zr.N() && zr.q("ph_debug", !0), ai.info("set_config", {
				config: t,
				oldConfig: e,
				newConfig: f({}, this.config)
			})) : (v.DEBUG = !1, zr.N() && zr.P("ph_debug"))), null == (r = this.exceptionObserver) || r.onConfigChange(), null == (s = this.exceptions) || s.onConfigChange(), null == (n = this.sessionRecording) || n.startIfEnabledOrStop(), null == (o = this.tracingHeaders) || o.startIfEnabledOrStop(), null == (a = this.autocapture) || a.startIfEnabled(), null == (l = this.heatmaps) || l.startIfEnabled(), null == (u = this.exceptionObserver) || u.startIfEnabledOrStop(), null == (h = this.deadClicksAutocapture) || h.startIfEnabledOrStop(), null == (d = this.surveys) || d.loadIfEnabled(), this.tn(), null == (c = this.externalIntegrations) || c.startIfEnabledOrStop();
		}
	}
	_overrideSDKInfo(t, e) {
		v.LIB_NAME = t, v.LIB_VERSION = e;
	}
	startSessionRecording(t) {
		var e, i, r, s, n, o = !0 === t, a = {
			sampling: o || !(null == t || !t.sampling),
			linked_flag: o || !(null == t || !t.linked_flag),
			url_trigger: o || !(null == t || !t.url_trigger),
			event_trigger: o || !(null == t || !t.event_trigger)
		};
		Object.values(a).some(Boolean) && (null == (e = this.sessionManager) || e.checkAndGetSessionAndWindowId(), a.sampling && (null == (i = this.sessionRecording) || i.overrideSampling()), a.linked_flag && (null == (r = this.sessionRecording) || r.overrideLinkedFlag()), a.url_trigger && (null == (s = this.sessionRecording) || s.overrideTrigger("url")), a.event_trigger && (null == (n = this.sessionRecording) || n.overrideTrigger("event")));
		this.set_config({ disable_session_recording: !1 });
	}
	stopSessionRecording() {
		this.set_config({ disable_session_recording: !0 });
	}
	sessionRecordingStarted() {
		var t;
		return !(null == (t = this.sessionRecording) || !t.started);
	}
	captureException(t, e) {
		if (this.exceptions) {
			var i = /* @__PURE__ */ new Error("PostHog syntheticException"), r = this.exceptions.buildProperties(t, {
				handled: !0,
				syntheticException: i
			});
			return this.exceptions.sendExceptionEvent(f({}, r, e));
		}
	}
	addExceptionStep(t, e) {
		var i;
		null == (i = this.exceptions) || i.addExceptionStep(t, e);
	}
	captureLog(t) {
		var e;
		null == (e = this.logs) || e.captureLog(t);
	}
	get logger() {
		var t, e;
		return null !== (t = null == (e = this.logs) ? void 0 : e.logger) && void 0 !== t ? t : pa.rn;
	}
	startExceptionAutocapture(t) {
		this.set_config({ capture_exceptions: null == t || t });
	}
	stopExceptionAutocapture() {
		this.set_config({ capture_exceptions: !1 });
	}
	loadToolbar(t) {
		var e, i;
		return null !== (e = null == (i = this.toolbar) ? void 0 : i.loadToolbar(t)) && void 0 !== e && e;
	}
	get_property(t) {
		var e;
		return null == (e = this.persistence) ? void 0 : e.props[t];
	}
	getSessionProperty(t) {
		var e;
		return null == (e = this.sessionPersistence) ? void 0 : e.props[t];
	}
	toString() {
		var t, e = null !== (t = this.config.name) && void 0 !== t ? t : la;
		return e !== la && (e = la + "." + e), e;
	}
	_isIdentified() {
		var t, e;
		return (null == (t = this.persistence) ? void 0 : t.get_property(Ji)) === vr || (null == (e = this.sessionPersistence) ? void 0 : e.get_property(Ji)) === vr;
	}
	Qi() {
		var t, e;
		return !("never" === this.config.person_profiles || this.config.person_profiles === cr && !this._isIdentified() && H(this.getGroups()) && (null == (t = this.persistence) || null == (t = t.props) || !t[ci]) && (null == (e = this.persistence) || null == (e = e.props) || !e[ir]));
	}
	Wi() {
		return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && (!0 === this.config.capture_pageview || "history_change" === this.config.capture_pageview);
	}
	createPersonProfile() {
		this.Qi() || this.Ji("posthog.createPersonProfile") && this.setPersonProperties({}, {});
	}
	setInternalOrTestUser() {
		this.Ji("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: !0 });
	}
	Ji(t) {
		return "never" === this.config.person_profiles ? (ai.error(t + " was called, but process_person is set to \"never\". This call will be ignored."), !1) : (this.Yi(ir, !0), !0);
	}
	Fi() {
		if ("always" === this.config.cookieless_mode) return !0;
		var t = this.consent.isOptedOut();
		return this.config.disable_persistence || t && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== ur);
	}
	tn() {
		var t, e, i, r, s = this.Fi();
		return (null == (t = this.persistence) ? void 0 : t.Vt) !== s && (null == (i = this.persistence) || i.set_disabled(s)), (null == (e = this.sessionPersistence) ? void 0 : e.Vt) !== s && (null == (r = this.sessionPersistence) || r.set_disabled(s)), s;
	}
	opt_in_capturing(t) {
		var e;
		if (this.config.cookieless_mode !== hr) {
			if (this.Si()) {
				var i, r, s, n, o;
				this.reset(!0), null == (i = this.sessionManager) || i.destroy(), null == (r = this.pageViewManager) || r.destroy(), this.sessionManager = new Do(this), this.pageViewManager = new zs(this), this.persistence && (this.sessionPropsManager = new Ao(this, this.sessionManager, this.persistence));
				var a, l = null !== (s = null == (n = this.config.__extensionClasses) ? void 0 : n.sessionRecording) && void 0 !== s ? s : null == (o = pa.__defaultExtensionClasses) ? void 0 : o.sessionRecording;
				l && (this.sessionRecording = this.xi(this.sessionRecording, new l(this)), this.Hi && (null == (a = this.sessionRecording) || null == a.onRemoteConfig || a.onRemoteConfig(this.Hi)));
			}
			var u, h;
			this.consent.optInOut(!0), this.tn(), this.Ui(), null == (e = this.sessionRecording) || e.startIfEnabledOrStop(), this.config.cookieless_mode == ur && (null == (u = this.surveys) || u.loadIfEnabled()), (q(null == t ? void 0 : t.captureEventName) || null != t && t.captureEventName) && this.capture(null !== (h = null == t ? void 0 : t.captureEventName) && void 0 !== h ? h : "$opt_in", null == t ? void 0 : t.captureProperties, { send_instantly: !0 }), this.config.capture_pageview && this.zi();
		} else ai.warn(sa);
	}
	opt_out_capturing() {
		var t, e, i;
		this.config.cookieless_mode !== hr ? (this.config.cookieless_mode === ur && this.consent.isOptedIn() && this.reset(!0), this.consent.optInOut(!1), this.tn(), this.config.cookieless_mode === ur && (this.register({
			distinct_id: sr,
			$device_id: null
		}), null == (t = this.sessionRecording) || t.stopRecording(), this.sessionRecording = void 0, null == (e = this.sessionManager) || e.destroy(), null == (i = this.pageViewManager) || i.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.zi(), this.Ui())) : ai.warn(sa);
	}
	has_opted_in_capturing() {
		return this.consent.isOptedIn();
	}
	has_opted_out_capturing() {
		return this.consent.isOptedOut();
	}
	get_explicit_consent_status() {
		var t = this.consent.consent;
		return 1 === t ? "granted" : 0 === t ? "denied" : "pending";
	}
	is_capturing() {
		return this.config.cookieless_mode === hr || (this.config.cookieless_mode === ur ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing());
	}
	clear_opt_in_out_capturing() {
		this.consent.reset(), this.tn();
	}
	_is_bot() {
		return i ? Lo(i, this.config.custom_blocked_useragents) : void 0;
	}
	zi() {
		r && ("visible" === r.visibilityState ? this.Ti || (this.Ti = !0, this.capture(_r, { title: r.title }, { send_instantly: !0 }), this.Ei && (r.removeEventListener(pr, this.Ei), this.Ei = null)) : this.Ei || (this.Ei = this.zi.bind(this), Pr(r, pr, this.Ei)));
	}
	debug(e) {
		!1 === e ? (t?.console.log("You've disabled debug mode."), this.set_config({ debug: !1 })) : (t?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: !0 }));
	}
	mr() {
		var t, e, i, r, s, n, o = this.Oi || {};
		return "advanced_disable_flags" in o ? !!o.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ai.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : (i = "advanced_disable_decide", r = ai, s = (e = "advanced_disable_flags") in (t = o) && !Y(t[e]), n = i in t && !Y(t[i]), s ? t[e] : !!n && (r && r.warn("Config field '" + i + "' is deprecated. Please use '" + e + "' instead. The old field will be removed in a future major version."), t[i]));
	}
	it(t) {
		var e;
		if (Y(this.config.before_send)) return t;
		var i = Object.keys(null !== (e = t.properties) && void 0 !== e ? e : {}).filter(tt), r = j(this.config.before_send) ? this.config.before_send : [this.config.before_send], s = t;
		for (var n of r) {
			if (s = n(s), Y(s)) {
				var o = "Event '" + t.event + "' was rejected in beforeSend function";
				return Z(t.event) ? ai.warn(o + ". This can cause unexpected behavior.") : ai.info(o), null;
			}
			s.properties && !H(s.properties) || ai.warn("Event '" + t.event + "' has no properties after beforeSend function, this is likely an error.");
		}
		for (var a of i) if (s.properties && Y(s.properties[a])) return ai.warn("Event '" + t.event + "' had its '" + a + "' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped."), null;
		return s;
	}
	getPageViewId() {
		var t;
		return null == (t = this.pageViewManager.Ot) ? void 0 : t.pageViewId;
	}
	captureTraceFeedback(t, e) {
		this.capture("$ai_feedback", {
			$ai_trace_id: String(t),
			$ai_feedback_text: e
		});
	}
	captureTraceMetric(t, e, i) {
		this.capture("$ai_metric", {
			$ai_trace_id: String(t),
			$ai_metric_name: e,
			$ai_metric_value: String(i)
		});
	}
	Ri(t) {
		var e = Q(t) && !t, i = zr.N() && "true" === zr.A("ph_debug");
		return !e && (!!i || t);
	}
};
pa.__defaultExtensionClasses = {}, pa.rn = {
	trace: ta = () => {},
	debug: ta,
	info: ta,
	warn: ta,
	error: ta,
	fatal: ta
}, function(t, e) {
	for (var i = 0; e.length > i; i++) t.prototype[e[i]] = Tr(t.prototype[e[i]]);
}(pa, ["identify"]);
var fa = class {
	constructor(t) {
		this.disabled = !1 === t;
		var e = z(t) ? t : {};
		this.thresholdPx = e.threshold_px || 30, this.timeoutMs = e.timeout_ms || 1e3, this.clickCount = e.click_count || 3, this.clicks = [];
	}
	isRageClick(t, e, i) {
		if (this.disabled) return !1;
		var r = this.clicks[this.clicks.length - 1];
		if (r && Math.abs(t - r.x) + Math.abs(e - r.y) < this.thresholdPx && this.timeoutMs > i - r.timestamp) {
			if (this.clicks.push({
				x: t,
				y: e,
				timestamp: i
			}), this.clicks.length === this.clickCount) return !0;
		} else this.clicks = [{
			x: t,
			y: e,
			timestamp: i
		}];
		return !1;
	}
};
var _a = "$copy_autocapture";
var ga = li("[AutoCapture]");
function ma(t, e) {
	return e.length > t ? e.slice(0, t) + "..." : e;
}
function ya(t) {
	if (t.previousElementSibling) return t.previousElementSibling;
	var e = t;
	do
		e = e.previousSibling;
	while (e && !Zr(e));
	return e;
}
function ba(e, i) {
	var r, s, { e: n, maskAllElementAttributes: o, maskAllText: a, elementAttributeIgnoreList: l, elementsChainAsString: u, disableCaptureUrlHashes: h } = i;
	if (!Zr(e)) return { props: {} };
	for (var d = [e], v = e; v.parentNode && !ts(v, "body");) if (is(v.parentNode)) d.push(v.parentNode.host), v = v.parentNode.host;
	else {
		if (!Zr(v.parentNode)) break;
		d.push(v.parentNode), v = v.parentNode;
	}
	var c, p, _ = [], g = {}, m = !1, y = !1;
	if (wr(d, ((t) => {
		var e = ws(t);
		if (ts(t, "a")) {
			var i = t.getAttribute("href");
			m = !!(e && i && Ps(i)) && (h ? fe(i) : i);
		}
		F(ns(t), "ph-no-capture") && (y = !0), _.push(function(t, e, i, r, s) {
			void 0 === s && (s = !1);
			var n = t.tagName.toLowerCase(), o = { tag_name: n };
			us.indexOf(n) > -1 && !i && (o.$el_text = "a" === n.toLowerCase() || "button" === n.toLowerCase() ? ma(1024, Is(t)) : ma(1024, as(t)));
			var a = ns(t);
			a.length > 0 && (o.classes = a.filter((function(t) {
				return "" !== t;
			}))), wr(t.attributes, (function(i) {
				var n;
				if ((!Es(t) || -1 !== [
					"name",
					"id",
					"class",
					"aria-label"
				].indexOf(i.name)) && (null == r || !r.includes(i.name)) && !e && Ps(i.value) && (!V(n = i.name) || "_ngcontent" !== n.substring(0, 10) && "_nghost" !== n.substring(0, 7))) {
					var a = i.value;
					"class" === i.name && (a = rs(a).join(" ")), o["attr__" + i.name] = ma(1024, "href" === i.name && s ? fe(a) : a);
				}
			}));
			for (var l = 1, u = 1, h = t; h = ya(h);) l++, h.tagName === t.tagName && u++;
			return o.nth_child = l, o.nth_of_type = u, o;
		}(t, o, a, l, h));
		Er(g, function(t) {
			if (!ws(t)) return {};
			var e = {};
			return wr(t.attributes, (function(t) {
				if (t.name && 0 === t.name.indexOf("data-ph-capture-attribute")) {
					var i = t.name.replace("data-ph-capture-attribute-", ""), r = t.value;
					i && r && Ps(r) && (e[i] = r);
				}
			})), e;
		}(t));
	})), y) return {
		props: {},
		explicitNoCapture: y
	};
	if (a || (_[0].$el_text = ts(e, "a") || ts(e, "button") ? Is(e) : as(e)), m) {
		var b, w;
		_[0].attr__href = m;
		var E = null == (b = Ws(m)) ? void 0 : b.host, x = null == t || null == (w = t.location) ? void 0 : w.host;
		E && x && E !== x && (c = m);
	}
	return { props: Er({
		$event_type: n.type,
		$ce_version: 1
	}, u ? {} : { $elements: _ }, { $elements_chain: (p = _, function(t) {
		return t.map(((t) => {
			var e, i, r = "";
			if (t.tag_name && (r += t.tag_name), t.attr_class) for (var s of (t.attr_class.sort(), t.attr_class)) r += "." + s.replace(/"/g, "");
			var n = f({}, t.text ? { text: t.text } : {}, {
				"nth-child": null !== (e = t.nth_child) && void 0 !== e ? e : 0,
				"nth-of-type": null !== (i = t.nth_of_type) && void 0 !== i ? i : 0
			}, t.href ? { href: t.href } : {}, t.attr_id ? { attr_id: t.attr_id } : {}, t.attributes), o = {};
			return xr(n).sort(((t, e) => {
				var [i] = t, [r] = e;
				return i.localeCompare(r);
			})).forEach(((t) => {
				var [e, i] = t;
				return o[Cs(e.toString())] = Cs(i.toString());
			})), (r += ":") + xr(o).map(((t) => {
				var [e, i] = t;
				return e + "=\"" + i + "\"";
			})).join("");
		})).join(";");
	}(function(t) {
		return t.map(((t) => {
			var e, i, r = {
				text: null == (e = t.$el_text) ? void 0 : e.slice(0, 400),
				tag_name: t.tag_name,
				href: null == (i = t.attr__href) ? void 0 : i.slice(0, 2048),
				attr_class: As(t),
				attr_id: t.attr__id,
				nth_child: t.nth_child,
				nth_of_type: t.nth_of_type,
				attributes: {}
			};
			return xr(t).filter(((t) => {
				var [e] = t;
				return 0 === e.indexOf("attr__");
			})).forEach(((t) => {
				var [e, i] = t;
				return r.attributes[e] = i;
			})), r;
		}));
	}(p))) }, null != (r = _[0]) && r.$el_text ? { $el_text: null == (s = _[0]) ? void 0 : s.$el_text } : {}, c && "click" === n.type ? { $external_click_url: c } : {}, g) };
}
var wa = li("[ExceptionAutocapture]");
var Ea = li("[TracingHeaders]");
var xa = li("[Web Vitals]");
var Sa = 9e5;
var Ta = "disabled";
var $a = "lazy_loading";
var ka = "awaiting_config";
var Ra = "missing_config";
li("[SessionRecording]"), li("[SessionRecording]");
var Pa = "[SessionRecording]";
var Ia = li(Pa);
var Oa = li("[Heatmaps]");
function Ca(t) {
	return z(t) && "clientX" in t && "clientY" in t && K(t.clientX) && K(t.clientY);
}
var Aa = li("[Product Tours]");
var Fa = (t) => {
	var e;
	return !t.config.disable_product_tours && !(null == (e = t.persistence) || !e.get_property(Ei));
};
var Ma = ["$set_once", "$set"];
var Da = li("[SiteApps]");
var La = "Error while initializing PostHog app with config id ";
function Na(t, e, i) {
	if (Y(t)) return !1;
	switch (i) {
		case "exact": return t === e;
		case "contains":
			var r = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
			return new RegExp(r, "i").test(t);
		case "regex": try {
			return new RegExp(e).test(t);
		} catch (t) {
			return !1;
		}
		default: return !1;
	}
}
var Ua = class {
	constructor(t) {
		this.nn = new Fo(), this.sn = (t, e) => this.an(t, e) && this.ln(t, e) && this.un(t, e) && this.hn(t, e), this.an = (t, e) => null == e || !e.event || (null == t ? void 0 : t.event) === (null == e ? void 0 : e.event), this._instance = t, this.dn = /* @__PURE__ */ new Set(), this.cn = /* @__PURE__ */ new Set();
	}
	init() {
		var t, e;
		q(null == (t = this._instance) ? void 0 : t._addCaptureHook) || null == (e = this._instance) || e._addCaptureHook(((t, e) => {
			this.on(t, e);
		}));
	}
	register(t) {
		var e, i;
		if (!q(null == (e = this._instance) ? void 0 : e._addCaptureHook) && (t.forEach(((t) => {
			var e, i;
			null == (e = this.cn) || e.add(t), null == (i = t.steps) || i.forEach(((t) => {
				var e;
				null == (e = this.dn) || e.add((null == t ? void 0 : t.event) || "");
			}));
		})), null != (i = this._instance) && i.autocapture)) {
			var r, s = /* @__PURE__ */ new Set();
			t.forEach(((t) => {
				var e;
				null == (e = t.steps) || e.forEach(((t) => {
					null != t && t.selector && s.add(null == t ? void 0 : t.selector);
				}));
			})), null == (r = this._instance) || r.autocapture.setElementSelectors(s);
		}
	}
	on(t, e) {
		var i;
		null != e && 0 != t.length && (this.dn.has(t) || this.dn.has(null == e ? void 0 : e.event)) && this.cn && (null == (i = this.cn) ? void 0 : i.size) > 0 && this.cn.forEach(((t) => {
			this.vn(e, t) && this.nn.emit("actionCaptured", t.name);
		}));
	}
	fn(t) {
		this.onAction("actionCaptured", ((e) => t(e)));
	}
	vn(t, e) {
		if (null == (null == e ? void 0 : e.steps)) return !1;
		for (var i of e.steps) if (this.sn(t, i)) return !0;
		return !1;
	}
	onAction(t, e) {
		return this.nn.on(t, e);
	}
	ln(t, e) {
		if (null != e && e.url) {
			var i, r = null == t || null == (i = t.properties) ? void 0 : i.$current_url;
			if (!r || "string" != typeof r) return !1;
			if (!Na(r, e.url, e.url_matching || "contains")) return !1;
		}
		return !0;
	}
	un(t, e) {
		return !!this.pn(t, e) && !!this.gn(t, e) && !!this.mn(t, e);
	}
	pn(t, e) {
		var i;
		if (null == e || !e.href) return !0;
		var r = this.yn(t);
		if (r.length > 0) return r.some(((t) => Na(t.href, e.href, e.href_matching || "exact")));
		var s, n = (null == t || null == (i = t.properties) ? void 0 : i.$elements_chain) || "";
		return !!n && Na((s = n.match(/(?::|")href="(.*?)"/)) ? s[1] : "", e.href, e.href_matching || "exact");
	}
	gn(t, e) {
		var i;
		if (null == e || !e.text) return !0;
		var r = this.yn(t);
		if (r.length > 0) return r.some(((t) => Na(t.text, e.text, e.text_matching || "exact") || Na(t.$el_text, e.text, e.text_matching || "exact")));
		var s, n, o, a = (null == t || null == (i = t.properties) ? void 0 : i.$elements_chain) || "";
		return !!a && (s = function(t) {
			for (var e, i = [], r = /(?::|")text="(.*?)"/g; !Y(e = r.exec(t));) i.includes(e[1]) || i.push(e[1]);
			return i;
		}(a), n = e.text, o = e.text_matching || "exact", s.some(((t) => Na(t, n, o))));
	}
	mn(t, e) {
		var i, r;
		if (null == e || !e.selector) return !0;
		var s = null == t || null == (i = t.properties) ? void 0 : i.$element_selectors;
		if (null != s && s.includes(e.selector)) return !0;
		var n = (null == t || null == (r = t.properties) ? void 0 : r.$elements_chain) || "";
		if (e.selector_regex && n) try {
			return new RegExp(e.selector_regex).test(n);
		} catch (t) {
			return !1;
		}
		return !1;
	}
	yn(t) {
		var e;
		return null == (null == t || null == (e = t.properties) ? void 0 : e.$elements) ? [] : null == t ? void 0 : t.properties.$elements;
	}
	hn(t, e) {
		return null == e || !e.properties || 0 === e.properties.length || zo(e.properties.reduce(((t, e) => {
			var i = j(e.value) ? e.value.map(String) : null != e.value ? [String(e.value)] : [];
			return t[e.key] = {
				values: i,
				operator: e.operator || "exact"
			}, t;
		}), {}), null == t ? void 0 : t.properties);
	}
};
var ja = class {
	constructor(t) {
		this.bn = [], this._instance = t, this._n = /* @__PURE__ */ new Map(), this.wn = /* @__PURE__ */ new Map(), this.xn = /* @__PURE__ */ new Map();
	}
	kn(t, e) {
		return !!t && zo(t.propertyFilters, null == e ? void 0 : e.properties);
	}
	Sn(t, e) {
		var i = /* @__PURE__ */ new Map();
		return t.forEach(((t) => {
			var r;
			null == (r = t.conditions) || null == (r = r[e]) || null == (r = r.values) || r.forEach(((e) => {
				if (null != e && e.name) {
					var r = i.get(e.name) || [];
					r.push(t.id), i.set(e.name, r);
				}
			}));
		})), i;
	}
	Cn(t, e, i) {
		var r = (i === gn.Activation ? this._n : this.wn).get(t), s = [];
		return this.In(((t) => {
			s = t.filter(((t) => null == r ? void 0 : r.includes(t.id)));
		})), s.filter(((r) => {
			var s, n = null == (s = r.conditions) || null == (s = s[i]) || null == (s = s.values) ? void 0 : s.find(((e) => e.name === t));
			return this.kn(n, e);
		}));
	}
	register(t) {
		var e;
		q(null == (e = this._instance) ? void 0 : e._addCaptureHook) || (this.Tn(t), this.En(t));
	}
	En(t) {
		var e = t.filter(((t) => {
			var e, i;
			return (null == (e = t.conditions) ? void 0 : e.actions) && (null == (i = t.conditions) || null == (i = i.actions) || null == (i = i.values) ? void 0 : i.length) > 0;
		}));
		0 !== e.length && (this.Mn ?? (this.Mn = new Ua(this._instance), this.Mn.init(), this.Mn.fn(((t) => {
			this.onAction(t);
		}))), e.forEach(((t) => {
			var e, i, r, s, n;
			t.conditions && null != (e = t.conditions) && e.actions && null != (i = t.conditions) && null != (i = i.actions) && i.values && (null == (r = t.conditions) || null == (r = r.actions) || null == (r = r.values) ? void 0 : r.length) > 0 && (null == (s = this.Mn) || s.register(t.conditions.actions.values), null == (n = t.conditions) || null == (n = n.actions) || null == (n = n.values) || n.forEach(((e) => {
				if (e && e.name) {
					var i = this.xn.get(e.name);
					i && i.push(t.id), this.xn.set(e.name, i || [t.id]);
				}
			})));
		})));
	}
	Tn(t) {
		var e, i = t.filter(((t) => {
			var e, i;
			return (null == (e = t.conditions) ? void 0 : e.events) && (null == (i = t.conditions) || null == (i = i.events) || null == (i = i.values) ? void 0 : i.length) > 0;
		})), r = t.filter(((t) => {
			var e, i;
			return (null == (e = t.conditions) ? void 0 : e.cancelEvents) && (null == (i = t.conditions) || null == (i = i.cancelEvents) || null == (i = i.values) ? void 0 : i.length) > 0;
		}));
		0 === i.length && 0 === r.length || (null == (e = this._instance) || e._addCaptureHook(((t, e) => {
			this.onEvent(t, e);
		})), this._n = this.Sn(t, gn.Activation), this.wn = this.Sn(t, gn.Cancellation));
	}
	onEvent(t, e) {
		var i, r, s = this.Pn(), n = (null == e || null == (i = e.properties) ? void 0 : i.$survey_id) || (null == e || null == (r = e.properties) ? void 0 : r.$product_tour_id);
		if (n && this.getActivatedIds().includes(n)) {
			var o = this.Rn(t, n);
			if ("consume" === o) return s.info("event consumed activated item, removing it", {
				event: t,
				itemId: n
			}), void this.On([n]);
			if ("persist" === o) return s.info("shown item promoted to persisted activation", {
				event: t,
				itemId: n
			}), void this.Ln(n);
		}
		if (this.wn.has(t)) {
			var a = this.Cn(t, e, gn.Cancellation);
			a.length > 0 && (s.info("cancel event matched, cancelling items", {
				event: t,
				itemsToCancel: a.map(((t) => t.id))
			}), this.On(a.map(((t) => t.id))), a.forEach(((t) => this.Fn(t.id))));
		}
		if (this._n.has(t)) {
			s.info("event name matched", {
				event: t,
				eventPayload: e,
				items: this._n.get(t)
			});
			var l = this.Cn(t, e, gn.Activation);
			this.An(l.map(((t) => t.id)));
		}
	}
	onAction(t) {
		this.xn.has(t) && this.An(this.xn.get(t) || []);
	}
	An(t) {
		0 !== t.length && (this.bn = [.../* @__PURE__ */ new Set([...this.bn, ...t])], this.Pn().info("updating activated items", { activatedItems: this.getActivatedIds() }));
	}
	Ln(t) {
		this.bn = this.bn.filter(((e) => e !== t));
		var e = this.$n();
		e.includes(t) || this.Dn([...e, t]);
	}
	On(t) {
		var e = new Set(t);
		this.bn = this.bn.filter(((t) => !e.has(t)));
		var i = this.$n(), r = i.filter(((t) => !e.has(t)));
		r.length !== i.length && this.Dn(r);
	}
	$n() {
		var t, e = this.Nn();
		return (null == (t = this._instance) || null == (t = t.persistence) ? void 0 : t.props[e]) || [];
	}
	getActivatedIds() {
		return [.../* @__PURE__ */ new Set([...this.$n(), ...this.bn])].filter(((t) => !this.qn(t)));
	}
	reset() {
		this.bn = [], this.$n().length > 0 && this.Dn([]);
	}
	getEventToItemsMap() {
		return this._n;
	}
	jn() {
		return this.Mn;
	}
};
var Ba = class extends ja {
	constructor(t) {
		super(t);
	}
	Nn() {
		return qi;
	}
	Bn() {
		return Tn.SHOWN;
	}
	In(t) {
		var e;
		null == (e = this._instance) || e.getSurveys(t);
	}
	Fn(t) {
		var e;
		null == (e = this._instance) || e.cancelPendingSurvey(t);
	}
	Pn() {
		return Wo;
	}
	Dn(t) {
		var e;
		null == (e = this._instance) || null == (e = e.persistence) || e.register({ [qi]: t });
	}
	qn() {
		return !1;
	}
	Rn(t, e) {
		var i;
		this.In(((t) => {
			i = t.find(((t) => t.id === e));
		}));
		return !i || function(t) {
			var e, i, r, s = (null !== (e = null == (i = t.conditions) || null == (i = i.events) || null == (i = i.values) ? void 0 : i.length) && void 0 !== e ? e : 0) > 0;
			return t.schedule === Sn.Always || !(null == (r = t.conditions) || null == (r = r.events) || !r.repeatedActivation || !s);
		}(i) ? t === Tn.SHOWN ? "consume" : "ignore" : t === Tn.SHOWN ? "persist" : t === Tn.DISMISSED || t === Tn.SENT ? "consume" : "ignore";
	}
	getSurveys() {
		return this.getActivatedIds();
	}
	getEventToSurveys() {
		return this.getEventToItemsMap();
	}
};
var za = "SDK is not enabled or survey functionality is not yet loaded";
var Ha = "Disabled. Not loading surveys.";
var qa = null != t && t.location ? Js(t.location.hash, "__posthog") || Js(location.hash, "state") : null;
var Va = "_postHogToolbarParams";
var Ga = li("[Toolbar]");
var Wa = li("[FeatureFlags]");
var Ya = li("[FeatureFlags]", { debugEnabled: !0 });
var Ka = "\" failed. Feature flags didn't load in time.";
var Ja = (t) => {
	for (var e = {}, i = 0; t.length > i; i++) e[t[i]] = !0;
	return e;
};
var Qa = (t) => {
	var e = {};
	for (var [i, r] of xr(t || {})) r && (e[i] = r);
	return e;
};
var Xa = li("[Error tracking]");
var Za = "Refusing to render web experiment since the viewer is a likely bot";
var tl = {
	icontains: (e, i) => !!t && i.href.toLowerCase().indexOf(e.toLowerCase()) > -1,
	not_icontains: (e, i) => !!t && -1 === i.href.toLowerCase().indexOf(e.toLowerCase()),
	regex: (e, i) => !!t && No(i.href, e),
	not_regex: (e, i) => !!t && !No(i.href, e),
	exact: (t, e) => e.href === t,
	is_not: (t, e) => e.href !== t
};
var el = class el {
	get Se() {
		return this._instance.config;
	}
	constructor(t) {
		var e = this;
		this.getWebExperimentsAndEvaluateDisplayLogic = function(t) {
			void 0 === t && (t = !1), e.getWebExperiments(((t) => {
				el.Hn("retrieved web experiments from the server"), e.Un = /* @__PURE__ */ new Map(), t.forEach(((t) => {
					if (t.feature_flag_key) {
						var i;
						e.Un && (el.Hn("setting flag key ", t.feature_flag_key, " to web experiment ", t), null == (i = e.Un) || i.set(t.feature_flag_key, t));
						var r = e._instance.getFeatureFlag(t.feature_flag_key);
						V(r) && t.variants[r] && e.zn(t.name, r, t.variants[r].transforms);
					} else if (t.variants) for (var s in t.variants) {
						var n = t.variants[s];
						el.Vn(n) && e.zn(t.name, s, n.transforms);
					}
				}));
			}), t);
		}, this._instance = t, this._instance.onFeatureFlags(((t) => {
			this.onFeatureFlags(t);
		}));
	}
	initialize() {}
	onFeatureFlags(t) {
		if (this._is_bot()) el.Hn(Za);
		else if (!this.Se.disable_web_experiments) {
			if (Y(this.Un)) return this.Un = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
			el.Hn("applying feature flags", t), t.forEach(((t) => {
				var e;
				if (this.Un && null != (e = this.Un) && e.has(t)) {
					var i, r = this._instance.getFeatureFlag(t), s = null == (i = this.Un) ? void 0 : i.get(t);
					r && null != s && s.variants[r] && this.zn(s.name, r, s.variants[r].transforms);
				}
			}));
		}
	}
	previewWebExperiment() {
		var t = el.getWindowLocation();
		if (null != t && t.search) {
			var e = Ys(null == t ? void 0 : t.search, "__experiment_id"), i = Ys(null == t ? void 0 : t.search, "__experiment_variant");
			e && i && (el.Hn("previewing web experiments " + e + " && " + i), this.getWebExperiments(((t) => {
				this.Wn(parseInt(e), i, t);
			}), !1, !0));
		}
	}
	loadIfEnabled() {
		this.Se.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
	}
	getWebExperiments(t, e, i) {
		if (this.Se.disable_web_experiments && !i) return t([]);
		var r = this._instance.get_property("$web_experiments");
		if (r && !e) return t(r);
		this._instance._send_request({
			url: this._instance.requestRouter.endpointFor("api", "/api/web_experiments/?token=" + this.Se.token),
			method: "GET",
			callback: (e) => t(200 === e.statusCode && e.json && e.json.experiments || [])
		});
	}
	Wn(t, e, i) {
		var r = i.filter(((e) => e.id === t));
		r && r.length > 0 && (el.Hn("Previewing web experiment [" + r[0].name + "] with variant [" + e + "]"), this.zn(r[0].name, e, r[0].variants[e].transforms));
	}
	static Vn(t) {
		return !Y(t.conditions) && el.Gn(t) && el.Zn(t);
	}
	static Gn(t) {
		var e;
		if (Y(t.conditions) || Y(null == (e = t.conditions) ? void 0 : e.url)) return !0;
		var i, r, s, n = el.getWindowLocation();
		return !!n && (null == (i = t.conditions) || !i.url || tl[null !== (r = null == (s = t.conditions) ? void 0 : s.urlMatchType) && void 0 !== r ? r : "icontains"](t.conditions.url, n));
	}
	static getWindowLocation() {
		return null == t ? void 0 : t.location;
	}
	static Zn(t) {
		var e;
		if (Y(t.conditions) || Y(null == (e = t.conditions) ? void 0 : e.utm)) return !0;
		var i = rn();
		if (i.utm_source) {
			var r, s, n, o, a, l, u, h, d = null == (r = t.conditions) || null == (r = r.utm) || !r.utm_campaign || (null == (s = t.conditions) || null == (s = s.utm) ? void 0 : s.utm_campaign) == i.utm_campaign, v = null == (n = t.conditions) || null == (n = n.utm) || !n.utm_source || (null == (o = t.conditions) || null == (o = o.utm) ? void 0 : o.utm_source) == i.utm_source, c = null == (a = t.conditions) || null == (a = a.utm) || !a.utm_medium || (null == (l = t.conditions) || null == (l = l.utm) ? void 0 : l.utm_medium) == i.utm_medium, p = null == (u = t.conditions) || null == (u = u.utm) || !u.utm_term || (null == (h = t.conditions) || null == (h = h.utm) ? void 0 : h.utm_term) == i.utm_term;
			return d && c && p && v;
		}
		return !1;
	}
	static Hn(t) {
		for (var e = arguments.length, i = new Array(e > 1 ? e - 1 : 0), r = 1; e > r; r++) i[r - 1] = arguments[r];
		ai.info("[WebExperiments] " + t, i);
	}
	zn(t, e, i) {
		this._is_bot() ? el.Hn(Za) : "control" !== e ? i.forEach(((i) => {
			if (i.selector) {
				var r;
				el.Hn("applying transform of variant " + e + " for experiment " + t + " ", i);
				(null == (r = document) ? void 0 : r.querySelectorAll(i.selector))?.forEach(((t) => {
					var e = t;
					i.html && (e.innerHTML = i.html), i.css && e.setAttribute("style", i.css);
				}));
			}
		})) : el.Hn("Control variants leave the page unmodified.");
	}
	_is_bot() {
		return i && this._instance ? Lo(i, this.Se.custom_blocked_useragents) : void 0;
	}
};
var il = li("[Conversations]");
var rl = "Conversations not available yet.";
var sl = "console";
var nl = { featureFlags: class {
	constructor(t) {
		this.Qn = !1, this.Jn = !1, this.Yn = !1, this.Kn = !1, this.Xn = !1, this.es = !1, this.ts = !1, this.rs = !1, this._instance = t, this.featureFlagEventHandlers = [];
	}
	get Se() {
		return this._instance.config;
	}
	get Ur() {
		return this._instance.persistence;
	}
	ns(t) {
		return this._instance.get_property(t);
	}
	ss() {
		var t, e;
		return null !== (t = null == (e = this.Ur) ? void 0 : e.Gt(this.Se.feature_flag_cache_ttl_ms)) && void 0 !== t && t;
	}
	os() {
		return !!this.ss() && (this.rs || this.Yn || (this.rs = !0, Wa.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0);
	}
	ls() {
		var t, e = null !== (t = this.Se.evaluation_contexts) && void 0 !== t ? t : this.Se.evaluation_environments;
		return !this.Se.evaluation_environments || this.Se.evaluation_contexts || this.ts || (Wa.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this.ts = !0), null != e && e.length ? e.filter(((t) => {
			var e = t && "string" == typeof t && t.trim().length > 0;
			return e || Wa.error("Invalid evaluation context found:", t, "Expected non-empty string"), e;
		})) : [];
	}
	us() {
		return this.ls().length > 0;
	}
	hs() {
		var t = this.Se.flag_keys;
		if (!q(t)) {
			if (j(t)) return t.filter(((t) => {
				var e = t && "string" == typeof t && t.trim().length > 0;
				return e || Wa.error("Invalid flag key found:", t, "Expected non-empty string"), e;
			}));
			Wa.error("Invalid flag_keys found:", t, "Expected array of non-empty strings");
		}
	}
	initialize() {
		var t, e, { config: i } = this._instance, r = null !== (t = null == (e = i.bootstrap) ? void 0 : e.featureFlags) && void 0 !== t ? t : {};
		if (Object.keys(r).length) {
			var s, n, o = null !== (s = null == (n = i.bootstrap) ? void 0 : n.featureFlagPayloads) && void 0 !== s ? s : {}, a = Object.keys(r).filter(((t) => !!r[t])).reduce(((t, e) => (t[e] = r[e] || !1, t)), {}), l = Object.keys(o).filter(((t) => a[t])).reduce(((t, e) => (o[e] && (t[e] = o[e]), t)), {});
			this.receivedFeatureFlags({
				featureFlags: a,
				featureFlagPayloads: l
			});
		}
	}
	updateFlags(t, e, i) {
		var r, s, n = null != i && i.merge && null !== (r = this.ns(Ci)) && void 0 !== r ? r : {}, o = null != i && i.merge && null !== (s = this.ns(Di)) && void 0 !== s ? s : {}, a = f({}, n, t), l = f({}, o, e), u = {};
		for (var [h, d] of Object.entries(a)) u[h] = {
			key: h,
			enabled: m(d),
			variant: y(d),
			reason: void 0,
			metadata: q(null == l ? void 0 : l[h]) ? void 0 : {
				id: 0,
				version: void 0,
				description: void 0,
				payload: l[h]
			}
		};
		this.receivedFeatureFlags({ flags: u });
	}
	get hasLoadedFlags() {
		return this.Jn;
	}
	getFlags() {
		return Object.keys(this.getFlagVariants());
	}
	getFlagsWithDetails() {
		var t = this.ns(Mi), e = this.ns(Ni), i = this.ns(Ui);
		if (!i && !e) return t || {};
		var r = Er({}, t || {});
		for (var n of [.../* @__PURE__ */ new Set([...Object.keys(i || {}), ...Object.keys(e || {})])]) {
			var o, a, l = r[n], u = null == e ? void 0 : e[n], h = q(u) ? null !== (o = null == l ? void 0 : l.enabled) && void 0 !== o && o : !!u, d = q(u) ? l.variant : "string" == typeof u ? u : void 0, v = null == i ? void 0 : i[n], c = f({}, l, {
				enabled: h,
				variant: h ? null != d ? d : null == l ? void 0 : l.variant : void 0
			});
			h !== (null == l ? void 0 : l.enabled) && (c.original_enabled = null == l ? void 0 : l.enabled), d !== (null == l ? void 0 : l.variant) && (c.original_variant = null == l ? void 0 : l.variant), v && (c.metadata = f({}, null == l ? void 0 : l.metadata, {
				payload: v,
				original_payload: null == l || null == (a = l.metadata) ? void 0 : a.payload
			})), r[n] = c;
		}
		return this.Qn || (Wa.warn(" Overriding feature flag details!", {
			flagDetails: t,
			overriddenPayloads: i,
			finalDetails: r
		}), this.Qn = !0), r;
	}
	getFlagVariants() {
		var t = this.ns(Ci), e = this.ns(Ni);
		if (!e) return t || {};
		for (var i = Er({}, t), r = Object.keys(e), s = 0; r.length > s; s++) i[r[s]] = e[r[s]];
		return this.Qn || (Wa.warn(" Overriding feature flags!", {
			enabledFlags: t,
			overriddenFlags: e,
			finalFlags: i
		}), this.Qn = !0), i;
	}
	getFlagPayloads() {
		var t = this.ns(Di), e = this.ns(Ui);
		if (!e) return t || {};
		for (var i = Er({}, t || {}), r = Object.keys(e), s = 0; r.length > s; s++) i[r[s]] = e[r[s]];
		return this.Qn || (Wa.warn(" Overriding feature flag payloads!", {
			flagPayloads: t,
			overriddenPayloads: e,
			finalPayloads: i
		}), this.Qn = !0), i;
	}
	reloadFeatureFlags() {
		this.Kn || this.Se.advanced_disable_feature_flags || this.ds || (this._instance.Ii.emit("featureFlagsReloading", !0), this.ds = setTimeout((() => {
			this.cs();
		}), 5));
	}
	vs() {
		clearTimeout(this.ds), this.ds = void 0;
	}
	ensureFlagsLoaded() {
		this.Jn || this.Yn || this.ds || this.reloadFeatureFlags();
	}
	setAnonymousDistinctId(t) {
		this.$anon_distinct_id = t;
	}
	setReloadingPaused(t) {
		this.Kn = t;
	}
	cs(t) {
		var e;
		if (this.vs(), !this._instance.mr()) if (this.Yn) this.Xn = !0;
		else {
			var i = this.Se.token, r = this.ns(vi), s = {
				token: i,
				distinct_id: this._instance.get_distinct_id(),
				groups: this._instance.getGroups(),
				$anon_distinct_id: this.$anon_distinct_id,
				person_properties: f({}, (null == (e = this.Ur) ? void 0 : e.get_initial_props()) || {}, this.ns(ji) || {}),
				group_properties: this.ns(Bi),
				timezone: dn()
			};
			W(r) || q(r) || (s.$device_id = r), (null != t && t.disableFlags || this.Se.advanced_disable_feature_flags) && (s.disable_flags = !0), this.us() && (s.evaluation_contexts = this.ls());
			var n = this.hs();
			q(n) || (s.flag_keys = n);
			var o = !!this.Se.advanced_only_evaluate_survey_feature_flags, a = this._instance.requestRouter.endpointFor("flags", "/flags/?v=2" + (this.Se.advanced_only_evaluate_survey_feature_flags ? "&only_evaluate_survey_feature_flags=true" : ""));
			this.Yn = !0, this._instance._send_request({
				method: "POST",
				url: a,
				data: s,
				compression: this.Se.disable_compression ? void 0 : Dn.Base64,
				timeout: this.Se.feature_flag_request_timeout_ms,
				callback: (t) => {
					var e, i, r, n = !0;
					if (200 === t.statusCode && (this.Xn || (this.$anon_distinct_id = void 0), n = !1), this.Yn = !1, !s.disable_flags || this.Xn) {
						this.es = !n;
						var a = [];
						t.error ? t.error instanceof Error ? a.push("AbortError" === t.error.name ? "timeout" : "connection_error") : a.push("unknown_error") : 200 !== t.statusCode && a.push("api_error_" + t.statusCode), null != (e = t.json) && e.errorsWhileComputingFlags && a.push("errors_while_computing_flags");
						var l, u = !(null == (i = t.json) || null == (i = i.quotaLimited) || !i.includes("feature_flags"));
						if (u && a.push("quota_limited"), null == (r = this.Ur) || r.register({ [Yi]: a }), u) Wa.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.");
						else s.disable_flags || this.receivedFeatureFlags(null !== (l = t.json) && void 0 !== l ? l : {}, n, { partialResponse: o }), this.Xn && (this.Xn = !1, this.cs());
					}
				}
			});
		}
	}
	getFeatureFlag(t, e) {
		var i;
		if (void 0 === e && (e = {}), !e.fresh || this.es) if (this.Jn || this.getFlags() && this.getFlags().length > 0) {
			if (!this.os()) {
				var r = this.getFeatureFlagResult(t, e);
				return null !== (i = null == r ? void 0 : r.variant) && void 0 !== i ? i : null == r ? void 0 : r.enabled;
			}
		} else Wa.warn("getFeatureFlag for key \"" + t + Ka);
	}
	getFeatureFlagDetails(t) {
		return this.getFlagsWithDetails()[t];
	}
	getFeatureFlagPayload(t) {
		var e = this.getFeatureFlagResult(t, { send_event: !1 });
		return null == e ? void 0 : e.payload;
	}
	getFeatureFlagResult(t, e) {
		if (void 0 === e && (e = {}), !e.fresh || this.es) if (this.Jn || this.getFlags() && this.getFlags().length > 0) {
			if (!this.os()) {
				var i = this.getFlagVariants(), r = t in i, s = i[t], n = this.getFlagPayloads()[t], o = String(s), a = this.ns(Li) || void 0, l = this.ns(Ki) || void 0, u = this.ns(Gi) || {};
				if (this.Se.advanced_feature_flags_dedup_per_session) {
					var h, d = this._instance.get_session_id(), v = this.ns(Wi);
					d && d !== v && (u = {}, null == (h = this.Ur) || h.register({
						[Gi]: u,
						[Wi]: d
					}));
				}
				if ((e.send_event || !("send_event" in e)) && (!(t in u) || !u[t].includes(o))) {
					var c, p, f, _, m, y, b, w, E, x;
					j(u[t]) ? u[t].push(o) : u[t] = [o], null == (c = this.Ur) || c.register({ [Gi]: u });
					var S = this.getFeatureFlagDetails(t), T = [...null !== (p = this.ns(Yi)) && void 0 !== p ? p : []];
					q(s) && T.push("flag_missing");
					var k = {
						$feature_flag: t,
						$feature_flag_response: s,
						$feature_flag_payload: n || null,
						$feature_flag_request_id: a,
						$feature_flag_evaluated_at: l,
						$feature_flag_bootstrapped_response: (null == (f = this.Se.bootstrap) || null == (f = f.featureFlags) ? void 0 : f[t]) || null,
						$feature_flag_bootstrapped_payload: (null == (_ = this.Se.bootstrap) || null == (_ = _.featureFlagPayloads) ? void 0 : _[t]) || null,
						$used_bootstrap_value: !this.es
					};
					q(null == S || null == (m = S.metadata) ? void 0 : m.version) || (k.$feature_flag_version = S.metadata.version);
					var R, P = null !== (y = null == S || null == (b = S.reason) ? void 0 : b.description) && void 0 !== y ? y : null == S || null == (w = S.reason) ? void 0 : w.code;
					P && (k.$feature_flag_reason = P), null != S && null != (E = S.metadata) && E.id && (k.$feature_flag_id = S.metadata.id), q(null == S ? void 0 : S.original_variant) && q(null == S ? void 0 : S.original_enabled) || (k.$feature_flag_original_response = q(S.original_variant) ? S.original_enabled : S.original_variant), null != S && null != (x = S.metadata) && x.original_payload && (k.$feature_flag_original_payload = null == S || null == (R = S.metadata) ? void 0 : R.original_payload), T.length && (k.$feature_flag_error = T.join(",")), this._instance.capture("$feature_flag_called", k);
				}
				if (r) return {
					key: t,
					enabled: !!s,
					variant: "string" == typeof s ? s : void 0,
					payload: g(n)
				};
			}
		} else Wa.warn("getFeatureFlagResult for key \"" + t + Ka);
	}
	getRemoteConfigPayload(t, e) {
		var i = this.Se.token, r = {
			distinct_id: this._instance.get_distinct_id(),
			token: i
		};
		this.us() && (r.evaluation_contexts = this.ls());
		var s = this.hs();
		q(s) || (r.flag_keys = s), this._instance._send_request({
			method: "POST",
			url: this._instance.requestRouter.endpointFor("flags", "/flags/?v=2"),
			data: r,
			compression: this.Se.disable_compression ? void 0 : Dn.Base64,
			timeout: this.Se.feature_flag_request_timeout_ms,
			callback(i) {
				var r, s = null == (r = i.json) ? void 0 : r.featureFlagPayloads;
				e((null == s ? void 0 : s[t]) || void 0);
			}
		});
	}
	isFeatureEnabled(t, e) {
		if (void 0 === e && (e = {}), !e.fresh || this.es) {
			if (this.Jn || this.getFlags() && this.getFlags().length > 0) {
				var i = this.getFeatureFlag(t, e);
				return q(i) ? void 0 : !!i;
			}
			Wa.warn("isFeatureEnabled for key \"" + t + Ka);
		}
	}
	addFeatureFlagsHandler(t) {
		this.featureFlagEventHandlers.push(t);
	}
	removeFeatureFlagsHandler(t) {
		this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(((e) => e !== t));
	}
	receivedFeatureFlags(t, e, i) {
		if (this.Ur) {
			this.Jn = !0;
			var r = this.getFlagVariants(), s = this.getFlagPayloads(), n = this.getFlagsWithDetails();
			(function(t, e, i, r, s, n) {
				void 0 === i && (i = {}), void 0 === r && (r = {}), void 0 === s && (s = {});
				var o = ((t) => {
					var e = t.flags;
					return e ? (t.featureFlags = Object.fromEntries(Object.keys(e).map(((t) => {
						var i;
						return [t, null !== (i = e[t].variant) && void 0 !== i ? i : e[t].enabled];
					}))), t.featureFlagPayloads = Object.fromEntries(Object.keys(e).filter(((t) => e[t].enabled)).filter(((t) => {
						var i;
						return null == (i = e[t].metadata) ? void 0 : i.payload;
					})).map(((t) => {
						var i;
						return [t, null == (i = e[t].metadata) ? void 0 : i.payload];
					})))) : Wa.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), t;
				})(t), a = o.flags, l = o.featureFlags, u = o.featureFlagPayloads;
				if (l) {
					var h = t.requestId, d = t.evaluatedAt;
					if (j(l)) {
						Wa.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
						var v = {};
						if (l) for (var c = 0; l.length > c; c++) v[l[c]] = !0;
						e && e.register({
							[Ai]: l,
							[Ci]: v
						});
					} else {
						var p = l, _ = u, g = a;
						if (null != n && n.partialResponse) p = f({}, i, p), _ = f({}, r, _), g = f({}, s, g);
						else if (t.errorsWhileComputingFlags) if (a) {
							var m = new Set(Object.keys(a).filter(((t) => {
								var e;
								return !(null != (e = a[t]) && e.failed);
							})));
							p = f({}, i, Object.fromEntries(Object.entries(p).filter(((t) => {
								var [e] = t;
								return m.has(e);
							})))), _ = f({}, r, Object.fromEntries(Object.entries(_ || {}).filter(((t) => {
								var [e] = t;
								return m.has(e);
							})))), g = f({}, s, Object.fromEntries(Object.entries(g || {}).filter(((t) => {
								var [e] = t;
								return m.has(e);
							}))));
						} else p = f({}, i, p), _ = f({}, r, _), g = f({}, s, g);
						e && e.register(f({
							[Ai]: Object.keys(Qa(p)),
							[Ci]: p || {},
							[Di]: _ || {},
							[Mi]: g || {}
						}, h ? { [Li]: h } : {}, d ? { [Ki]: d } : {}));
					}
				}
			})(t, this.Ur, r, s, n, i), e || (this.rs = !1), this.fs(e);
		}
	}
	override(t, e) {
		void 0 === e && (e = !1), Wa.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
			flags: t,
			suppressWarning: e
		});
	}
	overrideFeatureFlags(t) {
		if (!this._instance.__loaded || !this.Ur) return Wa.uninitializedWarning("posthog.featureFlags.overrideFeatureFlags");
		if (!1 === t) return this.Ur.unregister(Ni), this.Ur.unregister(Ui), this.fs(), Ya.info("All overrides cleared");
		if (j(t)) {
			var e = Ja(t);
			return this.Ur.register({ [Ni]: e }), this.fs(), Ya.info("Flag overrides set", { flags: t });
		}
		if (t && "object" == typeof t && ("flags" in t || "payloads" in t)) {
			var i, r = t;
			if (this.Qn = Boolean(null !== (i = r.suppressWarning) && void 0 !== i && i), "flags" in r) {
				if (!1 === r.flags) this.Ur.unregister(Ni), Ya.info("Flag overrides cleared");
				else if (r.flags) {
					if (j(r.flags)) {
						var s = Ja(r.flags);
						this.Ur.register({ [Ni]: s });
					} else this.Ur.register({ [Ni]: r.flags });
					Ya.info("Flag overrides set", { flags: r.flags });
				}
			}
			"payloads" in r && (!1 === r.payloads ? (this.Ur.unregister(Ui), Ya.info("Payload overrides cleared")) : r.payloads && (this.Ur.register({ [Ui]: r.payloads }), Ya.info("Payload overrides set", { payloads: r.payloads }))), this.fs();
			return;
		}
		if (t && "object" == typeof t) return this.Ur.register({ [Ni]: t }), this.fs(), Ya.info("Flag overrides set", { flags: t });
		Wa.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: t });
	}
	onFeatureFlags(t) {
		if (this.addFeatureFlagsHandler(t), this.Jn) {
			var { flags: e, flagVariants: i } = this.ps();
			t(e, i);
		}
		return () => this.removeFeatureFlagsHandler(t);
	}
	updateEarlyAccessFeatureEnrollment(t, e, i) {
		var r, s = (this.ns(Fi) || []).find(((e) => e.flagKey === t)), n = { ["$feature_enrollment/" + t]: e }, o = {
			$feature_flag: t,
			$feature_enrollment: e,
			$set: n
		};
		s && (o.$early_access_feature_name = s.name), i && (o.$feature_enrollment_stage = i), this._instance.capture("$feature_enrollment_update", o), this.setPersonPropertiesForFlags(n, !1);
		var a = f({}, this.getFlagVariants(), { [t]: e });
		null == (r = this.Ur) || r.register({
			[Ai]: Object.keys(Qa(a)),
			[Ci]: a
		}), this.fs();
	}
	getEarlyAccessFeatures(t, e, i) {
		void 0 === e && (e = !1);
		var r = this.ns(Fi), s = i ? "&" + i.map(((t) => "stage=" + t)).join("&") : "";
		if (r && !e) return t(r);
		this._instance._send_request({
			url: this._instance.requestRouter.endpointFor("api", "/api/early_access_features/?token=" + this.Se.token + s),
			method: "GET",
			callback: (e) => {
				var i, r;
				if (e.json) {
					var s = e.json.earlyAccessFeatures;
					return null == (i = this.Ur) || i.unregister(Fi), null == (r = this.Ur) || r.register({ [Fi]: s }), t(s);
				}
			}
		});
	}
	ps() {
		var t = this.getFlags(), e = this.getFlagVariants();
		return {
			flags: t.filter(((t) => e[t])),
			flagVariants: Object.keys(e).filter(((t) => e[t])).reduce(((t, i) => (t[i] = e[i], t)), {})
		};
	}
	fs(t) {
		var { flags: e, flagVariants: i } = this.ps();
		this.featureFlagEventHandlers.forEach(((r) => r(e, i, { errorsLoading: t })));
	}
	setPersonPropertiesForFlags(t, e) {
		void 0 === e && (e = !0);
		var i = this.ns(ji) || {}, r = (null == t ? void 0 : t.$set) || (null != t && t.$set_once ? {} : t), s = null == t ? void 0 : t.$set_once, n = {};
		if (s) for (var o in s) ({}).hasOwnProperty.call(s, o) && (o in i || (n[o] = s[o]));
		this._instance.register({ [ji]: f({}, i, n, r) }), e && this._instance.reloadFeatureFlags();
	}
	unsetPersonPropertiesForFlags(t, e) {
		void 0 === e && (e = !0);
		var i = f({}, this.ns(ji) || {});
		t.forEach(((t) => {
			delete i[t];
		})), this._instance.register({ [ji]: i }), e && this._instance.reloadFeatureFlags();
	}
	resetPersonPropertiesForFlags(t) {
		void 0 === t && (t = !0), this._instance.unregister(ji), t && this._instance.reloadFeatureFlags();
	}
	setGroupPropertiesForFlags(t, e) {
		void 0 === e && (e = !0);
		var i = this.ns(Bi) || {};
		0 !== Object.keys(i).length && Object.keys(i).forEach(((e) => {
			i[e] = f({}, i[e], t[e]), delete t[e];
		})), this._instance.register({ [Bi]: f({}, i, t) }), e && this._instance.reloadFeatureFlags();
	}
	resetGroupPropertiesForFlags(t) {
		if (t) {
			var e = this.ns(Bi) || {};
			this._instance.register({ [Bi]: f({}, e, { [t]: {} }) });
		} else this._instance.unregister(Bi);
	}
	reset() {
		this.Jn = !1, this.Yn = !1, this.Kn = !1, this.Xn = !1, this.es = !1, this.$anon_distinct_id = void 0, this.vs(), this.Qn = !1;
	}
} };
var ol = { sessionRecording: class {
	get Se() {
		return this._instance.config;
	}
	get Ur() {
		return this._instance.persistence;
	}
	get started() {
		var t;
		return !(null == (t = this.gs) || !t.isStarted);
	}
	get status() {
		var t, e;
		return this.ys === ka || this.ys === Ra ? this.ys : null !== (t = null == (e = this.gs) ? void 0 : e.status) && void 0 !== t ? t : this.ys;
	}
	constructor(t) {
		if (this._forceAllowLocalhostNetworkCapture = !1, this.ys = Ta, this.bs = void 0, this._instance = t, !this._instance.sessionManager) throw Ia.error("started without valid sessionManager"), /* @__PURE__ */ new Error(Pa + " started without valid sessionManager. This is a bug.");
		if (this.Se.cookieless_mode === hr) throw new Error(Pa + " cannot be used with cookieless_mode=\"always\"");
	}
	initialize() {
		this.startIfEnabledOrStop();
	}
	get _s() {
		var e, i = !(null == (e = this._instance.get_property(Si)) || !e.enabled), r = !this.Se.disable_session_recording, s = this.Se.disable_session_recording || this._instance.consent.isOptedOut();
		return t && i && r && !s;
	}
	startIfEnabledOrStop(t) {
		var e;
		if (!this._s || null == (e = this.gs) || !e.isStarted) {
			var i = !q(Object.assign) && !q(Array.from);
			this._s && i ? (this.ws(t), Ia.info("starting")) : (this.ys = Ta, this.stopRecording());
		}
	}
	ws(t) {
		var e, i, r;
		this._s && (this.ys !== ka && this.ys !== Ra && (this.ys = $a), null != h && null != (e = h.__PosthogExtensions__) && null != (e = e.rrweb) && e.record && null != (i = h.__PosthogExtensions__) && i.initSessionRecording ? this.xs(t) : null == (r = h.__PosthogExtensions__) || null == r.loadExternalDependency || r.loadExternalDependency(this._instance, this.ks, ((e) => {
			if (e) return Ia.error("could not load recorder", e);
			this.xs(t);
		})));
	}
	stopRecording() {
		var t, e;
		null == (t = this.bs) || t.call(this), this.bs = void 0, null == (e = this.gs) || e.stop();
	}
	Ss() {
		var t, e;
		null == (t = this.bs) || t.call(this), this.bs = void 0, null == (e = this.gs) || e.discard();
	}
	Cs() {
		var t, e;
		null == (t = this.Ur) || t.unregister(Oi), null == (e = this.Ur) || e.unregister(Ti);
	}
	Is(t, e) {
		if (Y(t)) return null;
		var i, r = K(t) ? t : parseFloat(t);
		return "number" != typeof (i = r) || !Number.isFinite(i) || 0 > i || i > 1 ? (Ia.warn(e + " must be between 0 and 1. Ignoring invalid value:", t), null) : r;
	}
	Ts(t) {
		if (this.Ur) {
			var e, i, r = this.Ur, s = () => {
				var e, i = !1 === t.sessionRecording ? void 0 : t.sessionRecording, s = this.Is(null == (e = this.Se.session_recording) ? void 0 : e.sampleRate, "session_recording.sampleRate"), n = this.Is(null == i ? void 0 : i.sampleRate, "remote config sampleRate"), o = null != s ? s : n;
				Y(o) && this.Cs();
				var a = null == i ? void 0 : i.minimumDurationMilliseconds;
				r.register({ [Si]: f({
					cache_timestamp: Date.now(),
					enabled: !!i
				}, i, {
					networkPayloadCapture: f({ capturePerformance: t.capturePerformance }, null == i ? void 0 : i.networkPayloadCapture),
					canvasRecording: {
						enabled: null == i ? void 0 : i.recordCanvas,
						fps: null == i ? void 0 : i.canvasFps,
						quality: null == i ? void 0 : i.canvasQuality
					},
					sampleRate: o,
					minimumDurationMilliseconds: q(a) ? null : a,
					endpoint: null == i ? void 0 : i.endpoint,
					triggerMatchType: null == i ? void 0 : i.triggerMatchType,
					masking: null == i ? void 0 : i.masking,
					urlTriggers: null == i ? void 0 : i.urlTriggers,
					version: null == i ? void 0 : i.version,
					triggerGroups: null == i ? void 0 : i.triggerGroups
				}) });
			};
			s(), null == (e = this.bs) || e.call(this), this.bs = null == (i = this._instance.sessionManager) ? void 0 : i.onSessionId(s);
		}
	}
	onRemoteConfig(t) {
		"sessionRecording" in t ? !1 === t.sessionRecording ? (this.Ts(t), this.Ss()) : (this.Ts(t), this.startIfEnabledOrStop()) : (this.ys === ka && (this.ys = Ra, Ia.warn("config refresh failed, recording will not start until page reload")), this.startIfEnabledOrStop());
	}
	log(t, e) {
		var i;
		void 0 === e && (e = "log"), null != (i = this.gs) && i.log ? this.gs.log(t, e) : Ia.warn("log called before recorder was ready");
	}
	get ks() {
		var t, e, i = null == (t = this._instance) || null == (t = t.persistence) ? void 0 : t.get_property(Si);
		return (null == i || null == (e = i.scriptConfig) ? void 0 : e.script) || "lazy-recorder";
	}
	Es() {
		var t, e, i = this._instance.get_property(Si);
		if (!i) return !1;
		try {
			e = "object" == typeof i ? i : JSON.parse(i);
		} catch (t) {
			return Ia.warn("persisted remote config for session recording is invalid and will be ignored", t), !1;
		}
		var r = null !== (t = e.cache_timestamp) && void 0 !== t ? t : Date.now();
		return 36e5 >= Date.now() - r;
	}
	xs(t) {
		var e, i;
		if (null == (e = h.__PosthogExtensions__) || !e.initSessionRecording) return Ia.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [ar]: !0 });
		if (this.gs || (this.gs = null == (i = h.__PosthogExtensions__) ? void 0 : i.initSessionRecording(this._instance), this.gs._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.Es()) {
			if (this.ys === Ra || this.ys === ka) return;
			this.ys = ka, Ia.info("persisted remote config is stale, requesting fresh config before starting"), new Fn(this._instance).load();
			return;
		}
		this.ys = $a, this.gs.start(t);
	}
	onRRwebEmit(t) {
		var e;
		null == (e = this.gs) || null == e.onRRwebEmit || e.onRRwebEmit(t);
	}
	overrideLinkedFlag() {
		var t, e;
		this.gs || null == (e = this.Ur) || e.register({ [ki]: !0 }), null == (t = this.gs) || t.overrideLinkedFlag();
	}
	overrideSampling() {
		var t, e;
		this.gs || null == (e = this.Ur) || e.register({ [$i]: !0 }), null == (t = this.gs) || t.overrideSampling();
	}
	overrideTrigger(t) {
		var e, i;
		this.gs || null == (i = this.Ur) || i.register({ ["url" === t ? Ri : Pi]: !0 }), null == (e = this.gs) || e.overrideTrigger(t);
	}
	get sdkDebugProperties() {
		var t;
		return (null == (t = this.gs) ? void 0 : t.sdkDebugProperties) || { $recording_status: this.status };
	}
	tryAddCustomEvent(t, e) {
		var i;
		return !(null == (i = this.gs) || !i.tryAddCustomEvent(t, e));
	}
} };
var al = {
	autocapture: class {
		constructor(t) {
			this.Ms = !1, this.Ps = null, this.Rs = !1, this.instance = t, this.rageclicks = new fa(t.config.rageclick), this.Os = null;
		}
		initialize() {
			this.startIfEnabled();
		}
		get Se() {
			var t, e, i = z(this.instance.config.autocapture) ? this.instance.config.autocapture : {};
			return i.url_allowlist = null == (t = i.url_allowlist) ? void 0 : t.map(((t) => new RegExp(t))), i.url_ignorelist = null == (e = i.url_ignorelist) ? void 0 : e.map(((t) => new RegExp(t))), i;
		}
		Ls() {
			if (this.isBrowserSupported()) {
				if (t && r) {
					var e = (e) => {
						e = e || (null == t ? void 0 : t.event);
						try {
							this.Fs(e);
						} catch (t) {
							ga.error("Failed to capture event", t);
						}
					};
					if (Pr(r, "submit", e, { capture: !0 }), Pr(r, "change", e, { capture: !0 }), Pr(r, "click", e, { capture: !0 }), this.Se.capture_copied_text) {
						var i = (e) => {
							e = e || (null == t ? void 0 : t.event);
							try {
								this.Fs(e, _a);
							} catch (t) {
								ga.error("Failed to capture copy/cut event", t);
							}
						};
						Pr(r, "copy", i, { capture: !0 }), Pr(r, "cut", i, { capture: !0 });
					}
				}
			} else ga.info("Disabling Automatic Event Collection because this browser is not supported");
		}
		startIfEnabled() {
			this.isEnabled && !this.Ms && (this.Ls(), this.Ms = !0);
		}
		onRemoteConfig(t) {
			t.elementsChainAsString && (this.Rs = t.elementsChainAsString), this.instance.persistence && this.instance.persistence.register({ [fi]: !!t.autocapture_opt_out }), this.Ps = !!t.autocapture_opt_out, this.startIfEnabled();
		}
		setElementSelectors(t) {
			this.Os = t;
		}
		getElementSelectors(t) {
			var e, i = [];
			return null == (e = this.Os) || e.forEach(((e) => {
				(null == r ? void 0 : r.querySelectorAll(e))?.forEach(((r) => {
					t === r && i.push(e);
				}));
			})), i;
		}
		get isEnabled() {
			var t, e, i = null == (t = this.instance.persistence) ? void 0 : t.props[fi];
			if (W(this.Ps) && !Q(i) && !this.instance.mr()) return !1;
			var r = null !== (e = this.Ps) && void 0 !== e ? e : !!i;
			return !!this.instance.config.autocapture && !r;
		}
		Fs(e, i) {
			if (void 0 === i && (i = "$autocapture"), this.isEnabled) {
				var r, s = ls(e);
				es(s) && (s = s.parentNode || null), "$autocapture" === i && "click" === e.type && e instanceof MouseEvent && this.instance.config.rageclick && null != (r = this.rageclicks) && r.isRageClick(e.clientX, e.clientY, e.timeStamp || (/* @__PURE__ */ new Date()).getTime()) && ms(s, this.instance.config.rageclick) && this.Fs(e, "$rageclick");
				var n = i === _a;
				if (s && function(e, i, r, s, n) {
					var o, a, l, u, h, d;
					if (void 0 === r && (r = void 0), !t || ys(e)) return !1;
					if (null != (o = r) && o.url_allowlist && !ss(r.url_allowlist)) return !1;
					if (null != (a = r) && a.url_ignorelist && ss(r.url_ignorelist)) return !1;
					if (null != (l = r) && l.dom_event_allowlist) {
						var v = r.dom_event_allowlist;
						if (v && !v.some(((t) => i.type === t))) return !1;
					}
					var { parentIsUsefulElement: c, targetElementList: p } = bs(e, s);
					if (!function(t, e) {
						var i = null == e ? void 0 : e.element_allowlist;
						if (q(i)) return !0;
						var r, s = function(t) {
							if (i.some(((e) => t.tagName.toLowerCase() === e))) return { v: !0 };
						};
						for (var n of t) if (r = s(n)) return r.v;
						return !1;
					}(p, r)) return !1;
					if (!hs(p, null == (u = r) ? void 0 : u.css_selector_allowlist)) return !1;
					if (hs(p, null !== (h = null == (d = r) ? void 0 : d.css_selector_ignorelist) && void 0 !== h ? h : vs)) return !1;
					var f = t.getComputedStyle(e);
					if (f && "pointer" === f.getPropertyValue("cursor") && "click" === i.type) return !0;
					var _ = e.tagName.toLowerCase();
					switch (_) {
						case "html": return !1;
						case "form": return (n || ["submit"]).indexOf(i.type) >= 0;
						case "input":
						case "select":
						case "textarea": return (n || ["change", "click"]).indexOf(i.type) >= 0;
						default: return c ? (n || ["click"]).indexOf(i.type) >= 0 : (n || ["click"]).indexOf(i.type) >= 0 && (us.indexOf(_) > -1 || "true" === e.getAttribute("contenteditable"));
					}
				}(s, e, this.Se, n, n ? ["copy", "cut"] : void 0)) {
					var { props: o, explicitNoCapture: a } = ba(s, {
						e,
						maskAllElementAttributes: this.instance.config.mask_all_element_attributes,
						maskAllText: this.instance.config.mask_all_text,
						elementAttributeIgnoreList: this.Se.element_attribute_ignorelist,
						elementsChainAsString: this.Rs,
						disableCaptureUrlHashes: this.instance.config.disable_capture_url_hashes
					});
					if (a) return !1;
					var l = this.getElementSelectors(s);
					if (l && l.length > 0 && (o.$element_selectors = l), i === _a) {
						var u, h = os(null == t || null == (u = t.getSelection()) ? void 0 : u.toString()), d = e.type || "clipboard";
						if (!h) return !1;
						o.$selected_content = h, o.$copy_type = d;
					}
					return this.instance.capture(i, o), !0;
				}
			}
		}
		isBrowserSupported() {
			return B(null == r ? void 0 : r.querySelectorAll);
		}
	},
	historyAutocapture: class {
		constructor(e) {
			var i;
			this._instance = e, this.As = (null == t || null == (i = t.location) ? void 0 : i.pathname) || "";
		}
		initialize() {
			this.startIfEnabled();
		}
		get isEnabled() {
			return "history_change" === this._instance.config.capture_pageview;
		}
		startIfEnabled() {
			this.isEnabled && (ai.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
		}
		stop() {
			this.$s && this.$s(), this.$s = void 0, ai.info("History API monitoring stopped");
		}
		monitorHistoryChanges() {
			t && t.history && (this.Ds("pushState"), this.Ds("replaceState"), this.Ns());
		}
		Ds(e) {
			var i;
			if (t && (null == (i = t.history[e]) || !i.__posthog_wrapped__)) {
				var r = this;
				(function(t, e, i) {
					try {
						if (!(e in t)) return () => {};
						var r = t[e], s = i(r);
						return B(s) && (s.prototype = s.prototype || {}, Object.defineProperties(s, { __posthog_wrapped__: {
							enumerable: !1,
							value: !0
						} })), t[e] = s, () => {
							t[e] === s && (t[e] = r);
						};
					} catch (t) {
						return () => {};
					}
				})(t.history, e, ((t) => function(i, s, n) {
					t.call(this, i, s, n), r.qs(e);
				}));
			}
		}
		qs(e) {
			try {
				var i, r = null == t || null == (i = t.location) ? void 0 : i.pathname;
				if (!r) return;
				r !== this.As && this.isEnabled && this._instance.capture(_r, { navigation_type: e }), this.As = r;
			} catch (t) {
				ai.error("Error capturing " + e + " pageview", t);
			}
		}
		Ns() {
			if (!this.$s) {
				var e = () => {
					this.qs("popstate");
				};
				Pr(t, "popstate", e), this.$s = () => {
					t && t.removeEventListener("popstate", e);
				};
			}
		}
	},
	heatmaps: class {
		get Se() {
			return this.instance.config;
		}
		constructor(t) {
			var e;
			this.js = !1, this.Ms = !1, this.Bs = null, this.instance = t, this.js = !(null == (e = this.instance.persistence) || !e.props[_i]), this.rageclicks = new fa(t.config.rageclick);
		}
		initialize() {
			this.startIfEnabled();
		}
		get flushIntervalMilliseconds() {
			var t = 5e3;
			return z(this.Se.capture_heatmaps) && this.Se.capture_heatmaps.flush_interval_milliseconds && (t = this.Se.capture_heatmaps.flush_interval_milliseconds), t;
		}
		get isEnabled() {
			return Y(this.Se.capture_heatmaps) ? Y(this.Se.enable_heatmaps) ? this.js : this.Se.enable_heatmaps : !1 !== this.Se.capture_heatmaps;
		}
		startIfEnabled() {
			if (this.isEnabled) {
				if (this.Ms) return;
				Oa.info("starting..."), this.Hs(), this.ke();
			} else {
				var t;
				clearInterval(null !== (t = this.Bs) && void 0 !== t ? t : void 0), this.Us(), this.getAndClearBuffer();
			}
		}
		onRemoteConfig(t) {
			if ("heatmaps" in t) {
				var e = !!t.heatmaps;
				this.instance.persistence && this.instance.persistence.register({ [_i]: e }), this.js = e, this.startIfEnabled();
			}
		}
		getAndClearBuffer() {
			var t = this.R;
			return this.R = void 0, t;
		}
		zs(t) {
			this.fe(t.originalEvent, "deadclick");
		}
		ke() {
			this.Bs && clearInterval(this.Bs), this.Bs = "visible" === (null == r ? void 0 : r.visibilityState) ? setInterval(this.Or.bind(this), this.flushIntervalMilliseconds) : null;
		}
		Hs() {
			t && r && (this.Vs = this.Or.bind(this), Pr(t, fr, this.Vs), this.Ws = (e) => this.fe(e || (null == t ? void 0 : t.event)), Pr(r, "click", this.Ws, { capture: !0 }), this.Gs = (e) => this.Zs(e || (null == t ? void 0 : t.event)), Pr(r, "mousemove", this.Gs, { capture: !0 }), this.Qs = new Ls(this.instance, Ms, this.zs.bind(this)), this.Qs.startIfEnabledOrStop(), this.Js = this.ke.bind(this), Pr(r, pr, this.Js), this.Ms = !0);
		}
		Us() {
			var e;
			t && r && (this.Vs && t.removeEventListener(fr, this.Vs), this.Ws && r.removeEventListener("click", this.Ws, { capture: !0 }), this.Gs && r.removeEventListener("mousemove", this.Gs, { capture: !0 }), this.Js && r.removeEventListener(pr, this.Js), clearTimeout(this.Ys), null == (e = this.Qs) || e.stop(), this.Ms = !1);
		}
		Ks(e, i) {
			var r = this.instance.scrollManager.scrollY(), s = this.instance.scrollManager.scrollX(), n = this.instance.scrollManager.scrollElement(), o = function(e, i, r) {
				for (var s = e; s && Zr(s) && !ts(s, "body");) {
					if (s === r) return !1;
					if (F(i, null == t ? void 0 : t.getComputedStyle(s).position)) return !0;
					s = ds(s);
				}
				return !1;
			}(ls(e), ["fixed", "sticky"], n);
			return {
				x: e.clientX + (o ? 0 : s),
				y: e.clientY + (o ? 0 : r),
				target_fixed: o,
				type: i
			};
		}
		fe(t, e) {
			var i;
			if (void 0 === e && (e = "click"), !Xr(t.target) && Ca(t)) {
				var r = this.Ks(t, e);
				null != (i = this.rageclicks) && i.isRageClick(t.clientX, t.clientY, (/* @__PURE__ */ new Date()).getTime()) && ms(ls(t), this.instance.config.rageclick) && this.Xs(f({}, r, { type: "rageclick" })), this.Xs(r);
			}
		}
		Zs(t) {
			!Xr(t.target) && Ca(t) && (clearTimeout(this.Ys), this.Ys = setTimeout((() => {
				this.Xs(this.Ks(t, "mousemove"));
			}), 500));
		}
		Xs(e) {
			if (t) {
				var i = this.Se.disable_capture_url_hashes ? fe(t.location.href) : t.location.href, r = this.Se.custom_personal_data_properties, n = Ks(i, this.Se.mask_personal_data_properties ? [...Xs, ...r || []] : [], tn);
				this.R = this.R || {}, this.R[n] || (this.R[n] = []), this.R[n].push(e);
			}
		}
		Or() {
			this.R && !H(this.R) && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
		}
	},
	deadClicksAutocapture: Ls,
	webVitalsAutocapture: class {
		constructor(t) {
			var e;
			this.js = !1, this.Ms = !1, this.R = {
				url: void 0,
				metrics: [],
				firstMetricTimestamp: void 0
			}, this.eo = () => {
				clearTimeout(this.ro), 0 !== this.R.metrics.length && (this._instance.capture("$web_vitals", this.R.metrics.reduce(((t, e) => f({}, t, {
					["$web_vitals_" + e.name + "_event"]: f({}, e),
					["$web_vitals_" + e.name + "_value"]: e.value
				})), {})), this.R = {
					url: void 0,
					metrics: [],
					firstMetricTimestamp: void 0
				});
			}, this.io = (t) => {
				var e;
				this.R = this.R || {
					url: void 0,
					metrics: [],
					firstMetricTimestamp: void 0
				};
				var i = this.no();
				if (!q(i)) if (Y(null == t ? void 0 : t.name) || Y(null == t ? void 0 : t.value)) xa.error("Invalid metric received", t);
				else if (!this.so || this.so > t.value) {
					this.R.url !== i && (this.eo(), this.ro = setTimeout(this.eo, this.flushToCaptureTimeoutMs)), q(this.R.url) && (this.R.url = i), this.R.firstMetricTimestamp = q(this.R.firstMetricTimestamp) ? Date.now() : this.R.firstMetricTimestamp, t.attribution && t.attribution.interactionTargetElement && (t.attribution.interactionTargetElement = void 0);
					var r = null == (e = this._instance.sessionManager) ? void 0 : e.checkAndGetSessionAndWindowId(!0), s = f({}, t, {
						$current_url: i,
						timestamp: Date.now()
					});
					q(r) || (s.$session_id = r.sessionId, s.$window_id = r.windowId), this.R.metrics.push(s), this.R.metrics.length === this.allowedMetrics.length && this.eo();
				} else xa.error("Ignoring metric with value >= " + this.so, t);
			}, this.oo = () => {
				if (!this.Ms) {
					var t, e, i, r, s = h.__PosthogExtensions__;
					q(s) || q(s.postHogWebVitalsCallbacks) || ({onLCP: t, onCLS: e, onFCP: i, onINP: r} = s.postHogWebVitalsCallbacks), t && e && i && r ? (this.allowedMetrics.indexOf("LCP") > -1 && t(this.io.bind(this)), this.allowedMetrics.indexOf("CLS") > -1 && e(this.io.bind(this)), this.allowedMetrics.indexOf("FCP") > -1 && i(this.io.bind(this)), this.allowedMetrics.indexOf("INP") > -1 && r(this.io.bind(this)), this.Ms = !0) : xa.error("web vitals callbacks not loaded - not starting");
				}
			}, this._instance = t, this.js = !(null == (e = this._instance.persistence) || !e.props[bi]), this.startIfEnabled();
		}
		get ao() {
			return this._instance.config.capture_performance;
		}
		get allowedMetrics() {
			var t, e, i = z(this.ao) ? null == (t = this.ao) ? void 0 : t.web_vitals_allowed_metrics : void 0;
			return Y(i) ? (null == (e = this._instance.persistence) ? void 0 : e.props[xi]) || [
				"CLS",
				"FCP",
				"INP",
				"LCP"
			] : i;
		}
		get flushToCaptureTimeoutMs() {
			return (z(this.ao) ? this.ao.web_vitals_delayed_flush_ms : void 0) || 5e3;
		}
		get useAttribution() {
			var t = z(this.ao) ? this.ao.web_vitals_attribution : void 0;
			return null != t && t;
		}
		get so() {
			var t = z(this.ao) && K(this.ao.__web_vitals_max_value) ? this.ao.__web_vitals_max_value : Sa;
			return t > 0 && 6e4 >= t ? Sa : t;
		}
		get isEnabled() {
			var t = null == s ? void 0 : s.protocol;
			if ("http:" !== t && "https:" !== t) return xa.info("Web Vitals are disabled on non-http/https protocols"), !1;
			var e = z(this.ao) ? this.ao.web_vitals : Q(this.ao) ? this.ao : void 0;
			return Q(e) ? e : this.js;
		}
		startIfEnabled() {
			this.isEnabled && !this.Ms && (xa.info("enabled, starting..."), this.Mt(this.oo));
		}
		onRemoteConfig(t) {
			if ("capturePerformance" in t) {
				var e = z(t.capturePerformance) && !!t.capturePerformance.web_vitals, i = z(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
				this._instance.persistence && (this._instance.persistence.register({ [bi]: e }), this._instance.persistence.register({ [xi]: i })), this.js = e, this.startIfEnabled();
			}
		}
		Mt(t) {
			var e, i;
			null != (e = h.__PosthogExtensions__) && e.postHogWebVitalsCallbacks ? t() : null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, this.useAttribution ? "web-vitals-with-attribution" : "web-vitals", ((e) => {
				e ? xa.error("failed to load script", e) : t();
			}));
		}
		no() {
			var e = t ? this._instance.config.disable_capture_url_hashes ? fe(t.location.href) : t.location.href : void 0;
			if (e) {
				var i = this._instance.config.custom_personal_data_properties;
				return Ks(e, this._instance.config.mask_personal_data_properties ? [...Xs, ...i || []] : [], tn);
			}
			xa.error("Could not determine current URL");
		}
	}
};
var ll = {
	exceptionObserver: class {
		constructor(e) {
			var i, r, s;
			this.oo = () => {
				var e;
				if (t && this.isEnabled && null != (e = h.__PosthogExtensions__) && e.errorWrappingFunctions) {
					var i = h.__PosthogExtensions__.errorWrappingFunctions.wrapOnError, r = h.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection, s = h.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
					try {
						!this.lo && this.Se.capture_unhandled_errors && (this.lo = i(this.captureException.bind(this))), !this.uo && this.Se.capture_unhandled_rejections && (this.uo = r(this.captureException.bind(this))), !this.ho && this.Se.capture_console_errors && (this.ho = s(this.captureException.bind(this)));
					} catch (t) {
						wa.error("failed to start", t), this.do();
					}
				}
			}, this._instance = e, this.co = !(null == (i = this._instance.persistence) || !i.props[gi]), this.vo = new lt({
				refillRate: null !== (r = this._instance.config.error_tracking.__exceptionRateLimiterRefillRate) && void 0 !== r ? r : 1,
				bucketSize: null !== (s = this._instance.config.error_tracking.__exceptionRateLimiterBucketSize) && void 0 !== s ? s : 10,
				refillInterval: 1e4,
				Ae: wa
			}), this.Se = this.fo(), this.startIfEnabledOrStop();
		}
		fo() {
			var t = this._instance.config.capture_exceptions, e = {
				capture_unhandled_errors: !1,
				capture_unhandled_rejections: !1,
				capture_console_errors: !1
			};
			return z(t) ? e = f({}, e, t) : (q(t) ? this.co : t) && (e = f({}, e, {
				capture_unhandled_errors: !0,
				capture_unhandled_rejections: !0
			})), e;
		}
		get isEnabled() {
			return this.Se.capture_console_errors || this.Se.capture_unhandled_errors || this.Se.capture_unhandled_rejections;
		}
		startIfEnabledOrStop() {
			this.isEnabled ? (wa.info("enabled"), this.do(), this.Mt(this.oo)) : this.do();
		}
		Mt(t) {
			var e, i;
			null != (e = h.__PosthogExtensions__) && e.errorWrappingFunctions ? t() : null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "exception-autocapture", ((e) => {
				if (e) return wa.error("failed to load script", e);
				t();
			}));
		}
		do() {
			var t, e, i;
			null == (t = this.lo) || t.call(this), this.lo = void 0, null == (e = this.uo) || e.call(this), this.uo = void 0, null == (i = this.ho) || i.call(this), this.ho = void 0;
		}
		onRemoteConfig(t) {
			"autocaptureExceptions" in t && (this.co = !!t.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({ [gi]: this.co }), this.Se = this.fo(), this.startIfEnabledOrStop());
		}
		onConfigChange() {
			this.Se = this.fo();
		}
		captureException(t) {
			var e, i, r, s = null !== (e = null == t || null == (i = t.$exception_list) || null == (i = i[0]) ? void 0 : i.type) && void 0 !== e ? e : "Exception";
			this.vo.consumeRateLimit(s) ? wa.info("Skipping exception capture because of client rate limiting.", { exception: s }) : null == (r = this._instance.exceptions) || r.sendExceptionEvent(t);
		}
	},
	exceptions: class {
		constructor(t) {
			var e, i;
			this.po = [], this.mo = new Ie([
				new ze(),
				new Xe(),
				new qe(),
				new He(),
				new Je(),
				new Ke(),
				new Ge(),
				new Qe()
			], function(t) {
				for (var e = arguments.length, i = new Array(e > 1 ? e - 1 : 0), r = 1; e > r; r++) i[r - 1] = arguments[r];
				return function(e, r) {
					void 0 === r && (r = 0);
					for (var s = [], n = e.split("\n"), o = r; n.length > o; o++) {
						var a = n[o];
						if (1024 >= a.length) {
							var l = Be.test(a) ? a.replace(Be, "$1") : a;
							if (!l.match(/\S*Error: /)) {
								for (var u of i) {
									var h = u(l, t);
									if (h) {
										s.push(h);
										break;
									}
								}
								if (s.length >= 50) break;
							}
						}
					}
					return function(t) {
						if (!t.length) return [];
						var e = Array.from(t);
						return e.reverse(), e.slice(0, 50).map(((t) => {
							return f({}, t, {
								filename: t.filename || (i = e, i[i.length - 1] || {}).filename,
								function: t.function || Oe
							});
							var i;
						}));
					}(s);
				};
			}("web:javascript", Le, je)), this._instance = t, this.po = null !== (e = null == (i = this._instance.persistence) ? void 0 : i.get_property(mi)) && void 0 !== e ? e : [], this.yo = ri(this.bo()), this._o = new si(this.yo);
		}
		onConfigChange() {
			this.yo = ri(this.bo()), this._o.setConfig(this.yo);
		}
		onRemoteConfig(t) {
			var e, i, r;
			if ("errorTracking" in t) {
				var s = null !== (e = null == (i = t.errorTracking) ? void 0 : i.suppressionRules) && void 0 !== e ? e : [], n = null == (r = t.errorTracking) ? void 0 : r.captureExtensionExceptions;
				this.po = s, this._instance.persistence && this._instance.persistence.register({
					[mi]: this.po,
					[yi]: n
				});
			}
		}
		get wo() {
			var t, e = !!this._instance.get_property(yi), i = this._instance.config.error_tracking.captureExtensionExceptions;
			return null !== (t = null != i ? i : e) && void 0 !== t && t;
		}
		buildProperties(t, e) {
			return this.mo.buildFromUnknown(t, {
				syntheticException: null == e ? void 0 : e.syntheticException,
				mechanism: { handled: null == e ? void 0 : e.handled }
			});
		}
		addExceptionStep(t, e) {
			if (this.yo.enabled) try {
				if (!V(t) || 0 === t.trim().length) return void Xa.warn("Ignoring exception step because message must be a non-empty string");
				var { sanitizedProperties: r, droppedKeys: s } = function(t) {
					if (!t) return {
						sanitizedProperties: {},
						droppedKeys: []
					};
					var e = [];
					return {
						sanitizedProperties: Object.keys(t).reduce(((i, r) => ei.has(r) ? (e.push(r), i) : (i[r] = t[r], i)), {}),
						droppedKeys: e
					};
				}(this.xo(e));
				s.length > 0 && Xa.warn("Ignoring reserved exception step fields", { droppedKeys: s }), this._o.add(f({
					[Ze]: t,
					[ti]: (/* @__PURE__ */ new Date()).toISOString()
				}, r));
			} catch (t) {
				Xa.error("Failed to add exception step. Ignoring breadcrumb.", t);
			}
		}
		sendExceptionEvent(t) {
			try {
				var e = t.$exception_list;
				if (this.ko(e)) {
					if (this.So(e)) return this.Co("Exception dropped: matched a suppression rule"), void Xa.info("Skipping exception capture because a suppression rule matched");
					if (!this.wo && this.Io(e)) return this.Co("Exception dropped: thrown by a browser extension"), void Xa.info("Skipping exception capture because it was thrown by an extension");
					if (!this._instance.config.error_tracking.__capturePostHogExceptions && this.To(e)) return this.Co("Exception dropped: thrown by the PostHog SDK"), void Xa.info("Skipping exception capture because it was thrown by the PostHog SDK");
				}
				var i = this.yo.enabled && Y(t.$exception_steps) ? this.Eo(t) : t;
				try {
					var r = this._instance.capture("$exception", i, {
						_noTruncate: !0,
						_batchKey: "exceptionEvent",
						Gi: !0
					});
					return r && this._o.clear(), r;
				} catch (t) {
					Xa.error("Failed to capture exception event. Dropping this exception.", t), this._o.clear();
					return;
				}
			} catch (t) {
				Xa.error("Failed to process exception event. Ignoring this exception.", t);
				return;
			}
		}
		Eo(t) {
			try {
				var e = this._o.getAttachable();
				return 0 === e.length ? t : f({}, t, { $exception_steps: e });
			} catch (e) {
				return Xa.error("Failed to read buffered exception steps. Capturing exception without steps.", e), t;
			}
		}
		Co(t) {
			this.yo.enabled && this._o.add({
				[Ze]: t,
				[ti]: (/* @__PURE__ */ new Date()).toISOString()
			});
		}
		xo(t) {
			return z(t) ? f({}, t) : {};
		}
		bo() {
			var t, e;
			return null !== (t = null == (e = this._instance.config.error_tracking) ? void 0 : e.exception_steps) && void 0 !== t ? t : {};
		}
		So(t) {
			if (0 === t.length) return !1;
			var e = t.reduce(((t, e) => {
				var { type: i, value: r } = e;
				return V(i) && i.length > 0 && t.$exception_types.push(i), V(r) && r.length > 0 && t.$exception_values.push(r), t;
			}), {
				$exception_types: [],
				$exception_values: []
			});
			return this.po.some(((t) => {
				var i = t.values.map(((t) => {
					var i, r = jo[t.operator], s = j(t.value) ? t.value : [t.value], n = null !== (i = e[t.key]) && void 0 !== i ? i : [];
					return s.length > 0 && r(s, n);
				}));
				return "OR" === t.type ? i.some(Boolean) : i.every(Boolean);
			}));
		}
		Io(t) {
			return t.flatMap(((t) => {
				var e, i;
				return null !== (e = null == (i = t.stacktrace) ? void 0 : i.frames) && void 0 !== e ? e : [];
			})).some(((t) => t.filename && t.filename.startsWith("chrome-extension://")));
		}
		To(t) {
			if (t.length > 0) {
				var e, i, r, s, n = null !== (e = null == (i = t[0].stacktrace) ? void 0 : i.frames) && void 0 !== e ? e : [], o = n[n.length - 1];
				return null !== (r = null == o || null == (s = o.filename) ? void 0 : s.includes("posthog.com/static")) && void 0 !== r && r;
			}
			return !1;
		}
		ko(t) {
			return !Y(t) && j(t);
		}
	}
};
var ul = f({ productTours: class {
	get Ur() {
		return this._instance.persistence;
	}
	constructor(t) {
		this.Mo = null, this.Po = null, this._instance = t;
	}
	initialize() {
		this.loadIfEnabled();
	}
	onRemoteConfig(t) {
		if ("productTours" in t) {
			var e, i;
			if (this.Ur && this.Ur.register({ [Ei]: !!t.productTours }), !Fa(this._instance)) return !this.Mo && Y(null == (e = this.Ur) ? void 0 : e.props[Vi]) || Aa.info("product tours disabled; stopping and clearing cached tours"), null == (i = this.Mo) || i.stop(), this.Mo = null, void this.clearCache();
			this.loadIfEnabled();
		}
	}
	loadIfEnabled() {
		!this.Mo && Fa(this._instance) && this.Mt((() => this.Ro()));
	}
	Mt(t) {
		var e, i;
		null != (e = h.__PosthogExtensions__) && e.generateProductTours ? t() : null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "product-tours", ((e) => {
			e ? Aa.error("Could not load product tours script", e) : t();
		}));
	}
	Ro() {
		var t;
		!this.Mo && null != (t = h.__PosthogExtensions__) && t.generateProductTours && (this.Mo = h.__PosthogExtensions__.generateProductTours(this._instance, !0));
	}
	getProductTours(t, e) {
		if (void 0 === e && (e = !1), !j(this.Po) || e) {
			var i = this.Ur;
			if (i) {
				var r = i.props[Vi];
				if (j(r) && !e) return this.Po = r, void t(r, { isLoaded: !0 });
			}
			this._instance._send_request({
				url: this._instance.requestRouter.endpointFor("api", "/api/product_tours/?token=" + this._instance.config.token),
				method: "GET",
				callback: (e) => {
					if (Fa(this._instance)) {
						var r = e.statusCode;
						if (200 !== r || !e.json) {
							var s = "Product Tours API could not be loaded, status: " + r;
							Aa.error(s), t([], {
								isLoaded: !1,
								error: s
							});
							return;
						}
						var n = j(e.json.product_tours) ? e.json.product_tours : [];
						this.Po = n, i && i.register({ [Vi]: n }), t(n, { isLoaded: !0 });
					} else t([], { isLoaded: !0 });
				}
			});
		} else t(this.Po, { isLoaded: !0 });
	}
	getActiveProductTours(t) {
		Y(this.Mo) ? t([], {
			isLoaded: !1,
			error: "Product tours not loaded"
		}) : this.Mo.getActiveProductTours(t);
	}
	showProductTour(t) {
		var e;
		null == (e = this.Mo) || e.showTourById(t);
	}
	previewTour(t) {
		this.Mo ? this.Mo.previewTour(t) : this.Mt((() => {
			var e;
			this.Ro(), null == (e = this.Mo) || e.previewTour(t);
		}));
	}
	dismissProductTour() {
		var t;
		null == (t = this.Mo) || t.dismissTour("user_clicked_skip");
	}
	nextStep() {
		var t;
		null == (t = this.Mo) || t.nextStep();
	}
	previousStep() {
		var t;
		null == (t = this.Mo) || t.previousStep();
	}
	clearCache() {
		var t;
		this.Po = null, null == (t = this.Ur) || t.unregister(Vi);
	}
	resetTour(t) {
		var e;
		null == (e = this.Mo) || e.resetTour(t);
	}
	resetAllTours() {
		var t;
		null == (t = this.Mo) || t.resetAllTours();
	}
	cancelPendingTour(t) {
		var e;
		null == (e = this.Mo) || e.cancelPendingTour(t);
	}
} }, nl);
var hl = { siteApps: class {
	constructor(t) {
		this.Oo = 0, this._instance = t, this.Lo = [], this.apps = {};
	}
	get isEnabled() {
		return !!this._instance.config.opt_in_site_apps;
	}
	Fo(t, e) {
		if (e) {
			var i = this.globalsForEvent(e);
			this.Lo.push(i), this.Lo.length > 1e3 && (this.Lo = this.Lo.slice(10));
		}
	}
	get siteAppLoaders() {
		var t;
		return null == (t = h._POSTHOG_REMOTE_CONFIG) || null == (t = t[this._instance.config.token]) ? void 0 : t.siteApps;
	}
	initialize() {
		if (this.isEnabled) {
			var t = this._instance._addCaptureHook(this.Fo.bind(this));
			this.Ao = () => {
				t(), this.Lo = [], this.Ao = void 0;
			};
		}
	}
	globalsForEvent(t) {
		var e, i, r, s, n, o, a;
		if (!t) throw new Error("Event payload is required");
		var l = {}, u = this._instance.get_property("$groups") || [], h = this._instance.get_property("$stored_group_properties") || {};
		for (var [d, v] of Object.entries(h)) l[d] = {
			id: u[d],
			type: d,
			properties: v
		};
		var { $set_once: c, $set: p } = t;
		return {
			event: f({}, _(t, Ma), {
				properties: f({}, t.properties, p ? { $set: f({}, null !== (e = null == (i = t.properties) ? void 0 : i.$set) && void 0 !== e ? e : {}, p) } : {}, c ? { $set_once: f({}, null !== (r = null == (s = t.properties) ? void 0 : s.$set_once) && void 0 !== r ? r : {}, c) } : {}),
				elements_chain: null !== (n = null == (o = t.properties) ? void 0 : o.$elements_chain) && void 0 !== n ? n : "",
				distinct_id: null == (a = t.properties) ? void 0 : a.distinct_id
			}),
			person: { properties: this._instance.get_property("$stored_person_properties") },
			groups: l
		};
	}
	$o(t) {
		var e, i = null == (e = t.tagName) ? void 0 : e.toLowerCase();
		return "style" === i && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(t) || (Da.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === i && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(t) || (Da.error("prepare_external_dependency_script returned null"), null) : t;
	}
	Do() {
		var t, e, i, s, n, o, a, l;
		if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
		var u = null == r ? void 0 : r.defaultView, h = null == u || null == (t = u.Node) ? void 0 : t.prototype;
		if (!u || !h) return () => {};
		if (this.Oo++, this.No) return this.qo();
		var d = [], v = this, c = /* @__PURE__ */ new WeakSet(), p = (t, e, i) => {
			if (null != t && t[e]) {
				var r = t[e];
				t[e] = i(r), d.push((() => {
					t[e] = r;
				}));
			}
		}, f = (t) => {
			if (c.has(t)) return t;
			var e = v.$o(t);
			return e && c.add(e), e;
		}, _ = (t) => t.map(((t) => "string" == typeof t ? t : f(t))).filter(((t) => !W(t)));
		return p(h, "appendChild", ((t) => function(e) {
			var i = f(e);
			return i ? t.call(this, i) : e;
		})), p(h, "insertBefore", ((t) => function(e, i) {
			var r = f(e);
			return r ? t.call(this, r, i) : e;
		})), p(h, "replaceChild", ((t) => function(e, i) {
			var r = f(e);
			return r ? t.call(this, r, i) : i;
		})), [
			null == (e = u.Element) ? void 0 : e.prototype,
			null == (i = u.Document) ? void 0 : i.prototype,
			null == (s = u.DocumentFragment) ? void 0 : s.prototype
		].forEach(((t) => {
			p(t, "append", ((t) => function() {
				for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
				return t.apply(this, _(i));
			})), p(t, "prepend", ((t) => function() {
				for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
				return t.apply(this, _(i));
			}));
		})), [
			null == (n = u.Element) ? void 0 : n.prototype,
			null == (o = u.CharacterData) ? void 0 : o.prototype,
			null == (a = u.DocumentType) ? void 0 : a.prototype
		].forEach(((t) => {
			p(t, "before", ((t) => function() {
				for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
				return t.apply(this, _(i));
			})), p(t, "after", ((t) => function() {
				for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
				return t.apply(this, _(i));
			})), p(t, "replaceWith", ((t) => function() {
				for (var e = arguments.length, i = new Array(e), r = 0; e > r; r++) i[r] = arguments[r];
				var s = _(i);
				return i.length && !s.length ? void 0 : t.apply(this, s);
			}));
		})), p(null == (l = u.Element) ? void 0 : l.prototype, "insertAdjacentElement", ((t) => function(e, i) {
			var r = f(i);
			return r ? t.call(this, e, r) : null;
		})), this.No = () => {
			d.forEach(((t) => t())), this.No = void 0;
		}, this.qo();
	}
	qo() {
		var t = !1;
		return () => {
			var e;
			t || (t = !0, this.Oo--, 0 === this.Oo && (null == (e = this.No) || e.call(this)));
		};
	}
	jo(t, e) {
		void 0 === e && (e = !0);
		var i = this.Do();
		try {
			var r = t(i);
			return e && i(), r;
		} catch (t) {
			throw i(), t;
		}
	}
	setupSiteApp(t) {
		var e = this.apps[t.id], i = () => {
			var i;
			!e.errored && this.Lo.length && (Da.info("Processing " + this.Lo.length + " events for site app with id " + t.id), this.Lo.forEach(((t) => this.jo((() => null == e.processEvent ? void 0 : e.processEvent(t))))), e.processedBuffer = !0), Object.values(this.apps).every(((t) => t.processedBuffer || t.errored)) && (null == (i = this.Ao) || i.call(this));
		}, r = !1, s = (s) => {
			e.errored = !s, e.loaded = !0, Da.info("Site app with id " + t.id + " " + (s ? "loaded" : "errored")), r && i();
		};
		try {
			var { processEvent: n } = this.jo(((e) => t.init({
				posthog: this._instance,
				callback(t) {
					e(), s(t);
				}
			})), !1);
			n && (e.processEvent = n), r = !0;
		} catch (e) {
			Da.error(La + t.id, e), s(!1);
		}
		if (r && e.loaded) try {
			i();
		} catch (i) {
			Da.error("Error while processing buffered events PostHog app with config id " + t.id, i), e.errored = !0;
		}
	}
	Bo() {
		var t = this.siteAppLoaders || [];
		for (var e of t) this.apps[e.id] = {
			id: e.id,
			loaded: !1,
			errored: !1,
			processedBuffer: !1
		};
		for (var i of t) this.setupSiteApp(i);
	}
	Ho(t) {
		var e = this;
		if (0 !== Object.keys(this.apps).length) {
			var i = this.globalsForEvent(t), r = function(r) {
				try {
					e.jo((() => null == r.processEvent ? void 0 : r.processEvent(i)));
				} catch (e) {
					Da.error("Error while processing event " + t.event + " for site app " + r.id, e);
				}
			};
			for (var s of Object.values(this.apps)) r(s);
		}
	}
	onRemoteConfig(t) {
		var e, i, r, s = this;
		if (null != (e = this.siteAppLoaders) && e.length) return this.isEnabled ? (this.Bo(), void this._instance.on("eventCaptured", ((t) => this.Ho(t)))) : void Da.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
		if (null == (i = this.Ao) || i.call(this), null != (r = t.siteApps) && r.length) if (this.isEnabled) {
			var n = function(t) {
				var e;
				h["__$$ph_site_app_" + t] = s._instance, null == (e = h.__PosthogExtensions__) || null == e.loadSiteApp || e.loadSiteApp(s._instance, a, ((e) => {
					if (e) return Da.error(La + t, e);
				}));
			};
			for (var { id: o, url: a } of t.siteApps) n(o);
		} else Da.error("PostHog site apps are disabled. Enable the \"opt_in_site_apps\" config to proceed.");
	}
} };
var dl = { tracingHeaders: class {
	constructor(t) {
		this.Uo = void 0, this.zo = void 0, this.Vo = void 0, this.oo = () => {
			var t, e, i = this.Wo();
			i ? (q(this.Uo) && (this.Uo = null == (t = h.__PosthogExtensions__) || null == (t = t.tracingHeadersPatchFns) ? void 0 : t._patchXHR(i, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), q(this.zo) && (this.zo = null == (e = h.__PosthogExtensions__) || null == (e = e.tracingHeadersPatchFns) ? void 0 : e._patchFetch(i, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this.do();
		}, this._instance = t;
	}
	initialize() {
		this.startIfEnabledOrStop();
	}
	Mt(t) {
		var e, i;
		null != (e = h.__PosthogExtensions__) && e.tracingHeadersPatchFns ? t() : null == (i = h.__PosthogExtensions__) || null == i.loadExternalDependency || i.loadExternalDependency(this._instance, "tracing-headers", ((e) => {
			if (e) return Ea.error("failed to load script", e);
			t();
		}));
	}
	Go() {
		var t, e;
		return null !== (t = null !== (e = this._instance.config.tracing_headers) && void 0 !== e ? e : this._instance.config.addTracingHeaders) && void 0 !== t ? t : this._instance.config.__add_tracing_headers;
	}
	Wo() {
		var t = this.Go();
		return j(t) ? (j(this.Vo) ? this.Vo.splice(0, this.Vo.length, ...t) : this.Vo = [...t], t.length > 0 ? this.Vo : void 0) : (j(this.Vo) && this.Vo.splice(0), this.Vo = t || void 0, this.Vo);
	}
	do() {
		var t, e;
		null == (t = this.Uo) || t.call(this), null == (e = this.zo) || e.call(this), this.Uo = void 0, this.zo = void 0;
	}
	startIfEnabledOrStop() {
		this.Wo() ? this.Mt(this.oo) : this.do();
	}
} };
var vl = f({ surveys: class {
	get Se() {
		return this._instance.config;
	}
	constructor(t) {
		this.Zo = void 0, this._surveyManager = null, this.Qo = !1, this.Jo = [], this.Yo = null, this._instance = t, this._surveyEventReceiver = null;
	}
	initialize() {
		this.loadIfEnabled();
	}
	onRemoteConfig(t) {
		if (!this.Se.disable_surveys) {
			var e = t.surveys;
			if (Y(e)) return Wo.warn("Flags not loaded yet. Not loading surveys.");
			var i = j(e);
			this.Zo = i ? e.length > 0 : e, Wo.info("flags response received, isSurveysEnabled: " + this.Zo), this.loadIfEnabled();
		}
	}
	reset() {
		try {
			var t;
			null == (t = this._surveyEventReceiver) || t.reset(), localStorage.removeItem("lastSeenSurveyDate");
			for (var e = [], i = 0; i < localStorage.length; i++) {
				var r = localStorage.key(i);
				(null != r && r.startsWith(Yo) || null != r && r.startsWith("inProgressSurvey_")) && e.push(r);
			}
			e.forEach(((t) => localStorage.removeItem(t)));
		} catch (t) {}
	}
	loadIfEnabled() {
		if (!this._surveyManager) if (this.Qo) Wo.info("Already initializing surveys, skipping...");
		else if (this.Se.disable_surveys) Wo.info(Ha);
		else if (this.Se.cookieless_mode && this._instance.consent.isOptedOut()) Wo.info("Not loading surveys in cookieless mode without consent.");
		else {
			var t = null == h ? void 0 : h.__PosthogExtensions__;
			if (t) {
				if (!q(this.Zo) || this.Se.advanced_enable_surveys) {
					var e = this.Zo || this.Se.advanced_enable_surveys;
					this.Qo = !0;
					try {
						var i = t.generateSurveys;
						if (i) return void this.Ko(i, e);
						var r = t.loadExternalDependency;
						if (!r) return void this.Xo(lr);
						r(this._instance, "surveys", ((i) => {
							i || !t.generateSurveys ? this.Xo("Could not load surveys script", i) : this.Ko(t.generateSurveys, e);
						}));
					} catch (t) {
						throw this.Xo("Error initializing surveys", t), t;
					} finally {
						this.Qo = !1;
					}
				}
			} else Wo.error("PostHog Extensions not found.");
		}
	}
	Ko(t, e) {
		this._surveyManager = t(this._instance, e), this._surveyEventReceiver = new Ba(this._instance), Wo.info("Surveys loaded successfully"), this.ea({ isLoaded: !0 });
	}
	Xo(t, e) {
		Wo.error(t, e), this.ea({
			isLoaded: !1,
			error: t
		});
	}
	onSurveysLoaded(t) {
		return this.Jo.push(t), this._surveyManager && this.ea({ isLoaded: !0 }), () => {
			this.Jo = this.Jo.filter(((e) => e !== t));
		};
	}
	getSurveys(t, e) {
		if (void 0 === e && (e = !1), this.Se.disable_surveys) return Wo.info(Ha), t([]);
		var i, r = this._instance.get_property(zi);
		if (r && !e) return t(r, { isLoaded: !0 });
		"undefined" != typeof Promise && this.Yo ? this.Yo.then(((e) => {
			var { surveys: i, context: r } = e;
			return t(i, r);
		})) : ("undefined" != typeof Promise && (this.Yo = new Promise(((t) => {
			i = t;
		}))), this._instance._send_request({
			url: this._instance.requestRouter.endpointFor("api", "/api/surveys/?token=" + this.Se.token),
			method: "GET",
			timeout: this.Se.surveys_request_timeout_ms,
			callback: (e) => {
				var r;
				this.Yo = null;
				var s = e.statusCode;
				if (200 !== s || !e.json) {
					var n = "Surveys API could not be loaded, status: " + s;
					Wo.error(n);
					var o = {
						isLoaded: !1,
						error: n
					};
					t([], o), i?.({
						surveys: [],
						context: o
					});
					return;
				}
				var a, l = e.json.surveys || [], u = l.filter(((t) => function(t) {
					return !(!t.start_date || t.end_date);
				}(t) && (function(t) {
					var e;
					return !(null == (e = t.conditions) || null == (e = e.events) || null == (e = e.values) || !e.length);
				}(t) || function(t) {
					var e;
					return !(null == (e = t.conditions) || null == (e = e.actions) || null == (e = e.values) || !e.length);
				}(t))));
				u.length > 0 && (null == (a = this._surveyEventReceiver) || a.register(u)), null == (r = this._instance.persistence) || r.register({
					[zi]: l,
					[Hi]: Date.now()
				});
				var h = { isLoaded: !0 };
				t(l, h), i?.({
					surveys: l,
					context: h
				});
			}
		}));
	}
	ea(t) {
		for (var e of this.Jo) try {
			if (!t.isLoaded) return e([], t);
			this.getSurveys(e);
		} catch (t) {
			Wo.error("Error in survey callback", t);
		}
	}
	getActiveMatchingSurveys(t, e) {
		if (void 0 === e && (e = !1), !Y(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(t, e);
		Wo.warn("init was not called");
	}
	ta(t) {
		var e = null;
		return this.getSurveys(((i) => {
			var r;
			e = null !== (r = i.find(((e) => e.id === t))) && void 0 !== r ? r : null;
		})), e;
	}
	ra(t) {
		if (Y(this._surveyManager)) return {
			eligible: !1,
			reason: za
		};
		var e = "string" == typeof t ? this.ta(t) : t;
		return e ? this._surveyManager.checkSurveyEligibility(e) : {
			eligible: !1,
			reason: "Survey not found"
		};
	}
	canRenderSurvey(t) {
		if (Y(this._surveyManager)) return Wo.warn("init was not called"), {
			visible: !1,
			disabledReason: za
		};
		var e = this.ra(t);
		return {
			visible: e.eligible,
			disabledReason: e.reason
		};
	}
	canRenderSurveyAsync(t, e) {
		return Y(this._surveyManager) ? (Wo.warn("init was not called"), Promise.resolve({
			visible: !1,
			disabledReason: za
		})) : new Promise(((i) => {
			this.getSurveys(((e) => {
				var r, s = null !== (r = e.find(((e) => e.id === t))) && void 0 !== r ? r : null;
				if (s) {
					var n = this.ra(s);
					i({
						visible: n.eligible,
						disabledReason: n.reason
					});
				} else i({
					visible: !1,
					disabledReason: "Survey not found"
				});
			}), e);
		}));
	}
	renderSurvey(t, e, i) {
		var s;
		if (Y(this._surveyManager)) Wo.warn("init was not called");
		else {
			var n = "string" == typeof t ? this.ta(t) : t;
			if (null != n && n.id) if (Ko.includes(n.type)) {
				var o = null == r ? void 0 : r.querySelector(e);
				if (o) return null != (s = n.appearance) && s.surveyPopupDelaySeconds ? (Wo.info("Rendering survey " + n.id + " with delay of " + n.appearance.surveyPopupDelaySeconds + " seconds"), void setTimeout((() => {
					var t, e;
					Wo.info("Rendering survey " + n.id + " with delay of " + (null == (t = n.appearance) ? void 0 : t.surveyPopupDelaySeconds) + " seconds"), null == (e = this._surveyManager) || e.renderSurvey(n, o, i), Wo.info("Survey " + n.id + " rendered");
				}), 1e3 * n.appearance.surveyPopupDelaySeconds)) : void this._surveyManager.renderSurvey(n, o, i);
				Wo.warn("Survey element not found");
			} else Wo.warn("Surveys of type " + n.type + " cannot be rendered in the app");
			else Wo.warn("Survey not found");
		}
	}
	displaySurvey(t, e) {
		var i;
		if (Y(this._surveyManager)) Wo.warn("init was not called");
		else {
			var r = this.ta(t);
			if (r) {
				var s = r;
				if (null != (i = r.appearance) && i.surveyPopupDelaySeconds && e.ignoreDelay && (s = f({}, r, { appearance: f({}, r.appearance, { surveyPopupDelaySeconds: 0 }) })), e.displayType !== kn.Popover && e.initialResponses && Wo.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === e.ignoreConditions) {
					var n = this.canRenderSurvey(r);
					if (!n.visible) return void Wo.warn("Survey is not eligible to be displayed: ", n.disabledReason);
				}
				e.displayType !== kn.Inline ? this._surveyManager.handlePopoverSurvey(s, e) : this.renderSurvey(s, e.selector, e.properties);
			} else Wo.warn("Survey not found");
		}
	}
	cancelPendingSurvey(t) {
		Y(this._surveyManager) ? Wo.warn("init was not called") : this._surveyManager.cancelSurvey(t);
	}
	handlePageUnload() {
		var t;
		null == (t = this._surveyManager) || t.handlePageUnload();
	}
} }, nl);
var cl = { toolbar: class {
	constructor(t) {
		this.instance = t;
	}
	ia(t) {
		h.ph_toolbar_state = t;
	}
	na() {
		var t;
		return null !== (t = h.ph_toolbar_state) && void 0 !== t ? t : 0;
	}
	initialize() {
		return this.maybeLoadToolbar();
	}
	maybeLoadToolbar(e, i, s) {
		if (void 0 === e && (e = void 0), void 0 === i && (i = void 0), void 0 === s && (s = void 0), Ir(this.instance.config)) return !1;
		if (!t || !r) return !1;
		e = null != e ? e : t.location, s = null != s ? s : t.history;
		try {
			if (!i) {
				try {
					t.localStorage.setItem("test", "test"), t.localStorage.removeItem("test");
				} catch (t) {
					return !1;
				}
				i = null == t ? void 0 : t.localStorage;
			}
			var n, o = qa || Js(e.hash, "__posthog") || Js(e.hash, "state"), a = o ? Sr((() => JSON.parse(atob(decodeURIComponent(o))))) || Sr((() => JSON.parse(decodeURIComponent(o)))) : null;
			return a && "ph_authorize" === a.action ? ((n = a).source = "url", n && Object.keys(n).length > 0 && (a.desiredHash ? e.hash = a.desiredHash : s ? s.replaceState(s.state, "", e.pathname + e.search) : e.hash = "")) : ((n = JSON.parse(i.getItem(Va) || "{}")).source = "localstorage", delete n.userIntent), !(!n.token || this.instance.config.token !== n.token || (this.loadToolbar(n), 0));
		} catch (t) {
			return !1;
		}
	}
	sa(t) {
		var e = h.ph_load_toolbar || h.ph_load_editor;
		!Y(e) && B(e) ? e(t, this.instance) : Ga.warn("No toolbar load function found");
	}
	loadToolbar(e) {
		var i = !(null == r || !r.getElementById(rr));
		if (!t || i) return !1;
		var s = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics, n = f({ token: this.instance.config.token }, e, { apiURL: this.instance.requestRouter.endpointFor("ui") }, s ? { instrument: !1 } : {});
		if (t.localStorage.setItem(Va, JSON.stringify(f({}, n, { source: void 0 }))), 2 === this.na()) this.sa(n);
		else if (0 === this.na()) {
			var o;
			this.ia(1), null == (o = h.__PosthogExtensions__) || null == o.loadExternalDependency || o.loadExternalDependency(this.instance, "toolbar", ((t) => {
				if (t) return Ga.error("[Toolbar] Failed to load", t), void this.ia(0);
				this.ia(2), this.sa(n);
			})), Pr(t, "turbolinks:load", (() => {
				this.ia(0), this.loadToolbar(n);
			}));
		}
		return !0;
	}
	oa(t) {
		return this.loadToolbar(t);
	}
	maybeLoadEditor(t, e, i) {
		return void 0 === t && (t = void 0), void 0 === e && (e = void 0), void 0 === i && (i = void 0), this.maybeLoadToolbar(t, e, i);
	}
} };
var pl = f({ experiments: el }, nl);
var fl = f({}, nl, ol, al, ll, ul, hl, vl, dl, cl, pl, { conversations: class {
	constructor(t) {
		this.aa = void 0, this._conversationsManager = null, this.la = !1, this.ua = null, this._instance = t;
	}
	initialize() {
		this.loadIfEnabled();
	}
	onRemoteConfig(t) {
		if (!this._instance.config.disable_conversations) {
			var e = t.conversations;
			Y(e) || (Q(e) ? this.aa = e : (this.aa = e.enabled, this.ua = e), this.loadIfEnabled());
		}
	}
	reset() {
		var t;
		null == (t = this._conversationsManager) || t.reset(), this._conversationsManager = null, this.aa = void 0, this.ua = null;
	}
	loadIfEnabled() {
		if (!(this._conversationsManager || this.la || this._instance.config.disable_conversations || Ir(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut())) {
			var t = null == h ? void 0 : h.__PosthogExtensions__;
			if (t && !q(this.aa) && this.aa) if (this.ua && this.ua.token) {
				this.la = !0;
				try {
					var e = t.initConversations;
					if (e) return this.ha(e), void (this.la = !1);
					var i = t.loadExternalDependency;
					if (!i) return void this.da(lr);
					i(this._instance, "conversations", ((e) => {
						e || !t.initConversations ? this.da("Could not load conversations script", e) : this.ha(t.initConversations), this.la = !1;
					}));
				} catch (t) {
					this.da("Error initializing conversations", t), this.la = !1;
				}
			} else il.error("Conversations enabled but missing token in remote config.");
		}
	}
	ha(t) {
		if (this.ua) try {
			this._conversationsManager = t(this.ua, this._instance), il.info("Conversations loaded successfully");
		} catch (t) {
			this.da("Error completing conversations initialization", t);
		}
		else il.error("Cannot complete initialization: remote config is null");
	}
	da(t, e) {
		il.error(t, e), this._conversationsManager = null, this.la = !1;
	}
	show() {
		this._conversationsManager ? this._conversationsManager.show() : il.warn("Conversations not loaded yet.");
	}
	hide() {
		this._conversationsManager && this._conversationsManager.hide();
	}
	isAvailable() {
		return !0 === this.aa && !W(this._conversationsManager);
	}
	isVisible() {
		var t, e;
		return null !== (t = null == (e = this._conversationsManager) ? void 0 : e.isVisible()) && void 0 !== t && t;
	}
	sendMessage(t, e, i) {
		var r = this;
		return p((function* () {
			return r._conversationsManager ? r._conversationsManager.sendMessage(t, e, i) : (il.warn(rl), null);
		}))();
	}
	getMessages(t, e) {
		var i = this;
		return p((function* () {
			return i._conversationsManager ? i._conversationsManager.getMessages(t, e) : (il.warn(rl), null);
		}))();
	}
	markAsRead(t) {
		var e = this;
		return p((function* () {
			return e._conversationsManager ? e._conversationsManager.markAsRead(t) : (il.warn(rl), null);
		}))();
	}
	getTickets(t) {
		var e = this;
		return p((function* () {
			return e._conversationsManager ? e._conversationsManager.getTickets(t) : (il.warn(rl), null);
		}))();
	}
	requestRestoreLink(t) {
		var e = this;
		return p((function* () {
			return e._conversationsManager ? e._conversationsManager.requestRestoreLink(t) : (il.warn(rl), null);
		}))();
	}
	restoreFromToken(t) {
		var e = this;
		return p((function* () {
			return e._conversationsManager ? e._conversationsManager.restoreFromToken(t) : (il.warn(rl), null);
		}))();
	}
	restoreFromUrlToken() {
		var t = this;
		return p((function* () {
			return t._conversationsManager ? t._conversationsManager.restoreFromUrlToken() : (il.warn(rl), null);
		}))();
	}
	getCurrentTicketId() {
		var t, e;
		return null !== (t = null == (e = this._conversationsManager) ? void 0 : e.getCurrentTicketId()) && void 0 !== t ? t : null;
	}
	getWidgetSessionId() {
		var t, e;
		return null !== (t = null == (e = this._conversationsManager) ? void 0 : e.getWidgetSessionId()) && void 0 !== t ? t : null;
	}
	Xi() {
		var t;
		null == (t = this._conversationsManager) || t.setIdentity();
	}
	en() {
		var t;
		null == (t = this._conversationsManager) || t.clearIdentity();
	}
} }, { logs: class {
	constructor(e) {
		var i;
		this.ca = !1, this.va = !1, this.Ae = li("[logs]"), this._r = [], this.fa = [], this.pa = () => {
			var t, e;
			null == (t = this.ga) || t.onReconnect(), null == (e = this.ma) || e.onReconnect();
		}, this._instance = e, this._instance && null != (i = this._instance.config.logs) && i.captureConsoleLogs && (this.ca = !0), t && Pr(t, "online", this.pa);
	}
	ya(t, e, i, r) {
		var s, n = function(t, e) {
			var i, r, s, n, o, a, l, u = null !== (i = null == t ? void 0 : t.flushIntervalMs) && void 0 !== i ? i : 3e3, h = null !== (r = null == t ? void 0 : t.maxBufferSize) && void 0 !== r ? r : 100, d = null != e && e.consoleCapture ? void 0 : null !== (s = null == t ? void 0 : t.maxLogsPerInterval) && void 0 !== s ? s : 1e3, v = q(d) ? Math.max(h, 2048) : Math.max(h, d), c = null == t ? void 0 : t.resourceAttributes;
			return {
				serviceName: null !== (n = null !== (o = null == c ? void 0 : c["service.name"]) && void 0 !== o ? o : null == t ? void 0 : t.serviceName) && void 0 !== n ? n : null == e ? void 0 : e.serviceNameDefault,
				serviceVersion: null !== (a = null == c ? void 0 : c["service.version"]) && void 0 !== a ? a : null == t ? void 0 : t.serviceVersion,
				environment: null !== (l = null == c ? void 0 : c["deployment.environment"]) && void 0 !== l ? l : null == t ? void 0 : t.environment,
				resourceAttributes: c,
				beforeSend: null == t ? void 0 : t.beforeSend,
				flushIntervalMs: u,
				maxBufferSize: h,
				maxQueueSize: v,
				maxBatchRecordsPerPost: 100,
				rateCapWindowMs: u,
				maxLogsPerInterval: d,
				backgroundFlushBudgetMs: 0,
				terminationFlushBudgetMs: 0
			};
		}(null == (s = this._instance) || null == (s = s.config) ? void 0 : s.logs, i);
		return [new Te(this.ba(t, e), n, this.Ae, (() => this._a()), ((t) => t()), void 0, r), n];
	}
	wa() {
		var t, e, i = null == (t = this._instance) || null == (t = t.config) ? void 0 : t.logs;
		return this.ga && this.xa === i || (null == (e = this.ga) || e.reset(), this.xa = i, [this.ga, this.ka] = this.ya((() => this._r), ((t) => {
			this._r = t;
		}))), this.ga;
	}
	Sa() {
		var t, e, i = null == (t = this._instance) || null == (t = t.config) ? void 0 : t.logs;
		return this.ma && this.Ca === i || (null == (e = this.ma) || e.reset(), this.Ca = i, [this.ma, this.Ia] = this.ya((() => this.fa), ((t) => {
			this.fa = t;
		}), {
			serviceNameDefault: "posthog-browser-logs",
			consoleCapture: !0
		}, sl)), this.ma;
	}
	initialize() {
		this.loadIfEnabled();
	}
	onRemoteConfig(t) {
		var e, i = null == (e = t.logs) ? void 0 : e.captureConsoleLogs;
		!Y(i) && i && (this.ca = !0, this.loadIfEnabled());
	}
	reset() {
		var t, e;
		this._r = [], null == (t = this.ga) || t.reset(), this.fa = [], null == (e = this.ma) || e.reset();
	}
	captureLog(t) {
		this.wa().captureLog(t);
	}
	le(t) {
		this.Sa().captureLog(t);
	}
	get logger() {
		return this.Ta || (this.Ta = {
			trace: (t, e) => this.captureLog({
				body: t,
				level: "trace",
				attributes: e
			}),
			debug: (t, e) => this.captureLog({
				body: t,
				level: "debug",
				attributes: e
			}),
			info: (t, e) => this.captureLog({
				body: t,
				level: "info",
				attributes: e
			}),
			warn: (t, e) => this.captureLog({
				body: t,
				level: "warn",
				attributes: e
			}),
			error: (t, e) => this.captureLog({
				body: t,
				level: "error",
				attributes: e
			}),
			fatal: (t, e) => this.captureLog({
				body: t,
				level: "fatal",
				attributes: e
			})
		}), this.Ta;
	}
	flushLogs(t) {
		t ? this.Ea(t) : (this.ga && this.ga.flush().catch(((t) => this.Ae.error("PostHog logs flush failed:", t))), this.ma && this.ma.flush().catch(((t) => this.Ae.error("PostHog logs flush failed:", t))));
	}
	loadIfEnabled() {
		if (this.ca && !this.va) {
			var t = null == h ? void 0 : h.__PosthogExtensions__;
			if (t) {
				var e = t.loadExternalDependency;
				e ? e(this._instance, "logs", ((e) => {
					var i;
					e || null == (i = t.logs) || !i.initializeLogs ? this.Ae.error("Could not load logs script", e) : (t.logs.initializeLogs(this._instance), this.va = !0);
				})) : this.Ae.error(lr);
			} else this.Ae.error("PostHog Extensions not found.");
		}
	}
	ba(t, e) {
		var i = this._instance;
		return {
			get isDisabled() {
				return !1;
			},
			get optedOut() {
				return !i.is_capturing();
			},
			getPersistedProperty: (e) => e === w.LogsQueue ? t() : void 0,
			setPersistedProperty(t, i) {
				var r;
				t === w.LogsQueue && e(null !== (r = i) && void 0 !== r ? r : []);
			},
			ht: (t) => this.ht(t),
			getLibraryId: () => v.LIB_NAME,
			getLibraryVersion: () => v.LIB_VERSION
		};
	}
	ht(t) {
		return new Promise(((e) => {
			var i = !1, r = (t) => {
				i || (i = !0, clearTimeout(s), e(t));
			}, s = setTimeout((() => r({
				kind: "retry-later",
				error: /* @__PURE__ */ new Error("logs request timed out")
			})), 9e4);
			this._instance._send_request({
				method: "POST",
				url: this.Ma(),
				data: t,
				compression: "best-available",
				batchKey: "logs",
				fireCallbackOnDrop: !0,
				callback(t) {
					var e = t.statusCode;
					if (e >= 200 && 300 > e) r({ kind: "ok" });
					else if (413 === e) r({ kind: "too-large" });
					else if (0 !== e && 429 !== e && 500 > e) r({
						kind: "fatal",
						error: /* @__PURE__ */ new Error("logs request failed with status " + e)
					});
					else {
						var i;
						r({
							kind: "retry-later",
							error: null !== (i = t.error) && void 0 !== i ? i : /* @__PURE__ */ new Error("logs request failed with status " + e)
						});
					}
				}
			});
		}));
	}
	Ea(t) {
		this._r.length > 0 && this.Pa(t, this._r, this.ka, v.LIB_NAME, ((t) => {
			this._r = t;
		})), this.fa.length > 0 && this.Pa(t, this.fa, this.Ia, sl, ((t) => {
			this.fa = t;
		}));
	}
	Pa(t, e, i, r, s) {
		if (0 !== e.length) {
			var n = e.map(((t) => t.record));
			s([]);
			var o = Se(n, xe(i, v.LIB_NAME, v.LIB_VERSION), r, v.LIB_VERSION);
			this._instance._send_request({
				method: "POST",
				url: this.Ma(),
				data: o,
				compression: "best-available",
				batchKey: "logs",
				transport: t
			});
		}
	}
	Ma() {
		return this._instance.requestRouter.endpointFor("api", "/i/v1/logs") + "?token=" + encodeURIComponent(this._instance.config.token);
	}
	_a() {
		var t, e = {};
		if (e.distinctId = this._instance.get_distinct_id(), this._instance.sessionManager) {
			var { sessionId: i } = this._instance.sessionManager.checkAndGetSessionAndWindowId(!0);
			e.sessionId = i;
		}
		if (null != h && null != (t = h.location) && t.href && (e.currentUrl = this._instance.config.disable_capture_url_hashes ? fe(h.location.href) : h.location.href), this._instance.featureFlags) {
			var r = this._instance.featureFlags.getFlags();
			r && r.length > 0 && (e.activeFeatureFlags = r);
		}
		return e;
	}
} });
pa.__defaultExtensionClasses = f({}, fl);
var _l = function() {
	v.SDK_DIST_CHANNEL = "npm";
	var e = ea[la] = new pa();
	return function() {
		function e() {
			e.done || (e.done = !0, ua = !1, wr(ea, (function(t) {
				t._dom_loaded();
			})));
		}
		null != r && r.addEventListener ? "complete" === r.readyState ? e() : Pr(r, "DOMContentLoaded", e, { capture: !1 }) : t && ai.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
	}(), e;
}();
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/analytics/posthog-analytics.service.js
var ph = _l;
var PosthogAnalyticsService = class PosthogAnalyticsService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
	}
	identify(userID) {
		ph.identify(userID);
	}
	logEvent(eventName, eventParams) {
		try {
			ph.capture(eventName, eventParams);
		} catch (e) {
			this.errorLogger.logError(e, "Failed to log event to Posthog", { show: false });
		}
	}
	setCurrentScreen(screenName) {
		try {
			ph.capture("$screen_view", { screen_name: screenName });
		} catch (e) {
			this.errorLogger.logError(e, "Failed to log screen view to Posthog", { show: false });
		}
	}
	loggedOut() {
		try {
			ph.reset();
		} catch (e) {
			this.errorLogger.logError(e, "Failed to reset Posthog", { show: false });
		}
	}
	static {
		this.ɵfac = function PosthogAnalyticsService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || PosthogAnalyticsService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: PosthogAnalyticsService,
			factory: PosthogAnalyticsService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PosthogAnalyticsService, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+logging@0.24.0_491622d260e91d2eb6f84ed833363cdb/node_modules/@sneat/logging/esm2022/lib/analytics/provide-sneat-analytics.js
function getAnalyticsConfig(environmentConfig) {
	const useAnalytics = location.host === "sneat.app" || location.protocol === "https:";
	const firebaseMeasurementId = environmentConfig.firebaseConfig?.measurementId;
	const gaMeasurementId = environmentConfig.googleAnalytics?.measurementId;
	return {
		addPosthog: useAnalytics && !!environmentConfig.posthog?.token,
		addFirebaseAnalytics: useAnalytics && !!firebaseMeasurementId && firebaseMeasurementId !== "G-PROVIDE_IF_NEEDED",
		googleAnalyticsMeasurementId: useAnalytics ? gaMeasurementId : void 0
	};
}
function provideSneatAnalytics(environmentConfig) {
	return {
		provide: AnalyticsService$1,
		deps: [ErrorLogger, FirebaseApp],
		useFactory: (errorLogger, fbApp) => {
			const config = getAnalyticsConfig(environmentConfig);
			const as = [];
			if (config?.addPosthog) as.push(new PosthogAnalyticsService());
			if (config?.googleAnalyticsMeasurementId) as.push(new GtagAnalyticsService(config.googleAnalyticsMeasurementId));
			if (config?.addFirebaseAnalytics) if (fbApp && getAnalytics(fbApp)) as.push(new FireAnalyticsService());
			else errorLogger.logError("addFirebaseAnalytics==true, but Firebase Analytics is not provided", void 0, {
				show: false,
				feedback: false
			});
			return new MultiAnalyticsService(as);
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@angular+platform-browser@22.1.0_@angular+animations@22.1.0_@angular+core@22.1.0_@angul_967013df9f3d865811155186e0451a9e/node_modules/@angular/platform-browser/fesm2022/animations.mjs
/**
* @license Angular v22.1.0
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var InjectableAnimationEngine = class InjectableAnimationEngine extends AnimationEngine {
	constructor(doc, driver, normalizer) {
		super(doc, driver, normalizer);
	}
	ngOnDestroy() {
		this.flush();
	}
	static ɵfac = function InjectableAnimationEngine_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || InjectableAnimationEngine)(ɵɵinject(DOCUMENT$1), ɵɵinject(AnimationDriver), ɵɵinject(AnimationStyleNormalizer));
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: InjectableAnimationEngine,
		factory: InjectableAnimationEngine.ɵfac
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InjectableAnimationEngine, [{ type: Injectable }], () => [
		{
			type: Document,
			decorators: [{
				type: Inject,
				args: [DOCUMENT$1]
			}]
		},
		{ type: AnimationDriver },
		{ type: AnimationStyleNormalizer }
	], null);
})();
function instantiateDefaultStyleNormalizer() {
	return new WebAnimationsStyleNormalizer();
}
function instantiateRendererFactory() {
	return new AnimationRendererFactory(inject(DomRendererFactory2), inject(AnimationEngine), inject(NgZone));
}
var SHARED_ANIMATION_PROVIDERS = [
	{
		provide: AnimationStyleNormalizer,
		useFactory: instantiateDefaultStyleNormalizer
	},
	{
		provide: AnimationEngine,
		useClass: InjectableAnimationEngine
	},
	{
		provide: RendererFactory2,
		useFactory: instantiateRendererFactory
	}
];
var BROWSER_NOOP_ANIMATIONS_PROVIDERS = [
	{
		provide: AnimationDriver,
		useClass: NoopAnimationDriver
	},
	{
		provide: ANIMATION_MODULE_TYPE,
		useValue: "NoopAnimations"
	},
	...SHARED_ANIMATION_PROVIDERS
];
var BROWSER_ANIMATIONS_PROVIDERS = [
	{
		provide: AnimationDriver,
		useFactory: () => new WebAnimationsDriver()
	},
	{
		provide: ANIMATION_MODULE_TYPE,
		useFactory: () => "BrowserAnimations"
	},
	...SHARED_ANIMATION_PROVIDERS
];
var BrowserAnimationsModule = class BrowserAnimationsModule {
	static withConfig(config) {
		return {
			ngModule: BrowserAnimationsModule,
			providers: config.disableAnimations ? BROWSER_NOOP_ANIMATIONS_PROVIDERS : BROWSER_ANIMATIONS_PROVIDERS
		};
	}
	static ɵfac = function BrowserAnimationsModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || BrowserAnimationsModule)();
	};
	static ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
		type: BrowserAnimationsModule,
		exports: [BrowserModule]
	});
	static ɵinj = /* @__PURE__ */ ɵɵdefineInjector({
		providers: BROWSER_ANIMATIONS_PROVIDERS,
		imports: [BrowserModule]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BrowserAnimationsModule, [{
		type: NgModule,
		args: [{
			exports: [BrowserModule],
			providers: BROWSER_ANIMATIONS_PROVIDERS
		}]
	}], null, null);
})();
var NoopAnimationsModule = class NoopAnimationsModule {
	static ɵfac = function NoopAnimationsModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || NoopAnimationsModule)();
	};
	static ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
		type: NoopAnimationsModule,
		exports: [BrowserModule]
	});
	static ɵinj = /* @__PURE__ */ ɵɵdefineInjector({
		providers: BROWSER_NOOP_ANIMATIONS_PROVIDERS,
		imports: [BrowserModule]
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoopAnimationsModule, [{
		type: NgModule,
		args: [{
			exports: [BrowserModule],
			providers: BROWSER_NOOP_ANIMATIONS_PROVIDERS
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/get-standard-sneat-imports.js
function getStandardSneatImports() {
	return [
		BrowserModule,
		BrowserAnimationsModule,
		SneatLoggingModule
	];
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/app-component.service.js
var SplashScreen = new InjectionToken("SplashScreen");
var StatusBar = new InjectionToken("StatusBar");
var AppComponentService = class AppComponentService {
	constructor() {
		this.platform = inject(Platform);
		this.errorLogger = inject(ErrorLogger);
		this.splashScreen = inject(SplashScreen, { optional: true });
		this.statusBar = inject(StatusBar, { optional: true });
	}
	initializeApp() {
		this.platform.ready().then(() => {
			try {
				if (this.statusBar) this.statusBar.styleDefault();
				if (this.splashScreen) this.splashScreen.hide();
			} catch (e) {
				this.errorLogger.logError(e, "failed to handle \"platform_ready\" event");
			}
		}).catch(this.errorLogger.logErrorHandler("Failed to initialize Platform@ionic/angular"));
	}
	static {
		this.ɵfac = function AppComponentService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || AppComponentService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: AppComponentService,
			factory: AppComponentService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponentService, [{ type: Injectable }], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/environments/environment.local.js
var environmentConfig = { ...emulatorEnvironmentConfig };
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/init-helpers.js
function isLocalhost() {
	if (typeof location === "undefined") return false;
	const { hostname } = location;
	return [
		"localhost",
		"127.0.0.1",
		"[::1]",
		"0.0.0.0"
	].includes(hostname) || hostname.endsWith(".localhost");
}
function appEnvironmentConfig(prod) {
	if (isLocalhost()) return appSpecificConfig(emulatorEnvironmentConfig);
	const authDomain = prod.firebaseConfig.authDomain || (typeof location !== "undefined" ? location.hostname : void 0);
	return {
		...prod,
		firebaseConfig: {
			...prod.firebaseConfig,
			authDomain
		}
	};
}
function firebaseApiKey(useEmulators, apiKey) {
	return useEmulators ? "emulator-does-not-need-api-key" : apiKey;
}
function firebaseProjectId(useEmulators, projectId) {
	return useEmulators ? "demo-" + projectId : projectId;
}
function appSpecificConfig(envConfig) {
	let config = {
		...envConfig,
		firebaseConfig: { ...envConfig.firebaseConfig }
	};
	const { firebaseConfig } = config;
	const useEmulator = !!config.firebaseConfig.emulator;
	const projectId = firebaseProjectId(useEmulator, firebaseConfig.projectId);
	config = {
		...config,
		firebaseConfig: {
			...firebaseConfig,
			apiKey: firebaseApiKey(useEmulator, firebaseConfig.apiKey),
			projectId
		}
	};
	return config;
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/init-firebase.js
function emulatorAllowed(hasEmulator) {
	if (!hasEmulator) return false;
	if (isLocalhost()) return true;
	console.error(`[init-firebase] Emulator config present on a non-localhost host ("${typeof location !== "undefined" ? location.hostname : "?"}") — ignoring it. This is a build/deploy misconfiguration: a production build shipped the emulator environment.`);
	return false;
}
function provideFireApp(firebaseConfig) {
	return provideFirebaseApp(() => initFirebase(firebaseConfig));
}
function getAngularFireProviders(firebaseConfig) {
	const providers = [
		provideFirebaseApp(() => initFirebase(firebaseConfig)),
		provideFirestore((injector) => {
			const firestore = getFirestore(injector.get(FirebaseApp));
			const { emulator } = firebaseConfig;
			if (emulator && emulatorAllowed(!!emulator)) {
				connectFirestoreEmulator(firestore, emulator.firestoreHost || "127.0.0.1", emulator.firestorePort);
				if (emulator.firestorePort === 443) firestore["_settings"]["ssl"] = true;
			}
			return firestore;
		}),
		provideAuth((injector) => {
			const fbApp = injector.get(FirebaseApp);
			let auth;
			if (Capacitor.isNativePlatform()) auth = initializeAuth(fbApp, { persistence: indexedDBLocalPersistence });
			else auth = getAuth(fbApp);
			const { emulator } = firebaseConfig;
			if (emulator?.authPort && emulatorAllowed(!!emulator)) {
				const authUrl = `${emulator.authPort === 443 ? "https" : "http"}://${emulator.authHost || "127.0.0.1"}:${emulator.authPort}`;
				connectAuthEmulator(auth, authUrl);
			}
			return auth;
		})
	];
	if (firebaseConfig?.measurementId !== "G-PROVIDE_IF_NEEDED") providers.push(provideAnalytics(() => {
		return getAnalytics();
	}));
	return providers;
}
function initFirebase(firebaseConfig) {
	return initializeApp(firebaseConfig);
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/contact-extensions.js
var CONTACT_ROLES_BY_TYPE = new InjectionToken("CONTACT_ROLES_BY_TYPE");
//#endregion
//#region node_modules/.pnpm/@angular+platform-browser@22.1.0_@angular+animations@22.1.0_@angular+core@22.1.0_@angul_967013df9f3d865811155186e0451a9e/node_modules/@angular/platform-browser/fesm2022/animations-async.mjs
/**
* @license Angular v22.1.0
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class AsyncAnimationRendererFactory {
	doc;
	delegate;
	zone;
	animationType;
	moduleImpl;
	_rendererFactoryPromise = null;
	scheduler = null;
	injector = inject(Injector);
	loadingSchedulerFn = inject(ɵASYNC_ANIMATION_LOADING_SCHEDULER_FN, { optional: true });
	_engine;
	constructor(doc, delegate, zone, animationType, moduleImpl) {
		this.doc = doc;
		this.delegate = delegate;
		this.zone = zone;
		this.animationType = animationType;
		this.moduleImpl = moduleImpl;
	}
	ngOnDestroy() {
		this._engine?.flush();
	}
	loadImpl() {
		const loadFn = () => this.moduleImpl ?? import("./browser-Bn8d9Al6.js").then((n) => n.c).then((m) => m);
		let moduleImplPromise;
		if (this.loadingSchedulerFn) moduleImplPromise = this.loadingSchedulerFn(loadFn);
		else moduleImplPromise = loadFn();
		return moduleImplPromise.catch((e) => {
			throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
		}).then(({ ɵcreateEngine, ɵAnimationRendererFactory }) => {
			this._engine = ɵcreateEngine(this.animationType, this.doc);
			const rendererFactory = new ɵAnimationRendererFactory(this.delegate, this._engine, this.zone);
			this.delegate = rendererFactory;
			return rendererFactory;
		});
	}
	createRenderer(hostElement, rendererType) {
		const renderer = this.delegate.createRenderer(hostElement, rendererType);
		if (renderer.ɵtype === 0) return renderer;
		if (typeof renderer.throwOnSyntheticProps === "boolean") renderer.throwOnSyntheticProps = false;
		const dynamicRenderer = new DynamicDelegationRenderer(renderer);
		if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) this._rendererFactoryPromise = this.loadImpl();
		this._rendererFactoryPromise?.then((animationRendererFactory) => {
			const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
			dynamicRenderer.use(animationRenderer);
			this.scheduler ??= this.injector.get(ChangeDetectionScheduler, null, { optional: true });
			this.scheduler?.notify(10);
		}).catch((e) => {
			dynamicRenderer.use(renderer);
		});
		return dynamicRenderer;
	}
	begin() {
		this.delegate.begin?.();
	}
	end() {
		this.delegate.end?.();
	}
	whenRenderingDone() {
		return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
	}
	componentReplaced(componentId) {
		this._engine?.flush();
		this.delegate.componentReplaced?.(componentId);
	}
	static ɵfac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
		ɵɵinvalidFactory();
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: AsyncAnimationRendererFactory,
		factory: AsyncAnimationRendererFactory.ɵfac
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{ type: Injectable }], () => [
		{ type: Document },
		{ type: RendererFactory2 },
		{ type: NgZone },
		{ type: void 0 },
		{ type: Promise }
	], null);
})();
var DynamicDelegationRenderer = class {
	delegate;
	replay = [];
	ɵtype = 1;
	constructor(delegate) {
		this.delegate = delegate;
	}
	use(impl) {
		this.delegate = impl;
		if (this.replay !== null) {
			for (const fn of this.replay) fn(impl);
			this.replay = null;
		}
	}
	get data() {
		return this.delegate.data;
	}
	destroy() {
		this.replay = null;
		this.delegate.destroy();
	}
	createElement(name, namespace) {
		return this.delegate.createElement(name, namespace);
	}
	createComment(value) {
		return this.delegate.createComment(value);
	}
	createText(value) {
		return this.delegate.createText(value);
	}
	get destroyNode() {
		return this.delegate.destroyNode;
	}
	appendChild(parent, newChild) {
		this.delegate.appendChild(parent, newChild);
	}
	insertBefore(parent, newChild, refChild, isMove) {
		this.delegate.insertBefore(parent, newChild, refChild, isMove);
	}
	removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval) {
		this.delegate.removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval);
	}
	selectRootElement(selectorOrNode, preserveContent) {
		return this.delegate.selectRootElement(selectorOrNode, preserveContent);
	}
	parentNode(node) {
		return this.delegate.parentNode(node);
	}
	nextSibling(node) {
		return this.delegate.nextSibling(node);
	}
	setAttribute(el, name, value, namespace) {
		this.delegate.setAttribute(el, name, value, namespace);
	}
	removeAttribute(el, name, namespace) {
		this.delegate.removeAttribute(el, name, namespace);
	}
	addClass(el, name) {
		this.delegate.addClass(el, name);
	}
	removeClass(el, name) {
		this.delegate.removeClass(el, name);
	}
	setStyle(el, style, value, flags) {
		this.delegate.setStyle(el, style, value, flags);
	}
	removeStyle(el, style, flags) {
		this.delegate.removeStyle(el, style, flags);
	}
	setProperty(el, name, value) {
		if (this.shouldReplay(name)) this.replay.push((renderer) => renderer.setProperty(el, name, value));
		this.delegate.setProperty(el, name, value);
	}
	setValue(node, value) {
		this.delegate.setValue(node, value);
	}
	listen(target, eventName, callback, options) {
		if (this.shouldReplay(eventName)) this.replay.push((renderer) => renderer.listen(target, eventName, callback, options));
		return this.delegate.listen(target, eventName, callback, options);
	}
	shouldReplay(propOrEventName) {
		return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
	}
};
var ɵASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
	performanceMarkFeature("NgAsyncAnimations");
	return makeEnvironmentProviders([{
		provide: RendererFactory2,
		useFactory: () => {
			return new AsyncAnimationRendererFactory(inject(DOCUMENT$1), inject(DomRendererFactory2), inject(NgZone), type);
		}
	}, {
		provide: ANIMATION_MODULE_TYPE,
		useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
	}]);
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/page-title.service.js
var PageTitleService = class PageTitleService {
	constructor() {
		this.title = inject(Title);
		this.appInfo = inject(APP_INFO, { optional: true });
		if (this.appInfo?.appTitle) this.appTitle = this.appInfo.appTitle;
		else {
			this.appTitle = location.host;
			console.warn(`[PageTitleService] APP_INFO is not provided (or has no appTitle). Falling back to host "${this.appTitle}" for the document title. Register it via provideAppInfo({ appId, appTitle }).`);
		}
	}
	setPageTitle(pageTitle) {
		this.title.setTitle(pageTitle ? `${pageTitle} @ ${this.appTitle}` : this.appTitle);
	}
	static {
		this.ɵfac = function PageTitleService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || PageTitleService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: PageTitleService,
			factory: PageTitleService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PageTitleService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/sneat-title.strategy.js
var SneatTitleStrategy = class SneatTitleStrategy extends TitleStrategy {
	constructor() {
		super(...arguments);
		this.pageTitleService = inject(PageTitleService);
	}
	updateTitle(snapshot) {
		this.pageTitleService.setPageTitle(getRouteTitle(snapshot));
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSneatTitleStrategy_BaseFactory;
			return function SneatTitleStrategy_Factory(__ngFactoryType__) {
				return (ɵSneatTitleStrategy_BaseFactory || (ɵSneatTitleStrategy_BaseFactory = ɵɵgetInheritedFactory(SneatTitleStrategy)))(__ngFactoryType__ || SneatTitleStrategy);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatTitleStrategy,
			factory: SneatTitleStrategy.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatTitleStrategy, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/register-posthog.js
function registerPosthog(settings) {
	_l.init(settings.token, {
		...settings.config,
		capture_pageview: false
	});
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/get-standard-sneat-providers.js
function getStandardSneatProviders(environmentConfig) {
	if (environmentConfig.posthog) registerPosthog(environmentConfig.posthog);
	const providers = [
		provideHttpClient(),
		provideErrorLogger(),
		provideChunkLoadErrorRecovery(),
		provideIonicAngular(),
		provideAnimationsAsync(),
		{
			provide: LOGGER_FACTORY,
			useValue: loggerFactory
		},
		{
			provide: EnvConfigToken,
			useValue: environmentConfig
		},
		{
			provide: RouteReuseStrategy,
			useClass: IonicRouteStrategy
		},
		{
			provide: TitleStrategy,
			useClass: SneatTitleStrategy
		},
		{
			provide: SneatApiBaseUrl,
			useValue: environmentConfig.useNgrok ? `//${location.host}/v0/` : environmentConfig.firebaseConfig.emulator ? "https://local-api.sneat.ws/v0/" : DefaultSneatAppApiBaseUrl
		},
		{
			provide: RANDOM_ID_OPTIONS,
			useValue: { len: 9 }
		},
		getAngularFireProviders(environmentConfig.firebaseConfig),
		provideSneatAnalytics(environmentConfig),
		AppComponentService,
		TopMenuService,
		TelegramAuthService
	];
	if (environmentConfig.sentry) providers.push(provideSentryAppInitializer(environmentConfig.sentry));
	return providers;
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/app-specific-providers.js
function provideAppInfo(appInfo) {
	return {
		provide: APP_INFO,
		useValue: appInfo
	};
}
function provideRolesByType(contactRolesByType) {
	return {
		provide: CONTACT_ROLES_BY_TYPE,
		useValue: contactRolesByType
	};
}
//#endregion
//#region node_modules/.pnpm/@sneat+app@0.24.0_c4314b47cb3760c3b7910bb0186ffcc7/node_modules/@sneat/app/esm2022/lib/capacitator-http.service.js
var CapacitorHttpInterceptor = class CapacitorHttpInterceptor {
	intercept(req, next) {
		if (Capacitor.isNativePlatform()) return this.handleByCapacitorHttp(req);
		else return next.handle(req);
	}
	handleByCapacitorHttp(req) {
		const request = {
			method: req.method,
			url: req.url,
			headers: req.headers.keys().reduce((acc, key) => ({
				...acc,
				[key]: req.headers.get(key) || ""
			}), {}),
			params: req.params.keys().reduce((acc, key) => ({
				...acc,
				[key]: req.params.get(key) || ""
			}), {}),
			data: req.body
		};
		return from(CapacitorHttp.request({ ...request })).pipe(map((response) => new HttpResponse({
			status: response.status,
			body: response.data
		})), catchError((error) => throwError(() => new HttpErrorResponse({
			status: error.status,
			statusText: error.error,
			url: req.url
		}))));
	}
	static {
		this.ɵfac = function CapacitorHttpInterceptor_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CapacitorHttpInterceptor)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: CapacitorHttpInterceptor,
			factory: CapacitorHttpInterceptor.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CapacitorHttpInterceptor, [{ type: Injectable }], null, null);
})();
//#endregion
export { AppComponentService, BaseAppComponent, CONTACT_ROLES_BY_TYPE, CapacitorHttpInterceptor, PageTitleService, SneatBaseAppComponent, SneatTitleStrategy, SplashScreen, StatusBar, appEnvironmentConfig, appSpecificConfig, emulatorEnvironmentConfig, environmentConfig, firebaseProjectId, getAngularFireProviders, getRouteTitle, getStandardSneatImports, getStandardSneatProviders, isLocalhost, provideAppInfo, provideFireApp, provideRolesByType };
