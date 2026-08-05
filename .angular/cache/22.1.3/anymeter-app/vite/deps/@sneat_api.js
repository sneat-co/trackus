import { Ci as runInInjectionContext, U as InjectionToken, oa as ɵɵdefineInjectable, sa as ɵɵdefineInjector, ua as ɵɵinject, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Nn as NgModule, Oi as setClassMetadata, Rn as Optional, Va as ɵɵdefineNgModule, bn as Inject, xn as Injectable } from "./core-IEeiALod.js";
import { An as throwError, Mn as from, Qn as Subject, vn as map } from "./esm5-qvI8PXzX.js";
import { s as onIdTokenChanged, t as Auth } from "./angular-fire-auth-CoU2KF9c.js";
import { v as HttpClient, x as HttpHeaders, y as HttpClientModule } from "./platform-browser-BYdF9Pnk.js";
import { C as doc, L as getDoc, Z as onSnapshot, nt as query, q as limit, yt as where } from "./angular-fire-firestore-DCR0asCo.js";
import { q as parseStoreRef } from "./sneat-core-BJS6YnLH.js";
//#region node_modules/.pnpm/@sneat+api@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0__75514b3042b70af41505c89fd0468493/node_modules/@sneat/api/esm2022/lib/sneat-api.module.js
var SneatApiModule = class SneatApiModule {
	static {
		this.ɵfac = function SneatApiModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatApiModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: SneatApiModule,
			imports: [HttpClientModule]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ imports: [HttpClientModule] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatApiModule, [{
		type: NgModule,
		args: [{
			imports: [HttpClientModule],
			providers: []
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+api@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0__75514b3042b70af41505c89fd0468493/node_modules/@sneat/api/esm2022/lib/sneat-api-service.js
var userIsNotAuthenticatedNoFirebaseToken = "User is not authenticated yet - no Firebase ID token";
var SneatApiAuthTokenProvider = new InjectionToken("SneatApiAuthTokenProvider");
var SneatApiBaseUrl = new InjectionToken("SneatApiBaseUrl");
var DefaultSneatAppApiBaseUrl = "https://api.sneat.cloud/v0/";
var SneatApiService = class SneatApiService {
	constructor(httpClient, baseUrl, afAuth) {
		this.httpClient = httpClient;
		this.afAuth = afAuth;
		this.destroyed = new Subject();
		this.setApiAuthToken = (token) => {
			this.authToken = token;
		};
		this.baseUrl = baseUrl ?? "https://api.sneat.cloud/v0/";
		onIdTokenChanged(this.afAuth, {
			next: (user) => {
				user?.getIdToken().then(this.setApiAuthToken).catch((err) => console.error("getIdToken() error:", err));
			},
			error: (error) => {
				console.error("onIdTokenChanged() error:", error);
			},
			complete: () => void 0
		});
	}
	ngOnDestroy() {
		this.destroyed.next();
		this.destroyed.complete();
	}
	post(endpoint, body) {
		const url = this.baseUrl + endpoint;
		return this.errorIfNotAuthenticated() || this.httpClient.post(url, body, { headers: this.headers() });
	}
	put(endpoint, body) {
		return this.errorIfNotAuthenticated() || this.httpClient.put(this.baseUrl + endpoint, body, { headers: this.headers() });
	}
	get(endpoint, params) {
		return this.errorIfNotAuthenticated() || this.httpClient.get(this.baseUrl + endpoint, {
			headers: this.headers(),
			params
		});
	}
	getAsAnonymous(endpoint, params) {
		return this.httpClient.get(this.baseUrl + endpoint, { params });
	}
	postAsAnonymous(endpoint, body) {
		const url = this.baseUrl + endpoint;
		return this.httpClient.post(url, body);
	}
	delete(endpoint, params, body) {
		const url = this.baseUrl + endpoint;
		return this.errorIfNotAuthenticated() || this.httpClient.delete(url, {
			params,
			headers: this.headers(),
			body
		});
	}
	errorIfNotAuthenticated() {
		return !this.authToken && throwError(() => userIsNotAuthenticatedNoFirebaseToken) || void 0;
	}
	headers() {
		let headers = new HttpHeaders();
		if (this.authToken) headers = headers.append("Authorization", "Bearer " + this.authToken);
		return headers;
	}
	static {
		this.ɵfac = function SneatApiService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatApiService)(ɵɵinject(HttpClient), ɵɵinject(SneatApiBaseUrl, 8), ɵɵinject(Auth));
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatApiService,
			factory: SneatApiService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatApiService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], () => [
		{ type: HttpClient },
		{
			type: void 0,
			decorators: [{
				type: Inject,
				args: [SneatApiBaseUrl]
			}, { type: Optional }]
		},
		{ type: Auth }
	], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+api@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0__75514b3042b70af41505c89fd0468493/node_modules/@sneat/api/esm2022/lib/sneat-api-service-factory.js
var getStoreUrl = (storeId) => {
	if (storeId === "firestore") {
		const v = "http://localhost:4300/v0";
		return v.endsWith("/") ? v.substring(0, 23) : v;
	}
	if (!storeId || storeId.match(/https?:\/\//)) return storeId;
	if (storeId.startsWith("http-")) return storeId.replace("http-", "http://");
	if (storeId.startsWith("https-")) return storeId.replace("https-", "https://");
	const a = storeId.split(":");
	storeId = `//${a[0]}:${a[1]}`;
	if (a[2]) storeId += ":" + a[2];
	return storeId;
};
var SneatApiServiceFactory = class SneatApiServiceFactory {
	constructor() {
		this.services = {};
	}
	getSneatApiService(storeId) {
		if (!storeId) throw new Error("storeRef is a required parameter, got empty: " + typeof storeId);
		const storeRef = parseStoreRef(storeId);
		if (!storeRef.type) throw new Error("storeRef.type is a required parameter, got empty: " + typeof storeRef.type);
		const id = `${storeRef.type}:${storeRef.url}`;
		let service = this.services[id];
		if (service) return service;
		switch (storeRef.type) {
			case "firestore":
				this.services[id] = service = inject(SneatApiService);
				return service;
			default: throw new Error("unknown store type: " + storeRef.type);
		}
	}
	static {
		this.ɵfac = function SneatApiServiceFactory_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatApiServiceFactory)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatApiServiceFactory,
			factory: SneatApiServiceFactory.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatApiServiceFactory, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+api@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0__75514b3042b70af41505c89fd0468493/node_modules/@sneat/api/esm2022/lib/sneat-firestore.service.js
var SneatFirestoreService = class {
	constructor(injector, dto2brief = (id, dto) => ({
		...dto,
		id
	})) {
		this.injector = injector;
		this.dto2brief = dto2brief;
		if (!dto2brief) throw new Error("dto2brief is required");
	}
	watchByID(collection, id) {
		const docRef = runInInjectionContext(this.injector, () => doc(collection, id));
		return this.watchByDocRef(docRef);
	}
	watchByDocRef(docRef) {
		return runInInjectionContext(this.injector, () => {
			const subj = new Subject();
			onSnapshot(docRef, (snapshot) => subj.next(snapshot), (err) => subj.error(err), () => subj.complete());
			return subj.asObservable().pipe(map((changes) => docSnapshotToDto(docRef.id, this.dto2brief, changes)));
		});
	}
	getByDocRef(docRef) {
		return from(getDoc(docRef)).pipe(map((changes) => docSnapshotToDto(docRef.id, this.dto2brief, changes)));
	}
	watchSnapshotsByFilter(collectionRef, queryArgs) {
		const operator = (f) => f.field.endsWith("IDs") ? "array-contains" : f.operator;
		const q = query(collectionRef, ...(queryArgs?.filter || []).map((f) => where(f.field, operator(f), f.value)), ...queryArgs?.orderBy || [], ...queryArgs?.limit ? [limit(queryArgs.limit)] : []);
		const subj = new Subject();
		onSnapshot(q, subj);
		return subj;
	}
	watchByFilter(collectionRef, queryArgs) {
		return this.watchSnapshotsByFilter(collectionRef, queryArgs).pipe(map((querySnapshot) => {
			return querySnapshot.docs.map(this.docSnapshotToContext.bind(this));
		}));
	}
	docSnapshotsToContext(docSnapshots) {
		return docSnapshots.map((doc) => {
			return this.docSnapshotToContext(doc);
		});
	}
	docSnapshotToContext(doc) {
		const { id } = doc;
		const dto = doc.data();
		return {
			id,
			dto,
			brief: dto && this.dto2brief(id, dto)
		};
	}
};
function docSnapshotToDto(id, dto2brief, docSnapshot) {
	if (!docSnapshot.exists) return {
		id,
		brief: null,
		dbo: null
	};
	const dto = docSnapshot.data();
	return {
		id,
		dbo: dto,
		brief: dto ? dto2brief(id, dto) : void 0
	};
}
//#endregion
export { DefaultSneatAppApiBaseUrl, SneatApiAuthTokenProvider, SneatApiBaseUrl, SneatApiModule, SneatApiService, SneatApiServiceFactory, SneatFirestoreService, docSnapshotToDto, getStoreUrl };
