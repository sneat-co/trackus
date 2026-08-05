import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { _ as n, g as f } from "./p-CHqRYvYm-DbRLqfOY.js";
import { t as d } from "./p-ZjP4CjeZ-D0eb17xX.js";
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/components/p-Bz0dSlXZ.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var p_Bz0dSlXZ_exports = /* @__PURE__ */ __exportAll({
	MENU_BACK_BUTTON_PRIORITY: () => 99,
	OVERLAY_BACK_BUTTON_PRIORITY: () => 100,
	blockHardwareBackButton: () => i,
	shouldUseCloseWatcher: () => o,
	startHardwareBackButton: () => r
});
var o = () => n.get("experimentalCloseWatcher", !1) && void 0 !== d && "CloseWatcher" in d;
var i = () => {
	document.addEventListener("backbutton", (() => {}));
};
var r = () => {
	const e = document;
	let i = !1;
	const r = () => {
		if (i) return;
		let t = 0, o = [];
		const r = new CustomEvent("ionBackButton", {
			bubbles: !1,
			detail: { register(e, n) {
				o.push({
					priority: e,
					handler: n,
					id: t++
				});
			} }
		});
		e.dispatchEvent(r);
		const a = () => {
			if (o.length > 0) {
				let t = {
					priority: Number.MIN_SAFE_INTEGER,
					handler: () => {},
					id: -1
				};
				o.forEach(((e) => {
					e.priority >= t.priority && (t = e);
				})), i = !0, o = o.filter(((e) => e.id !== t.id)), (async (t) => {
					try {
						if (null == t ? void 0 : t.handler) {
							const e = t.handler(a);
							null != e && await e;
						}
					} catch (t) {
						f("[ion-app] - Exception in startHardwareBackButton:", t);
					}
				})(t).then((() => i = !1));
			}
		};
		a();
	};
	if (o()) {
		let e;
		const n = () => {
			e?.destroy(), e = new d.CloseWatcher(), e.onclose = () => {
				r(), n();
			};
		};
		n();
	} else e.addEventListener("backbutton", r);
};
//#endregion
export { p_Bz0dSlXZ_exports as n, o as t };
