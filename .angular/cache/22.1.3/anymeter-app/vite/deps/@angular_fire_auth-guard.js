import { oa as ɵɵdefineInjectable, sa as ɵɵdefineInjector, ua as ɵɵinject } from "./_resource-chunk-CdkAcUsr.js";
import { Nn as NgModule, Oi as setClassMetadata, Va as ɵɵdefineNgModule, xn as Injectable } from "./core-IEeiALod.js";
import { Ct as take, b as switchMap, ir as pipe, jn as of, vn as map } from "./esm5-qvI8PXzX.js";
import { A as registerVersion, f as user, t as Auth, y as VERSION } from "./angular-fire-auth-CoU2KF9c.js";
import { st as Router } from "./router-C2cUJRl8.js";
//#region node_modules/.pnpm/@angular+fire@20.0.1_5ccff33fa3232a0c7a8a7fa07db22724/node_modules/@angular/fire/fesm2022/angular-fire-auth-guard.mjs
var loggedIn = map((user) => !!user);
var AuthGuard = class AuthGuard {
	router;
	auth;
	constructor(router, auth) {
		this.router = router;
		this.auth = auth;
	}
	canActivate = (next, state) => {
		const authPipeFactory = next.data.authGuardPipe || (() => loggedIn);
		return user(this.auth).pipe(take(1), authPipeFactory(next, state), map((can) => {
			if (typeof can === "boolean") return can;
			else if (Array.isArray(can)) return this.router.createUrlTree(can);
			else return this.router.parseUrl(can);
		}));
	};
	static ɵfac = function AuthGuard_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AuthGuard)(ɵɵinject(Router), ɵɵinject(Auth));
	};
	static ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
		token: AuthGuard,
		factory: AuthGuard.ɵfac,
		providedIn: "any"
	});
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthGuard, [{
		type: Injectable,
		args: [{ providedIn: "any" }]
	}], () => [{ type: Router }, { type: Auth }], null);
})();
var canActivate = (pipe) => ({
	canActivate: [AuthGuard],
	data: { authGuardPipe: pipe }
});
var isNotAnonymous = map((user) => !!user && !user.isAnonymous);
var idTokenResult = switchMap((user) => user ? user.getIdTokenResult() : of(null));
var emailVerified = map((user) => !!user && user.emailVerified);
var customClaims = pipe(idTokenResult, map((idTokenResult) => idTokenResult ? idTokenResult.claims : []));
var hasCustomClaim = (claim) => pipe(customClaims, map((claims) => claims.hasOwnProperty(claim)));
var redirectUnauthorizedTo = (redirect) => pipe(loggedIn, map((loggedIn) => loggedIn || redirect));
var redirectLoggedInTo = (redirect) => pipe(loggedIn, map((loggedIn) => loggedIn && redirect || true));
var AuthGuardModule = class AuthGuardModule {
	constructor() {
		registerVersion("angularfire", VERSION.full, "auth-guard");
	}
	static ɵfac = function AuthGuardModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || AuthGuardModule)();
	};
	static ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({ type: AuthGuardModule });
	static ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ providers: [AuthGuard] });
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthGuardModule, [{
		type: NgModule,
		args: [{ providers: [AuthGuard] }]
	}], () => [], null);
})();
//#endregion
export { AuthGuard, AuthGuardModule, canActivate, customClaims, emailVerified, hasCustomClaim, idTokenResult, isNotAnonymous, loggedIn, redirectLoggedInTo, redirectUnauthorizedTo };
