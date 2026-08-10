import { r as H, s as P } from "./p-CHqRYvYm-DbRLqfOY.js";
import { o as e } from "./p-Baq1XyAy-Cm4bU29n.js";
import { c as m, n as c } from "./p-ijF0iCrA-CTsP9UH0.js";
//#region node_modules/.pnpm/@ionic+core@8.8.16/node_modules/@ionic/core/components/p-D7bSXQD3.js
/*!
* (C) Ionic http://ionicframework.com - MIT License
*/
var i = () => {
	const i = window;
	i.addEventListener("statusTap", (() => {
		H((() => {
			const o = document.elementFromPoint(i.innerWidth / 2, i.innerHeight / 2);
			if (!o) return;
			const n = m(o);
			n && new Promise(((o) => e(n, o))).then((() => {
				P((async () => {
					n.style.setProperty("--overflow", "hidden"), await c(n, 300), n.style.removeProperty("--overflow");
				}));
			}));
		}));
	}));
};
//#endregion
export { i as startStatusTap };
