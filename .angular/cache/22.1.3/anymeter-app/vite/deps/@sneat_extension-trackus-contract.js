import { U as InjectionToken } from "./_resource-chunk-CdkAcUsr.js";
//#region node_modules/.pnpm/@sneat+extension-trackus-contract@0.1.0_@angular+core@22.1.0_@angular+compiler@22.1.0_r_498db056153e8bd465e274cb4af7998c/node_modules/@sneat/extension-trackus-contract/fesm2022/sneat-extension-trackus-contract.mjs
var standardTrackers = [
	{
		id: "_push_ups",
		brief: {
			trackBy: ["contact"],
			valueType: "int",
			categories: ["fitness"],
			title: "Push-ups",
			emoji: "🏋️"
		}
	},
	{
		id: "_pull_ups",
		brief: {
			trackBy: ["contact"],
			valueType: "int",
			categories: ["fitness"],
			title: "Pull-ups",
			emoji: "🏋️"
		}
	},
	{
		id: "_squats",
		brief: {
			trackBy: ["contact"],
			valueType: "int",
			categories: ["fitness"],
			title: "Squats",
			emoji: "🏋️"
		}
	},
	{
		id: "_weight",
		brief: {
			trackBy: ["contact"],
			valueType: "float",
			categories: ["fitness", "health"],
			title: "Weight",
			emoji: "⚖️"
		}
	},
	{
		id: "_body_temperature",
		brief: {
			trackBy: ["contact"],
			valueType: "float",
			categories: ["health"],
			title: "Temperature",
			emoji: "🌡️"
		}
	},
	{
		id: "_mileage",
		brief: {
			trackBy: ["asset"],
			valueType: "int",
			categories: ["vehicles"],
			title: "Mileage",
			emoji: "🛣️"
		}
	},
	{
		id: "_fuel",
		brief: {
			trackBy: ["asset"],
			valueType: "float",
			categories: ["vehicles"],
			title: "Fuel",
			emoji: "⛽"
		}
	},
	{
		id: "_electricity",
		brief: {
			trackBy: ["asset"],
			valueType: "int",
			categories: ["home"],
			title: "Electricity",
			emoji: "💡"
		}
	},
	{
		id: "_lpg",
		brief: {
			trackBy: ["asset"],
			valueType: "int",
			categories: ["home"],
			title: "LPG",
			emoji: "🔥"
		}
	},
	{
		id: "_heating",
		brief: {
			trackBy: ["asset"],
			valueType: "money",
			categories: ["home"],
			title: "Heating",
			emoji: "🔥"
		}
	}
];
function isStandardTracker(id) {
	return id.startsWith("_");
}
function getStandardTrackerTitle(id) {
	switch (id) {
		case "_pull_ups": return "Pull-ups";
		case "_push_ups": return "Push-ups";
		default:
			if (id.startsWith("_")) return id.substring(1);
			return id;
	}
}
var TRACKUS_SPACE_SERVICE = new InjectionToken("TrackusSpaceService");
var TRACKERS_SERVICE = new InjectionToken("TrackersService");
var TRACKUS_API_SERVICE = new InjectionToken("TrackusApiService");
//#endregion
export { TRACKERS_SERVICE, TRACKUS_API_SERVICE, TRACKUS_SPACE_SERVICE, getStandardTrackerTitle, isStandardTracker, standardTrackers };
