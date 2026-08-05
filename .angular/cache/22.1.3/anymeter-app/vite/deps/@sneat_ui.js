import { Bi as signal, I as EventEmitter, Mn as forwardRef, U as InjectionToken, c as computed, ga as ɵɵrestoreView, ha as ɵɵresetView, oa as ɵɵdefineInjectable, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { As as ɵɵtextInterpolate1, Ba as ɵɵdefineDirective, Fo as ɵɵnextContext, Gs as ɵɵviewQuery, Gt as ChangeDetectionStrategy, Hs as ɵɵtwoWayListener, Ji as ɵɵProvidersFeature, Jt as Component, Ki as ɵɵInheritDefinitionFeature, Ko as ɵɵpureFunction1, No as ɵɵlistener, Oi as setClassMetadata, Os as ɵɵtext, Po as ɵɵloadQuery, S as ViewChild, Sn as Input, Us as ɵɵtwoWayProperty, Vs as ɵɵtwoWayBindingSet, Wo as ɵɵproperty, X as input, Yi as ɵɵadvance, ao as ɵɵelementStart, as as ɵɵrepeater, bn as Inject, do as ɵɵgetCurrentView, eo as ɵɵelement, fa as ɵɵcontrol, fo as ɵɵgetInheritedFactory, ia as ɵɵclassMap, io as ɵɵelementEnd, js as ɵɵtextInterpolate2, ks as ɵɵtextInterpolate, la as ɵɵconditionalCreate, ns as ɵɵqueryRefresh, os as ɵɵrepeaterCreate, pa as ɵɵcontrolCreate, qi as ɵɵNgOnChangesFeature, sa as ɵɵconditional, un as Directive, xn as Injectable, za as ɵɵdefineComponent, zn as Output } from "./core-IEeiALod.js";
import { $t as NEVER, Qn as Subject, fr as __decorate, g as takeUntil, mr as __param, pr as __metadata, ur as Subscription } from "./esm5-qvI8PXzX.js";
import { m as RouterModule } from "./router-C2cUJRl8.js";
import { FormsModule, NG_VALUE_ACCESSOR, NgControlStatus, NgModel } from "./@angular_forms.js";
import { At as IonSelectOption, C as IonCheckbox, F as IonIcon, H as IonItem, J as IonLabel, Mt as IonSpinner, Ot as IonSelect, U as IonItemDivider, W as IonItemGroup, Y as IonList, _ as IonButtons, dt as IonRadio, ft as IonRadioGroup, g as IonButton, qt as ModalController, v as IonCard, z as IonInput } from "./ionic-angular-standalone-It7wO93k.js";
import { n as ErrorLogger } from "./sneat-core-BJS6YnLH.js";
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/focus.js
function createSetFocusToInput(errorLogger) {
	return (input, delay = 100) => {
		if (!input) {
			console.error("can not set focus to undefined input");
			return;
		}
		setTimeout(() => {
			requestAnimationFrame(() => {
				input.setFocus().catch(errorLogger.logErrorHandler("failed to set focus to input"));
			});
		}, delay);
	};
}
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/components/sneat-base.component.js
var ClassName = new InjectionToken("className");
var SneatBaseComponent = class SneatBaseComponent {
	constructor() {
		this.destroyed = new Subject();
		this.destroyed$ = this.destroyed.asObservable();
		this.subs = new Subscription();
		this.console = console;
		this.errorLogger = inject(ErrorLogger);
		this.logError = this.errorLogger.logError;
		this.logErrorHandler = this.errorLogger.logErrorHandler;
		this.setFocusToInput = createSetFocusToInput(this.errorLogger);
		this.className = inject(ClassName);
		this.log(`${this.className}.SneatBaseComponent.constructor()`);
	}
	log(msg, ...data) {
		this.console.log(msg, ...data);
	}
	takeUntilDestroyed() {
		return takeUntil(this.destroyed$);
	}
	ngOnDestroy() {
		this.log(`${this.className}.SneatBaseComponent.ngOnDestroy()`);
		this.unsubscribe(`${this.className}.SneatBaseComponent.ngOnDestroy()`);
		this.destroyed?.next();
		this.destroyed?.complete();
	}
	unsubscribe(reason) {
		this.log(`${this.className}.SneatBaseComponent.unsubscribe(reason: ${reason})`);
		this.subs.unsubscribe();
	}
	static {
		this.ɵfac = function SneatBaseComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatBaseComponent)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatBaseComponent,
			factory: SneatBaseComponent.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatBaseComponent, [{ type: Injectable }], () => [], null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/components/sneat-base-modal.component.js
var SneatBaseModalComponent = class SneatBaseModalComponent extends SneatBaseComponent {
	constructor() {
		super(...arguments);
		this.modalController = inject(ModalController);
	}
	close() {
		this.dismissModal();
	}
	dismissModal(data, role, id) {
		this.modalController.dismiss(data, role, id).catch(this.errorLogger.logErrorHandler(`Failed to close modal ${this.className}`));
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSneatBaseModalComponent_BaseFactory;
			return function SneatBaseModalComponent_Factory(__ngFactoryType__) {
				return (ɵSneatBaseModalComponent_BaseFactory || (ɵSneatBaseModalComponent_BaseFactory = ɵɵgetInheritedFactory(SneatBaseModalComponent)))(__ngFactoryType__ || SneatBaseModalComponent);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatBaseModalComponent,
			factory: SneatBaseModalComponent.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatBaseModalComponent, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/selector/selector-base.service.js
var SelectorBaseService = class {
	constructor(component) {
		this.component = component;
		this.errorLogger = inject(ErrorLogger);
		this.modalController = inject(ModalController);
	}
	async selectSingleInModal(options) {
		const result = await this.selectMultipleInModal(options);
		return result ? result[0] : null;
	}
	async selectMultipleInModal(options) {
		let result = void 0;
		const onSelected = options.onSelected;
		options = {
			...options,
			onSelected: async (items) => {
				if (onSelected) await onSelected(items);
				await this.modalController.dismiss(items);
				result = items;
			}
		};
		let componentProps = {
			...options.componentProps,
			selectMode: "multiple",
			onSelected: options.onSelected,
			mode: "modal"
		};
		if (options.title) componentProps = {
			...componentProps,
			title: options.title
		};
		const modalOptions = {
			component: this.component,
			componentProps,
			keyboardClose: true
		};
		const modal = await this.modalController.create(modalOptions);
		await modal.present();
		await modal.onDidDismiss();
		return result;
	}
};
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/selector/selector-base.component.js
var OverlayController = new InjectionToken("OverlayController");
var SelectorBaseComponent = class SelectorBaseComponent extends SneatBaseComponent {
	constructor() {
		super(...arguments);
		this.overlayController = inject(OverlayController);
		this.$selectedItems = signal([], ...ngDevMode ? [{ debugName: "$selectedItems" }] : []);
	}
	close(event) {
		event?.stopPropagation();
		event?.preventDefault();
		this.overlayController.dismiss({ selectedItems: this.$selectedItems() }).catch(this.errorLogger.logErrorHandler("failed to dismiss contact selector modal"));
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSelectorBaseComponent_BaseFactory;
			return function SelectorBaseComponent_Factory(__ngFactoryType__) {
				return (ɵSelectorBaseComponent_BaseFactory || (ɵSelectorBaseComponent_BaseFactory = ɵɵgetInheritedFactory(SelectorBaseComponent)))(__ngFactoryType__ || SelectorBaseComponent);
			};
		})();
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: SelectorBaseComponent,
			inputs: { selectMode: "selectMode" },
			features: [ɵɵInheritDefinitionFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectorBaseComponent, [{ type: Directive }], null, { selectMode: [{ type: Input }] });
})();
var SelectorModalComponent = class SelectorModalComponent extends SelectorBaseComponent {
	get modalController() {
		return this.overlayController;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵSelectorModalComponent_BaseFactory;
			return function SelectorModalComponent_Factory(__ngFactoryType__) {
				return (ɵSelectorModalComponent_BaseFactory || (ɵSelectorModalComponent_BaseFactory = ɵɵgetInheritedFactory(SelectorModalComponent)))(__ngFactoryType__ || SelectorModalComponent);
			};
		})();
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: SelectorModalComponent,
			features: [ɵɵInheritDefinitionFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectorModalComponent, [{ type: Directive }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/selector/multi-selector/multi-selector.component.js
var _forTrack0$1 = ($index, $item) => $item.id;
function MultiSelectorComponent_For_11_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 2)(1, "ion-button", 4);
		ɵɵlistener("click", function MultiSelectorComponent_For_11_Conditional_3_Template_ion_button_click_1_listener($event) {
			ɵɵrestoreView(_r1);
			const item_r2 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext().removeItem($event, item_r2));
		});
		ɵɵelement(2, "ion-icon", 5);
		ɵɵelementEnd()();
	}
}
function MultiSelectorComponent_For_11_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item")(1, "ion-label");
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵconditionalCreate(3, MultiSelectorComponent_For_11_Conditional_3_Template, 3, 0, "ion-buttons", 2);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r2 = ctx.$implicit;
		const ctx_r2 = ɵɵnextContext();
		ɵɵadvance(2);
		ɵɵtextInterpolate(item_r2.title);
		ɵɵadvance();
		ɵɵconditional(ctx_r2.canRemove ? 3 : -1);
	}
}
var MultiSelectorComponent = class MultiSelectorComponent extends SelectorBaseComponent {
	constructor() {
		super(...arguments);
		this.title = "Select";
		this.canRemove = false;
		this.removeItems = new EventEmitter();
		this.addItems = new EventEmitter();
	}
	ngOnChanges(changes) {
		if (changes["allItems"]) this.selectedItems = this.allItems?.filter((item) => this.selectedIDs?.includes(item.id));
	}
	removeItem(event, item) {
		event.stopPropagation();
		this.selectedItems = this.selectedItems?.filter((i) => i.id !== item.id);
		this.removeItems.emit([{
			event,
			item
		}]);
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵMultiSelectorComponent_BaseFactory;
			return function MultiSelectorComponent_Factory(__ngFactoryType__) {
				return (ɵMultiSelectorComponent_BaseFactory || (ɵMultiSelectorComponent_BaseFactory = ɵɵgetInheritedFactory(MultiSelectorComponent)))(__ngFactoryType__ || MultiSelectorComponent);
			};
		})();
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: MultiSelectorComponent,
			selectors: [["sneat-multi-selector"]],
			inputs: {
				title: "title",
				canRemove: "canRemove",
				allItems: "allItems",
				selectedIDs: "selectedIDs"
			},
			outputs: {
				removeItems: "removeItems",
				addItems: "addItems"
			},
			features: [
				ɵɵProvidersFeature([{
					provide: ClassName,
					useValue: "MultiSelectorComponent"
				}, {
					provide: OverlayController,
					useClass: ModalController
				}]),
				ɵɵInheritDefinitionFeature,
				ɵɵNgOnChangesFeature
			],
			decls: 12,
			vars: 1,
			consts: [
				["color", "light"],
				["color", "medium"],
				["slot", "end"],
				["name", "add-outline"],
				[
					"title",
					"Remove",
					3,
					"click"
				],
				["name", "close-outline"]
			],
			template: function MultiSelectorComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "ion-card")(1, "ion-item-divider", 0)(2, "ion-label", 1);
					ɵɵtext(3);
					ɵɵelementEnd();
					ɵɵelementStart(4, "ion-buttons", 2)(5, "ion-button", 1);
					ɵɵelement(6, "ion-icon", 3);
					ɵɵelementStart(7, "ion-label");
					ɵɵtext(8, "Add");
					ɵɵelementEnd()()()();
					ɵɵelementStart(9, "ion-list");
					ɵɵrepeaterCreate(10, MultiSelectorComponent_For_11_Template, 4, 2, "ion-item", null, _forTrack0$1);
					ɵɵelementEnd()();
				}
				if (rf & 2) {
					ɵɵadvance(3);
					ɵɵtextInterpolate(ctx.title);
					ɵɵadvance(7);
					ɵɵrepeater(ctx.selectedItems);
				}
			},
			dependencies: [
				IonCard,
				IonItemDivider,
				IonLabel,
				IonButtons,
				IonButton,
				IonItem,
				IonIcon,
				IonList
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MultiSelectorComponent, [{
		type: Component,
		args: [{
			selector: "sneat-multi-selector",
			imports: [
				IonCard,
				IonItemDivider,
				IonLabel,
				IonButtons,
				IonButton,
				IonItem,
				IonIcon,
				IonList
			],
			providers: [{
				provide: ClassName,
				useValue: "MultiSelectorComponent"
			}, {
				provide: OverlayController,
				useClass: ModalController
			}],
			template: "<ion-card>\n  <ion-item-divider color=\"light\">\n    <ion-label color=\"medium\">{{ title }}</ion-label>\n    <ion-buttons slot=\"end\">\n      <ion-button color=\"medium\">\n        <ion-icon name=\"add-outline\" />\n        <ion-label>Add</ion-label>\n      </ion-button>\n    </ion-buttons>\n  </ion-item-divider>\n\n  <ion-list>\n    @for (item of selectedItems; track item.id) {\n      <ion-item>\n        <ion-label>{{ item.title }}</ion-label>\n        @if (canRemove) {\n          <ion-buttons slot=\"end\">\n            <ion-button title=\"Remove\" (click)=\"removeItem($event, item)\">\n              <ion-icon name=\"close-outline\" />\n            </ion-button>\n          </ion-buttons>\n        }\n      </ion-item>\n    }\n  </ion-list>\n</ion-card>\n"
		}]
	}], null, {
		title: [{ type: Input }],
		canRemove: [{ type: Input }],
		allItems: [{ type: Input }],
		selectedIDs: [{ type: Input }],
		removeItems: [{ type: Output }],
		addItems: [{ type: Output }]
	});
})();
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/selector/multi-selector/multi-selector.service.js
var MultiSelectorService = class MultiSelectorService {
	constructor(errorLogger, modalController) {
		this.errorLogger = errorLogger;
		this.modalController = modalController;
	}
	selectMultiple(items, selectedItems) {
		return new Promise((resolve, reject) => {
			const modalOptions = {
				component: MultiSelectorComponent,
				componentProps: {
					items,
					selectedItems
				},
				keyboardClose: true
			};
			this.modalController.create(modalOptions).then((modal) => {
				modal.onDidDismiss().then((res) => resolve(res.data?.selectedItems || [])).catch((err) => {
					this.errorLogger.logError(err, "Failed to handle modal dismiss");
					reject(err);
				});
				modal.present().catch((err) => {
					reject(err);
					this.errorLogger.logError("Failed to present modal");
				});
			}).catch((err) => {
				this.errorLogger.logError(err, "Failed to create modal");
				reject(err);
			});
		});
	}
};
MultiSelectorService = __decorate([__param(0, Inject(ErrorLogger)), __metadata("design:paramtypes", [Object, ModalController])], MultiSelectorService);
//#endregion
//#region node_modules/.pnpm/@sneat+ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_ea8edff1dcf812fdd3de06e86cd28148/node_modules/@sneat/ui/esm2022/lib/selector/select-from-list/select-from-list.component.js
var _c0 = ["filterInput"];
var _c1 = ["selectInput"];
var _c2 = (a0) => ({ "sneat-tiny-end-padding": a0 });
var _forTrack0 = ($index, $item) => $item.id;
function SelectFromListComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 4);
	if (rf & 2) {
		let tmp_3_0;
		let tmp_4_0;
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵproperty("name", (tmp_3_0 = ctx_r1.$selectedItem()) == null ? null : tmp_3_0.iconName)("color", ((tmp_4_0 = ctx_r1.$selectedItem()) == null ? null : tmp_4_0.iconColor) || ((tmp_4_0 = ctx_r1.$selectedItem()) == null ? null : tmp_4_0.labelColor) || "medium");
	}
}
function SelectFromListComponent_Conditional_0_For_5_Conditional_2_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r3 = ɵɵnextContext().$implicit;
		ɵɵtextInterpolate1(" ", item_r3.shortTitle, " ");
	}
}
function SelectFromListComponent_Conditional_0_For_5_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r3 = ɵɵnextContext().$implicit;
		ɵɵtextInterpolate1(" ", item_r3.title, " ");
	}
}
function SelectFromListComponent_Conditional_0_For_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-select-option", 6);
		ɵɵtext(1);
		ɵɵconditionalCreate(2, SelectFromListComponent_Conditional_0_For_5_Conditional_2_Template, 1, 1)(3, SelectFromListComponent_Conditional_0_For_5_Conditional_3_Template, 1, 1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r3 = ctx.$implicit;
		ɵɵproperty("value", item_r3.id);
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", item_r3.emoji, " ");
		ɵɵadvance();
		ɵɵconditional(item_r3.shortTitle ? 2 : 3);
	}
}
function SelectFromListComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-spinner", 7);
}
function SelectFromListComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 8)(1, "ion-button", 9);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_0_Conditional_7_Template_ion_button_click_1_listener() {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(2).deselect());
		});
		ɵɵelement(2, "ion-icon", 10);
		ɵɵelementEnd()();
	}
}
function SelectFromListComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 3);
		ɵɵconditionalCreate(1, SelectFromListComponent_Conditional_0_Conditional_1_Template, 1, 2, "ion-icon", 4);
		ɵɵelementStart(2, "ion-select", 5, 0);
		ɵɵtwoWayListener("ngModelChange", function SelectFromListComponent_Conditional_0_Template_ion_select_ngModelChange_2_listener($event) {
			ɵɵrestoreView(_r1);
			const ctx_r1 = ɵɵnextContext();
			ɵɵtwoWayBindingSet(ctx_r1.value, $event) || (ctx_r1.value = $event);
			return ɵɵresetView($event);
		});
		ɵɵlistener("ionChange", function SelectFromListComponent_Conditional_0_Template_ion_select_ionChange_2_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().onSelectChanged());
		});
		ɵɵrepeaterCreate(4, SelectFromListComponent_Conditional_0_For_5_Template, 4, 3, "ion-select-option", 6, _forTrack0);
		ɵɵelementEnd();
		ɵɵcontrolCreate();
		ɵɵconditionalCreate(6, SelectFromListComponent_Conditional_0_Conditional_6_Template, 1, 0, "ion-spinner", 7)(7, SelectFromListComponent_Conditional_0_Conditional_7_Template, 3, 0, "ion-buttons", 8);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_4_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵclassMap(ɵɵpureFunction1(8, _c2, !ctx_r1.isReadonly));
		ɵɵproperty("lines", ctx_r1.lastItemLines);
		ɵɵadvance();
		ɵɵconditional(((tmp_4_0 = ctx_r1.$selectedItem()) == null ? null : tmp_4_0.iconName) ? 1 : -1);
		ɵɵadvance();
		ɵɵproperty("label", ctx_r1.label);
		ɵɵtwoWayProperty("ngModel", ctx_r1.value);
		ɵɵproperty("disabled", ctx_r1.isReadonly || !!ctx_r1.$isProcessing());
		ɵɵcontrol();
		ɵɵadvance(2);
		ɵɵrepeater(ctx_r1.items);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.$isProcessing() ? 6 : !ctx_r1.isReadonly ? 7 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r7 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-button", 17);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Conditional_1_Template_ion_button_click_0_listener($event) {
			ɵɵrestoreView(_r7);
			return ɵɵresetView(ɵɵnextContext(4).onAdd($event));
		});
		ɵɵelement(1, "ion-icon", 18);
		ɵɵelementStart(2, "ion-label");
		ɵɵtext(3, "Add");
		ɵɵelementEnd()();
	}
}
function SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-buttons", 14);
		ɵɵconditionalCreate(1, SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Conditional_1_Template, 4, 0, "ion-button", 15);
		ɵɵelementStart(2, "ion-button", 16);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Template_ion_button_click_2_listener() {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).clearFilter());
		});
		ɵɵelement(3, "ion-icon", 10);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.canAdd && ctx_r1.$hiddenCount() ? 1 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 11)(1, "ion-input", 13, 1);
		ɵɵlistener("ionChange", function SelectFromListComponent_Conditional_1_Conditional_0_Template_ion_input_ionChange_1_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext(2).onFilterChanged($event, "ionChange"));
		})("ionInput", function SelectFromListComponent_Conditional_1_Conditional_0_Template_ion_input_ionInput_1_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext(2).onFilterChanged($event, "ionInput"));
		});
		ɵɵelementEnd();
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_0_Conditional_3_Template, 4, 1, "ion-buttons", 14);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵproperty("label", ctx_r1.filterLabel)("value", ctx_r1.$filter());
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.$filter() ? 3 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item-divider")(1, "ion-label");
		ɵɵtext(2, "No items yet.");
		ɵɵelementEnd()();
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item", 21)(1, "ion-label");
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("color", ctx_r1.listLabelColor);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.label);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Conditional_0_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(3).$implicit;
		ɵɵtextInterpolate2(" ", item_r10.longTitle, " - ", item_r10.shortTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(3).$implicit;
		ɵɵtextInterpolate2(" ", item_r10.title, " - ", item_r10.shortTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Conditional_0_Template, 1, 2)(1, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Conditional_1_Template, 1, 2);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵconditional(item_r10.longTitle ? 0 : 1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵtextInterpolate1(" ", item_r10.longTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_5_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵtextInterpolate1(" ", item_r10.title, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r11 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-checkbox", 24);
		ɵɵlistener("ionChange", function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Template_ion_checkbox_ionChange_0_listener($event) {
			ɵɵrestoreView(_r11);
			const item_r10 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(3).onCheckboxChange($event, item_r10));
		});
		ɵɵelementEnd();
		ɵɵelementStart(1, "ion-label");
		ɵɵtext(2);
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_3_Template, 2, 1)(4, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_4_Template, 1, 1)(5, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Conditional_5_Template, 1, 1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r10 = ɵɵnextContext().$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("value", item_r10.id)("checked", false)("disabled", ctx_r1.isDisabled);
		ɵɵadvance(2);
		ɵɵtextInterpolate1(" ", item_r10.emoji, " ");
		ɵɵadvance();
		ɵɵconditional(item_r10.shortTitle ? 3 : item_r10.longTitle ? 4 : 5);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Conditional_0_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(3).$implicit;
		ɵɵtextInterpolate2(" ", item_r10.longTitle, " - ", item_r10.shortTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(3).$implicit;
		ɵɵtextInterpolate2(" ", item_r10.title, " - ", item_r10.shortTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Conditional_0_Template, 1, 2)(1, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Conditional_1_Template, 1, 2);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵconditional(item_r10.longTitle ? 0 : 1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵtextInterpolate1(" ", item_r10.longTitle, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_4_Template(rf, ctx) {
	if (rf & 1) ɵɵtext(0);
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵtextInterpolate1(" ", item_r10.title, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-radio", 23);
		ɵɵtext(1);
		ɵɵconditionalCreate(2, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_2_Template, 2, 1)(3, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_3_Template, 1, 1)(4, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Conditional_4_Template, 1, 1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r10 = ɵɵnextContext().$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("value", item_r10.id)("labelPlacement", ctx_r1.labelPlacement)("justify", ctx_r1.justify || (!ctx_r1.labelPlacement || ctx_r1.labelPlacement === "start" ? "space-between" : "start"));
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", item_r10.emoji, " ");
		ɵɵadvance();
		ɵɵconditional(item_r10.shortTitle ? 2 : item_r10.longTitle ? 3 : 4);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Conditional_3_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "i");
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r10 = ɵɵnextContext(2).$implicit;
		ɵɵadvance();
		ɵɵtextInterpolate(item_r10.description2);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item-divider")(1, "ion-label");
		ɵɵtext(2);
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Conditional_3_Conditional_3_Template, 2, 1, "i");
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const item_r10 = ɵɵnextContext().$implicit;
		ɵɵadvance(2);
		ɵɵtextInterpolate1(" ", item_r10.description1, " ");
		ɵɵadvance();
		ɵɵconditional(item_r10.description2 ? 3 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 22);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_1_Conditional_2_For_4_Template_ion_item_click_0_listener() {
			const item_r10 = ɵɵrestoreView(_r9).$implicit;
			return ɵɵresetView(ɵɵnextContext(3).select(item_r10));
		});
		ɵɵconditionalCreate(1, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_1_Template, 6, 5)(2, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Case_2_Template, 5, 5, "ion-radio", 23);
		ɵɵelementEnd();
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Conditional_3_Template, 4, 2, "ion-item-divider");
	}
	if (rf & 2) {
		let tmp_13_0;
		const item_r10 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("lines", item_r10.description1 ? "inset" : "full");
		ɵɵadvance();
		ɵɵconditional((tmp_13_0 = ctx_r1.selectMode) === "multiple" ? 1 : tmp_13_0 === "single" ? 2 : -1);
		ɵɵadvance(2);
		ɵɵconditional(item_r10.description1 ? 3 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-radio-group", 19);
		ɵɵtwoWayListener("ngModelChange", function SelectFromListComponent_Conditional_1_Conditional_2_Template_ion_radio_group_ngModelChange_0_listener($event) {
			ɵɵrestoreView(_r8);
			const ctx_r1 = ɵɵnextContext(2);
			ɵɵtwoWayBindingSet(ctx_r1.value, $event) || (ctx_r1.value = $event);
			return ɵɵresetView($event);
		});
		ɵɵlistener("ionChange", function SelectFromListComponent_Conditional_1_Conditional_2_Template_ion_radio_group_ionChange_0_listener($event) {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(2).onRadioChanged($event));
		});
		ɵɵelementStart(1, "ion-list", 20);
		ɵɵconditionalCreate(2, SelectFromListComponent_Conditional_1_Conditional_2_Conditional_2_Template, 3, 2, "ion-item", 21);
		ɵɵrepeaterCreate(3, SelectFromListComponent_Conditional_1_Conditional_2_For_4_Template, 4, 3, null, null, _forTrack0);
		ɵɵelementEnd()();
		ɵɵcontrolCreate();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵtwoWayProperty("ngModel", ctx_r1.value);
		ɵɵcontrol();
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.listLabel === "divider" ? 2 : -1);
		ɵɵadvance();
		ɵɵrepeater(ctx_r1.$displayItems());
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_1_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "ion-icon", 4);
	if (rf & 2) {
		const item_r13 = ɵɵnextContext().$implicit;
		ɵɵproperty("name", item_r13.iconName)("color", item_r13.iconColor || item_r13.labelColor || "medium");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-label", 21)(1, "span", 26);
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵtext(3);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r13 = ɵɵnextContext().$implicit;
		ɵɵproperty("color", item_r13.labelColor);
		ɵɵadvance(2);
		ɵɵtextInterpolate(item_r13.emoji);
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", item_r13.title, " ");
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_3_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "i");
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const item_r13 = ɵɵnextContext(2).$implicit;
		ɵɵadvance();
		ɵɵtextInterpolate(item_r13.description2);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item", 3)(1, "ion-label", 27);
		ɵɵtext(2);
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_3_Conditional_3_Template, 2, 1, "i");
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r13 = ɵɵnextContext();
		const item_r13 = ctx_r13.$implicit;
		const ɵ$index_109_r15 = ctx_r13.$index;
		const ɵ$count_109_r16 = ctx_r13.$count;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("lines", ɵ$index_109_r15 === ɵ$count_109_r16 - 1 ? ctx_r1.lastItemLines : "full");
		ɵɵadvance(2);
		ɵɵtextInterpolate1(" ", item_r13.description1, " ");
		ɵɵadvance();
		ɵɵconditional(item_r13.description2 ? 3 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r12 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item", 25);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_1_Conditional_3_For_2_Template_ion_item_click_0_listener() {
			const item_r13 = ɵɵrestoreView(_r12).$implicit;
			return ɵɵresetView(ɵɵnextContext(3).select(item_r13));
		});
		ɵɵconditionalCreate(1, SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_1_Template, 1, 2, "ion-icon", 4);
		ɵɵconditionalCreate(2, SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_2_Template, 4, 3, "ion-label", 21);
		ɵɵelementEnd();
		ɵɵconditionalCreate(3, SelectFromListComponent_Conditional_1_Conditional_3_For_2_Conditional_3_Template, 4, 3, "ion-item", 3);
	}
	if (rf & 2) {
		const item_r13 = ctx.$implicit;
		const ɵ$index_109_r15 = ctx.$index;
		const ɵ$count_109_r16 = ctx.$count;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵproperty("lines", item_r13.description1 ? "inset" : ɵ$index_109_r15 === ɵ$count_109_r16 - 1 ? ctx_r1.lastItemLines : "full");
		ɵɵadvance();
		ɵɵconditional(item_r13.iconName ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(!ctx_r1.labelPlacement ? 2 : -1);
		ɵɵadvance();
		ɵɵconditional(item_r13.description1 ? 3 : -1);
	}
}
function SelectFromListComponent_Conditional_1_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "ion-item-group");
		ɵɵrepeaterCreate(1, SelectFromListComponent_Conditional_1_Conditional_3_For_2_Template, 4, 4, null, null, _forTrack0);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ctx_r1.$displayItems());
	}
}
function SelectFromListComponent_Conditional_1_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r17 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "ion-item-divider")(1, "ion-label", 27);
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵelementStart(3, "ion-buttons", 14)(4, "ion-button", 28);
		ɵɵlistener("click", function SelectFromListComponent_Conditional_1_Conditional_4_Template_ion_button_click_4_listener() {
			ɵɵrestoreView(_r17);
			return ɵɵresetView(ɵɵnextContext(2).clearFilter());
		});
		ɵɵelement(5, "ion-icon", 29);
		ɵɵelementStart(6, "ion-label");
		ɵɵtext(7, "Clear filter");
		ɵɵelementEnd()()()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance(2);
		ɵɵtextInterpolate2("", ctx, " out of ", ctx_r1.items == null ? null : ctx_r1.items.length, " items are hidden by filter ");
	}
}
function SelectFromListComponent_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵconditionalCreate(0, SelectFromListComponent_Conditional_1_Conditional_0_Template, 4, 3, "ion-item", 11);
		ɵɵconditionalCreate(1, SelectFromListComponent_Conditional_1_Conditional_1_Template, 3, 0, "ion-item-divider");
		ɵɵconditionalCreate(2, SelectFromListComponent_Conditional_1_Conditional_2_Template, 5, 2, "ion-radio-group", 12)(3, SelectFromListComponent_Conditional_1_Conditional_3_Template, 3, 0, "ion-item-group");
		ɵɵconditionalCreate(4, SelectFromListComponent_Conditional_1_Conditional_4_Template, 8, 2, "ion-item-divider");
	}
	if (rf & 2) {
		let tmp_4_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵconditional(ctx_r1.isFilterable ? 0 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.items && !ctx_r1.items.length ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.labelPlacement ? 2 : 3);
		ɵɵadvance(2);
		ɵɵconditional((tmp_4_0 = ctx_r1.$hiddenCount()) ? 4 : -1, tmp_4_0);
	}
}
var SelectFromListComponent = class SelectFromListComponent {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.value = "";
		this.valueChange = new EventEmitter();
		this.filterLabel = "Find";
		this.label = "Please choose";
		this.items$ = NEVER;
		this.$items = signal(void 0, ...ngDevMode ? [{ debugName: "$items" }] : []);
		this.other = "none";
		this.canAdd = false;
		this.filterChanged = new EventEmitter();
		this.selectMode = "single";
		this.isReadonly = false;
		this.$isProcessing = input(...ngDevMode ? [void 0, { debugName: "$isProcessing" }] : []);
		this.destroyed = new Subject();
		this.$displayItems = signal(void 0, ...ngDevMode ? [{ debugName: "$displayItems" }] : []);
		this.$hiddenCount = computed(() => {
			return (this.$items()?.length || 0) - (this.$displayItems()?.length || 0);
		}, ...ngDevMode ? [{ debugName: "$hiddenCount" }] : []);
		this.isDisabled = false;
		this.$filter = signal("", ...ngDevMode ? [{ debugName: "$filter" }] : []);
		this.$selectedItem = signal(void 0, ...ngDevMode ? [{ debugName: "$selectedItem" }] : []);
		this.onChange = (id) => {
			this.value = id;
			if (this.$selectedItem()?.id !== id) {
				const selectedItem = this.items?.find((item) => item.id === id);
				this.$selectedItem.set(selectedItem);
			}
			this.valueChange.emit(this.value);
		};
		this.onTouched = () => void 0;
	}
	focus() {
		setTimeout(() => {
			this.filterInput?.setFocus().catch(this.errorLogger.logErrorHandler("Failed to set focus to filter input"));
		}, 100);
	}
	ngOnChanges(changes) {
		if (changes["items"]) {
			this.$items.set(this.items);
			this.applyFilter();
		}
		if (changes["items$"] && this.items$) this.items$?.pipe(takeUntil(this.destroyed)).subscribe((items) => {
			this.$items.set(items);
			this.applyFilter();
		});
	}
	applyFilter() {
		const f = this.$filter().trim().toLowerCase();
		const items = this.$items();
		let displayItems = f ? items?.filter((v) => v.title.toLowerCase().includes(f) || v.longTitle?.toLowerCase().includes(f) || this.filterItem && this.filterItem(v, f)) : items;
		if (displayItems && this.sortBy) switch (this.sortBy) {
			case "title":
				displayItems = [...displayItems].toSorted((a, b) => a.title.localeCompare(b.title));
				break;
			case "id":
				displayItems = [...displayItems].toSorted((a, b) => a.id.localeCompare(b.id));
				break;
		}
		this.$displayItems.set(displayItems);
	}
	select(item) {
		switch (this.selectMode) {
			case "multiple": return;
			case "single":
				this.$selectedItem.set(item);
				this.onChange(item.id);
				if (this.$filter()) this.clearFilter();
		}
	}
	onRadioChanged(event) {
		if (this.selectMode !== "single") return;
		const value = event.detail["value"];
		this.value = value;
		this.onChange(value);
		this.clearFilter();
	}
	onSelectChanged() {
		this.onChange(this.value || "");
	}
	registerOnChange(fn) {
		this.onChange = fn;
	}
	registerOnTouched(fn) {
		this.onTouched = fn;
	}
	setDisabledState(isDisabled) {
		this.isDisabled = isDisabled;
	}
	writeValue(obj) {
		this.value = obj;
	}
	onFilterChanged(event, source) {
		this.$filter.set(event.detail.value || "");
		this.applyFilter();
		this.filterChanged.emit(this.$filter());
	}
	clearFilter() {
		this.$filter.set("");
		this.filterChanged.emit(this.$filter());
		this.applyFilter();
	}
	deselect() {
		this.value = "";
		this.onChange(this.value);
	}
	onAdd(event) {
		event.preventDefault();
		this.value = this.$filter();
		this.onChange(this.value);
	}
	onCheckboxChange(event, item) {}
	ngOnDestroy() {
		this.destroyed.next();
	}
	static {
		this.ɵfac = function SelectFromListComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SelectFromListComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: SelectFromListComponent,
			selectors: [["sneat-select-from-list"]],
			viewQuery: function SelectFromListComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuery(IonInput, 5)(_c0, 5)(_c1, 5);
				if (rf & 2) {
					let _t;
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.addInput = _t.first);
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.filterInput = _t.first);
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.selectInput = _t.first);
				}
			},
			inputs: {
				value: "value",
				filterLabel: "filterLabel",
				label: "label",
				listLabel: "listLabel",
				listLabelColor: "listLabelColor",
				isFilterable: "isFilterable",
				isLoading: "isLoading",
				items: "items",
				items$: "items$",
				lastItemLines: "lastItemLines",
				labelPlacement: "labelPlacement",
				justify: "justify",
				other: "other",
				canAdd: "canAdd",
				filterItem: "filterItem",
				selectMode: "selectMode",
				isReadonly: "isReadonly",
				$isProcessing: [1, "$isProcessing"],
				sortBy: "sortBy"
			},
			outputs: {
				valueChange: "valueChange",
				filterChanged: "filterChanged"
			},
			features: [ɵɵProvidersFeature([{
				provide: NG_VALUE_ACCESSOR,
				useExisting: forwardRef(() => SelectFromListComponent),
				multi: true
			}]), ɵɵNgOnChangesFeature],
			decls: 2,
			vars: 1,
			consts: [
				["selectInput", ""],
				["filterInput", ""],
				[
					3,
					"lines",
					"class"
				],
				[3, "lines"],
				[
					"slot",
					"start",
					3,
					"name",
					"color"
				],
				[
					"interface",
					"popover",
					3,
					"ngModelChange",
					"ionChange",
					"label",
					"ngModel",
					"disabled"
				],
				[3, "value"],
				[
					"name",
					"lines-small",
					"color",
					"medium",
					"slot",
					"end"
				],
				[
					"slot",
					"end",
					1,
					"ion-no-margin"
				],
				[
					"color",
					"medium",
					"title",
					"Deselect",
					3,
					"click"
				],
				["name", "close-outline"],
				[1, "sneat-tiny-end-padding"],
				[3, "ngModel"],
				[
					"color",
					"medium",
					"placeholder",
					"filter",
					3,
					"ionChange",
					"ionInput",
					"label",
					"value"
				],
				["slot", "end"],
				[
					"title",
					"Use this",
					"color",
					"primary"
				],
				[
					"title",
					"Clear filter",
					3,
					"click"
				],
				[
					"title",
					"Use this",
					"color",
					"primary",
					3,
					"click"
				],
				["name", "add-outline"],
				[
					3,
					"ngModelChange",
					"ionChange",
					"ngModel"
				],
				[
					"lines",
					"full",
					1,
					"ion-no-padding"
				],
				[3, "color"],
				[
					"tappable",
					"true",
					3,
					"click",
					"lines"
				],
				[
					3,
					"value",
					"labelPlacement",
					"justify"
				],
				[
					"slot",
					"start",
					3,
					"ionChange",
					"value",
					"checked",
					"disabled"
				],
				[
					"button",
					"",
					3,
					"click",
					"lines"
				],
				[1, "ion-margin-end"],
				["color", "medium"],
				[3, "click"],
				[
					"name",
					"close-outline",
					"slot",
					"start"
				]
			],
			template: function SelectFromListComponent_Template(rf, ctx) {
				if (rf & 1) ɵɵconditionalCreate(0, SelectFromListComponent_Conditional_0_Template, 8, 10, "ion-item", 2)(1, SelectFromListComponent_Conditional_1_Template, 5, 4);
				if (rf & 2) ɵɵconditional(ctx.value ? 0 : 1);
			},
			dependencies: [
				FormsModule,
				NgControlStatus,
				NgModel,
				RouterModule,
				IonItem,
				IonIcon,
				IonSelect,
				IonSelectOption,
				IonButtons,
				IonButton,
				IonInput,
				IonItemDivider,
				IonRadioGroup,
				IonList,
				IonLabel,
				IonCheckbox,
				IonRadio,
				IonItemGroup,
				IonSpinner
			],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SelectFromListComponent, [{
		type: Component,
		args: [{
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: forwardRef(() => SelectFromListComponent),
				multi: true
			}],
			imports: [
				FormsModule,
				RouterModule,
				IonItem,
				IonIcon,
				IonSelect,
				IonSelectOption,
				IonButtons,
				IonButton,
				IonInput,
				IonItemDivider,
				IonRadioGroup,
				IonList,
				IonLabel,
				IonCheckbox,
				IonRadio,
				IonItemGroup,
				IonSpinner
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			selector: "sneat-select-from-list",
			template: "@if (value) {\n  <ion-item\n    [lines]=\"lastItemLines\"\n    [class]=\"{ 'sneat-tiny-end-padding': !isReadonly }\"\n  >\n    @if ($selectedItem()?.iconName) {\n      <ion-icon\n        slot=\"start\"\n        [name]=\"$selectedItem()?.iconName\"\n        [color]=\"\n          $selectedItem()?.iconColor || $selectedItem()?.labelColor || 'medium'\n        \"\n      />\n    }\n    <ion-select\n      #selectInput\n      interface=\"popover\"\n      [label]=\"label\"\n      [(ngModel)]=\"value\"\n      (ionChange)=\"onSelectChanged()\"\n      [disabled]=\"isReadonly || !!$isProcessing()\"\n    >\n      @for (item of items; track item.id) {\n        <ion-select-option [value]=\"item.id\">\n          {{ item.emoji }}\n          @if (item.shortTitle) {\n            {{ item.shortTitle }}\n          } @else {\n            {{ item.title }}\n          }\n        </ion-select-option>\n      }\n      <!--		<ion-select-option value=\"other\">OTHER</ion-select-option>-->\n    </ion-select>\n    @if ($isProcessing()) {\n      <ion-spinner name=\"lines-small\" color=\"medium\" slot=\"end\" />\n    } @else if (!isReadonly) {\n      <ion-buttons slot=\"end\" class=\"ion-no-margin\">\n        <ion-button color=\"medium\" title=\"Deselect\" (click)=\"deselect()\">\n          <ion-icon name=\"close-outline\" />\n        </ion-button>\n      </ion-buttons>\n    }\n  </ion-item>\n} @else {\n  @if (isFilterable) {\n    <ion-item class=\"sneat-tiny-end-padding\">\n      <ion-input\n        #filterInput\n        color=\"medium\"\n        placeholder=\"filter\"\n        [label]=\"filterLabel\"\n        [value]=\"$filter()\"\n        (ionChange)=\"onFilterChanged($event, 'ionChange')\"\n        (ionInput)=\"onFilterChanged($event, 'ionInput')\"\n      />\n      @if ($filter()) {\n        <ion-buttons slot=\"end\">\n          @if (canAdd && $hiddenCount()) {\n            <ion-button\n              title=\"Use this\"\n              color=\"primary\"\n              (click)=\"onAdd($event)\"\n            >\n              <ion-icon name=\"add-outline\" />\n              <ion-label>Add</ion-label>\n            </ion-button>\n          }\n          <ion-button (click)=\"clearFilter()\" title=\"Clear filter\">\n            <ion-icon name=\"close-outline\" />\n          </ion-button>\n        </ion-buttons>\n      }\n    </ion-item>\n  }\n\n  @if (items && !items.length) {\n    <ion-item-divider>\n      <ion-label>No items yet.</ion-label>\n    </ion-item-divider>\n  }\n\n  @if (labelPlacement) {\n    <ion-radio-group [(ngModel)]=\"value\" (ionChange)=\"onRadioChanged($event)\">\n      <ion-list class=\"ion-no-padding\" lines=\"full\">\n        @if (listLabel === \"divider\") {\n          <ion-item [color]=\"listLabelColor\">\n            <ion-label>{{ label }}</ion-label>\n          </ion-item>\n        }\n        @for (item of $displayItems(); track item.id) {\n          <ion-item\n            [lines]=\"item.description1 ? 'inset' : 'full'\"\n            (click)=\"select(item)\"\n            tappable=\"true\"\n          >\n            @switch (selectMode) {\n              @case (\"multiple\") {\n                <ion-checkbox\n                  slot=\"start\"\n                  [value]=\"item.id\"\n                  [checked]=\"false\"\n                  [disabled]=\"isDisabled\"\n                  (ionChange)=\"onCheckboxChange($event, item)\"\n                />\n                <ion-label>\n                  <!-- TODO: duplicate code with the next case -->\n                  {{ item.emoji }}\n                  @if (item.shortTitle) {\n                    @if (item.longTitle) {\n                      {{ item.longTitle }} - {{ item.shortTitle }}\n                    } @else {\n                      {{ item.title }} - {{ item.shortTitle }}\n                    }\n                  } @else if (item.longTitle) {\n                    {{ item.longTitle }}\n                  } @else {\n                    {{ item.title }}\n                  }\n                </ion-label>\n              }\n              @case (\"single\") {\n                <ion-radio\n                  [value]=\"item.id\"\n                  [labelPlacement]=\"labelPlacement\"\n                  [justify]=\"\n                    justify ||\n                    (!labelPlacement || labelPlacement === 'start'\n                      ? 'space-between'\n                      : 'start')\n                  \"\n                >\n                  {{ item.emoji }}\n                  @if (item.shortTitle) {\n                    @if (item.longTitle) {\n                      {{ item.longTitle }} - {{ item.shortTitle }}\n                    } @else {\n                      {{ item.title }} - {{ item.shortTitle }}\n                    }\n                  } @else if (item.longTitle) {\n                    {{ item.longTitle }}\n                  } @else {\n                    {{ item.title }}\n                  }\n                </ion-radio>\n              }\n            }\n          </ion-item>\n          @if (item.description1) {\n            <ion-item-divider>\n              <ion-label>\n                {{ item.description1 }}\n                @if (item.description2) {\n                  <i>{{ item.description2 }}</i>\n                }\n              </ion-label>\n            </ion-item-divider>\n          }\n        }\n      </ion-list>\n    </ion-radio-group>\n  } @else {\n    <ion-item-group>\n      @for (item of $displayItems(); track item.id; let last = $last) {\n        <ion-item\n          [lines]=\"item.description1 ? 'inset' : last ? lastItemLines : 'full'\"\n          button\n          (click)=\"select(item)\"\n        >\n          @if (item.iconName) {\n            <ion-icon\n              slot=\"start\"\n              [name]=\"item.iconName\"\n              [color]=\"item.iconColor || item.labelColor || 'medium'\"\n            />\n          }\n          @if (!labelPlacement) {\n            <ion-label [color]=\"item.labelColor\">\n              <span class=\"ion-margin-end\">{{ item.emoji }}</span>\n              {{ item.title }}\n            </ion-label>\n          }\n        </ion-item>\n        @if (item.description1) {\n          <ion-item [lines]=\"last ? lastItemLines : 'full'\">\n            <ion-label color=\"medium\">\n              {{ item.description1 }}\n              @if (item.description2) {\n                <i>{{ item.description2 }}</i>\n              }\n            </ion-label>\n          </ion-item>\n        }\n      }\n    </ion-item-group>\n  }\n  @if ($hiddenCount(); as hiddenCount) {\n    <ion-item-divider>\n      <ion-label color=\"medium\"\n        >{{ hiddenCount }} out of {{ items?.length }} items are hidden by filter\n      </ion-label>\n      <ion-buttons slot=\"end\">\n        <ion-button (click)=\"clearFilter()\">\n          <ion-icon name=\"close-outline\" slot=\"start\" />\n          <ion-label>Clear filter</ion-label>\n        </ion-button>\n      </ion-buttons>\n    </ion-item-divider>\n  }\n}\n"
		}]
	}], null, {
		value: [{ type: Input }],
		valueChange: [{ type: Output }],
		filterLabel: [{ type: Input }],
		label: [{ type: Input }],
		listLabel: [{ type: Input }],
		listLabelColor: [{ type: Input }],
		isFilterable: [{ type: Input }],
		isLoading: [{ type: Input }],
		items: [{ type: Input }],
		items$: [{ type: Input }],
		lastItemLines: [{ type: Input }],
		labelPlacement: [{ type: Input }],
		justify: [{ type: Input }],
		other: [{ type: Input }],
		canAdd: [{ type: Input }],
		filterItem: [{ type: Input }],
		filterChanged: [{ type: Output }],
		selectMode: [{ type: Input }],
		isReadonly: [{ type: Input }],
		$isProcessing: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "$isProcessing",
				required: false
			}]
		}],
		sortBy: [{ type: Input }],
		addInput: [{
			type: ViewChild,
			args: [IonInput, { static: false }]
		}],
		filterInput: [{
			type: ViewChild,
			args: ["filterInput", { static: false }]
		}],
		selectInput: [{
			type: ViewChild,
			args: ["selectInput", { static: false }]
		}]
	});
})();
//#endregion
export { ClassName, MultiSelectorComponent, MultiSelectorService, OverlayController, SelectFromListComponent, SelectorBaseComponent, SelectorBaseService, SelectorModalComponent, SneatBaseComponent, SneatBaseModalComponent, createSetFocusToInput };
