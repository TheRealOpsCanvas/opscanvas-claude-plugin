import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { F as onMount, O as createSignal, P as onCleanup, S as createComponent, c as memo, f as template, h as For, j as init_solid, o as init_web, s as insert, v as Show } from "./vendor-DMJt4-BD.js";
import { $ as Dialog, Et as init_components, tt as init_dialog, vt as Button } from "./app-CT4l7Q1l.js";
import { d as init_topology_adapter, u as handAddedId } from "./app-BhB0_Hnb.js";
import { I as init_hand_edit_client, P as deleteFromTopology } from "./app-CsUdoKWG.js";
// src/topology/dialog-focus.ts
/**
* Focus for a modal panel: focused when it mounts, Tab cycles inside it, and
* Escape closes it. Returning focus to whatever opened it is the opener's job,
* since only the opener knows what that was.
*/
function trapDialogFocus(panel, onClose) {
	onMount(() => {
		panel()?.focus();
	});
	const trap = (event) => {
		if (event.key === "Escape") {
			event.preventDefault();
			onClose();
			return;
		}
		const root = panel();
		if (event.key !== "Tab" || root === void 0) return;
		const focusable = [...root.querySelectorAll(FOCUSABLE)].filter((element) => !element.hasAttribute("disabled") && tabStop(root, element));
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		if (outsideEveryDialog(root)) {
			event.preventDefault();
			((event.shiftKey ? last : first) ?? root).focus();
			return;
		}
		if (first === void 0 || last === void 0) return;
		if (event.shiftKey && (document.activeElement === first || document.activeElement === root)) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	};
	document.addEventListener("keydown", trap);
	onCleanup(() => {
		document.removeEventListener("keydown", trap);
	});
}
/**
* Whether focus is outside the panel and outside any other dialog: on the
* page behind, or nowhere (the body). A dialog opened over this one holds its
* own focus, so focus inside it is left alone.
*/
function outsideEveryDialog(root) {
	const active = document.activeElement;
	if (active === null || active === document.body) return true;
	return !root.contains(active) && active.closest("[role='dialog'], [role='alertdialog']") === null;
}
/** Whether a focusable element is a tab stop: an unchecked radio is not, where another radio of its group is checked. */
function tabStop(root, element) {
	if (!element.matches("input[type='radio']")) return true;
	const radio = element;
	if (radio.checked || radio.name === "") return true;
	return ![...root.querySelectorAll("input[type='radio']")].some((other) => other.name === radio.name && other.checked);
}
/**
* Remembers what had focus when something opened, and hands it back when it
* closes, so a keyboard user lands where they were.
*/
function focusReturn() {
	let opener;
	return {
		remember: () => {
			if (document.activeElement instanceof HTMLElement) opener = document.activeElement;
		},
		restore: () => {
			const target = opener;
			opener = void 0;
			target?.focus();
		}
	};
}
var FOCUSABLE;
function init_dialog_focus() {
	return (init_dialog_focus = __esmMin((() => {
		init_solid();
		FOCUSABLE = "button, a, input, select, textarea, [tabindex]:not([tabindex='-1'])";
	})))();
}
// src/topology/delete-dialog.tsx
function deleteRefusalMessage(refusal) {
	return refusal.code === "team_assertion_protected" ? "This deletion is blocked because it would remove items shared with your Team." : refusal.message;
}
/**
* Asks the daemon what a Delete would do before it does it, names what goes
* with the node and what stays, and only then offers the confirmation. What
* is listed is what the store holds, not what the page guessed.
*/
function DeleteDialog(props) {
	const [preview, setPreview] = createSignal();
	const [problem, setProblem] = createSignal();
	const [pending, setPending] = createSignal(false);
	const load = async () => {
		const answer = await deleteFromTopology(props.send, {
			kind: props.kind,
			key: props.entityKey,
			confirm: false
		});
		if (!answer.ok) setProblem(answer.error.message);
		else if (answer.value.outcome === "refused") setProblem(deleteRefusalMessage(answer.value));
		else setPreview({
			removes: answer.value.removes,
			leaves: answer.value.leaves,
			plan: answer.value.plan,
			dismisses: answer.value.dismisses,
			resting: answer.value.restingConnections ?? []
		});
	};
	onMount(() => {
		load();
	});
	const confirm = async () => {
		const shown = preview();
		setPending(true);
		const answer = await deleteFromTopology(props.send, {
			kind: props.kind,
			key: props.entityKey,
			confirm: true,
			...shown?.plan === void 0 ? {} : { plan: shown.plan }
		});
		setPending(false);
		if (!answer.ok) setProblem(answer.error.message);
		else if (answer.value.outcome === "refused") {
			setProblem(deleteRefusalMessage(answer.value));
			await load();
		} else props.onDeleted({
			entryId: answer.value.outcome === "deleted" ? answer.value.entryId : void 0,
			label: props.label,
			...answer.value.placementsNotMoved === void 0 ? {} : { placementsNotMoved: answer.value.placementsNotMoved }
		});
	};
	const entries = (list) => (() => {
		var _el$ = _tmpl$();
		insert(_el$, createComponent(For, {
			each: list,
			children: (entry) => (() => {
				var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild;
				insert(_el$2, () => ENTRY_LABELS[entry.kind], _el$3);
				insert(_el$2, () => entry.name, null);
				return _el$2;
			})()
		}));
		return _el$;
	})();
	return createComponent(Dialog, {
		get title() {
			return `Delete ${props.label}`;
		},
		get onClose() {
			return props.onClose;
		},
		busy: pending,
		get children() {
			return [
				createComponent(Show, {
					get when() {
						return problem();
					},
					children: (message) => (() => {
						var _el$5 = _tmpl$4();
						insert(_el$5, message);
						return _el$5;
					})()
				}),
				createComponent(Show, {
					get when() {
						return preview();
					},
					children: (shown) => [
						_tmpl$5(),
						memo(() => entries(shown().removes)),
						createComponent(Show, {
							get when() {
								return shown().leaves.length > 0;
							},
							get children() {
								return [_tmpl$6(), memo(() => entries(shown().leaves))];
							}
						}),
						createComponent(Show, {
							get when() {
								return shown().resting.length > 0;
							},
							get children() {
								return [
									_tmpl$7(),
									(() => {
										var _el$9 = _tmpl$();
										insert(_el$9, createComponent(For, {
											get each() {
												return shown().resting;
											},
											children: (resting) => (() => {
												var _el$10 = _tmpl$0(), _el$11 = _el$10.firstChild, _el$14 = _el$11.nextSibling, _el$15 = _el$14.nextSibling.nextSibling;
												_el$15.nextSibling;
												insert(_el$10, () => resting.sourceName, _el$11);
												insert(_el$10, () => resting.targetName, _el$14);
												insert(_el$10, () => resting.address, _el$15);
												insert(_el$10, () => resting.restsOnName, null);
												return _el$10;
											})()
										}));
										return _el$9;
									})(),
									_tmpl$8()
								];
							}
						}),
						createComponent(Show, {
							get when() {
								return shown().dismisses;
							},
							get children() {
								return _tmpl$9();
							}
						})
					]
				}),
				(() => {
					var _el$4 = _tmpl$3();
					insert(_el$4, createComponent(Button, {
						type: "button",
						variant: "subtle",
						get disabled() {
							return pending();
						},
						get onClick() {
							return props.onClose;
						},
						children: "Cancel"
					}), null);
					insert(_el$4, createComponent(Button, {
						type: "button",
						variant: "danger",
						get disabled() {
							return preview() === void 0 || pending();
						},
						onClick: () => {
							confirm();
						},
						children: "Delete"
					}), null);
					return _el$4;
				})()
			];
		}
	});
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, ENTRY_LABELS;
function init_delete_dialog() {
	return (init_delete_dialog = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_dialog();
		init_hand_edit_client();
		_tmpl$ = /*#__PURE__*/ template(`<ul class=dialog-list>`);
		_tmpl$2 = /*#__PURE__*/ template(`<li>: `);
		_tmpl$3 = /*#__PURE__*/ template(`<div class=dialog-actions>`);
		_tmpl$4 = /*#__PURE__*/ template(`<p class=dialog-error role=alert>`);
		_tmpl$5 = /*#__PURE__*/ template(`<p class=dialog-list-heading>What will be removed:`);
		_tmpl$6 = /*#__PURE__*/ template(`<p class=dialog-list-heading>Stays, no longer linked to it`);
		_tmpl$7 = /*#__PURE__*/ template(`<p class=dialog-list-heading>Stays, though its address was found through what is removed`);
		_tmpl$8 = /*#__PURE__*/ template(`<p class=dialog-lead>These connections are not changed. The next discovery of the caller's repository reads them again.`);
		_tmpl$9 = /*#__PURE__*/ template(`<p class=dialog-lead>Discovery will not offer this again while the file it came from is unchanged. Removed lists it, and Undo brings it back.`);
		_tmpl$0 = /*#__PURE__*/ template(`<li> connects to <!> at <!>, which named `);
		ENTRY_LABELS = {
			application: "Application",
			service: "Service",
			environment: "Environment",
			service_instance: "Service instance",
			cloud_resource: "Cloud resource",
			pipeline: "Pipeline",
			core_infrastructure: "Core infrastructure",
			relationship: "Relationship"
		};
	})))();
}
// src/topology/deletable.ts
/**
* The Undo bar after a hand-add that replaced a delete: gone when it offered
* Undo for that same delete, which can no longer be undone, and kept when it
* offers Undo for a different, later delete that still stands.
*/
function undoBarAfterReadd(shown, replaced) {
	return shown?.entryId === replaced.entryId ? void 0 : shown;
}
/**
* Whether a node's panel offers Delete, and for which kind. A node a
* practitioner added says so, and the panel badges it.
*/
function deletableKind(kind, entityKey, handAdded) {
	const added = handAdded.get(handAddedId(kind, entityKey));
	if (added !== void 0) return {
		kind: added.kind,
		handAdded: true
	};
	const found = DELETABLE_KINDS[kind];
	return found === void 0 ? void 0 : {
		kind: found,
		handAdded: false
	};
}
var DELETABLE_KINDS;
function init_deletable() {
	return (init_deletable = __esmMin((() => {
		init_topology_adapter();
		DELETABLE_KINDS = {
			application: "application",
			service: "service",
			environment: "environment",
			service_instance: "service_instance",
			execution_surface: "cloud_resource",
			declared_resource: "cloud_resource"
		};
	})))();
}
export { init_delete_dialog as a, trapDialogFocus as c, DeleteDialog as i, init_deletable as n, focusReturn as o, undoBarAfterReadd as r, init_dialog_focus as s, deletableKind as t };
