import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { _ as drawStraightEdgeLabel, c as EdgeRectangleProgram, g as drawDiscNodeLabel, h as drawDiscNodeHover, l as NodeCircleProgram, n as assign, o as EdgeArrowProgram$1, v as init_index_fad77a13_esm } from "./vendor-3BBkMe2b.js";
// ../../node_modules/sigma/settings/dist/sigma-settings.esm.js
function validateSettings(settings) {
	if (typeof settings.labelDensity !== "number" || settings.labelDensity < 0) throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");
	var minCameraRatio = settings.minCameraRatio, maxCameraRatio = settings.maxCameraRatio;
	if (typeof minCameraRatio === "number" && typeof maxCameraRatio === "number" && maxCameraRatio < minCameraRatio) throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.");
}
function resolveSettings(settings) {
	var resolvedSettings = assign({}, DEFAULT_SETTINGS, settings);
	resolvedSettings.nodeProgramClasses = assign({}, DEFAULT_NODE_PROGRAM_CLASSES, resolvedSettings.nodeProgramClasses);
	resolvedSettings.edgeProgramClasses = assign({}, DEFAULT_EDGE_PROGRAM_CLASSES, resolvedSettings.edgeProgramClasses);
	return resolvedSettings;
}
var DEFAULT_SETTINGS, DEFAULT_NODE_PROGRAM_CLASSES, DEFAULT_EDGE_PROGRAM_CLASSES;
function init_sigma_settings_esm() {
	return (init_sigma_settings_esm = __esmMin((() => {
		init_index_fad77a13_esm();
		DEFAULT_SETTINGS = {
			hideEdgesOnMove: false,
			hideLabelsOnMove: false,
			renderLabels: true,
			renderEdgeLabels: false,
			enableEdgeEvents: false,
			defaultNodeColor: "#999",
			defaultNodeType: "circle",
			defaultEdgeColor: "#ccc",
			defaultEdgeType: "line",
			labelFont: "Arial",
			labelSize: 14,
			labelWeight: "normal",
			labelColor: { color: "#000" },
			edgeLabelFont: "Arial",
			edgeLabelSize: 14,
			edgeLabelWeight: "normal",
			edgeLabelColor: { attribute: "color" },
			stagePadding: 30,
			defaultDrawEdgeLabel: drawStraightEdgeLabel,
			defaultDrawNodeLabel: drawDiscNodeLabel,
			defaultDrawNodeHover: drawDiscNodeHover,
			minEdgeThickness: 1.7,
			antiAliasingFeather: 1,
			dragTimeout: 100,
			draggedEventsTolerance: 3,
			inertiaDuration: 200,
			inertiaRatio: 3,
			zoomDuration: 250,
			zoomingRatio: 1.7,
			doubleClickTimeout: 300,
			doubleClickZoomingRatio: 2.2,
			doubleClickZoomingDuration: 200,
			tapMoveTolerance: 10,
			zoomToSizeRatioFunction: Math.sqrt,
			itemSizesReference: "screen",
			autoRescale: true,
			autoCenter: true,
			labelDensity: 1,
			labelGridCellSize: 100,
			labelRenderedSizeThreshold: 6,
			nodeReducer: null,
			edgeReducer: null,
			zIndex: false,
			minCameraRatio: null,
			maxCameraRatio: null,
			enableCameraZooming: true,
			enableCameraPanning: true,
			enableCameraRotation: true,
			cameraPanBoundaries: null,
			allowInvalidContainer: false,
			nodeProgramClasses: {},
			nodeHoverProgramClasses: {},
			edgeProgramClasses: {}
		};
		DEFAULT_NODE_PROGRAM_CLASSES = { circle: NodeCircleProgram };
		DEFAULT_EDGE_PROGRAM_CLASSES = {
			arrow: EdgeArrowProgram$1,
			line: EdgeRectangleProgram
		};
	})))();
}
export { validateSettings as i, init_sigma_settings_esm as n, resolveSettings as r, DEFAULT_SETTINGS as t };
