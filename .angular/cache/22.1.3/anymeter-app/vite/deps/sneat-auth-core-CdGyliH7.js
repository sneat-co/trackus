import { Ci as runInInjectionContext, U as InjectionToken, W as Injector, oa as ɵɵdefineInjectable, sa as ɵɵdefineInjector, ua as ɵɵinject, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Nn as NgModule, Oi as setClassMetadata, Va as ɵɵdefineNgModule, bn as Inject, xn as Injectable } from "./core-IEeiALod.js";
import { D as shareReplay, Mn as from, O as share, Qn as Subject, Xn as ReplaySubject, Zn as BehaviorSubject, gt as distinctUntilChanged, jn as of, vn as map } from "./esm5-qvI8PXzX.js";
import { a as getAuth, d as signInWithCredential, t as Auth } from "./angular-fire-auth-CoU2KF9c.js";
import { st as Router } from "./router-C2cUJRl8.js";
import { C as doc, Z as onSnapshot, t as Firestore, u as collection } from "./angular-fire-firestore-DCR0asCo.js";
import { I as excludeUndefined, n as ErrorLogger, r as EnvConfigToken, t as AnalyticsService } from "./sneat-core-BJS6YnLH.js";
import { SneatApiService } from "./@sneat_api.js";
import { B as unlink, I as signInWithEmailLink, P as signInWithCustomToken, R as signInWithPopup, T as linkWithPopup, X as registerPlugin, i as GoogleAuthProvider, n as FacebookAuthProvider, o as OAuthProvider, q as Capacitor, r as GithubAuthProvider, z as signInWithRedirect } from "./index.esm-Ct_48lif.js";
//#region node_modules/.pnpm/@capacitor-firebase+authentication@8.3.0_@capacitor+core@8.5.0_firebase@12.17.1/node_modules/@capacitor-firebase/authentication/dist/esm/index.js
var FirebaseAuthentication = registerPlugin("FirebaseAuthentication", { web: () => import("./web-DU_U1B9N.js").then((m) => new m.FirebaseAuthenticationWeb()) });
//#endregion
//#region node_modules/.pnpm/@sneat+random@0.0.4_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1._f49bdfe0c24651d84bc73854a869d6f4/node_modules/@sneat/random/fesm2020/sneat-random.mjs
var RANDOM_ID_OPTIONS = new InjectionToken("random ID options");
var digits = "0123456789";
var upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var lowerLetters = "abcdefghijklmnopqrstuvwxyz";
function newRandomId(options) {
	const chars = (options?.digits ? digits : "") + (options?.lowerCaseLetters ? lowerLetters : "") + (options?.upperCaseLetters ? upperLetters : "") || "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	const id = [];
	const len = options?.len || 20;
	for (let i = 0; i < len; i++) id.push(chars.charAt(Math.floor(Math.random() * chars.length)));
	return id.join("");
}
var RandomIdService = class {
	constructor(options) {
		this.options = options;
	}
	newRandomId(options) {
		return newRandomId(options && this.options ? {
			...this.options,
			...options
		} : this.options);
	}
};
RandomIdService.ɵfac = function RandomIdService_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || RandomIdService)(ɵɵinject(RANDOM_ID_OPTIONS));
};
RandomIdService.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
	token: RandomIdService,
	factory: RandomIdService.ɵfac
});
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RandomIdService, [{ type: Injectable }], function() {
		return [{
			type: void 0,
			decorators: [{
				type: Inject,
				args: [RANDOM_ID_OPTIONS]
			}]
		}];
	}, null);
})();
var RandomModule = class {};
RandomModule.ɵfac = function RandomModule_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || RandomModule)();
};
RandomModule.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({ type: RandomModule });
RandomModule.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ providers: [RandomIdService] });
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RandomModule, [{
		type: NgModule,
		args: [{ providers: [RandomIdService] }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/sneat-auth-state-service.js
var AuthStatuses;
(function(AuthStatuses) {
	AuthStatuses["authenticating"] = "authenticating";
	AuthStatuses["authenticated"] = "authenticated";
	AuthStatuses["notAuthenticated"] = "notAuthenticated";
})(AuthStatuses || (AuthStatuses = {}));
var initialAuthStatus = AuthStatuses.authenticating;
var initialSneatAuthState = { status: initialAuthStatus };
var SneatAuthStateService = class SneatAuthStateService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.analyticsService = inject(AnalyticsService);
		this.fbAuth = inject(Auth);
		this.signInMethod = inject(EnvConfigToken, { optional: true })?.signInMethod ?? "popup";
		this.id = newRandomId({ len: 5 });
		this.authStatus$ = new BehaviorSubject(initialAuthStatus);
		this.authStatus = this.authStatus$.asObservable().pipe(distinctUntilChanged());
		this.authUser$ = new BehaviorSubject(void 0);
		this.authUser = this.authUser$.asObservable();
		this.authState$ = new BehaviorSubject(initialSneatAuthState);
		this.authState = this.authState$.asObservable().pipe(shareReplay(1));
		const errorLogger = this.errorLogger;
		this.fbAuth.onIdTokenChanged({
			next: (firebaseUser) => {
				const status = firebaseUser ? AuthStatuses.authenticated : AuthStatuses.notAuthenticated;
				if (firebaseUser && this.authState$.value?.user?.uid !== firebaseUser?.uid) this.analyticsService.identify(firebaseUser.uid);
				firebaseUser?.getIdToken().then((token) => {
					const current = this.authState$.value || {};
					this.authState$.next({
						...current,
						status,
						token,
						user: this.authUser$.value
					});
					this.authStatus$.next(status);
				}).catch((err) => {
					const current = this.authState$.value || {};
					this.authState$.next({
						...current,
						err: `fbUser.getIdToken() failed: ${err}`
					});
					this.errorLogger.logError(err, "Failed in fbUser.getIdToken()");
				});
			},
			error: (err) => {
				const current = this.authState$.value || {};
				this.authState$.next({
					...current,
					err: `fbAuth.onIdTokenChanged() failed: ${err}`
				});
				errorLogger.logError(err, "failed in fbAuth.onIdTokenChanged");
			},
			complete: () => void 0
		});
		this.fbAuth.onAuthStateChanged({
			complete: () => void 0,
			next: (fbUser) => {
				const authUser = createSneatAuthUserFromFbUser(fbUser);
				const status = authUser ? AuthStatuses.authenticated : AuthStatuses.notAuthenticated;
				this.authStatus$.next(status);
				this.authUser$.next(authUser);
				this.authState$.next({
					...this.authState$.value,
					user: authUser,
					status
				});
			},
			error: (err) => {
				this.errorLogger.logError(err, "failed to retrieve Firebase auth user information");
				const current = this.authState$.value || {};
				this.authState$.next({
					...current,
					err: `fbAuth.onAuthStateChanged() failed: ${err}`
				});
			}
		});
	}
	signOut() {
		return this.fbAuth.signOut();
	}
	signInWithToken(token) {
		return signInWithCustomToken(this.fbAuth, token);
	}
	signInWithEmailLink(email) {
		return from(signInWithEmailLink(this.fbAuth, email));
	}
	async signInOnNativeLayer(authProviderID) {
		let signInResult;
		const o = { skipNativeAuth: true };
		switch (authProviderID) {
			case "google.com":
				signInResult = await FirebaseAuthentication.signInWithGoogle(o);
				break;
			case "apple.com":
				signInResult = await FirebaseAuthentication.signInWithApple(o);
				break;
			case "facebook.com":
				signInResult = await FirebaseAuthentication.signInWithFacebook(o);
				break;
			case "microsoft.com":
				signInResult = await FirebaseAuthentication.signInWithMicrosoft(o);
				break;
			default: return Promise.reject("unsupported auth provider: " + authProviderID);
		}
		const userCredential = await this.authenticateOnWebviewLayer(authProviderID, signInResult);
		return Promise.resolve(userCredential);
	}
	async authenticateOnWebviewLayer(authProviderID, signInResult) {
		const credential = new OAuthProvider(authProviderID).credential({
			idToken: signInResult.credential?.idToken,
			accessToken: signInResult.credential?.accessToken,
			rawNonce: signInResult.credential?.nonce
		});
		const userCredential = await signInWithCredential(getAuth(), credential);
		await userCredential.user.getIdToken();
		return Promise.resolve(userCredential);
	}
	async signInWithWebSDK(authProviderID) {
		const authProvider = getAuthProvider(authProviderID);
		if (this.signInMethod === "redirect") {
			await signInWithRedirect(this.fbAuth, authProvider);
			return;
		}
		const userCredential = await signInWithPopup(this.fbAuth, authProvider);
		return Promise.resolve(userCredential);
	}
	async linkWith(authProviderID) {
		const authProvider = getAuthProvider(authProviderID);
		if (!this.fbAuth.currentUser) return Promise.reject("no current user");
		const userCredential = await linkWithPopup(this.fbAuth.currentUser, authProvider);
		return Promise.resolve(userCredential);
	}
	async unlinkAuthProvider(authProviderID) {
		const currentUser = this.fbAuth.currentUser;
		if (currentUser) try {
			const authUser = createSneatAuthUserFromFbUser(await unlink(currentUser, authProviderID));
			this.authUser$.next(authUser);
			return Promise.resolve();
		} catch (error) {
			return Promise.reject(`Failed to unlink ${authProviderID} account:` + error);
		}
		else return Promise.reject("No user is currently signed in.");
	}
	async signInWith(authProviderID) {
		this.analyticsService.logEvent("signingInWith", { provider: authProviderID });
		try {
			if (this.isSigningInWith) return Promise.reject(/* @__PURE__ */ new Error(`a repeated call to SneatAuthStateService.signInWith(${authProviderID}) white previous sign in with ${this.isSigningInWith} is in progress`));
			let userCredential = void 0;
			if (Capacitor.isNativePlatform()) userCredential = await this.signInOnNativeLayer(authProviderID);
			else userCredential = await this.signInWithWebSDK(authProviderID);
			this.isSigningInWith = void 0;
			this.analyticsService.logEvent("signedInWith", { provider: authProviderID });
			return Promise.resolve(userCredential);
		} catch (e) {
			this.isSigningInWith = void 0;
			return Promise.reject(e);
		}
	}
	static {
		this.ɵfac = function SneatAuthStateService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatAuthStateService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatAuthStateService,
			factory: SneatAuthStateService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatAuthStateService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
function getAuthProvider(authProviderID) {
	switch (authProviderID) {
		case "google.com": return new GoogleAuthProvider();
		case "apple.com": return new OAuthProvider("apple.com");
		case "microsoft.com": return new OAuthProvider("microsoft.com");
		case "facebook.com": {
			const facebookAuthProvider = new FacebookAuthProvider();
			facebookAuthProvider.addScope("email");
			return facebookAuthProvider;
		}
		case "github.com": {
			const githubAuthProvider = new GithubAuthProvider();
			githubAuthProvider.addScope("read:user");
			githubAuthProvider.addScope("user:email");
			return githubAuthProvider;
		}
		default: throw new Error("unsupported auth provider: " + authProviderID);
	}
}
function createSneatAuthUserFromFbUser(fbUser) {
	return fbUser && {
		isAnonymous: fbUser.isAnonymous,
		emailVerified: fbUser.emailVerified,
		email: fbUser.email,
		uid: fbUser.uid,
		displayName: fbUser.displayName,
		phoneNumber: fbUser.phoneNumber,
		photoURL: fbUser.photoURL,
		providerId: fbUser.providerData?.length === 1 && fbUser.providerData[0] ? fbUser.providerData[0].providerId : fbUser.providerId,
		providerData: fbUser.providerData
	};
}
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/login-required-service.service.js
var LoginRequiredServiceService = class LoginRequiredServiceService {
	constructor() {
		inject(SneatAuthStateService).authState.subscribe(() => {});
	}
	static {
		this.ɵfac = function LoginRequiredServiceService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || LoginRequiredServiceService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: LoginRequiredServiceService,
			factory: LoginRequiredServiceService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginRequiredServiceService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/private-token-store.service.js
var tokenKey = (domain, projectId) => `private/tokens/${domain}/${projectId}`;
var canceledByUser = "canceled by user";
var PrivateTokenStoreService = class PrivateTokenStoreService {
	getPrivateToken(domain, projectId) {
		const key = tokenKey(domain, projectId);
		let token = localStorage.getItem(key);
		if (token) return of(token);
		const subj = new Subject();
		setTimeout(() => {
			token = prompt(`Please provide access token for ${domain}:`);
			if (token) {
				localStorage.setItem(key, token);
				subj.next(token);
			} else subj.error(canceledByUser);
		}, 1);
		return subj.asObservable();
	}
	static {
		this.ɵfac = function PrivateTokenStoreService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || PrivateTokenStoreService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: PrivateTokenStoreService,
			factory: PrivateTokenStoreService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PrivateTokenStoreService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/sneat-auth.interface.js
var LoginEventsHandler = new InjectionToken("ILoginEventsHandler");
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/sneat-auth-guard.js
/**
* Strip the document's `<base href>` prefix from a browser pathname, returning a
* router-relative path.
*
* Apps mounted under a base href (e.g. `/app/` in the Sneat site-hosting
* pattern) have a `location.pathname` of `/app/new-game`, but the Angular Router
* matches routes relative to the base href (`new-game`). Feeding the un-stripped
* pathname back into the router after login fails to match any route (NG04002).
*/
function routerRelativePath(pathname) {
	const baseHref = document.querySelector("base")?.getAttribute("href") ?? "/";
	if (baseHref === "/" || baseHref === "") return pathname;
	const base = baseHref.replace(/\/$/, "");
	if (pathname === base) return "/";
	if (pathname.startsWith(base + "/")) return pathname.slice(base.length);
	return pathname;
}
var redirectToLoginIfNotSignedIn = map((user) => {
	if (user) return true;
	const path = routerRelativePath(location.pathname);
	let url = "/login";
	if (path != "/") url += "#" + path;
	return url;
});
var SneatAuthGuard = class SneatAuthGuard {
	constructor() {
		this.router = inject(Router);
		this.auth = inject(Auth);
	}
	canLoad(_route, _segments) {
		return true;
	}
	canActivate(_route, _state) {
		return true;
	}
	canActivateChild(_childRoute, _state) {
		return true;
	}
	static {
		this.ɵfac = function SneatAuthGuard_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatAuthGuard)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatAuthGuard,
			factory: SneatAuthGuard.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatAuthGuard, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var canLoad = (pipe) => ({
	canLoad: [SneatAuthGuard],
	data: { authCanLoadGuardPipe: pipe }
});
var SNEAT_AUTH_GUARDS = {
	canActivate: [SneatAuthGuard],
	canLoad: [SneatAuthGuard]
};
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/telegram-auth.service.js
var TelegramAuthService = class TelegramAuthService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.authStateService = inject(SneatAuthStateService);
		this.sneatApiService = inject(SneatApiService);
	}
	authenticateIfTelegramWebApp() {
		const telegramWebApp = window.Telegram?.WebApp;
		if (telegramWebApp?.initData) this.sneatApiService.postAsAnonymous("auth/login-from-telegram-miniapp", telegramWebApp?.initData).subscribe({
			next: (response) => {
				this.authStateService.signInWithToken(response.token).then(() => {
					telegramWebApp.ready();
				}).catch(this.errorLogger.logErrorHandler("Failed to sign-in to Firebase auth with a token issued for telegram web-app credentials"));
			},
			error: this.errorLogger.logErrorHandler("Failed to get Firebase auth token issued using telegram web-app credentials")
		});
	}
	static {
		this.ɵfac = function TelegramAuthService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TelegramAuthService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TelegramAuthService,
			factory: TelegramAuthService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TelegramAuthService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/user/user-record.service.js
var UserRecordService = class UserRecordService {
	constructor() {
		this.sneatApiService = inject(SneatApiService);
	}
	initUserRecord(request) {
		if (!request.ianaTimezone) request = {
			...request,
			ianaTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone
		};
		request = excludeUndefined(request);
		this.initUserRecord$ = this.sneatApiService.post("users/init_user_record", request).pipe(share());
		return this.initUserRecord$;
	}
	static {
		this.ɵfac = function UserRecordService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserRecordService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: UserRecordService,
			factory: UserRecordService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserRecordService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-core@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@2_453159589cc515a1b01b8358778e5fcc/node_modules/@sneat/auth-core/esm2022/lib/user/sneat-user.service.js
var UsersCollection = "users";
var SneatUserService = class SneatUserService {
	unsubscribeFromUserDoc(_from) {
		if (this._unsubscribeFromUserDoc) {
			this._unsubscribeFromUserDoc();
			this._unsubscribeFromUserDoc = void 0;
		}
	}
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.sneatApiService = inject(SneatApiService);
		this.userRecordService = inject(UserRecordService);
		this.injector = inject(Injector);
		this.userDocRef = (uid) => runInInjectionContext(this.injector, () => doc(this.userCollection, uid));
		this.userChanged$ = new ReplaySubject(1);
		this.userChanged = this.userChanged$.asObservable();
		this.userState$ = new BehaviorSubject(initialSneatAuthState);
		this.userState = this.userState$.asObservable();
		this.onAuthStateChanged = (authState) => {
			if (authState.user) this.onUserSignedIn(authState);
			else {
				this.userState$.next(authState);
				this.userChanged$.next(void 0);
				this.onUserSignedOut();
			}
		};
		const afs = inject(Firestore);
		const sneatAuthStateService = inject(SneatAuthStateService);
		this.userCollection = collection(afs, UsersCollection);
		sneatAuthStateService.authState.subscribe({
			next: this.onAuthStateChanged,
			error: this.errorLogger.logErrorHandler("failed to get sneat auth state")
		});
	}
	get currentUserID() {
		return this.uid;
	}
	setUserCountry(countryID) {
		return this.sneatApiService.post("users/set_user_country", { countryID });
	}
	onUserSignedIn(authState) {
		const authUser = authState.user;
		if (authUser?.email && authUser.emailVerified) this.$userTitle = authUser.email;
		if (this.uid === authUser?.uid) return;
		this.unsubscribeFromUserDoc("onUserSignedIn()");
		if (!authUser) {
			if (this.userState$.value?.record !== null) this.userState$.next({ ...this.userState$.value });
			return;
		}
		const { uid } = authUser;
		this.uid = uid;
		this.userState$.next({ ...authState });
		this.userChanged$.next(uid);
		this.watchUserRecord(uid, authState);
	}
	watchUserRecord(uid, authState) {
		this.unsubscribeFromUserDoc("whatUserRecord()");
		setTimeout(() => {
			try {
				const userDocRef = this.userDocRef(uid);
				this._unsubscribeFromUserDoc = runInInjectionContext(this.injector, () => onSnapshot(userDocRef, {
					next: (userDocSnapshot) => {
						this.onAuthStateChanged(authState);
						this.userDocChanged(userDocSnapshot, authState);
					},
					error: (err) => {
						console.error(`SneatUserService.watchUserRecord(uid=${uid}) => failed:`, err);
					}
				}));
			} catch (err) {
				console.error(`SneatUserService.watchUserRecord(uid=${uid}) => Failed to setup watcher for user record::`, err);
				return;
			}
		}, 100);
	}
	userDocChanged(userDocSnapshot, authState) {
		if (userDocSnapshot.ref.id !== this.uid) {
			console.error("userDocSnapshot.ref.id !== this.uid - Should always be equal as we unsubscribe if uid changes");
			return;
		}
		const authUser = authState.user;
		if (authUser && !userDocSnapshot.exists()) this.initUserRecordFromAuthUser(authUser);
		const userRecord = userDocSnapshot.exists() ? userDocSnapshot.data() : authUser ? { title: authUser.displayName || authUser.email || authUser.uid } : null;
		this.userState$.next({
			...authState,
			record: userRecord
		});
	}
	initUserRecordFromAuthUser(authUser) {
		let request = {
			email: authUser.email || void 0,
			emailIsVerified: authUser.emailVerified,
			authProvider: authUser?.providerId
		};
		if (authUser?.displayName) request = {
			...request,
			names: { fullName: authUser.displayName }
		};
		this.userRecordService.initUserRecord(request).subscribe({
			next: (_userDto) => {},
			error: this.errorLogger.logErrorHandler("failed to create user record")
		});
	}
	onUserSignedOut() {
		this.uid = void 0;
		this.unsubscribeFromUserDoc("onUserSignedOut()");
	}
	static {
		this.ɵfac = function SneatUserService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatUserService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatUserService,
			factory: SneatUserService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatUserService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [], null);
})();
//#endregion
export { SneatAuthGuard as a, LoginEventsHandler as c, LoginRequiredServiceService as d, AuthStatuses as f, RandomIdService as g, RANDOM_ID_OPTIONS as h, SNEAT_AUTH_GUARDS as i, PrivateTokenStoreService as l, initialSneatAuthState as m, UserRecordService as n, canLoad as o, SneatAuthStateService as p, TelegramAuthService as r, redirectToLoginIfNotSignedIn as s, SneatUserService as t, canceledByUser as u };
