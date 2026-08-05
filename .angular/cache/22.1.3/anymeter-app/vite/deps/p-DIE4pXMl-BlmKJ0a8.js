import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { f as r, n as B } from "./p-CtukzcyX-BUGaRRRT.js";
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/components/p-DIE4pXMl.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var p_DIE4pXMl_exports = /* @__PURE__ */ __exportAll({ mdTransitionAnimation: () => i });
var i = (i, r$1) => {
	var a, n, e;
	const s = "40px", c = "back" === r$1.direction, l = r$1.leavingEl, p = B(r$1.enteringEl), b = p.querySelector("ion-toolbar"), u = r();
	if (u.addElement(p).fill("both").beforeRemoveClass("ion-page-invisible"), c ? u.duration((null !== (a = r$1.duration) && void 0 !== a ? a : 0) || 200).easing("cubic-bezier(0.47,0,0.745,0.715)") : u.duration((null !== (n = r$1.duration) && void 0 !== n ? n : 0) || 280).easing("cubic-bezier(0.36,0.66,0.04,1)").fromTo("transform", `translateY(${s})`, "translateY(0px)").fromTo("opacity", .01, 1), b) {
		const o = r();
		o.addElement(b), u.addAnimation(o);
	}
	if (l && c) {
		u.duration((null !== (e = r$1.duration) && void 0 !== e ? e : 0) || 200).easing("cubic-bezier(0.47,0,0.745,0.715)");
		const i = r();
		i.addElement(B(l)).onFinish(((t) => {
			1 === t && i.elements.length > 0 && i.elements[0].style.setProperty("display", "none");
		})).fromTo("transform", "translateY(0px)", `translateY(${s})`).fromTo("opacity", 1, 0), u.addAnimation(i);
	}
	return u;
};
//#endregion
export { p_DIE4pXMl_exports as n, i as t };
