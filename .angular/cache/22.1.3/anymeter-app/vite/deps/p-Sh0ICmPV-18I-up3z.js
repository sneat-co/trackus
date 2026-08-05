import { r as b } from "./p-Baq1XyAy-Cm4bU29n.js";
import { n as s$1 } from "./p-Cl0B-RWe-BYeMnXfX.js";
import { t as o } from "./p-C53feagD-Brcz5Jev.js";
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/components/p-Sh0ICmPV.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var s = (s, e, n, a, c) => {
	const i = s.ownerDocument.defaultView;
	let p = o(s);
	const m = (t) => p ? -t.deltaX : t.deltaX;
	return s$1({
		el: s,
		gestureName: "goback-swipe",
		gesturePriority: 101,
		threshold: 10,
		canStart: (t) => (p = o(s), ((t) => {
			const { startX: o } = t;
			return p ? o >= i.innerWidth - 50 : o <= 50;
		})(t) && e()),
		onStart: n,
		onMove: (t) => {
			a(m(t) / i.innerWidth);
		},
		onEnd: (o) => {
			const r = m(o), s = i.innerWidth, e = r / s, n = ((t) => p ? -t.velocityX : t.velocityX)(o), a = n >= 0 && (n > .2 || r > s / 2), f = (a ? 1 - e : e) * s;
			let l = 0;
			if (f > 5) {
				const t = f / Math.abs(n);
				l = Math.min(t, 540);
			}
			c(a, e <= 0 ? .01 : b(0, e, .9999), l);
		}
	});
};
//#endregion
export { s as createSwipeBackGesture };
