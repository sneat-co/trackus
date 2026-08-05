import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { n as t$1 } from "./p-D13Eaw-8-D1S0HoFG.js";
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/components/p-D6Ynv7Xh.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var p_D6Ynv7Xh_exports = /* @__PURE__ */ __exportAll({
	KEYBOARD_DID_CLOSE: () => o,
	KEYBOARD_DID_OPEN: () => t,
	copyVisualViewport: () => g,
	keyboardDidClose: () => c,
	keyboardDidOpen: () => p,
	keyboardDidResize: () => b,
	setKeyboardClose: () => h,
	setKeyboardOpen: () => f,
	startKeyboardAssist: () => n,
	trackViewportChanges: () => D
});
var t = "ionKeyboardDidShow";
var o = "ionKeyboardDidHide";
var i = {};
var a = {};
var d = !1;
var n = (t) => {
	if (t$1.getEngine()) r(t);
	else {
		if (!t.visualViewport) return;
		a = g(t.visualViewport), t.visualViewport.onresize = () => {
			D(t), p() || b(t) ? f(t) : c(t) && h(t);
		};
	}
};
var r = (e) => {
	e.addEventListener("keyboardDidShow", ((t) => f(e, t))), e.addEventListener("keyboardDidHide", (() => h(e)));
};
var f = (e, t) => {
	w(e, t), d = !0;
};
var h = (e) => {
	y(e), d = !1;
};
var p = () => !d && i.width === a.width && (i.height - a.height) * a.scale > 150;
var b = (e) => d && !c(e);
var c = (e) => d && a.height === e.innerHeight;
var w = (e, o) => {
	const i = new CustomEvent(t, { detail: { keyboardHeight: o ? o.keyboardHeight : e.innerHeight - a.height } });
	e.dispatchEvent(i);
};
var y = (e) => {
	const t = new CustomEvent(o);
	e.dispatchEvent(t);
};
var D = (e) => {
	i = Object.assign({}, a), a = g(e.visualViewport);
};
var g = (e) => ({
	width: Math.round(e.width),
	height: Math.round(e.height),
	offsetTop: e.offsetTop,
	offsetLeft: e.offsetLeft,
	pageTop: e.pageTop,
	pageLeft: e.pageLeft,
	scale: e.scale
});
//#endregion
export { t as n, p_D6Ynv7Xh_exports as t };
