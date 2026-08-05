import { Bi as signal, I as EventEmitter, c as computed, ga as ɵɵrestoreView, ha as ɵɵresetView, oa as ɵɵdefineInjectable, xr as inject, yn as effect } from "./_resource-chunk-CdkAcUsr.js";
import { As as ɵɵtextInterpolate1, Bn as Pipe, Fo as ɵɵnextContext, Gs as ɵɵviewQuery, Gt as ChangeDetectionStrategy, Ha as ɵɵdefinePipe, Hs as ɵɵtwoWayListener, Io as ɵɵpipe, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Lo as ɵɵpipeBind1, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, Po as ɵɵloadQuery, S as ViewChild, Sn as Input, Us as ɵɵtwoWayProperty, Vs as ɵɵtwoWayBindingSet, Wo as ɵɵproperty, X as input, Xa as ɵɵdomElementStart, Ya as ɵɵdomElementEnd, Yi as ɵɵadvance, ao as ɵɵelementStart, as as ɵɵrepeater, do as ɵɵgetCurrentView, eo as ɵɵelement, fa as ɵɵcontrol, fo as ɵɵgetInheritedFactory, io as ɵɵelementEnd, js as ɵɵtextInterpolate2, ks as ɵɵtextInterpolate, la as ɵɵconditionalCreate, ma as ɵɵdeclareLet, ns as ɵɵqueryRefresh, os as ɵɵrepeaterCreate, pa as ɵɵcontrolCreate, qi as ɵɵNgOnChangesFeature, rs as ɵɵreadContextLet, sa as ɵɵconditional, xn as Injectable, xs as ɵɵstoreLet, za as ɵɵdefineComponent, zn as Output } from "./core-IEeiALod.js";
import { Jt as race, g as takeUntil, vn as map, wn as firstValueFrom } from "./esm5-qvI8PXzX.js";
import { P as JsonPipe } from "./common-BP9C8LX3.js";
import { v as HttpClient, x as HttpHeaders } from "./platform-browser-BYdF9Pnk.js";
import { f as RouterLink, m as RouterModule } from "./router-C2cUJRl8.js";
import { FormsModule, NgControlStatus, NgModel } from "./@angular_forms.js";
import { At as IonSelectOption, D as IonDatetime, E as IonContent, F as IonIcon, H as IonItem, J as IonLabel, Mt as IonSpinner, Ot as IonSelect, P as IonHeader, S as IonCardTitle, Tt as IonSegmentButton, U as IonItemDivider, Vt as IonTitle, Wt as IonToolbar, Y as IonList, Yt as PopoverController, _ as IonButtons, b as IonCardHeader, g as IonButton, jt as IonSkeletonText, qt as ModalController, v as IonCard, wt as IonSegment, y as IonCardContent, z as IonInput, zt as IonTextarea } from "./ionic-angular-standalone-It7wO93k.js";
import { a as animateChild, d as transition, f as trigger, i as animate, l as state, o as group, s as query, u as style } from "./_private_export-chunk-BeT1MV7C.js";
import { n as ErrorLogger } from "./sneat-core-BJS6YnLH.js";
import { t as SneatUserService } from "./sneat-auth-core-CdGyliH7.js";
import { ClassName, SelectFromListComponent, SelectorBaseService, SneatBaseComponent } from "./@sneat_ui.js";
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/app-version/build-info.js
var buildInfo = {
	gitHash: "gitHash t0be$et",
	buildTimestamp: "timestamp t0be$et"
};
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/app-version/app-version.component.js
var AppVersionComponent = class AppVersionComponent {
	constructor() {
		this.buildInfo = buildInfo;
	}
	static {
		this.ɵfac = function AppVersionComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || AppVersionComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: AppVersionComponent,
			selectors: [["sneat-app-version"]],
			decls: 5,
			vars: 2,
			consts: [["color", "light"], [
				"label",
				"Build:",
				"color",
				"medium",
				"readonly",
				"true",
				"disabled",
				"true",
				3,
				"value",
				"title"
			]],
			template: function AppVersionComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item-divider", 0)(1, "ion-label");
					ɵɵtext(2, "App version");
					ɵɵelementEnd()();
					ɵɵelementStart(3, "ion-item");
					ɵɵelement(4, "ion-input", 1);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵadvance(4);
					ɵɵproperty("value", ctx.buildInfo.gitHash.substring(0, 7) + " @ " + ctx.buildInfo.buildTimestamp)("title", ctx.buildInfo.gitHash);
				}
			},
			dependencies: [
				IonItemDivider,
				IonLabel,
				IonItem,
				IonInput
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppVersionComponent, [{
		type: Component,
		args: [{
			selector: "sneat-app-version",
			imports: [
				IonItemDivider,
				IonLabel,
				IonItem,
				IonInput
			],
			template: "<ion-item-divider color=\"light\">\n  <ion-label>App version</ion-label>\n</ion-item-divider>\n<ion-item>\n  <ion-input\n    label=\"Build:\"\n    color=\"medium\"\n    readonly=\"true\"\n    disabled=\"true\"\n    [value]=\"\n      buildInfo.gitHash.substring(0, 7) + ' @ ' + buildInfo.buildTimestamp\n    \"\n    [title]=\"buildInfo.gitHash\"\n  />\n</ion-item>\n"
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/gender.pipes.js
var GenderIconNamePipe = class GenderIconNamePipe {
	transform(gender) {
		switch (gender) {
			case "male": return "man-outline";
			case "female": return "woman-outline";
			case "other": return "person-circle-outline";
			case "unknown": return "person-outline";
			case "undisclosed": return "person";
		}
		return "person-outline";
	}
	static {
		this.ɵfac = function GenderIconNamePipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || GenderIconNamePipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "genderIconName",
			type: GenderIconNamePipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GenderIconNamePipe, [{
		type: Pipe,
		args: [{ name: "genderIconName" }]
	}], null, null);
})();
var GenderEmojiPipe = class GenderEmojiPipe {
	transform(gender) {
		switch (gender) {
			case "male": return "man-outline";
			case "female": return "woman-outline";
		}
		return "person-outline";
	}
	static {
		this.ɵfac = function GenderEmojiPipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || GenderEmojiPipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "genderEmoji",
			type: GenderEmojiPipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GenderEmojiPipe, [{
		type: Pipe,
		args: [{ name: "genderEmoji" }]
	}], null, null);
})();
function genderColor(gender) {
	switch (gender) {
		case "male": return "primary";
		case "female": return "danger";
		case "other": return "warning";
		case "unknown": return "medium";
		case "undisclosed": return "medium";
	}
	return "dark";
}
var GenderColorPipe = class GenderColorPipe {
	constructor() {
		this.transform = genderColor;
	}
	static {
		this.ɵfac = function GenderColorPipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || GenderColorPipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "genderColor",
			type: GenderColorPipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GenderColorPipe, [{
		type: Pipe,
		args: [{ name: "genderColor" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/team-emoji.pipe.js
var SpaceEmojiPipe = class SpaceEmojiPipe {
	transform(communeType) {
		switch (communeType) {
			case "family": return "👨‍👩‍👧‍👦";
			case "cohabit": return "🤝";
			case "sport_club": return "⚽";
			case "educator": return "💃";
			case "realtor": return "🏘️";
			case "parish": return "⛪";
			case "personal": return "🕶️";
			default: return;
		}
	}
	static {
		this.ɵfac = function SpaceEmojiPipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SpaceEmojiPipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "spaceEmoji",
			type: SpaceEmojiPipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpaceEmojiPipe, [{
		type: Pipe,
		args: [{ name: "spaceEmoji" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/long-month-name.pipe.js
var LongMonthNamePipe = class LongMonthNamePipe {
	transform(month) {
		switch (month) {
			case 0: return "January";
			case 1: return "February";
			case 2: return "March";
			case 3: return "April";
			case 4: return "May";
			case 5: return "June";
			case 6: return "July";
			case 7: return "August";
			case 8: return "September";
			case 9: return "October";
			case 10: return "November";
			case 11: return "December";
			default: return "" + month;
		}
	}
	static {
		this.ɵfac = function LongMonthNamePipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || LongMonthNamePipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "longMonthName",
			type: LongMonthNamePipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LongMonthNamePipe, [{
		type: Pipe,
		args: [{ name: "longMonthName" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/short-month-name.pipe.js
var shortMonthNamesByNumber = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var ShortMonthNamePipe = class ShortMonthNamePipe {
	transform(month) {
		if (month !== void 0 && month >= 0 && month <= 11) return shortMonthNamesByNumber[month];
		return "" + month;
	}
	static {
		this.ɵfac = function ShortMonthNamePipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || ShortMonthNamePipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "shortMonthName",
			type: ShortMonthNamePipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShortMonthNamePipe, [{
		type: Pipe,
		args: [{ name: "shortMonthName" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/country-selector/countries-loader.service.js
/**
* Service to lazy load country data.
* This reduces the initial bundle size by loading country data on-demand.
*/
var CountriesLoaderService = class CountriesLoaderService {
	constructor() {
		this.http = inject(HttpClient);
		/**
		* True when the last load attempt failed (countries.json couldn't be
		* fetched/parsed). Consumers can read this to show an error in the UI. Reset
		* to false on a successful (re)load. See `reload()` to retry.
		*/
		this.loadFailed = signal(false, ...ngDevMode ? [{ debugName: "loadFailed" }] : []);
	}
	/**
	* Loads country data from JSON file.
	* Subsequent calls return the same promise (singleton pattern).
	*/
	async loadCountries() {
		if (this.countriesData) return;
		if (!this.loadPromise) this.loadPromise = (async () => {
			try {
				this.countriesData = await firstValueFrom(this.http.get("assets/data/countries.json"));
				this.loadFailed.set(false);
			} catch (error) {
				console.error("Failed to load countries:", error);
				this.loadFailed.set(true);
				this.countriesData = {
					countriesByID: {},
					unknownCountry: {
						id: "--",
						id3: "---",
						title: "Unknown",
						geoRegions: [],
						emoji: "🏳️"
					}
				};
			}
		})();
		return this.loadPromise;
	}
	/**
	* Discards the cached data and re-attempts the load — used to retry after a
	* failure (`loadFailed()` is true). Resolves once the reload settles.
	*/
	async reload() {
		this.countriesData = void 0;
		this.loadPromise = void 0;
		await this.loadCountries();
	}
	/**
	* Gets all countries as an array.
	* Automatically loads country data if not yet loaded.
	*/
	async getCountries() {
		await this.loadCountries();
		return Object.values(this.countriesData.countriesByID);
	}
	/**
	* Gets countries by ID lookup.
	* Automatically loads country data if not yet loaded.
	*/
	async getCountriesByID() {
		await this.loadCountries();
		return this.countriesData.countriesByID;
	}
	/**
	* Gets a specific country by ID.
	* Automatically loads country data if not yet loaded.
	*/
	async getCountryByID(id) {
		await this.loadCountries();
		return this.countriesData.countriesByID[id];
	}
	/**
	* Gets the unknown country constant.
	* Automatically loads country data if not yet loaded.
	*/
	async getUnknownCountry() {
		await this.loadCountries();
		return this.countriesData.unknownCountry;
	}
	/**
	* Gets countries filtered by geo region.
	* Automatically loads country data if not yet loaded.
	*/
	async getCountriesByRegion(region) {
		return (await this.getCountries()).filter((c) => c.geoRegions.includes(region));
	}
	static {
		this.ɵfac = function CountriesLoaderService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CountriesLoaderService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: CountriesLoaderService,
			factory: CountriesLoaderService.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountriesLoaderService, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/country-selector/country-selector.component.js
var _forTrack0$2 = ($index, $item) => $item.id;
function CountrySelectorComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 0)(1, "ion-label", 3);
		ɵɵtext(2, " Couldn't load the list of countries. Check your connection and try again. ");
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-button", 4);
		ɵɵlistener("click", function CountrySelectorComponent_Conditional_0_Template_ion_button_click_3_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().retry());
		});
		ɵɵtext(4, "Retry");
		ɵɵelementEnd()();
	}
}
function CountrySelectorComponent_Conditional_2_For_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-segment-button", 7)(1, "small");
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const region_r4 = ctx.$implicit;
		ɵɵproperty("value", region_r4.id);
		ɵɵadvance(2);
		ɵɵtextInterpolate(region_r4.id);
	}
}
function CountrySelectorComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-segment", 5);
		ɵɵtwoWayListener("ngModelChange", function CountrySelectorComponent_Conditional_2_Template_ion_segment_ngModelChange_0_listener($event) {
			ɵɵrestoreView(_r3);
			const ctx_r1 = ɵɵnextContext();
			ɵɵtwoWayBindingSet(ctx_r1.geoRegion, $event) || (ctx_r1.geoRegion = $event);
			return ɵɵresetView($event);
		});
		ɵɵlistener("ionChange", function CountrySelectorComponent_Conditional_2_Template_ion_segment_ionChange_0_listener($event) {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().onRegionChanged($event));
		});
		ɵɵelementStart(1, "ion-segment-button", 6);
		ɵɵtext(2, "All");
		ɵɵelementEnd();
		ɵɵrepeaterCreate(3, CountrySelectorComponent_Conditional_2_For_4_Template, 3, 2, "ion-segment-button", 7, _forTrack0$2);
		ɵɵelementEnd();
		ɵɵcontrolCreate();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵtwoWayProperty("ngModel", ctx_r1.geoRegion);
		ɵɵcontrol();
		ɵɵadvance(3);
		ɵɵrepeater(ctx_r1.geoRegions);
	}
}
var CountrySelectorComponent = class CountrySelectorComponent {
	constructor() {
		this.countriesLoader = inject(CountriesLoaderService);
		this.geoRegions = [
			{ id: "Europe" },
			{ id: "Asia" },
			{ id: "Americas" },
			{ id: "Africa" }
		];
		this.readonly = false;
		this.disabled = false;
		this.label = "search";
		this.canBeUnknown = false;
		this.countryIDChange = new EventEmitter();
		this.filter = signal("", ...ngDevMode ? [{ debugName: "filter" }] : []);
		this.geoRegion = signal("All", ...ngDevMode ? [{ debugName: "geoRegion" }] : []);
		this.allCountries = signal([], ...ngDevMode ? [{ debugName: "allCountries" }] : []);
		this.unknownCountry = signal(void 0, ...ngDevMode ? [{ debugName: "unknownCountry" }] : []);
		this.loadFailed = this.countriesLoader.loadFailed;
		this.countries = computed(() => {
			const allCountries = this.allCountries();
			if (allCountries.length === 0) return [];
			let countriesToShow = this.filter() ? allCountries : allCountries.filter((c) => this.geoRegion() === "All" || this.geoRegion() === "Americas" && (c.geoRegions.includes("North America") || c.geoRegions.includes("South America")) || c.geoRegions.includes(this.geoRegion()));
			if (this.canBeUnknown && this.unknownCountry()) countriesToShow = [...countriesToShow, this.unknownCountry()];
			return countriesToShow;
		}, ...ngDevMode ? [{ debugName: "countries" }] : []);
		this.filterCountryByCode = (item, filter) => {
			const f = filter.trim().toUpperCase();
			const c = item;
			return c.id === f || c.id3.startsWith(f);
		};
	}
	ngOnInit() {
		this.load();
	}
	load() {
		this.countriesLoader.getCountries().then((countries) => {
			this.allCountries.set(countries);
		});
		this.countriesLoader.getUnknownCountry().then((unknown) => {
			this.unknownCountry.set(unknown);
		});
	}
	retry() {
		this.countriesLoader.reload().then(() => this.load());
	}
	onChanged() {
		this.countryIDChange.emit(this.countryID);
	}
	onFilterChanged(filter) {
		this.filter.set(filter);
	}
	ngOnChanges(changes) {
		if (changes["country"] && this.countryID === "--" && !this.canBeUnknown) this.countryID = void 0;
		if (changes["defaultCountryID"] && !this.countryID && this.defaultCountryID && this.defaultCountryID !== "--") {
			this.countryID = this.defaultCountryID;
			this.countryIDChange.emit(this.countryID);
		}
	}
	onRegionChanged(event) {
		this.geoRegion.set(event.detail.value);
	}
	static {
		this.ɵfac = function CountrySelectorComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CountrySelectorComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: CountrySelectorComponent,
			selectors: [["sneat-country-selector"]],
			inputs: {
				countryID: "countryID",
				defaultCountryID: "defaultCountryID",
				readonly: "readonly",
				disabled: "disabled",
				label: "label",
				canBeUnknown: "canBeUnknown"
			},
			outputs: { countryIDChange: "countryIDChange" },
			features: [ɵɵNgOnChangesFeature],
			decls: 3,
			vars: 10,
			consts: [
				[
					"color",
					"danger",
					"lines",
					"none"
				],
				[
					"labelPlacement",
					"start",
					3,
					"ngModelChange",
					"filterChanged",
					"value",
					"isFilterable",
					"filterLabel",
					"label",
					"items",
					"ngModel",
					"isReadonly",
					"filterItem"
				],
				[3, "ngModel"],
				[1, "ion-text-wrap"],
				[
					"slot",
					"end",
					"fill",
					"clear",
					3,
					"click"
				],
				[
					3,
					"ngModelChange",
					"ionChange",
					"ngModel"
				],
				["value", "All"],
				[3, "value"]
			],
			template: function CountrySelectorComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, CountrySelectorComponent_Conditional_0_Template, 5, 0, "ion-item", 0);
					ɵɵelementStart(1, "sneat-select-from-list", 1);
					ɵɵtwoWayListener("ngModelChange", function CountrySelectorComponent_Template_sneat_select_from_list_ngModelChange_1_listener($event) {
						ɵɵtwoWayBindingSet(ctx.countryID, $event) || (ctx.countryID = $event);
						return $event;
					});
					ɵɵlistener("ngModelChange", function CountrySelectorComponent_Template_sneat_select_from_list_ngModelChange_1_listener() {
						return ctx.onChanged();
					})("filterChanged", function CountrySelectorComponent_Template_sneat_select_from_list_filterChanged_1_listener($event) {
						return ctx.onFilterChanged($event);
					});
					ɵɵconditionalCreate(2, CountrySelectorComponent_Conditional_2_Template, 5, 1, "ion-segment", 2);
					ɵɵelementEnd();
					ɵɵcontrolCreate();
				}
				if (rf & 2) {
					ɵɵconditional(ctx.loadFailed() ? 0 : -1);
					ɵɵadvance();
					ɵɵproperty("value", ctx.countryID || "")("isFilterable", true)("filterLabel", ctx.label)("label", ctx.label)("items", ctx.countries());
					ɵɵtwoWayProperty("ngModel", ctx.countryID);
					ɵɵproperty("isReadonly", ctx.readonly)("filterItem", ctx.filterCountryByCode);
					ɵɵcontrol();
					ɵɵadvance();
					ɵɵconditional(!ctx.countryID && !ctx.filter() ? 2 : -1);
				}
			},
			dependencies: [
				FormsModule,
				NgControlStatus,
				NgModel,
				SelectFromListComponent,
				IonSegment,
				IonSegmentButton,
				IonItem,
				IonLabel,
				IonButton
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountrySelectorComponent, [{
		type: Component,
		args: [{
			selector: "sneat-country-selector",
			imports: [
				FormsModule,
				SelectFromListComponent,
				IonSegment,
				IonSegmentButton,
				IonItem,
				IonLabel,
				IonButton
			],
			template: "@if (loadFailed()) {\n  <ion-item color=\"danger\" lines=\"none\">\n    <ion-label class=\"ion-text-wrap\">\n      Couldn't load the list of countries. Check your connection and try again.\n    </ion-label>\n    <ion-button slot=\"end\" fill=\"clear\" (click)=\"retry()\">Retry</ion-button>\n  </ion-item>\n}\n\n<sneat-select-from-list\n  [value]=\"countryID || ''\"\n  [isFilterable]=\"true\"\n  [filterLabel]=\"label\"\n  [label]=\"label\"\n  [items]=\"countries()\"\n  [(ngModel)]=\"countryID\"\n  (ngModelChange)=\"onChanged()\"\n  [isReadonly]=\"readonly\"\n  [filterItem]=\"filterCountryByCode\"\n  (filterChanged)=\"onFilterChanged($event)\"\n  labelPlacement=\"start\"\n>\n  @if (!countryID && !filter()) {\n    <ion-segment [(ngModel)]=\"geoRegion\" (ionChange)=\"onRegionChanged($event)\">\n      <ion-segment-button value=\"All\">All</ion-segment-button>\n      @for (region of geoRegions; track region.id) {\n        <ion-segment-button [value]=\"region.id\">\n          <small>{{ region.id }}</small>\n        </ion-segment-button>\n      }\n    </ion-segment>\n  }\n</sneat-select-from-list>\n"
		}]
	}], null, {
		countryID: [{
			type: Input,
			args: [{ required: true }]
		}],
		defaultCountryID: [{ type: Input }],
		readonly: [{ type: Input }],
		disabled: [{ type: Input }],
		label: [{ type: Input }],
		canBeUnknown: [{ type: Input }],
		countryIDChange: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/country-selector/country-selector.service.js
var CountrySelectorService = class CountrySelectorService extends SelectorBaseService {
	constructor() {
		super(CountrySelectorComponent);
	}
	static {
		this.ɵfac = function CountrySelectorService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CountrySelectorService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: CountrySelectorService,
			factory: CountrySelectorService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountrySelectorService, [{ type: Injectable }], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/country-selector/countries.js
/**
* @deprecated Use CountriesLoaderService.getCountriesByID() instead.
* Country data is now lazy-loaded to reduce bundle size.
*/
var countriesByID = {};
/**
* @deprecated Use CountriesLoaderService.getUnknownCountry() instead.
* Country data is now lazy-loaded to reduce bundle size.
*/
var unknownCountry = {
	id: "--",
	id3: "---",
	title: "Unknown",
	geoRegions: [],
	emoji: "🏳️"
};
/**
* @deprecated Use CountriesLoaderService.getCountries() instead.
* Country data is now lazy-loaded to reduce bundle size.
*/
var countries = [];
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/country-emoji.pipe.js
/**
* Base class for country-related pipes that need to cache country data.
*/
var CountryDataPipe = class {
	constructor() {
		this.countriesLoader = inject(CountriesLoaderService);
		this.isLoading = false;
		this.loadError = false;
		this.loadCountriesData();
	}
	loadCountriesData() {
		if (this.isLoading) return;
		this.isLoading = true;
		this.countriesLoader.getCountriesByID().then((countries) => {
			this.countriesCache = Object.fromEntries(Object.entries(countries).map(([id, country]) => [id, {
				emoji: country.emoji,
				title: country.title
			}]));
		}).catch((error) => {
			console.error("Failed to load countries data for pipe:", error);
			this.loadError = true;
			this.countriesCache = {};
		}).finally(() => {
			this.isLoading = false;
		});
	}
};
var countryFlagEmoji = (countryID) => countryID && countryID !== "--" ? countryID : "";
var CountryFlagPipe = class CountryFlagPipe extends CountryDataPipe {
	transform(countryID) {
		if (!countryID || countryID === "--") return "";
		return this.countriesCache?.[countryID]?.emoji || countryID;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵCountryFlagPipe_BaseFactory;
			return function CountryFlagPipe_Factory(__ngFactoryType__) {
				return (ɵCountryFlagPipe_BaseFactory || (ɵCountryFlagPipe_BaseFactory = ɵɵgetInheritedFactory(CountryFlagPipe)))(__ngFactoryType__ || CountryFlagPipe);
			};
		})();
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "countryFlag",
			type: CountryFlagPipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryFlagPipe, [{
		type: Pipe,
		args: [{ name: "countryFlag" }]
	}], null, null);
})();
var CountryTitle = class CountryTitle extends CountryDataPipe {
	transform(countryID) {
		if (!countryID) return "";
		return this.countriesCache?.[countryID]?.title || countryID;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵCountryTitle_BaseFactory;
			return function CountryTitle_Factory(__ngFactoryType__) {
				return (ɵCountryTitle_BaseFactory || (ɵCountryTitle_BaseFactory = ɵɵgetInheritedFactory(CountryTitle)))(__ngFactoryType__ || CountryTitle);
			};
		})();
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "countryTitle",
			type: CountryTitle,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryTitle, [{
		type: Pipe,
		args: [{ name: "countryTitle" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/pipes/decimal64p2.pipe.js
var Decimal64p2Pipe = class Decimal64p2Pipe {
	constructor() {
		this.transform = (value) => value ? value / 100 : 0;
	}
	static {
		this.ɵfac = function Decimal64p2Pipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || Decimal64p2Pipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "decimal64p2",
			type: Decimal64p2Pipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Decimal64p2Pipe, [{
		type: Pipe,
		args: [{ name: "decimal64p2" }]
	}], null, null);
})();
var Numeral2Pipe = class Numeral2Pipe {
	constructor() {
		this.transform = (value) => {
			const s = value?.toString();
			if (s?.endsWith("1")) return value + "st";
			if (s === "13" || s?.endsWith("4") || s?.endsWith("5") || s?.endsWith("6") || s?.endsWith("7") || s?.endsWith("8") || s?.endsWith("9") || s?.endsWith("0")) return value + "th";
			if (s?.endsWith("2")) return value + "nd";
			if (s?.endsWith("3")) return value + "d";
			return value;
		};
	}
	static {
		this.ɵfac = function Numeral2Pipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || Numeral2Pipe)();
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "numeral",
			type: Numeral2Pipe,
			pure: true
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Numeral2Pipe, [{
		type: Pipe,
		args: [{ name: "numeral" }]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/virtual-slider/virtual-slider.js
var defaultTiming = "250ms ease-out";
var defaultActiveOpacity = "1";
var defaultHiddenOpacity = "0.05";
var showVirtualSlide = "show";
var hideVirtualSlide = "hide";
var VirtualSliderDirectPushedNext = "direct-push-next";
var VirtualSliderDirectPushedPrev = "direct-push-prev";
var VirtualSliderReversePushedNext = "reverse-push-next";
var VirtualSliderReversePushedPrev = "reverse-push-prev";
var options = {
	timing: defaultTiming,
	activeOpacity: defaultActiveOpacity,
	hiddenOpacity: defaultHiddenOpacity
};
var slideLeft = group([animate(options.timing, style({ transform: "translateX(-50%)" })), query("@virtualSlide", animateChild())]);
var slideRight = group([animate(options.timing, style({ transform: "translateX(0)" })), query("@virtualSlide", animateChild())]);
var virtualSliderAnimations = [trigger("virtualSlide", [
	transition("void => *", animate(0)),
	state(showVirtualSlide, style({ opacity: options.activeOpacity || 0 })),
	state(hideVirtualSlide, style({ opacity: options.hiddenOpacity || 0 })),
	transition("* => *", animate(options.timing))
]), trigger("virtualSlider", [
	transition("void => *", animate(0)),
	state(VirtualSliderDirectPushedNext, style({
		flexDirection: "row",
		transform: "translateX(-50%)"
	})),
	transition(`* => ${VirtualSliderDirectPushedNext}`, [style({
		flexDirection: "row",
		transform: "translateX(0)"
	}), slideLeft]),
	state(VirtualSliderDirectPushedPrev, style({
		flexDirection: "row",
		transform: "translateX(0)"
	})),
	transition(`* => ${VirtualSliderDirectPushedPrev}`, [style({
		flexDirection: "row",
		transform: "translateX(-50%)"
	}), slideRight]),
	state(VirtualSliderReversePushedNext, style({
		flexDirection: "row-reverse",
		transform: "translateX(-50%)"
	})),
	transition(`* => ${VirtualSliderReversePushedNext}`, [style({
		flexDirection: "row-reverse",
		transform: "translateX(0)"
	}), slideLeft]),
	state(VirtualSliderReversePushedPrev, style({
		flexDirection: "row-reverse",
		transform: "translateX(0)"
	})),
	transition(`* => ${VirtualSliderReversePushedPrev}`, [style({
		flexDirection: "row-reverse",
		transform: "translateX(-50%)"
	}), slideRight])
])];
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/card-list/sneat-card-list.component.js
var _forTrack0$1 = ($index, $item) => $item.id;
function SneatCardListComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 2);
	if (rf & 2) ɵɵproperty("name", ɵɵnextContext(2).itemIcon);
}
function SneatCardListComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-input", 7);
		ɵɵtwoWayListener("ngModelChange", function SneatCardListComponent_Conditional_1_Conditional_4_Template_ion_input_ngModelChange_0_listener($event) {
			ɵɵrestoreView(_r3);
			const ctx_r1 = ɵɵnextContext(2);
			ɵɵtwoWayBindingSet(ctx_r1.filter, $event) || (ctx_r1.filter = $event);
			return ɵɵresetView($event);
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
	}
	if (rf & 2) {
		ɵɵtwoWayProperty("ngModel", ɵɵnextContext(2).filter);
		ɵɵcontrol();
	}
}
function SneatCardListComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 8);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_1_Conditional_6_Template_ion_button_click_0_listener() {
			ɵɵrestoreView(_r4);
			const ctx_r1 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r1.filter = "");
		});
		ɵɵelement(1, "ion-icon", 9);
		ɵɵelementEnd();
	}
}
function SneatCardListComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 10);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_1_Conditional_7_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext(2).showAddForm($event));
		});
		ɵɵelement(1, "ion-icon", 11);
		ɵɵelementStart(2, "ion-label", 12);
		ɵɵtext(3, "Add");
		ɵɵelementEnd()();
	}
}
function SneatCardListComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 1);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_1_Template_ion_item_click_0_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().cardTitleClick.emit());
		});
		ɵɵconditionalCreate(1, SneatCardListComponent_Conditional_1_Conditional_1_Template, 1, 1, "ion-icon", 2);
		ɵɵelementStart(2, "ion-label", 3);
		ɵɵtext(3);
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, SneatCardListComponent_Conditional_1_Conditional_4_Template, 1, 1, "ion-input", 4);
		ɵɵelementStart(5, "ion-buttons", 5);
		ɵɵconditionalCreate(6, SneatCardListComponent_Conditional_1_Conditional_6_Template, 2, 0, "ion-button", 6);
		ɵɵconditionalCreate(7, SneatCardListComponent_Conditional_1_Conditional_7_Template, 4, 0, "ion-button");
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵconditional(ctx_r1.itemIcon && !ctx_r1.isLoading && !(ctx_r1.items == null ? null : ctx_r1.items.length) ? 1 : -1);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.title);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.isFilterable ? 4 : -1);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.filter ? 6 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.mode !== "add" && ctx_r1.create ? 7 : -1);
	}
}
function SneatCardListComponent_Conditional_2_For_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-segment-button", 14)(1, "ion-label");
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const tab_r7 = ctx.$implicit;
		ɵɵproperty("value", tab_r7.id);
		ɵɵadvance(2);
		ɵɵtextInterpolate(tab_r7.title);
	}
}
function SneatCardListComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 10);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_2_Conditional_4_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(2).showAddForm($event));
		});
		ɵɵelement(1, "ion-icon", 11);
		ɵɵelementStart(2, "ion-label", 12);
		ɵɵtext(3, "Add");
		ɵɵelementEnd()();
	}
}
function SneatCardListComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-segment", 13);
		ɵɵtwoWayListener("ngModelChange", function SneatCardListComponent_Conditional_2_Template_ion_segment_ngModelChange_0_listener($event) {
			ɵɵrestoreView(_r6);
			const ctx_r1 = ɵɵnextContext();
			ɵɵtwoWayBindingSet(ctx_r1.tab, $event) || (ctx_r1.tab = $event);
			return ɵɵresetView($event);
		});
		ɵɵlistener("ionChange", function SneatCardListComponent_Conditional_2_Template_ion_segment_ionChange_0_listener() {
			ɵɵrestoreView(_r6);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.tabChanged.emit(ctx_r1.tab || ""));
		});
		ɵɵrepeaterCreate(1, SneatCardListComponent_Conditional_2_For_2_Template, 3, 2, "ion-segment-button", 14, _forTrack0$1);
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementStart(3, "ion-buttons");
		ɵɵconditionalCreate(4, SneatCardListComponent_Conditional_2_Conditional_4_Template, 4, 0, "ion-button");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵtwoWayProperty("ngModel", ctx_r1.tab);
		ɵɵcontrol();
		ɵɵadvance();
		ɵɵrepeater(ctx_r1.tabs);
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.mode !== "add" && ctx_r1.create ? 4 : -1);
	}
}
function SneatCardListComponent_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card-content");
		ɵɵelement(1, "ion-skeleton-text", 15);
		ɵɵelementEnd();
	}
}
function SneatCardListComponent_Conditional_4_For_2_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 2);
	if (rf & 2) ɵɵproperty("name", ɵɵnextContext(3).itemIcon);
}
function SneatCardListComponent_Conditional_4_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 17);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_4_For_2_Template_ion_item_click_0_listener($event) {
			const item_r10 = ɵɵrestoreView(_r9).$implicit;
			const ctx_r1 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r1.itemClick && ctx_r1.click($event, item_r10));
		});
		ɵɵconditionalCreate(1, SneatCardListComponent_Conditional_4_For_2_Conditional_1_Template, 1, 1, "ion-icon", 2);
		ɵɵelementStart(2, "ion-label");
		ɵɵtext(3);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const item_r10 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵproperty("routerLink", ctx_r1.getRouterLink(item_r10));
		ɵɵadvance();
		ɵɵconditional(ctx_r1.itemIcon ? 1 : -1);
		ɵɵadvance(2);
		ɵɵtextInterpolate(item_r10.title || item_r10.id);
	}
}
function SneatCardListComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r11 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item");
		ɵɵelement(1, "ion-icon", 18);
		ɵɵelementStart(2, "ion-input", 19);
		ɵɵtwoWayListener("ngModelChange", function SneatCardListComponent_Conditional_4_Conditional_3_Template_ion_input_ngModelChange_2_listener($event) {
			ɵɵrestoreView(_r11);
			const ctx_r1 = ɵɵnextContext(2);
			ɵɵtwoWayBindingSet(ctx_r1.name, $event) || (ctx_r1.name = $event);
			return ɵɵresetView($event);
		});
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵelementStart(3, "ion-buttons", 5)(4, "ion-button", 20);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_4_Conditional_3_Template_ion_button_click_4_listener() {
			ɵɵrestoreView(_r11);
			return ɵɵresetView(ɵɵnextContext(2).tryCreate());
		});
		ɵɵtext(5, " Create ");
		ɵɵelementEnd();
		ɵɵelementStart(6, "ion-button", 21);
		ɵɵlistener("click", function SneatCardListComponent_Conditional_4_Conditional_3_Template_ion_button_click_6_listener() {
			ɵɵrestoreView(_r11);
			const ctx_r1 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r1.mode = "list");
		});
		ɵɵelement(7, "ion-icon", 22);
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance(2);
		ɵɵtwoWayProperty("ngModel", ctx_r1.name);
		ɵɵproperty("disabled", !!ctx_r1.isAdding);
		ɵɵcontrol();
		ɵɵadvance(2);
		ɵɵproperty("disabled", ctx_r1.isAdding || !ctx_r1.name.trim());
		ɵɵadvance(2);
		ɵɵproperty("disabled", ctx_r1.isAdding);
	}
}
function SneatCardListComponent_Conditional_4_Conditional_4_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "p");
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", ctx_r1.noItemsText, " ");
	}
}
function SneatCardListComponent_Conditional_4_Conditional_4_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "p");
		ɵɵtext(1, " Not defined for this project yet. Click the ");
		ɵɵelementStart(2, "span", 23);
		ɵɵtext(3, "+ Add");
		ɵɵelementEnd();
		ɵɵtext(4, " button above in the header of this card to create a first one. ");
		ɵɵelementEnd();
	}
}
function SneatCardListComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card-content");
		ɵɵconditionalCreate(1, SneatCardListComponent_Conditional_4_Conditional_4_Conditional_1_Template, 2, 1, "p")(2, SneatCardListComponent_Conditional_4_Conditional_4_Conditional_2_Template, 5, 0, "p");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(!ctx_r1.noItemsText ? 1 : 2);
	}
}
function SneatCardListComponent_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-list");
		ɵɵrepeaterCreate(1, SneatCardListComponent_Conditional_4_For_2_Template, 4, 3, "ion-item", 16, _forTrack0$1);
		ɵɵconditionalCreate(3, SneatCardListComponent_Conditional_4_Conditional_3_Template, 8, 4, "ion-item");
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, SneatCardListComponent_Conditional_4_Conditional_4_Template, 3, 1, "ion-card-content");
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵrepeater(ctx_r1.items);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.mode === "add" ? 3 : -1);
		ɵɵadvance();
		ɵɵconditional(!(ctx_r1.items == null ? null : ctx_r1.items.length) && ctx_r1.mode !== "add" ? 4 : -1);
	}
}
var SneatCardListComponent = class SneatCardListComponent {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.getRouterLink = () => void 0;
		this.cardTitleClick = new EventEmitter();
		this.itemClick = new EventEmitter();
		this.tabChanged = new EventEmitter();
		this.filter = "";
		this.mode = "list";
		this.name = "";
	}
	click(event, item) {
		event.preventDefault();
		event.stopPropagation();
		this.itemClick.emit(item);
	}
	showAddForm(event) {
		event.preventDefault();
		event.stopPropagation();
		this.mode = "add";
		setTimeout(() => {
			if (this.addInput) this.addInput?.setFocus().catch((err) => this.errorLogger.logError(err, "Failed to set focus"));
		}, 200);
	}
	tryCreate() {
		this.isAdding = true;
		if (this.create) this.create(this.name.trim()).subscribe({
			next: (item) => {
				this.items?.push(item);
				this.isAdding = false;
				this.mode = "list";
				this.name = "";
			},
			error: (err) => {
				this.errorLogger.logError(err, "Failed to create new item");
				this.isAdding = false;
			}
		});
	}
	static {
		this.ɵfac = function SneatCardListComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatCardListComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SneatCardListComponent,
			selectors: [["sneat-card-list"]],
			viewQuery: function SneatCardListComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuery(IonInput, 5);
				if (rf & 2) {
					let _t;
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.addInput = _t.first);
				}
			},
			inputs: {
				title: "title",
				isFilterable: "isFilterable",
				isLoading: "isLoading",
				items: "items",
				create: "create",
				itemIcon: "itemIcon",
				tab: "tab",
				tabs: "tabs",
				noItemsText: "noItemsText",
				getRouterLink: "getRouterLink"
			},
			outputs: {
				cardTitleClick: "cardTitleClick",
				itemClick: "itemClick",
				tabChanged: "tabChanged"
			},
			decls: 5,
			vars: 3,
			consts: [
				["tappable", ""],
				[
					"tappable",
					"",
					3,
					"click"
				],
				[
					"slot",
					"start",
					3,
					"name"
				],
				[
					2,
					"font-weight",
					"bold"
				],
				[
					"placeholder",
					"(type to filter)",
					3,
					"ngModel"
				],
				["slot", "end"],
				["title", "Clear filter"],
				[
					"placeholder",
					"(type to filter)",
					3,
					"ngModelChange",
					"ngModel"
				],
				[
					"title",
					"Clear filter",
					3,
					"click"
				],
				[
					"name",
					"close-outline",
					"color",
					"medium"
				],
				[3, "click"],
				[
					"color",
					"primary",
					"slot",
					"start",
					"name",
					"add"
				],
				["color", "medium"],
				[
					3,
					"ngModelChange",
					"ionChange",
					"ngModel"
				],
				[3, "value"],
				[
					"animated",
					"",
					2,
					"width",
					"100%"
				],
				[
					"tappable",
					"",
					3,
					"routerLink"
				],
				[
					"tappable",
					"",
					3,
					"click",
					"routerLink"
				],
				[
					"name",
					"earth-outline",
					"slot",
					"start",
					"color",
					"medium"
				],
				[
					"placeholder",
					"Name",
					3,
					"ngModelChange",
					"ngModel",
					"disabled"
				],
				[
					"fill",
					"solid",
					"color",
					"primary",
					3,
					"click",
					"disabled"
				],
				[
					"color",
					"medium",
					"title",
					"Cancel",
					3,
					"click",
					"disabled"
				],
				["name", "close-outline"],
				[
					2,
					"background-color",
					"whitesmoke",
					"padding",
					"4px 8px"
				]
			],
			template: function SneatCardListComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-card");
					ɵɵconditionalCreate(1, SneatCardListComponent_Conditional_1_Template, 8, 5, "ion-item", 0);
					ɵɵconditionalCreate(2, SneatCardListComponent_Conditional_2_Template, 5, 2);
					ɵɵconditionalCreate(3, SneatCardListComponent_Conditional_3_Template, 2, 0, "ion-card-content")(4, SneatCardListComponent_Conditional_4_Template, 5, 2);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵconditional(ctx.title ? 1 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.tabs ? 2 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.isLoading ? 3 : 4);
				}
			},
			dependencies: [
				RouterModule,
				RouterLink,
				IonCard,
				IonItem,
				IonIcon,
				IonLabel,
				IonInput,
				IonButtons,
				IonButton,
				IonSegment,
				IonSegmentButton,
				FormsModule,
				NgControlStatus,
				NgModel,
				IonCardContent,
				IonSkeletonText,
				IonList
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatCardListComponent, [{
		type: Component,
		args: [{
			selector: "sneat-card-list",
			imports: [
				RouterModule,
				IonCard,
				IonItem,
				IonIcon,
				IonLabel,
				IonInput,
				IonButtons,
				IonButton,
				IonSegment,
				IonSegmentButton,
				FormsModule,
				IonCardContent,
				IonSkeletonText,
				IonList
			],
			template: "<ion-card>\n  @if (title) {\n    <ion-item (click)=\"cardTitleClick.emit()\" tappable>\n      @if (itemIcon && !isLoading && !items?.length) {\n        <ion-icon [name]=\"itemIcon\" slot=\"start\" />\n      }\n      <ion-label style=\"font-weight: bold\">{{ title }}</ion-label>\n      @if (isFilterable) {\n        <ion-input [(ngModel)]=\"filter\" placeholder=\"(type to filter)\" />\n      }\n      <ion-buttons slot=\"end\">\n        @if (filter) {\n          <ion-button (click)=\"filter = ''\" title=\"Clear filter\">\n            <ion-icon name=\"close-outline\" color=\"medium\" />\n          </ion-button>\n        }\n        @if (mode !== \"add\" && create) {\n          <ion-button (click)=\"showAddForm($event)\">\n            <ion-icon color=\"primary\" slot=\"start\" name=\"add\" />\n            <ion-label color=\"medium\">Add</ion-label>\n          </ion-button>\n        }\n      </ion-buttons>\n    </ion-item>\n  }\n  @if (tabs) {\n    <ion-segment [(ngModel)]=\"tab\" (ionChange)=\"tabChanged.emit(tab || '')\">\n      @for (tab of tabs; track tab.id) {\n        <ion-segment-button [value]=\"tab.id\">\n          <ion-label>{{ tab.title }}</ion-label>\n        </ion-segment-button>\n      }\n    </ion-segment>\n    <ion-buttons>\n      @if (mode !== \"add\" && create) {\n        <ion-button (click)=\"showAddForm($event)\">\n          <ion-icon color=\"primary\" slot=\"start\" name=\"add\" />\n          <ion-label color=\"medium\">Add</ion-label>\n        </ion-button>\n      }\n    </ion-buttons>\n  }\n  @if (isLoading) {\n    <ion-card-content>\n      <ion-skeleton-text animated=\"\" style=\"width: 100%\" />\n    </ion-card-content>\n  } @else {\n    <ion-list>\n      @for (item of items; track item.id) {\n        <ion-item\n          tappable\n          (click)=\"itemClick && click($event, item)\"\n          [routerLink]=\"getRouterLink(item)\"\n        >\n          @if (itemIcon) {\n            <ion-icon [name]=\"itemIcon\" slot=\"start\" />\n          }\n          <ion-label>{{ item.title || item.id }}</ion-label>\n        </ion-item>\n      }\n      @if (mode === \"add\") {\n        <ion-item>\n          <ion-icon name=\"earth-outline\" slot=\"start\" color=\"medium\" />\n          <ion-input\n            [(ngModel)]=\"name\"\n            placeholder=\"Name\"\n            [disabled]=\"!!isAdding\"\n          />\n          <ion-buttons slot=\"end\">\n            <ion-button\n              fill=\"solid\"\n              color=\"primary\"\n              [disabled]=\"isAdding || !name.trim()\"\n              (click)=\"tryCreate()\"\n            >\n              Create\n            </ion-button>\n            <ion-button\n              (click)=\"mode = 'list'\"\n              color=\"medium\"\n              title=\"Cancel\"\n              [disabled]=\"isAdding\"\n            >\n              <ion-icon name=\"close-outline\" />\n            </ion-button>\n          </ion-buttons>\n        </ion-item>\n      }\n    </ion-list>\n    @if (!items?.length && mode !== \"add\") {\n      <ion-card-content>\n        @if (!noItemsText) {\n          <p>\n            {{ noItemsText }}\n          </p>\n        } @else {\n          <p>\n            Not defined for this project yet. Click the\n            <span style=\"background-color: whitesmoke; padding: 4px 8px\"\n              >+ Add</span\n            >\n            button above in the header of this card to create a first one.\n          </p>\n        }\n      </ion-card-content>\n    }\n  }\n</ion-card>\n"
		}]
	}], null, {
		title: [{ type: Input }],
		isFilterable: [{ type: Input }],
		isLoading: [{ type: Input }],
		items: [{ type: Input }],
		create: [{ type: Input }],
		itemIcon: [{ type: Input }],
		tab: [{ type: Input }],
		tabs: [{ type: Input }],
		noItemsText: [{ type: Input }],
		getRouterLink: [{ type: Input }],
		cardTitleClick: [{ type: Output }],
		itemClick: [{ type: Output }],
		tabChanged: [{ type: Output }],
		addInput: [{
			type: ViewChild,
			args: [IonInput, { static: false }]
		}]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/error-card/sneat-error-card.component.js
function SneatErrorCardComponent_Conditional_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "p");
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r0 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", ctx_r0.error == null ? null : ctx_r0.error.message, " ");
	}
}
var SneatErrorCardComponent = class SneatErrorCardComponent {
	static {
		this.ɵfac = function SneatErrorCardComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatErrorCardComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SneatErrorCardComponent,
			selectors: [["sneat-datatug-error-card"]],
			inputs: { error: "error" },
			decls: 9,
			vars: 4,
			consts: [["color", "danger"], [
				"readonly",
				"true",
				"autoGrow",
				"true",
				"color",
				"medium",
				3,
				"value"
			]],
			template: function SneatErrorCardComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-card")(1, "ion-card-header")(2, "ion-card-title", 0);
					ɵɵtext(3, "Error");
					ɵɵelementEnd()();
					ɵɵelementStart(4, "ion-card-content");
					ɵɵconditionalCreate(5, SneatErrorCardComponent_Conditional_5_Template, 2, 1, "p");
					ɵɵelementStart(6, "ion-item");
					ɵɵelement(7, "ion-textarea", 1);
					ɵɵpipe(8, "json");
					ɵɵelementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance(5);
					ɵɵconditional((ctx.error == null ? null : ctx.error.message) ? 5 : -1);
					ɵɵadvance(2);
					ɵɵproperty("value", ɵɵpipeBind1(8, 2, ctx.error));
				}
			},
			dependencies: [
				IonCard,
				IonCardHeader,
				IonCardTitle,
				IonCardContent,
				IonItem,
				IonTextarea,
				JsonPipe
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatErrorCardComponent, [{
		type: Component,
		args: [{
			selector: "sneat-datatug-error-card",
			imports: [
				IonCard,
				IonCardHeader,
				IonCardTitle,
				IonCardContent,
				IonItem,
				IonTextarea,
				JsonPipe
			],
			template: "<ion-card>\n  <ion-card-header>\n    <ion-card-title color=\"danger\">Error</ion-card-title>\n  </ion-card-header>\n  <ion-card-content>\n    @if (error?.message) {\n      <p>\n        {{ error?.message }}\n      </p>\n    }\n    <ion-item>\n      <ion-textarea\n        readonly=\"true\"\n        [value]=\"error | json\"\n        autoGrow=\"true\"\n        color=\"medium\"\n      />\n    </ion-item>\n  </ion-card-content>\n</ion-card>\n"
		}]
	}], null, { error: [{ type: Input }] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/filter-item/filter-item.component.js
function FilterItemComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 1);
}
function FilterItemComponent_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 3)(1, "ion-button", 4);
		ɵɵlistener("click", function FilterItemComponent_Conditional_3_Template_ion_button_click_1_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().clearFilter($event));
		});
		ɵɵelement(2, "ion-icon", 5);
		ɵɵelementEnd()();
	}
}
var FilterItemComponent = class FilterItemComponent {
	constructor() {
		this.$filter = input.required(...ngDevMode ? [{ debugName: "$filter" }] : []);
		this.changed = new EventEmitter();
		this.blured = new EventEmitter();
	}
	clearFilter(event) {
		event.stopPropagation();
		event.preventDefault();
		this.emitChanged("");
	}
	onFilterChanged(event) {
		this.emitChanged(event.detail.value || "");
	}
	onBlured(event) {
		this.blured.emit(event);
	}
	emitChanged(value) {
		this.changed.emit(value);
	}
	static {
		this.ɵfac = function FilterItemComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || FilterItemComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: FilterItemComponent,
			selectors: [["sneat-filter-item"]],
			inputs: { $filter: [1, "$filter"] },
			outputs: {
				changed: "changed",
				blured: "blured"
			},
			decls: 4,
			vars: 4,
			consts: [
				[
					"lines",
					"none",
					1,
					"with-buttons"
				],
				[
					"name",
					"search-outline",
					"slot",
					"start"
				],
				[
					"placeholder",
					"Filter",
					3,
					"ionInput",
					"ionBlur",
					"label",
					"value"
				],
				["slot", "end"],
				[
					"color",
					"medium",
					3,
					"click"
				],
				["name", "close-outline"]
			],
			template: function FilterItemComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item", 0);
					ɵɵconditionalCreate(1, FilterItemComponent_Conditional_1_Template, 1, 0, "ion-icon", 1);
					ɵɵelementStart(2, "ion-input", 2);
					ɵɵlistener("ionInput", function FilterItemComponent_Template_ion_input_ionInput_2_listener($event) {
						return ctx.onFilterChanged($event);
					})("ionBlur", function FilterItemComponent_Template_ion_input_ionBlur_2_listener($event) {
						return ctx.onBlured($event);
					});
					ɵɵelementEnd();
					ɵɵconditionalCreate(3, FilterItemComponent_Conditional_3_Template, 3, 0, "ion-buttons", 3);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵconditional(!ctx.$filter() ? 1 : -1);
					ɵɵadvance();
					ɵɵproperty("label", ctx.$filter() ? "Filter:" : "")("value", ctx.$filter());
					ɵɵadvance();
					ɵɵconditional(!!ctx.$filter() ? 3 : -1);
				}
			},
			dependencies: [
				IonItem,
				IonIcon,
				IonInput,
				IonButtons,
				IonButton
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FilterItemComponent, [{
		type: Component,
		args: [{
			selector: "sneat-filter-item",
			imports: [
				IonItem,
				IonIcon,
				IonInput,
				IonButtons,
				IonButton
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "<ion-item class=\"with-buttons\" lines=\"none\">\n  @if (!$filter()) {\n    <ion-icon name=\"search-outline\" slot=\"start\" />\n  }\n  <ion-input\n    [label]=\"$filter() ? 'Filter:' : ''\"\n    placeholder=\"Filter\"\n    [value]=\"$filter()\"\n    (ionInput)=\"onFilterChanged($event)\"\n    (ionBlur)=\"onBlured($event)\"\n  />\n  @if (!!$filter()) {\n    <ion-buttons slot=\"end\">\n      <ion-button color=\"medium\" (click)=\"clearFilter($event)\">\n        <ion-icon name=\"close-outline\" />\n      </ion-button>\n    </ion-buttons>\n  }\n</ion-item>\n"
		}]
	}], null, {
		$filter: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$filter",
				required: true
			}]
		}],
		changed: [{ type: Output }],
		blured: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/copyright/copyright.component.js
var CopyrightComponent = class CopyrightComponent {
	static {
		this.ɵfac = function CopyrightComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CopyrightComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: CopyrightComponent,
			selectors: [["sneat-copyright"]],
			decls: 2,
			vars: 0,
			template: function CopyrightComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "p");
					ɵɵtext(1, "2020 © Sneat.team");
					ɵɵdomElementEnd();
				}
			},
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CopyrightComponent, [{
		type: Component,
		args: [{
			selector: "sneat-copyright",
			template: "<p>2020 &copy; Sneat.team</p>\n"
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/dialog-header/dialog-header.component.js
var DialogHeaderComponent = class DialogHeaderComponent {
	constructor() {
		this.modalController = inject(ModalController);
		this.dialogTitle = "Dialog";
	}
	close(event) {
		event.stopPropagation();
		event.preventDefault();
		this.modalController.dismiss().catch(console.error);
	}
	static {
		this.ɵfac = function DialogHeaderComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || DialogHeaderComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: DialogHeaderComponent,
			selectors: [["sneat-dialog-header"]],
			inputs: { dialogTitle: "dialogTitle" },
			decls: 6,
			vars: 1,
			consts: [
				[
					"color",
					"primary",
					1,
					"sneat-tiny-end-padding"
				],
				["slot", "end"],
				[3, "click"],
				["name", "close-outline"]
			],
			template: function DialogHeaderComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item", 0)(1, "ion-label");
					ɵɵtext(2);
					ɵɵelementEnd();
					ɵɵelementStart(3, "ion-buttons", 1)(4, "ion-button", 2);
					ɵɵlistener("click", function DialogHeaderComponent_Template_ion_button_click_4_listener($event) {
						return ctx.close($event);
					});
					ɵɵelement(5, "ion-icon", 3);
					ɵɵelementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance(2);
					ɵɵtextInterpolate(ctx.dialogTitle);
				}
			},
			dependencies: [
				IonItem,
				IonLabel,
				IonButtons,
				IonButton,
				IonIcon
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DialogHeaderComponent, [{
		type: Component,
		args: [{
			selector: "sneat-dialog-header",
			imports: [
				IonItem,
				IonLabel,
				IonButtons,
				IonButton,
				IonIcon
			],
			template: "<ion-item color=\"primary\" class=\"sneat-tiny-end-padding\">\n  <ion-label>{{ dialogTitle }}</ion-label>\n  <ion-buttons slot=\"end\">\n    <ion-button (click)=\"close($event)\">\n      <ion-icon name=\"close-outline\" />\n    </ion-button>\n  </ion-buttons>\n</ion-item>\n"
		}]
	}], null, { dialogTitle: [{ type: Input }] });
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/country-input/country-input.component.js
var _forTrack0 = ($index, $item) => $item.id;
function CountryInputComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 0)(1, "ion-label", 3);
		ɵɵtext(2, " Couldn't load the list of countries. Check your connection and try again. ");
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-button", 4);
		ɵɵlistener("click", function CountryInputComponent_Conditional_0_Template_ion_button_click_3_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().retry());
		});
		ɵɵtext(4, "Retry");
		ɵɵelementEnd()();
	}
}
function CountryInputComponent_Conditional_1_For_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-select-option", 7);
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const c_r4 = ctx.$implicit;
		ɵɵproperty("value", c_r4.id);
		ɵɵadvance();
		ɵɵtextInterpolate2(" ", c_r4.title, " ", c_r4.emoji, " ");
	}
}
function CountryInputComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 8)(1, "ion-button", 9);
		ɵɵlistener("click", function CountryInputComponent_Conditional_1_Conditional_6_Template_ion_button_click_1_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext(2).reset($event));
		});
		ɵɵelement(2, "ion-icon", 10);
		ɵɵelementEnd()();
	}
}
function CountryInputComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 1)(1, "ion-select", 5);
		ɵɵtwoWayListener("ngModelChange", function CountryInputComponent_Conditional_1_Template_ion_select_ngModelChange_1_listener($event) {
			ɵɵrestoreView(_r3);
			const ctx_r1 = ɵɵnextContext();
			ɵɵtwoWayBindingSet(ctx_r1.countryID, $event) || (ctx_r1.countryID = $event);
			return ɵɵresetView($event);
		});
		ɵɵlistener("ionChange", function CountryInputComponent_Conditional_1_Template_ion_select_ionChange_1_listener() {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext().onCountryChanged());
		});
		ɵɵelementStart(2, "ion-select-option", 6);
		ɵɵtext(3, "Any");
		ɵɵelementEnd();
		ɵɵrepeaterCreate(4, CountryInputComponent_Conditional_1_For_5_Template, 2, 3, "ion-select-option", 7, _forTrack0);
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵconditionalCreate(6, CountryInputComponent_Conditional_1_Conditional_6_Template, 3, 0, "ion-buttons", 8);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵproperty("label", ctx_r1.label);
		ɵɵtwoWayProperty("ngModel", ctx_r1.countryID);
		ɵɵcontrol();
		ɵɵadvance(3);
		ɵɵrepeater(ctx_r1.countries());
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.countryID && ctx_r1.canReset ? 6 : -1);
	}
}
function CountryInputComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "sneat-select-from-list", 11);
		ɵɵlistener("valueChange", function CountryInputComponent_Conditional_2_Template_sneat_select_from_list_valueChange_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext().onListValueChanged($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("value", ctx_r1.countryID)("isFilterable", true)("filterLabel", ctx_r1.label)("label", ctx_r1.label)("items", ctx_r1.countries())("filterItem", ctx_r1.filterCountryByCode);
	}
}
var CountryInputComponent = class CountryInputComponent {
	constructor() {
		this.countriesLoader = inject(CountriesLoaderService);
		this.mode = "list";
		this.canReset = true;
		this.label = "Country";
		this.countryID = "";
		this.countryIDChange = new EventEmitter();
		this.countries = signal([], ...ngDevMode ? [{ debugName: "countries" }] : []);
		this.loadFailed = this.countriesLoader.loadFailed;
		this.filterCountryByCode = (item, filter) => {
			const f = filter.trim().toUpperCase();
			const c = item;
			return c.id === f || c.id3.startsWith(f);
		};
	}
	ngOnInit() {
		this.load();
	}
	load() {
		this.countriesLoader.getCountries().then((countries) => {
			this.countries.set(countries);
		});
	}
	retry() {
		this.countriesLoader.reload().then(() => this.load());
	}
	onCountryChanged() {
		this.countryIDChange.emit(this.countryID);
	}
	onListValueChanged(countryID) {
		this.countryID = countryID;
		this.countryIDChange.emit(countryID);
	}
	reset(event) {
		event.preventDefault();
		event.stopPropagation();
		this.countryID = "";
		this.countryIDChange.emit("");
	}
	static {
		this.ɵfac = function CountryInputComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || CountryInputComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: CountryInputComponent,
			selectors: [["sneat-country-input"]],
			inputs: {
				mode: "mode",
				canReset: "canReset",
				label: "label",
				countryID: "countryID"
			},
			outputs: { countryIDChange: "countryIDChange" },
			decls: 3,
			vars: 2,
			consts: [
				[
					"color",
					"danger",
					"lines",
					"none"
				],
				[
					"lines",
					"none",
					1,
					"sneat-tiny-end-padding"
				],
				[
					3,
					"value",
					"isFilterable",
					"filterLabel",
					"label",
					"items",
					"filterItem"
				],
				[1, "ion-text-wrap"],
				[
					"slot",
					"end",
					"fill",
					"clear",
					3,
					"click"
				],
				[
					"interface",
					"popover",
					3,
					"ngModelChange",
					"ionChange",
					"label",
					"ngModel"
				],
				["value", ""],
				[3, "value"],
				["slot", "end"],
				[
					"color",
					"medium",
					3,
					"click"
				],
				["name", "close-outline"],
				[
					3,
					"valueChange",
					"value",
					"isFilterable",
					"filterLabel",
					"label",
					"items",
					"filterItem"
				]
			],
			template: function CountryInputComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, CountryInputComponent_Conditional_0_Template, 5, 0, "ion-item", 0);
					ɵɵconditionalCreate(1, CountryInputComponent_Conditional_1_Template, 7, 3, "ion-item", 1)(2, CountryInputComponent_Conditional_2_Template, 1, 6, "sneat-select-from-list", 2);
				}
				if (rf & 2) {
					ɵɵconditional(ctx.loadFailed() ? 0 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.mode === "dropdown" ? 1 : 2);
				}
			},
			dependencies: [
				FormsModule,
				NgControlStatus,
				NgModel,
				SelectFromListComponent,
				IonItem,
				IonLabel,
				IonSelect,
				IonSelectOption,
				IonButtons,
				IonButton,
				IonIcon
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryInputComponent, [{
		type: Component,
		args: [{
			selector: "sneat-country-input",
			imports: [
				FormsModule,
				SelectFromListComponent,
				IonItem,
				IonLabel,
				IonSelect,
				IonSelectOption,
				IonButtons,
				IonButton,
				IonIcon
			],
			template: "@if (loadFailed()) {\n  <ion-item color=\"danger\" lines=\"none\">\n    <ion-label class=\"ion-text-wrap\">\n      Couldn't load the list of countries. Check your connection and try again.\n    </ion-label>\n    <ion-button slot=\"end\" fill=\"clear\" (click)=\"retry()\">Retry</ion-button>\n  </ion-item>\n}\n\n@if (mode === \"dropdown\") {\n  <ion-item class=\"sneat-tiny-end-padding\" lines=\"none\">\n    <ion-select\n      interface=\"popover\"\n      [label]=\"label\"\n      [(ngModel)]=\"countryID\"\n      (ionChange)=\"onCountryChanged()\"\n    >\n      <ion-select-option value=\"\">Any</ion-select-option>\n      @for (c of countries(); track c.id) {\n        <ion-select-option [value]=\"c.id\">\n          {{ c.title }} {{ c.emoji }}\n        </ion-select-option>\n      }\n    </ion-select>\n    @if (countryID && canReset) {\n      <ion-buttons slot=\"end\">\n        <ion-button color=\"medium\" (click)=\"reset($event)\">\n          <ion-icon name=\"close-outline\" />\n        </ion-button>\n      </ion-buttons>\n    }\n  </ion-item>\n} @else {\n  <!-- 'list' mode: inline searchable list while empty, collapses to a dropdown\n       once a country is picked (sneat-select-from-list). -->\n  <sneat-select-from-list\n    [value]=\"countryID\"\n    [isFilterable]=\"true\"\n    [filterLabel]=\"label\"\n    [label]=\"label\"\n    [items]=\"countries()\"\n    (valueChange)=\"onListValueChanged($event)\"\n    [filterItem]=\"filterCountryByCode\"\n  />\n}\n"
		}]
	}], null, {
		mode: [{ type: Input }],
		canReset: [{ type: Input }],
		label: [{ type: Input }],
		countryID: [{ type: Input }],
		countryIDChange: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/date-input/date-modal.component.js
var DateModalComponent = class DateModalComponent extends SneatBaseComponent {
	constructor() {
		super();
		this.popoverCtrl = inject(PopoverController);
		this.$date = signal(void 0, ...ngDevMode ? [{ debugName: "$date" }] : []);
	}
	onDateChanged(event) {
		let { value } = event.detail;
		if (value) value = value.slice(0, 10);
		this.$date.set(value);
	}
	dismiss() {
		this.popoverCtrl.dismiss(this.$date()).catch(this.errorLogger.logErrorHandler("failed to dismiss date modal"));
	}
	static {
		this.ɵfac = function DateModalComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || DateModalComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: DateModalComponent,
			selectors: [["sneat-contact-dob-modal"]],
			inputs: {
				title: "title",
				max: "max"
			},
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "DateModalComponent"
			}]), ɵɵInheritDefinitionFeature],
			decls: 10,
			vars: 6,
			consts: [
				["slot", "end"],
				[
					3,
					"click",
					"disabled",
					"color",
					"fill"
				],
				[
					"presentation",
					"date",
					3,
					"ionChange",
					"value",
					"max"
				]
			],
			template: function DateModalComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-header")(1, "ion-toolbar")(2, "ion-title");
					ɵɵtext(3);
					ɵɵelementEnd();
					ɵɵelementStart(4, "ion-buttons", 0)(5, "ion-button", 1);
					ɵɵlistener("click", function DateModalComponent_Template_ion_button_click_5_listener() {
						return ctx.dismiss();
					});
					ɵɵelementStart(6, "ion-label");
					ɵɵtext(7, "Set");
					ɵɵelementEnd()()()()();
					ɵɵelementStart(8, "ion-content")(9, "ion-datetime", 2);
					ɵɵlistener("ionChange", function DateModalComponent_Template_ion_datetime_ionChange_9_listener($event) {
						return ctx.onDateChanged($event);
					});
					ɵɵelementEnd()();
				}
				if (rf & 2) {
					ɵɵadvance(3);
					ɵɵtextInterpolate(ctx.title);
					ɵɵadvance(2);
					ɵɵproperty("disabled", !ctx.$date())("color", ctx.$date() ? "primary" : void 0)("fill", ctx.$date() ? "solid" : void 0);
					ɵɵadvance(4);
					ɵɵproperty("value", ctx.$date())("max", ctx.max);
				}
			},
			dependencies: [
				IonDatetime,
				IonHeader,
				IonToolbar,
				IonTitle,
				IonContent,
				IonButton,
				IonButtons,
				IonLabel
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateModalComponent, [{
		type: Component,
		args: [{
			imports: [
				IonDatetime,
				IonHeader,
				IonToolbar,
				IonTitle,
				IonContent,
				IonButton,
				IonButtons,
				IonLabel
			],
			providers: [{
				provide: ClassName,
				useValue: "DateModalComponent"
			}],
			changeDetection: ChangeDetectionStrategy.OnPush,
			selector: "sneat-contact-dob-modal",
			template: "<ion-header>\n  <ion-toolbar>\n    <ion-title>{{ title }}</ion-title>\n    <ion-buttons slot=\"end\">\n      <ion-button\n        (click)=\"dismiss()\"\n        [disabled]=\"!$date()\"\n        [color]=\"$date() ? 'primary' : undefined\"\n        [fill]=\"$date() ? 'solid' : undefined\"\n      >\n        <ion-label>Set</ion-label>\n      </ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n<ion-content>\n  <ion-datetime\n    [value]=\"$date()\"\n    [max]=\"max\"\n    (ionChange)=\"onDateChanged($event)\"\n    presentation=\"date\"\n  />\n</ion-content>\n"
		}]
	}], () => [], {
		title: [{ type: Input }],
		max: [{ type: Input }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/date-input/date-input.component.js
function DateInputComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 7);
		ɵɵlistener("click", function DateInputComponent_Conditional_2_Conditional_1_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(2).openDatePicker($event));
		});
		ɵɵelement(1, "ion-spinner", 8);
		ɵɵelementStart(2, "ion-label");
		ɵɵtext(3, "Saving...");
		ɵɵelementEnd()();
	}
}
function DateInputComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 9);
		ɵɵlistener("click", function DateInputComponent_Conditional_2_Conditional_2_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r3);
			return ɵɵresetView(ɵɵnextContext(2).save($event));
		});
		ɵɵelement(1, "ion-icon", 10);
		ɵɵelementStart(2, "ion-label");
		ɵɵtext(3, "Save");
		ɵɵelementEnd()();
	}
}
function DateInputComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 11);
		ɵɵlistener("click", function DateInputComponent_Conditional_2_Conditional_3_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(2).openDatePicker($event));
		});
		ɵɵelement(1, "ion-icon", 12);
		ɵɵelementEnd();
	}
}
function DateInputComponent_Conditional_2_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 13);
		ɵɵlistener("click", function DateInputComponent_Conditional_2_Conditional_4_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext(2).openDatePicker($event));
		});
		ɵɵelementStart(1, "ion-label");
		ɵɵtext(2, "Add");
		ɵɵelementEnd()();
	}
	if (rf & 2) ɵɵproperty("color", ɵɵnextContext(2).$noValueButtonColor() || "danger");
}
function DateInputComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-buttons", 2);
		ɵɵconditionalCreate(1, DateInputComponent_Conditional_2_Conditional_1_Template, 4, 0, "ion-button", 3)(2, DateInputComponent_Conditional_2_Conditional_2_Template, 4, 0, "ion-button", 4)(3, DateInputComponent_Conditional_2_Conditional_3_Template, 2, 0, "ion-button", 5)(4, DateInputComponent_Conditional_2_Conditional_4_Template, 3, 1, "ion-button", 6);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵconditional(ctx_r1.$updating() ? 1 : ctx_r1.$newValue() !== void 0 && ctx_r1.$newValue() !== ctx_r1.$value() ? 2 : ctx_r1.$value() ? 3 : 4);
	}
}
var DateInputComponent = class DateInputComponent {
	constructor() {
		this.$label = input.required(...ngDevMode ? [{ debugName: "$label" }] : []);
		this.$value = input.required(...ngDevMode ? [{ debugName: "$value" }] : []);
		this.$max = input(...ngDevMode ? [void 0, { debugName: "$max" }] : []);
		this.$newValue = signal(void 0, ...ngDevMode ? [{ debugName: "$newValue" }] : []);
		this.$displayValue = computed(() => this.$updating() ? this.$newValue() : this.$value(), ...ngDevMode ? [{ debugName: "$displayValue" }] : []);
		this.$updating = input(...ngDevMode ? [void 0, { debugName: "$updating" }] : []);
		this.valueChange = new EventEmitter();
		this.$noValueLabel = input(...ngDevMode ? [void 0, { debugName: "$noValueLabel" }] : []);
		this.$noValueText = computed(() => this.$noValueLabel() || "(not set)", ...ngDevMode ? [{ debugName: "$noValueText" }] : []);
		this.$noValueButtonColor = input(...ngDevMode ? [void 0, { debugName: "$noValueButtonColor" }] : []);
		this.popoverCtrl = inject(PopoverController);
	}
	onValueChanged(event) {
		const newValue = event.detail.value;
		this.$newValue.set(newValue);
	}
	save(event) {
		event.preventDefault();
		event.stopPropagation();
		this.valueChange.emit(this.$newValue());
	}
	async openDatePicker(event) {
		event.stopPropagation();
		event.preventDefault();
		const popover = await this.popoverCtrl.create({
			reference: "trigger",
			event,
			side: "bottom",
			alignment: "center",
			component: DateModalComponent,
			componentProps: {
				title: this.$label(),
				max: this.$max()
			}
		});
		popover.onDidDismiss().then((eventDetail) => {
			const value = eventDetail.data;
			if (value !== void 0) {
				this.$newValue.set(value || "");
				this.valueChange.emit(eventDetail.data);
			}
		});
		await popover.present();
	}
	static {
		this.ɵfac = function DateInputComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || DateInputComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: DateInputComponent,
			selectors: [["sneat-date-input"]],
			inputs: {
				$label: [1, "$label"],
				$value: [1, "$value"],
				$max: [1, "$max"],
				$updating: [1, "$updating"],
				$noValueLabel: [1, "$noValueLabel"],
				$noValueButtonColor: [1, "$noValueButtonColor"]
			},
			outputs: { valueChange: "valueChange" },
			features: [ɵɵProvidersFeature([PopoverController])],
			decls: 3,
			vars: 4,
			consts: [
				[
					"lines",
					"none",
					1,
					"sneat-tiny-end-padding"
				],
				[
					"type",
					"date",
					3,
					"ionChange",
					"label",
					"readonly",
					"value"
				],
				["slot", "end"],
				["disabled", "true"],
				[
					"color",
					"danger",
					"fill",
					"solid"
				],
				["color", "medium"],
				[
					"fill",
					"solid",
					3,
					"color"
				],
				[
					"disabled",
					"true",
					3,
					"click"
				],
				[
					"name",
					"lines-small",
					"slot",
					"start"
				],
				[
					"color",
					"danger",
					"fill",
					"solid",
					3,
					"click"
				],
				[
					"name",
					"save-outline",
					"slot",
					"start"
				],
				[
					"color",
					"medium",
					3,
					"click"
				],
				[
					"name",
					"chevron-down-outline",
					"slot",
					"start"
				],
				[
					"fill",
					"solid",
					3,
					"click",
					"color"
				]
			],
			template: function DateInputComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-item", 0)(1, "ion-input", 1);
					ɵɵlistener("ionChange", function DateInputComponent_Template_ion_input_ionChange_1_listener($event) {
						return ctx.onValueChanged($event);
					});
					ɵɵelementEnd();
					ɵɵconditionalCreate(2, DateInputComponent_Conditional_2_Template, 5, 1, "ion-buttons", 2);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					const displayValue_r6 = ctx.$displayValue();
					ɵɵadvance();
					ɵɵproperty("label", ctx.$label())("readonly", ctx.$value() === void 0 || ctx.$updating())("value", displayValue_r6);
					ɵɵadvance();
					ɵɵconditional(ctx.$value() !== void 0 || ctx.$newValue() ? 2 : -1);
				}
			},
			dependencies: [
				IonItem,
				IonInput,
				IonLabel,
				IonButtons,
				IonButton,
				IonIcon,
				IonSpinner
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DateInputComponent, [{
		type: Component,
		args: [{
			selector: "sneat-date-input",
			imports: [
				IonItem,
				IonInput,
				IonLabel,
				IonButtons,
				IonButton,
				IonIcon,
				IonSpinner
			],
			providers: [PopoverController],
			template: "<ion-item class=\"sneat-tiny-end-padding\" lines=\"none\">\n  @let displayValue = $displayValue();\n\n  <ion-input\n    [label]=\"$label()\"\n    type=\"date\"\n    [readonly]=\"$value() === undefined || $updating()\"\n    [value]=\"displayValue\"\n    (ionChange)=\"onValueChanged($event)\"\n  />\n\n  @if ($value() !== undefined || $newValue()) {\n    <ion-buttons slot=\"end\">\n      @if ($updating()) {\n        <ion-button disabled=\"true\" (click)=\"openDatePicker($event)\">\n          <ion-spinner name=\"lines-small\" slot=\"start\" />\n          <ion-label>Saving...</ion-label>\n        </ion-button>\n      } @else if ($newValue() !== undefined && $newValue() !== $value()) {\n        <ion-button color=\"danger\" fill=\"solid\" (click)=\"save($event)\">\n          <ion-icon name=\"save-outline\" slot=\"start\" />\n          <ion-label>Save</ion-label>\n        </ion-button>\n      } @else if ($value()) {\n        <ion-button color=\"medium\" (click)=\"openDatePicker($event)\">\n          <ion-icon name=\"chevron-down-outline\" slot=\"start\" />\n        </ion-button>\n      } @else {\n        <ion-button\n          fill=\"solid\"\n          [color]=\"$noValueButtonColor() || 'danger'\"\n          (click)=\"openDatePicker($event)\"\n        >\n          <ion-label>Add</ion-label>\n        </ion-button>\n      }\n    </ion-buttons>\n  }\n</ion-item>\n"
		}]
	}], null, {
		$label: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$label",
				required: true
			}]
		}],
		$value: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$value",
				required: true
			}]
		}],
		$max: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$max",
				required: false
			}]
		}],
		$updating: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$updating",
				required: false
			}]
		}],
		valueChange: [{ type: Output }],
		$noValueLabel: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$noValueLabel",
				required: false
			}]
		}],
		$noValueButtonColor: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$noValueButtonColor",
				required: false
			}]
		}]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+components@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@_cf6979a69b0f95f11180375456683928/node_modules/@sneat/components/esm2022/lib/user-country/user-country.component.js
function UserCountryComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-card-content")(1, "sneat-country-input", 0);
		ɵɵlistener("countryIDChange", function UserCountryComponent_Conditional_2_Conditional_1_Template_sneat_country_input_countryIDChange_1_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(2).onCountryOfResidenceChanged($event));
		});
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		ɵɵnextContext(2);
		const userCountryID_r3 = ɵɵreadContextLet(0);
		ɵɵadvance();
		ɵɵproperty("canReset", false)("countryID", userCountryID_r3 || "");
	}
}
function UserCountryComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-card-header")(1, "ion-card-title");
		ɵɵtext(2);
		ɵɵelementEnd()();
		ɵɵelementStart(3, "ion-card-content")(4, "ion-button", 1);
		ɵɵlistener("click", function UserCountryComponent_Conditional_2_Conditional_2_Template_ion_button_click_4_listener() {
			ɵɵrestoreView(_r4);
			const ctx_r1 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r1.setCountry(ctx_r1.$ipCountryID()));
		});
		ɵɵelement(5, "ion-icon", 2);
		ɵɵelementStart(6, "ion-label", 3)(7, "b");
		ɵɵtext(8);
		ɵɵelementEnd()()();
		ɵɵelementStart(9, "ion-button", 4);
		ɵɵelement(10, "ion-icon", 5);
		ɵɵelementStart(11, "ion-label", 3);
		ɵɵtext(12, "Choose county");
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		let tmp_4_0;
		let tmp_6_0;
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance(2);
		ɵɵtextInterpolate2(" Is ", (tmp_4_0 = ctx_r1.$ipCountry()) == null ? null : tmp_4_0.emoji, " ", (tmp_4_0 = ctx_r1.$ipCountry()) == null ? null : tmp_4_0.title, " your country of residence? ");
		ɵɵadvance(2);
		ɵɵproperty("disabled", ctx_r1.$saving());
		ɵɵadvance(4);
		ɵɵtextInterpolate2("Yes, my primary residence is in ", (tmp_6_0 = ctx_r1.$ipCountry()) == null ? null : tmp_6_0.title, " ", (tmp_6_0 = ctx_r1.$ipCountry()) == null ? null : tmp_6_0.emoji);
		ɵɵadvance();
		ɵɵproperty("disabled", ctx_r1.$saving());
	}
}
function UserCountryComponent_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-card");
		ɵɵconditionalCreate(1, UserCountryComponent_Conditional_2_Conditional_1_Template, 2, 2, "ion-card-content")(2, UserCountryComponent_Conditional_2_Conditional_2_Template, 13, 6);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		const userHasCountry_r5 = ɵɵreadContextLet(1);
		ɵɵadvance();
		ɵɵconditional(userHasCountry_r5 || !ctx_r1.$ipCountry() ? 1 : 2);
	}
}
var ipCountryCached;
var UserCountryComponent = class UserCountryComponent extends SneatBaseComponent {
	trackUserRecord() {
		this.userService.userState.pipe(takeUntil(this.destroyed$)).subscribe((user) => {
			if (user.record) this.$userCountryID.set(user?.record?.countryID || "--");
		});
	}
	constructor() {
		super();
		this.httpClient = inject(HttpClient);
		this.userService = inject(SneatUserService);
		this.countriesLoader = inject(CountriesLoaderService);
		this.$ipCountryID = signal("", ...ngDevMode ? [{ debugName: "$ipCountryID" }] : []);
		this.$ipCountry = signal(void 0, ...ngDevMode ? [{ debugName: "$ipCountry" }] : []);
		this.$userCountryID = signal("", ...ngDevMode ? [{ debugName: "$userCountryID" }] : []);
		this.$userHasCountry = computed(() => {
			const userCountryID = this.$userCountryID();
			return !!userCountryID && userCountryID !== "--";
		}, ...ngDevMode ? [{ debugName: "$userHasCountry" }] : []);
		this.isCountryDetectionStarted = false;
		this.$detectingCountry = signal(false, ...ngDevMode ? [{ debugName: "$detectingCountry" }] : []);
		this.$saving = signal(false, ...ngDevMode ? [{ debugName: "$saving" }] : []);
		this.doNotHide = false;
		this.trackUserRecord();
		effect(() => {
			if (this.$userCountryID() === "--" && !this.isCountryDetectionStarted) this.getIpCountry();
		});
	}
	onCountryOfResidenceChanged(countryID) {
		this.setCountry(countryID);
	}
	getIpCountry() {
		if (this.isCountryDetectionStarted) return;
		this.isCountryDetectionStarted = true;
		if (ipCountryCached) {
			this.$ipCountryID.set(ipCountryCached);
			this.countriesLoader.getCountryByID(ipCountryCached).then((country) => {
				this.$ipCountry.set(country);
			});
			return;
		}
		this.$detectingCountry.set(true);
		race(this.httpClient.get("https://ipapi.co/country", {
			headers: new HttpHeaders({ Accept: "text/plain" }),
			responseType: "text"
		}).pipe(map((country) => ({
			source: "https://ipapi.co/country",
			country
		})))).subscribe({
			next: (response) => {
				const ipCountryID = response.country;
				ipCountryCached = ipCountryID;
				this.$ipCountryID.set(ipCountryID);
				this.countriesLoader.getCountryByID(ipCountryID).then((country) => {
					this.$ipCountry.set(country);
				});
				this.$detectingCountry.set(false);
			},
			error: (err) => {
				this.$detectingCountry.set(false);
				this.errorLogger.logError(err, "UserCountryComponent: Failed to get IP country", { show: false });
			}
		});
	}
	setCountry(countryID) {
		if (!countryID) return;
		this.$saving.set(true);
		this.userService.setUserCountry(countryID).subscribe({
			next: () => {
				this.$userCountryID.set(countryID);
			},
			error: (err) => {
				this.errorLogger.logError("UserCountryComponent: Failed to set user country", err);
				this.$saving.set(false);
			}
		});
	}
	static {
		this.ɵfac = function UserCountryComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || UserCountryComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: UserCountryComponent,
			selectors: [["sneat-user-country"]],
			inputs: { doNotHide: "doNotHide" },
			features: [ɵɵProvidersFeature([{
				provide: ClassName,
				useValue: "UserCountryComponent"
			}]), ɵɵInheritDefinitionFeature],
			decls: 3,
			vars: 3,
			consts: [
				[
					"label",
					"Country of residence",
					3,
					"countryIDChange",
					"canReset",
					"countryID"
				],
				[
					"color",
					"primary",
					1,
					"ion-padding-end",
					3,
					"click",
					"disabled"
				],
				[
					"name",
					"checkmark-outline",
					"slot",
					"start"
				],
				[
					2,
					"text-transform",
					"none"
				],
				[
					"color",
					"light",
					3,
					"disabled"
				],
				[
					"name",
					"list-outline",
					"slot",
					"start"
				]
			],
			template: function UserCountryComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdeclareLet(0)(1);
					ɵɵconditionalCreate(2, UserCountryComponent_Conditional_2_Template, 3, 1, "ion-card");
				}
				if (rf & 2) {
					ɵɵstoreLet(ctx.$userCountryID());
					ɵɵadvance();
					const userHasCountry_r6 = ɵɵstoreLet(ctx.$userHasCountry());
					ɵɵadvance();
					ɵɵconditional(ctx.doNotHide || ctx.$ipCountry() && !userHasCountry_r6 ? 2 : -1);
				}
			},
			dependencies: [
				CountryInputComponent,
				IonCardContent,
				IonCardHeader,
				IonCardTitle,
				IonButton,
				IonIcon,
				IonLabel,
				IonCard
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserCountryComponent, [{
		type: Component,
		args: [{
			imports: [
				CountryInputComponent,
				IonCardContent,
				IonCardHeader,
				IonCardTitle,
				IonButton,
				IonIcon,
				IonLabel,
				IonCard
			],
			providers: [{
				provide: ClassName,
				useValue: "UserCountryComponent"
			}],
			changeDetection: ChangeDetectionStrategy.OnPush,
			selector: "sneat-user-country",
			template: "@let userCountryID = $userCountryID();\n@let userHasCountry = $userHasCountry();\n\n@if (doNotHide || ($ipCountry() && !userHasCountry)) {\n  <ion-card>\n    @if (userHasCountry || !$ipCountry()) {\n      <ion-card-content>\n        <sneat-country-input\n          label=\"Country of residence\"\n          [canReset]=\"false\"\n          [countryID]=\"userCountryID || ''\"\n          (countryIDChange)=\"onCountryOfResidenceChanged($event)\"\n        />\n      </ion-card-content>\n    } @else {\n      <ion-card-header>\n        <ion-card-title>\n          Is {{ $ipCountry()?.emoji }} {{ $ipCountry()?.title }} your country of\n          residence?\n        </ion-card-title>\n      </ion-card-header>\n      <ion-card-content>\n        <ion-button\n          [disabled]=\"$saving()\"\n          color=\"primary\"\n          class=\"ion-padding-end\"\n          (click)=\"setCountry($ipCountryID())\"\n        >\n          <ion-icon name=\"checkmark-outline\" slot=\"start\" />\n          <ion-label style=\"text-transform: none\"\n            ><b\n              >Yes, my primary residence is in {{ $ipCountry()?.title }}\n              {{ $ipCountry()?.emoji }}</b\n            ></ion-label\n          >\n        </ion-button>\n        <ion-button color=\"light\" [disabled]=\"$saving()\">\n          <ion-icon name=\"list-outline\" slot=\"start\" />\n          <ion-label style=\"text-transform: none\">Choose county</ion-label>\n        </ion-button>\n      </ion-card-content>\n    }\n  </ion-card>\n}\n"
		}]
	}], () => [], { doNotHide: [{ type: Input }] });
})();
//#endregion
export { AppVersionComponent, CopyrightComponent, CountriesLoaderService, CountryFlagPipe, CountryInputComponent, CountrySelectorComponent, CountrySelectorService, CountryTitle, DateInputComponent, Decimal64p2Pipe, DialogHeaderComponent, FilterItemComponent, GenderColorPipe, GenderEmojiPipe, GenderIconNamePipe, LongMonthNamePipe, Numeral2Pipe, ShortMonthNamePipe, SneatCardListComponent, SneatErrorCardComponent, SpaceEmojiPipe, UserCountryComponent, VirtualSliderDirectPushedNext, VirtualSliderDirectPushedPrev, VirtualSliderReversePushedNext, VirtualSliderReversePushedPrev, buildInfo, countries, countriesByID, countryFlagEmoji, genderColor, hideVirtualSlide, shortMonthNamesByNumber, showVirtualSlide, unknownCountry, virtualSliderAnimations };
