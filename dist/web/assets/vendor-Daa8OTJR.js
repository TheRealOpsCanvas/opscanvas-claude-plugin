import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { t as require_events } from "./vendor-yHluUzkH.js";
import { A as _createClass, O as _callSuper, j as _inherits, k as _classCallCheck } from "./vendor-3BBkMe2b.js";
// ../../node_modules/sigma/types/dist/sigma-types.esm.js
var import_events, TypedEventEmitter;
function init_sigma_types_esm() {
	return (init_sigma_types_esm = __esmMin((() => {
		import_events = require_events();
		TypedEventEmitter = /*#__PURE__*/ function(_ref) {
			function TypedEventEmitter() {
				var _this;
				_classCallCheck(this, TypedEventEmitter);
				_this = _callSuper(this, TypedEventEmitter);
				_this.rawEmitter = _this;
				return _this;
			}
			_inherits(TypedEventEmitter, _ref);
			return _createClass(TypedEventEmitter);
		}(import_events.EventEmitter);
	})))();
}
export { init_sigma_types_esm as n, TypedEventEmitter as t };
