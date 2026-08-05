import { T as DOCUMENT, U as InjectionToken, oa as ɵɵdefineInjectable, xr as inject } from "./_resource-chunk-CdkAcUsr.js";
import { Ji as ɵɵProvidersFeature, Jt as Component, Oi as setClassMetadata, Sn as Input, fn as ElementRef, xn as Injectable, za as ɵɵdefineComponent } from "./core-IEeiALod.js";
import { n as ErrorLogger } from "./sneat-core-BJS6YnLH.js";
import { SneatApiService } from "./@sneat_api.js";
import { p as SneatAuthStateService } from "./sneat-auth-core-CdGyliH7.js";
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/login-page/telegram-login-config.js
var TelegramLoginConfig = new InjectionToken("TelegramLoginConfig");
/**
* Resolves the Telegram bot username for the login widget.
* Falls back to the historical Sneat defaults when no config is provided.
*/
function resolveTelegramBotID(config, hostname) {
	const isLocal = hostname.startsWith("local");
	if (config) return isLocal && config.localBotID ? config.localBotID : config.botID;
	return isLocal ? "AlextDevBot" : "SneatBot";
}
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/login-page/sneat-auth-with-telegram.service.js
var SneatAuthWithTelegramService = class SneatAuthWithTelegramService {
	constructor() {
		this.errorLogger = inject(ErrorLogger);
		this.apiService = inject(SneatApiService);
		this.authService = inject(SneatAuthStateService);
	}
	loginWithTelegram(botID, tgAuthData, isUserAuthenticated) {
		(isUserAuthenticated ? (endpoint, body) => this.apiService.post(endpoint, body) : (endpoint, body) => this.apiService.postAsAnonymous(endpoint, body))("auth/login-from-telegram-widget?botID=" + botID, tgAuthData).subscribe({
			next: (response) => {
				this.authService.signInWithToken(response.token).catch(this.errorLogger.logErrorHandler("Failed to sign-in with custom token"));
			},
			error: this.errorLogger.logErrorHandler("signInWithTelegram() error:")
		});
	}
	static {
		this.ɵfac = function SneatAuthWithTelegramService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || SneatAuthWithTelegramService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: SneatAuthWithTelegramService,
			factory: SneatAuthWithTelegramService.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SneatAuthWithTelegramService, [{ type: Injectable }], null, null);
})();
//#endregion
//#region node_modules/.pnpm/@sneat+auth-ui@0.24.0_@angular+common@22.1.0_@angular+core@22.1.0_@angular+compiler@22._0cc7edc25c693531e5a14f3195e67b46/node_modules/@sneat/auth-ui/esm2022/lib/pages/login-page/login-with-telegram.component.js
var authWithTelegramService;
var LoginWithTelegramComponent = class LoginWithTelegramComponent {
	constructor() {
		this.el = inject(ElementRef);
		this.document = inject(DOCUMENT);
		this.authWithTelegram = inject(SneatAuthWithTelegramService);
		this.telegramLoginConfig = inject(TelegramLoginConfig, { optional: true });
		this.isUserAuthenticated = false;
		this.botID = resolveTelegramBotID(this.telegramLoginConfig, location.hostname);
		this.size = "large";
		this.requestAccess = "write";
		this.userPic = true;
		authWithTelegramService = this.authWithTelegram;
	}
	ngOnInit() {
		const botID = this.botID;
		if (botID) {
			window.onTelegramAuth = (tgAuthData) => {
				authWithTelegramService.loginWithTelegram(botID, tgAuthData, this.isUserAuthenticated);
			};
			const script = this.document.createElement("script");
			script.src = "https://telegram.org/js/telegram-widget.js?22";
			script.setAttribute("data-telegram-login", botID);
			script.setAttribute("data-request-access", this.requestAccess);
			script.setAttribute("data-size", this.size);
			if (!this.userPic) script.setAttribute("data-userpic", "false");
			script.setAttribute("data-onauth", "onTelegramAuth(user)");
			this.el.nativeElement.appendChild(script);
		}
	}
	static {
		this.ɵfac = function LoginWithTelegramComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || LoginWithTelegramComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: LoginWithTelegramComponent,
			selectors: [["sneat-login-with-telegram"]],
			inputs: {
				isUserAuthenticated: "isUserAuthenticated",
				botID: "botID",
				size: "size",
				requestAccess: "requestAccess",
				userPic: "userPic"
			},
			features: [ɵɵProvidersFeature([SneatAuthWithTelegramService])],
			decls: 0,
			vars: 0,
			template: function LoginWithTelegramComponent_Template(rf, ctx) {},
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginWithTelegramComponent, [{
		type: Component,
		args: [{
			providers: [SneatAuthWithTelegramService],
			selector: "sneat-login-with-telegram",
			template: `
    <!--
				<script
					async
					src="https://telegram.org/js/telegram-widget.js?22"
					data-telegram-login="SneatBot"
					data-size="large"
					data-onauth="onTelegramAuth(user)"
					data-request-access="write"
				><\/script>
				-->
  `
		}]
	}], () => [], {
		isUserAuthenticated: [{ type: Input }],
		botID: [{ type: Input }],
		size: [{ type: Input }],
		requestAccess: [{ type: Input }],
		userPic: [{ type: Input }]
	});
})();
//#endregion
export { TelegramLoginConfig as n, resolveTelegramBotID as r, LoginWithTelegramComponent as t };
