import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, C as createEffect, D as createSignal, M as on, N as onCleanup, O as createUniqueId, T as createRenderEffect, _ as Show, a as init_web, d as template, f as use, g as Match, h as Index, i as delegateEvents, j as mergeProps, l as setAttribute, m as For, o as insert, r as className, s as memo, u as setStyleProperty, v as Switch, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { t as init_src } from "./app-C6y1M7Wy.js";
import { Q as analyzeSubjectSummaryResponseSchema, Z as analyzeSubjectRevisionResponseSchema, bt as topologyAnalyzeSubjectRevisionPath, yt as topologyAnalyzeSubjectPath } from "./app-NWKEtUjW.js";
import { b as applicationKeyV1 } from "./app-CVlao_QW.js";
import { Dt as init_components, wt as Field, yt as Button } from "./app-B-t3wpHq.js";
import { i as init_cost_amount, r as formatAttributedCostAmount } from "./app-Bmv4ZaZD.js";
import { M as init_entity_select, a as init_analyze_client, c as draftChanges, d as sourceLabel, j as EntitySelect, l as init_analyze_state, n as init_attribution_failure, o as pollAnalyzeOperation, r as analyzeProgressLabel, s as submitAnalyze, t as attributionFailureDetails, u as preflightDraftFiles } from "./app-DUGwg8Xe.js";
import { n as init_key_refresh_modal, t as KeyRefreshModal, ut as createLatestRequestController } from "./app-BVK_4lSY.js";
import { L as PARKED_DEFINITION, R as init_parked_sentence } from "./app-CGQVK-Ru.js";
import { A as committingUnitKeys, Qt as unitBlockers, U as draftRepositories, Yt as supportingEvidenceCount, Z as init_review_draft } from "./app-7hZH6bCn.js";
// src/topology/review-parts.tsx
/** Text whose `backticked` spans are names, drawn as code. */
function InlineCode(props) {
	return createComponent(Index, {
		get each() {
			return props.text.split("`");
		},
		children: (part, index) => index % 2 === 1 ? (() => {
			var _el$ = _tmpl$$2();
			insert(_el$, part);
			return _el$;
		})() : memo(part)
	});
}
/** The square letter that says what kind of thing a row is about. */
function TypeMark(props) {
	return (() => {
		var _el$2 = _tmpl$2$2();
		insert(_el$2, () => TYPE_LETTERS[props.kind]);
		createRenderEffect((_p$) => {
			var _v$ = `review-type-mark review-type-mark--${props.kind}`, _v$2 = !!(props.small === true);
			_v$ !== _p$.e && className(_el$2, _p$.e = _v$);
			_v$2 !== _p$.t && _el$2.classList.toggle("review-type-mark--sm", _p$.t = _v$2);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$2;
	})();
}
/**
* What stands behind a row, and the way into it. Nothing is staged with no
* evidence, so the count is never zero and there is no second control for
* that case.
*/
function EvidenceButton(props) {
	return createComponent(Show, {
		get when() {
			return props.quiet === true;
		},
		get fallback() {
			return createComponent(Button, {
				type: "button",
				variant: "subtle",
				get onClick() {
					return props.onClick;
				},
				get children() {
					return ["Evidence · ", memo(() => String(props.evidence))];
				}
			});
		},
		get children() {
			var _el$3 = _tmpl$3$2();
			_el$3.firstChild;
			_el$3.$$click = () => {
				props.onClick();
			};
			insert(_el$3, () => String(props.evidence), null);
			return _el$3;
		}
	});
}
/**
* A question mark that opens what would otherwise be a paragraph nobody asked
* for. Hovering or focusing it shows the panel for as long as the pointer or
* focus stays; a click (or Enter) keeps it open until a click anywhere else, a
* second click on the toggle, or Escape dismisses it, so it carries no Close
* button of its own. Hover alone is unreachable on a touch screen and a
* `title` cannot be opened from the keyboard, so this is a real control and a
* real panel, and the panel is also the toggle's description, so a screen
* reader reads it on focus.
*/
function Explainer(props) {
	const [pinned, setPinned] = createSignal(false);
	const [hovered, setHovered] = createSignal(false);
	const [focused, setFocused] = createSignal(false);
	const open = () => pinned() || hovered() || focused();
	const close = () => {
		setPinned(false);
		setHovered(false);
		setFocused(false);
	};
	const closeToToggle = () => {
		toggle?.focus();
		close();
	};
	const id = createUniqueId();
	let container;
	let toggle;
	createEffect(() => {
		if (!open()) return;
		const dismissOnOutside = (event) => {
			if (event.target instanceof Node && container?.contains(event.target) === true) return;
			close();
		};
		const dismissOnEscape = (event) => {
			if (event.key !== "Escape") return;
			closeToToggle();
		};
		document.addEventListener("pointerdown", dismissOnOutside);
		document.addEventListener("keydown", dismissOnEscape);
		onCleanup(() => {
			document.removeEventListener("pointerdown", dismissOnOutside);
			document.removeEventListener("keydown", dismissOnEscape);
		});
	});
	return (() => {
		var _el$5 = _tmpl$4$2(), _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$7.firstChild;
		_el$5.$$focusout = (event) => {
			if (event.relatedTarget instanceof Node && container?.contains(event.relatedTarget) === true) return;
			setFocused(false);
		};
		_el$5.$$focusin = () => {
			setFocused(true);
		};
		_el$5.addEventListener("mouseleave", () => {
			setHovered(false);
		});
		_el$5.addEventListener("mouseenter", () => {
			setHovered(true);
		});
		var _ref$ = container;
		typeof _ref$ === "function" ? use(_ref$, _el$5) : container = _el$5;
		_el$6.$$click = () => {
			if (pinned()) close();
			else setPinned(true);
		};
		var _ref$2 = toggle;
		typeof _ref$2 === "function" ? use(_ref$2, _el$6) : toggle = _el$6;
		setAttribute(_el$6, "aria-controls", id);
		setAttribute(_el$6, "aria-describedby", `${id}-text`);
		setAttribute(_el$7, "id", id);
		setAttribute(_el$8, "id", `${id}-text`);
		insert(_el$8, () => props.children);
		insert(_el$7, () => props.actions?.(close), null);
		createRenderEffect((_p$) => {
			var _v$3 = open(), _v$4 = props.label, _v$5 = !open();
			_v$3 !== _p$.e && setAttribute(_el$6, "aria-expanded", _p$.e = _v$3);
			_v$4 !== _p$.t && setAttribute(_el$6, "aria-label", _p$.t = _v$4);
			_v$5 !== _p$.a && (_el$7.hidden = _p$.a = _v$5);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		return _el$5;
	})();
}
/** The "?" beside every "Parked" label, so the one term has one explanation. */
function ParkedExplainer() {
	return createComponent(Explainer, {
		label: "What parked means",
		children: PARKED_DEFINITION
	});
}
/** What a row said to be the same as a committed node adds: nothing, and how to undo that. */
function MergedNote(props) {
	return (() => {
		var _el$9 = _tmpl$5$2(), _el$11 = _el$9.firstChild.nextSibling, _el$12 = _el$11.nextSibling.nextSibling;
		_el$12.nextSibling;
		insert(_el$9, () => props.target, _el$11);
		insert(_el$9, () => props.name, _el$12);
		return _el$9;
	})();
}
/**
* One labelled fact, its further fields beside it, and the evidence behind it.
*
* The same row as the form that names a Service: a Service discovery proposed
* and one somebody names are one fact arriving two ways.
*/
function FactRow(props) {
	const id = () => `fact-${props.fact.candidate.candidateId}`;
	return (() => {
		var _el$13 = _tmpl$7$2(), _el$15 = _el$13.firstChild;
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.included;
			},
			children: (included) => (() => {
				var _el$16 = _tmpl$8$2();
				_el$16.addEventListener("change", (event) => {
					included().onChange(event.currentTarget.checked);
				});
				createRenderEffect(() => setAttribute(_el$16, "aria-label", `Add ${props.label}`));
				createRenderEffect(() => _el$16.checked = included().checked);
				return _el$16;
			})()
		}), _el$15);
		insert(_el$13, createComponent(Field, {
			get label() {
				return props.label;
			},
			get ["for"]() {
				return id();
			},
			get children() {
				var _el$14 = _tmpl$6$2();
				_el$14.$$input = (event) => {
					props.onEdit(event.currentTarget.value);
				};
				createRenderEffect((_p$) => {
					var _v$6 = id(), _v$7 = props.mergedInto !== void 0;
					_v$6 !== _p$.e && setAttribute(_el$14, "id", _p$.e = _v$6);
					_v$7 !== _p$.t && (_el$14.disabled = _p$.t = _v$7);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				createRenderEffect(() => _el$14.value = props.fact.value);
				return _el$14;
			}
		}), _el$15);
		insert(_el$13, (() => {
			var _c$ = memo(() => props.mergedInto === void 0);
			return () => _c$() ? props.children : void 0;
		})(), _el$15);
		insert(_el$15, createComponent(EvidenceButton, {
			get evidence() {
				return supportingEvidenceCount(props.state, props.speaksFor);
			},
			get onClick() {
				return props.onEvidence;
			}
		}), null);
		insert(_el$15, () => props.actions, null);
		insert(_el$13, () => props.sameAs, null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.hint;
			},
			children: (hint) => (() => {
				var _el$17 = _tmpl$9$2();
				insert(_el$17, hint);
				return _el$17;
			})()
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.mergedInto;
			},
			children: (target) => createComponent(MergedNote, {
				get target() {
					return target();
				},
				get name() {
					return props.fact.value;
				}
			})
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.problem;
			},
			children: (problem) => (() => {
				var _el$18 = _tmpl$0$1();
				insert(_el$18, problem);
				return _el$18;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$8 = !!(props.included?.checked === false || props.mergedInto !== void 0), _v$9 = !!(props.marked === true);
			_v$8 !== _p$.e && _el$13.classList.toggle("is-excluded", _p$.e = _v$8);
			_v$9 !== _p$.t && _el$13.classList.toggle("is-marked", _p$.t = _v$9);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$13;
	})();
}
/**
* A logical Service a practitioner created, on the card that named it. Not a
* `FactRow`: it has no candidate, evidence, or name to edit.
*/
function CreatedServiceRow(props) {
	return (() => {
		var _el$19 = _tmpl$1$1(), _el$20 = _el$19.firstChild, _el$22 = _el$20.firstChild.nextSibling, _el$23 = _el$22.nextSibling, _el$26 = _el$23.firstChild.nextSibling;
		_el$26.nextSibling;
		var _el$27 = _el$20.nextSibling;
		insert(_el$22, () => props.service.name);
		insert(_el$23, () => props.service.applicationName, _el$26);
		insert(_el$27, createComponent(Button, {
			type: "button",
			variant: "subtle",
			get onClick() {
				return props.onRemove;
			},
			children: "Remove"
		}));
		return _el$19;
	})();
}
/**
* Where something goes, with creating an Application offered inside it:
* creating one is never the goal, putting a Service somewhere is.
*/
function ApplicationPicker(props) {
	const noteFor = (option) => option.source === "committed" ? void 0 : option.source === "proposed" ? "new" : "added by you";
	const asOption = (option) => ({
		key: option.applicationKey,
		name: option.name,
		mode: "reference",
		...noteFor(option) === void 0 ? {} : { note: noteFor(option) }
	});
	const options = createMemo(() => props.options.map(asOption));
	const selected = createMemo(() => {
		const found = props.options.find((option) => option.applicationKey === props.value);
		return found === void 0 ? null : asOption(found);
	});
	return (() => {
		var _el$28 = _tmpl$10$1();
		insert(_el$28, createComponent(Field, {
			get label() {
				return props.label;
			},
			get ["for"]() {
				return props.id;
			},
			get children() {
				return createComponent(EntitySelect, mergeProps({
					get id() {
						return props.id;
					},
					get value() {
						return selected();
					}
				}, () => props.disabled === void 0 ? {} : { disabled: props.disabled }, {
					get options() {
						return options();
					},
					placeholder: "Choose one, or type a new name",
					createOption: (name) => ({
						key: applicationKeyV1(name) ?? name,
						name,
						mode: "create"
					}),
					get validateCreate() {
						return props.validateCreate;
					},
					onChange: (option) => {
						if (option.mode === "create") props.onCreate(option.name);
						else props.onSelect(option.key);
					}
				}));
			}
		}));
		createRenderEffect(() => _el$28.classList.toggle("is-needed", !!(props.marked === true)));
		return _el$28;
	})();
}
var _tmpl$$2, _tmpl$2$2, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6$2, _tmpl$7$2, _tmpl$8$2, _tmpl$9$2, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, TYPE_LETTERS;
function init_review_parts() {
	return (init_review_parts = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components();
		init_entity_select();
		init_parked_sentence();
		init_review_draft();
		_tmpl$$2 = /*#__PURE__*/ template(`<code>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<span aria-hidden=true>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<button type=button class=review-link>Evidence · `);
		_tmpl$4$2 = /*#__PURE__*/ template(`<span class=review-explainer><button type=button class=review-explainer-toggle>?</button><span class=review-explainer-body role=note><span>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<p class=review-fact-hint>Not added. <!> keeps its key and edits, and also answers to <!>. Choose None of these to add it instead.`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<input>`);
		_tmpl$7$2 = /*#__PURE__*/ template(`<div class=review-fact-row><div class=review-fact-actions>`);
		_tmpl$8$2 = /*#__PURE__*/ template(`<input class=review-fact-tick type=checkbox>`);
		_tmpl$9$2 = /*#__PURE__*/ template(`<p class=review-fact-hint>`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<p class=review-fact-problem role=alert>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<div class=review-fact-row><div class=field><span class=field-label>Service name</span><p></p><p class=field-hint>Added by you, under <!>.</p></div><div class=review-fact-actions>`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<div class=review-picker>`);
		TYPE_LETTERS = {
			repo: "R",
			application: "A",
			service: "S",
			environment: "E",
			pipeline: "P"
		};
		delegateEvents([
			"click",
			"focusin",
			"focusout",
			"input"
		]);
	})))();
}
// src/topology/review-progress.ts
/**
* An Environment is named for its stage ("Production"), which every
* Application in an estate shares, so the list leads with the Application it
* asserts. A repository's own name is already unique.
*/
function unitListLabel(unit) {
	const environment = unit.candidates.find((entry) => entry.candidate.kind === "environment");
	const application = environment === void 0 ? void 0 : environment.candidate.payload.application?.name;
	return typeof application === "string" && application.length > 0 ? `${application} · ${unit.label}` : unit.label;
}
function unitProgress(draft, currentKey) {
	const confirmed = committingUnitKeys(draft);
	const opened = new Set(draft.data.reviewedUnitKeys);
	const holds = new Map(draftRepositories(draft).map((line) => [line.unitKey, line]));
	return draft.projection.units.map((projected) => {
		const unit = {
			...projected,
			label: unitListLabel(projected)
		};
		if (confirmed.has(unit.unitKey)) {
			const line = holds.get(unit.unitKey);
			const detail = line === void 0 ? "Confirmed" : line.ignored ? "Set aside" : `Holds ${line.holds}`;
			return {
				key: unit.unitKey,
				label: unit.label,
				state: "confirmed",
				detail
			};
		}
		const first = unitBlockers(draft, unit.unitKey)[0];
		if (first === void 0) {
			if (unit.unitKey === currentKey) return {
				key: unit.unitKey,
				label: unit.label,
				state: "reviewing",
				detail: "Reviewing"
			};
			if (opened.has(unit.unitKey)) return {
				key: unit.unitKey,
				label: unit.label,
				state: "opened",
				detail: "Opened, not confirmed"
			};
			return {
				key: unit.unitKey,
				label: unit.label,
				state: "not_opened",
				detail: "Not opened"
			};
		}
		return {
			key: unit.unitKey,
			label: unit.label,
			state: "needs_input",
			detail: needsWords(first)
		};
	});
}
/**
* The few words beside Confirm and continue, and the field each blocker marks.
*
* The long messages stay on the card. This is the same list, shortened, so the
* bar and the mark cannot name different problems.
*/
function forwardActReason(blockers) {
	const first = blockers[0];
	if (first === void 0) return void 0;
	return {
		reason: reasonWords(first),
		remaining: blockers.length - 1,
		marks: blockers.map(markFor)
	};
}
/** Whether any blocker on the unit is cleared by the named resolution. */
function marksResolution(act, resolves) {
	return act?.marks.some((mark) => mark.resolves === resolves) === true;
}
/** Whether any blocker on the unit is drawn against this candidate. */
function marksCandidate(act, candidateId) {
	return act?.marks.some((mark) => mark.candidateId === candidateId) === true;
}
function markFor(blocker) {
	const resolves = blocker.resolves === void 0 ? {} : { resolves: blocker.resolves };
	if (blocker.candidateId === void 0) return resolves;
	return {
		candidateId: blocker.candidateId,
		...resolves
	};
}
/** The one line the unit list collapses to below the width the card needs. */
function unitListSummary(progress) {
	const confirmed = progress.filter((unit) => unit.state === "confirmed").length;
	const needsInput = progress.filter((unit) => unit.state === "needs_input").length;
	const base = `${String(confirmed)} of ${String(progress.length)} confirmed`;
	return needsInput === 0 ? base : `${base} · ${String(needsInput)} needs input`;
}
function needsWords(blocker) {
	return blocker.resolves === void 0 ? firstSentence(blocker) : RESOLUTION_WORDS[blocker.resolves].needs;
}
function reasonWords(blocker) {
	return blocker.resolves === void 0 ? `${firstSentence(blocker)} to continue` : RESOLUTION_WORDS[blocker.resolves].reason;
}
function firstSentence(blocker) {
	return blocker.message.split(". ")[0] ?? blocker.message;
}
var RESOLUTION_WORDS;
function init_review_progress() {
	return (init_review_progress = __esmMin((() => {
		init_review_draft();
		RESOLUTION_WORDS = {
			rescan: {
				needs: "No remote. Scan it again",
				reason: "Scan this repository again from a checkout with a remote, or ignore it, to continue"
			},
			role: {
				needs: "Needs an answer",
				reason: "Say what this repository implements to continue"
			},
			application: {
				needs: "Needs an Application",
				reason: "Choose an Application to continue"
			},
			service: {
				needs: "Needs its Service added",
				reason: "Add the Service this repository holds to continue"
			}
		};
	})))();
}
// src/topology/review-suggestion.ts
function discoverySuggestion(flags) {
	return {
		holds: flags.hasService ? "A Service" : flags.hasApplication ? "An Application" : "Nothing logical",
		infrastructureAsCode: flags.hasIac,
		pipelines: flags.hasPipelines === true
	};
}
/**
* The chip's words after "Discovery suggests:". One answer with what the
* repository holds added, not two answers joined by "and": "Nothing logical,
* holds Pipelines", "A Service, with infrastructure as code and Pipelines".
*/
function suggestionWords(suggestion) {
	const held = [...suggestion.infrastructureAsCode ? ["infrastructure as code"] : [], ...suggestion.pipelines ? ["Pipelines"] : []].join(" and ");
	if (held === "") return suggestion.holds;
	return suggestion.holds === "Nothing logical" ? `Nothing logical, holds ${held}` : `${suggestion.holds}, with ${held}`;
}
function init_review_suggestion() {
	return (init_review_suggestion = __esmMin((() => {})))();
}
// src/topology/stage-indicator.tsx
/**
* Both review stages, in order, with what each holds. Progress and the offer
* to add what is already confirmed sit on the open stage.
*/
function StageIndicator(props) {
	const environmentDetail = () => props.environmentUnitCount === 0 ? "They appear as discovery finds them, even before their Applications" : countOf(props.environmentUnitCount, "environment", "environments");
	return (() => {
		var _el$ = _tmpl$$1();
		insert(_el$, createComponent(StageTile, {
			step: 1,
			title: "Applications and Services",
			get open() {
				return props.open === "hierarchy";
			},
			get done() {
				return props.hierarchyCommitted;
			},
			get detail() {
				return memo(() => !!props.hierarchyCommitted)() ? "Added just now" : countOf(props.hierarchyUnitCount, "repository", "repositories");
			},
			get total() {
				return props.hierarchyUnitCount;
			},
			get openable() {
				return memo(() => !!!props.hierarchyCommitted)() && props.hierarchyUnitCount > 0;
			},
			get progress() {
				return props.progress;
			},
			onOpen: () => {
				props.onOpen("hierarchy");
			},
			get onAdd() {
				return props.onAdd;
			}
		}), null);
		insert(_el$, createComponent(StageTile, {
			step: 2,
			title: "Environments and deployments",
			get open() {
				return props.open === "environment";
			},
			done: false,
			get detail() {
				return environmentDetail();
			},
			get total() {
				return props.environmentUnitCount;
			},
			get openable() {
				return props.environmentUnitCount > 0;
			},
			get progress() {
				return props.progress;
			},
			onOpen: () => {
				props.onOpen("environment");
			},
			get onAdd() {
				return props.onAdd;
			}
		}), null);
		return _el$;
	})();
}
function countOf(count, one, many) {
	return `${String(count)} ${count === 1 ? one : many}`;
}
function StageTile(props) {
	const progress = () => props.open ? props.progress : void 0;
	const percent = (count) => `${String(props.total === 0 ? 0 : count / props.total * 100)}%`;
	const body = () => [(() => {
		var _el$2 = _tmpl$2$1();
		insert(_el$2, (() => {
			var _c$ = memo(() => !!props.done);
			return () => _c$() ? "✓" : String(props.step);
		})());
		return _el$2;
	})(), (() => {
		var _el$3 = _tmpl$3$1(), _el$4 = _el$3.firstChild, _el$5 = _el$4.nextSibling;
		insert(_el$4, () => props.title);
		insert(_el$5, () => props.detail, null);
		insert(_el$5, createComponent(Show, {
			get when() {
				return progress();
			},
			children: (current) => [
				" · ",
				memo(() => String(current().confirmed)),
				" confirmed",
				createComponent(Show, {
					get when() {
						return current().needsInput > 0;
					},
					get children() {
						return [
							" · ",
							memo(() => String(current().needsInput)),
							" needs input"
						];
					}
				})
			]
		}), null);
		return _el$3;
	})()];
	return (() => {
		var _el$6 = _tmpl$5$1();
		insert(_el$6, createComponent(Show, {
			get when() {
				return memo(() => !!!props.open)() && props.openable;
			},
			get fallback() {
				return (() => {
					var _el$8 = _tmpl$6$1();
					insert(_el$8, body);
					return _el$8;
				})();
			},
			get children() {
				var _el$7 = _tmpl$4$1();
				_el$7.$$click = () => {
					props.onOpen();
				};
				insert(_el$7, body);
				return _el$7;
			}
		}), null);
		insert(_el$6, createComponent(Show, {
			get when() {
				return progress();
			},
			children: (current) => (() => {
				var _el$9 = _tmpl$7$1(), _el$1 = _el$9.firstChild.firstChild, _el$10 = _el$1.nextSibling;
				insert(_el$9, createComponent(Show, {
					get when() {
						return memo(() => current().confirmed > 0)() && props.onAdd;
					},
					get fallback() {
						return (() => {
							var _el$11 = _tmpl$8$1(), _el$12 = _el$11.firstChild, _el$14 = _el$12.nextSibling;
							_el$14.nextSibling;
							insert(_el$11, () => String(current().confirmed), _el$12);
							insert(_el$11, () => String(props.total), _el$14);
							return _el$11;
						})();
					},
					children: (add) => (() => {
						var _el$15 = _tmpl$9$1(), _el$18 = _el$15.firstChild.nextSibling;
						_el$18.nextSibling;
						_el$15.$$click = () => {
							add()();
						};
						insert(_el$15, () => String(current().confirmed), _el$18);
						return _el$15;
					})()
				}), null);
				createRenderEffect((_p$) => {
					var _v$4 = percent(current().confirmed), _v$5 = percent(current().needsInput);
					_v$4 !== _p$.e && setStyleProperty(_el$1, "width", _p$.e = _v$4);
					_v$5 !== _p$.t && setStyleProperty(_el$10, "width", _p$.t = _v$5);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				return _el$9;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$ = !!props.open, _v$2 = !!props.done, _v$3 = props.open ? "step" : void 0;
			_v$ !== _p$.e && _el$6.classList.toggle("is-open", _p$.e = _v$);
			_v$2 !== _p$.t && _el$6.classList.toggle("is-done", _p$.t = _v$2);
			_v$3 !== _p$.a && setAttribute(_el$6, "aria-current", _p$.a = _v$3);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		return _el$6;
	})();
}
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1;
function init_stage_indicator() {
	return (init_stage_indicator = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$$1 = /*#__PURE__*/ template(`<div class=review-stages>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<span class=review-stage-step aria-hidden=true>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<span class=review-stage-text><strong></strong><small>`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<button type=button class="review-stage-main review-stage-open">`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<div class=review-stage>`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<div class=review-stage-main>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<div class=review-stage-meter-row><span class=review-meter aria-hidden=true><i class=review-meter-done></i><i class=review-meter-needs>`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<span class=review-muted> of <!> confirmed`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<button type=button class="review-link review-add-now">Add <!> now`);
		delegateEvents(["click"]);
	})))();
}
// src/topology/subject-cost-state.ts
function subjectSources(sources, subject) {
	return sources.filter((source) => source.subject.kind === subject.kind && source.subject.key === subject.key);
}
function outdatedSubjectSources(sources, subject, outdatedBindingIds) {
	const outdated = new Set(outdatedBindingIds);
	return subjectSources(sources, subject).filter((source) => outdated.has(source.bindingId));
}
function subjectSourceTooltip(source, format = (value) => new Date(value).toLocaleString()) {
	return `Uploaded at ${format(source.observedAt ?? source.confirmedAt)}`;
}
function subjectCostDateRange(billingPeriod, completeThrough) {
	if (completeThrough === null) return `${billingPeriod} (no complete UTC day available across all sources yet)`;
	const [startYear, startMonth = 0] = billingPeriod.split("-").map(Number);
	const [endYear, endMonth = 0, endDay] = completeThrough.split("-").map(Number);
	const months = [
		"Jan.",
		"Feb.",
		"Mar.",
		"Apr.",
		"May",
		"Jun.",
		"Jul.",
		"Aug.",
		"Sep.",
		"Oct.",
		"Nov.",
		"Dec."
	];
	const start = months[startMonth - 1];
	const end = months[endMonth - 1];
	if (start === void 0 || end === void 0 || startYear === void 0 || endYear === void 0 || endDay === void 0) return `${billingPeriod}-01 to ${completeThrough}`;
	if (startYear === endYear && startMonth === endMonth) return `${start} 1 - ${String(endDay)}, ${String(endYear)}`;
	if (startYear === endYear) return `${start} 1 - ${end} ${String(endDay)}, ${String(endYear)}`;
	return `${start} 1, ${String(startYear)} - ${end} ${String(endDay)}, ${String(endYear)}`;
}
function subjectCostState(value) {
	if (value === void 0) return "loading";
	if (!value.ok) return "error";
	const summary = value.value.value;
	if (summary.status === "not_analyzed") return "not_analyzed";
	if (summary.status === "failed") return "failed";
	if (summary.status === "pending") return "updating";
	if (summary.status !== "complete") return "stale";
	if (summary.periods.length === 0) return "no_cost";
	if (summary.periods.every((period) => period.completeThrough === null && period.amounts.length === 0)) return "waiting_for_complete_day";
	if (summary.periods.every((period) => period.amounts.length === 0)) return "unmatched";
	return "current";
}
function canRefreshSubjectCost(value, hasSavedSources, operationPending) {
	if (operationPending || !hasSavedSources || value?.ok !== true) return false;
	return value.value.value.status === "needs_recomputation" || value.value.value.status === "failed";
}
/** Null coverage means at least one source has not yet closed a UTC day in this month. */
function subjectCostCoverageMessage(billingPeriod, completeThrough) {
	if (completeThrough === null) return subjectCostDateRange(billingPeriod, null);
	return `Covered ${subjectCostDateRange(billingPeriod, completeThrough)}`;
}
function init_subject_cost_state() {
	return (init_subject_cost_state = __esmMin((() => {})))();
}
// src/topology/subject-cost.tsx
function SubjectCost(props) {
	const sender = props.sender;
	const [value, setValue] = createSignal();
	const [problem, setProblem] = createSignal();
	const [progress, setProgress] = createSignal();
	const [operationPending, setOperationPending] = createSignal(false);
	const [showFailureDetails, setShowFailureDetails] = createSignal(false);
	const [keyRefreshOpen, setKeyRefreshOpen] = createSignal(false);
	const [keyRefreshAdded, setKeyRefreshAdded] = createSignal([]);
	const requests = createLatestRequestController();
	const selectionKey = createMemo(() => JSON.stringify([props.subject.kind, props.subject.key]));
	let stopPolling;
	let selectionGeneration = 0;
	let disposed = false;
	const owns = (generation, subject) => !disposed && generation === selectionGeneration && props.subject.kind === subject.kind && props.subject.key === subject.key;
	const load = async (subject, generation) => {
		if (!owns(generation, subject)) return;
		const request = requests.next();
		const summaryResult = await sender({
			method: "GET",
			path: topologyAnalyzeSubjectPath(subject.kind, subject.key),
			schema: analyzeSubjectSummaryResponseSchema,
			attempted: "read attributed subject cost",
			signal: request.signal
		});
		if (!owns(generation, subject) || !request.accept()) return;
		setValue(() => summaryResult);
	};
	const refreshRevision = async (subject, generation, current) => {
		if (!owns(generation, subject)) return;
		const request = requests.next();
		const checked = await sender({
			method: "GET",
			path: topologyAnalyzeSubjectRevisionPath(subject.kind, subject.key, current),
			schema: analyzeSubjectRevisionResponseSchema,
			attempted: "check attributed subject cost",
			signal: request.signal
		});
		if (!owns(generation, subject) || !request.accept()) return;
		if (!checked.ok) {
			setValue(() => ({
				ok: false,
				error: checked.error
			}));
			return;
		}
		if (!checked.value.value.unchanged) await load(subject, generation);
	};
	createEffect(on(selectionKey, () => {
		const subject = {
			kind: props.subject.kind,
			key: props.subject.key
		};
		const generation = ++selectionGeneration;
		stopPolling?.();
		stopPolling = void 0;
		setValue(void 0);
		setProblem(void 0);
		setProgress(void 0);
		setOperationPending(false);
		setShowFailureDetails(false);
		setKeyRefreshOpen(false);
		setKeyRefreshAdded([]);
		let stopped = false;
		let timer;
		const poll = async () => {
			if (!operationPending()) {
				const current = value();
				const revision = current?.ok === true ? current.value.value.revision : void 0;
				if (revision === void 0) await load(subject, generation);
				else await refreshRevision(subject, generation, revision);
			}
			if (!stopped) timer = setTimeout(() => {
				poll();
			}, 2500);
		};
		poll();
		onCleanup(() => {
			stopped = true;
			selectionGeneration += 1;
			requests.dispose();
			stopPolling?.();
			if (timer !== void 0) clearTimeout(timer);
		});
	}));
	onCleanup(() => {
		disposed = true;
		selectionGeneration += 1;
		stopPolling?.();
		requests.dispose();
	});
	const state = () => subjectCostState(value());
	const summary = () => {
		const current = value();
		return current?.ok === true ? current.value.value : void 0;
	};
	const savedFailure = () => {
		const current = summary();
		return current?.status === "failed" || current?.status === "needs_recomputation" ? current.failure : void 0;
	};
	const savedFailureDetails = () => {
		const current = savedFailure();
		return current === void 0 ? "The daemon did not record a trustworthy cause." : attributionFailureDetails(current);
	};
	const operationFailure = () => {
		const current = progress();
		return current?.state === "failed" ? current.failures[0] : void 0;
	};
	const sources = () => summary()?.sources ?? [];
	const hasSavedSources = () => sources().length > 0;
	const start = async (subject, changes, generation = selectionGeneration, onSucceeded) => {
		if (!owns(generation, subject)) return false;
		const started = await submitAnalyze(sender, { changes: [...changes] });
		if (!owns(generation, subject)) return false;
		if (!started.ok) {
			setProblem(started.error.message);
			return false;
		}
		setProblem(void 0);
		setProgress(void 0);
		setShowFailureDetails(false);
		setOperationPending(true);
		stopPolling?.();
		stopPolling = pollAnalyzeOperation(sender, started.value.value.operationId, (answer) => {
			if (!owns(generation, subject)) return;
			if (!answer.ok) {
				setProblem(answer.error.message);
				if (answer.error.code !== "daemon_unreachable") {
					setOperationPending(false);
					load(subject, generation);
				}
				return;
			}
			setProblem(void 0);
			setProgress(answer.value.value);
			if (answer.value.value.state !== "running") {
				if (answer.value.value.state === "succeeded") onSucceeded?.();
				setOperationPending(false);
				load(subject, generation);
				props.onResourcesChanged?.();
			}
		});
		return true;
	};
	const chooseFiles = async (subject, files, replacement, generation = selectionGeneration) => {
		if (files === null || files.length === 0) return;
		if (replacement !== void 0 && files.length !== 1) {
			if (owns(generation, subject)) setProblem("Choose one state file to replace this source.");
			return;
		}
		const drafts = [];
		for (const file of files) {
			const label = replacement?.label ?? sourceLabel(file.name);
			drafts.push({
				bindingId: replacement?.bindingId ?? crypto.randomUUID(),
				label,
				subject,
				file
			});
		}
		const preflightProblem = preflightDraftFiles(drafts);
		if (preflightProblem !== void 0) {
			if (owns(generation, subject)) setProblem(preflightProblem);
			return;
		}
		try {
			const changes = await draftChanges(drafts);
			if (owns(generation, subject)) await start(subject, changes, generation);
		} catch (cause) {
			if (owns(generation, subject)) setProblem(String(cause));
		}
	};
	const remove = (subject, bindingId) => {
		start(subject, [{
			kind: "remove",
			bindingId
		}]);
	};
	const keyRefresh = () => summary()?.keyRefresh;
	const missingCostDeliveries = () => keyRefresh()?.costPeriods.filter((period) => !period.retainedDelivery) ?? [];
	const keyRefreshSources = () => {
		return outdatedSubjectSources(sources(), props.subject, keyRefresh()?.bindingIds ?? []);
	};
	const needsStateReupload = () => keyRefreshSources().length > 0;
	const replaceOutdated = async (source, file) => {
		const subject = {
			kind: props.subject.kind,
			key: props.subject.key
		};
		const generation = selectionGeneration;
		const draft = {
			bindingId: source.bindingId,
			label: source.label,
			subject: source.subject,
			file
		};
		const preflightProblem = preflightDraftFiles([draft]);
		if (preflightProblem !== void 0) {
			if (owns(generation, subject)) setProblem(preflightProblem);
			return;
		}
		try {
			const changes = await draftChanges([draft]);
			if (!owns(generation, subject)) return;
			await start(subject, changes, generation, () => {
				setKeyRefreshAdded((current) => [...current, source.bindingId]);
			});
		} catch (cause) {
			if (owns(generation, subject)) setProblem(String(cause));
		}
	};
	const picker = (label, className$1, replacement) => (() => {
		var _el$ = _tmpl$(), _el$2 = _el$.firstChild;
		className(_el$, className$1);
		insert(_el$, replacement === void 0 ? label : _tmpl$2(), _el$2);
		_el$2.addEventListener("change", (event) => {
			chooseFiles(props.subject, event.currentTarget.files, replacement);
			event.currentTarget.value = "";
		});
		_el$2.multiple = replacement === void 0;
		setAttribute(_el$2, "aria-label", `${label} for selected topology subject`);
		createRenderEffect((_p$) => {
			var _v$ = replacement === void 0 ? "Add state file to update costs." : `Replace ${replacement.label} with a state file`, _v$2 = replacement === void 0 ? void 0 : `Edit ${replacement.label}`, _v$3 = operationPending();
			_v$ !== _p$.e && setAttribute(_el$, "title", _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$, "aria-label", _p$.t = _v$2);
			_v$3 !== _p$.a && (_el$2.disabled = _p$.a = _v$3);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		return _el$;
	})();
	return (() => {
		var _el$4 = _tmpl$14(), _el$5 = _el$4.firstChild;
		_el$5.firstChild;
		var _el$21 = _el$5.nextSibling, _el$22 = _el$21.firstChild;
		insert(_el$5, createComponent(Show, {
			get when() {
				return memo(() => !!!keyRefresh()?.required)() && canRefreshSubjectCost(value(), hasSavedSources(), operationPending());
			},
			get children() {
				var _el$7 = _tmpl$3();
				_el$7.$$click = () => {
					start(props.subject, []);
				};
				return _el$7;
			}
		}), null);
		insert(_el$4, createComponent(Switch, { get children() {
			return [
				createComponent(Match, {
					get when() {
						return state() === "loading";
					},
					get children() {
						return _tmpl$4();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "error";
					},
					get children() {
						return _tmpl$5();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "updating";
					},
					get children() {
						return _tmpl$6();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "stale";
					},
					get children() {
						return [
							(() => {
								var _el$1 = _tmpl$7();
								insert(_el$1, (() => {
									var _c$ = memo(() => !!needsStateReupload());
									return () => _c$() ? "Resource identity rules updated. Please add your state files again." : memo(() => (keyRefresh()?.costPeriods.length ?? 0) > 0)() ? "Published cost periods need a resource-key refresh." : memo(() => !!(keyRefresh()?.otherBindingsRequired === true || (keyRefresh()?.bindingIds.length ?? 0) > 0))() ? "Cost attribution is waiting for state files on other topology nodes to be updated." : `Saved attribution is not current. ${hasSavedSources() ? "Refresh it from saved state." : "Add a state file to analyze costs."}`;
								})());
								return _el$1;
							})(),
							createComponent(Show, {
								get when() {
									return savedFailure();
								},
								get children() {
									var _el$10 = _tmpl$8();
									_el$10.$$click = () => setShowFailureDetails(!showFailureDetails());
									createRenderEffect(() => setAttribute(_el$10, "aria-expanded", showFailureDetails()));
									return _el$10;
								}
							}),
							createComponent(Show, {
								get when() {
									return missingCostDeliveries().length > 0;
								},
								get children() {
									var _el$11 = _tmpl$9(), _el$14 = _el$11.firstChild.nextSibling;
									_el$14.nextSibling;
									insert(_el$11, () => missingCostDeliveries().map((period) => `${period.accountId} (${period.billingPeriod})`).join(", "), _el$14);
									return _el$11;
								}
							})
						];
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "failed";
					},
					get children() {
						var _el$15 = _tmpl$0(), _el$17 = _el$15.firstChild.nextSibling;
						_el$17.$$click = () => setShowFailureDetails(!showFailureDetails());
						createRenderEffect(() => setAttribute(_el$17, "aria-expanded", showFailureDetails()));
						return _el$15;
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "no_cost";
					},
					get children() {
						return _tmpl$1();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "unmatched";
					},
					get children() {
						return _tmpl$10();
					}
				})
			];
		} }), _el$21);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => !!showFailureDetails())() && savedFailure() !== void 0;
			},
			get children() {
				var _el$20 = _tmpl$11();
				insert(_el$20, savedFailureDetails);
				return _el$20;
			}
		}), _el$21);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => summary()?.status === "complete")() ? summary() : void 0;
			},
			children: (summaryValue) => createComponent(For, {
				get each() {
					return summaryValue().periods;
				},
				children: (period) => (() => {
					var _el$25 = _tmpl$16();
					insert(_el$25, createComponent(For, {
						get each() {
							return period.amounts;
						},
						children: (amount) => (() => {
							var _el$27 = _tmpl$17(), _el$28 = _el$27.firstChild;
							_el$28.nextSibling;
							insert(_el$28, () => formatAttributedCostAmount(amount.currency, amount.billed, amount.effective));
							insert(_el$27, () => subjectCostDateRange(period.billingPeriod, period.completeThrough), null);
							return _el$27;
						})()
					}), null);
					insert(_el$25, createComponent(Show, {
						get when() {
							return period.amounts.length === 0;
						},
						get children() {
							var _el$26 = _tmpl$15();
							insert(_el$26, () => subjectCostCoverageMessage(period.billingPeriod, period.completeThrough));
							return _el$26;
						}
					}), null);
					return _el$25;
				})()
			})
		}), _el$21);
		insert(_el$21, createComponent(For, {
			get each() {
				return sources();
			},
			children: (source) => (() => {
				var _el$30 = _tmpl$18(), _el$31 = _el$30.firstChild, _el$32 = _el$31.nextSibling;
				insert(_el$31, () => source.label);
				_el$32.$$click = () => {
					remove(props.subject, source.bindingId);
				};
				insert(_el$30, () => picker("Edit state", "topology-cost-icon-button topology-cost-file-button", source), null);
				createRenderEffect((_p$) => {
					var _v$4 = subjectSourceTooltip(source), _v$5 = `Remove ${source.label}`, _v$6 = `Remove ${source.label}`, _v$7 = operationPending();
					_v$4 !== _p$.e && setAttribute(_el$31, "title", _p$.e = _v$4);
					_v$5 !== _p$.t && setAttribute(_el$32, "aria-label", _p$.t = _v$5);
					_v$6 !== _p$.a && setAttribute(_el$32, "title", _p$.a = _v$6);
					_v$7 !== _p$.o && (_el$32.disabled = _p$.o = _v$7);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0
				});
				return _el$30;
			})()
		}), _el$22);
		insert(_el$22, createComponent(Show, {
			get when() {
				return needsStateReupload();
			},
			get fallback() {
				return picker("Add state", "button button--subtle topology-cost-file-button");
			},
			get children() {
				var _el$23 = _tmpl$12();
				_el$23.$$click = () => {
					setKeyRefreshAdded([]);
					setKeyRefreshOpen(true);
				};
				return _el$23;
			}
		}));
		insert(_el$4, createComponent(Show, {
			get when() {
				return keyRefreshOpen();
			},
			get children() {
				return createComponent(KeyRefreshModal, {
					get sources() {
						return keyRefreshSources();
					},
					get addedBindingIds() {
						return keyRefreshAdded();
					},
					get pending() {
						return operationPending();
					},
					onChoose: (source, file) => {
						replaceOutdated(source, file);
					},
					onClose: () => setKeyRefreshOpen(false)
				});
			}
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return problem();
			},
			children: (message) => (() => {
				var _el$33 = _tmpl$11();
				insert(_el$33, message);
				return _el$33;
			})()
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => !!operationPending())() && progress() === void 0;
			},
			get children() {
				return _tmpl$13();
			}
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return progress();
			},
			children: (current) => (() => {
				var _el$34 = _tmpl$19();
				insert(_el$34, () => analyzeProgressLabel(current()));
				return _el$34;
			})()
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => summary()?.status === "failed")() ? void 0 : operationFailure();
			},
			children: (failure) => [(() => {
				var _el$35 = _tmpl$20();
				_el$35.$$click = () => setShowFailureDetails(!showFailureDetails());
				createRenderEffect(() => setAttribute(_el$35, "aria-expanded", showFailureDetails()));
				return _el$35;
			})(), createComponent(Show, {
				get when() {
					return showFailureDetails();
				},
				get children() {
					var _el$36 = _tmpl$11();
					insert(_el$36, () => attributionFailureDetails(failure()));
					return _el$36;
				}
			})]
		}), null);
		return _el$4;
	})();
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20;
function init_subject_cost() {
	return (init_subject_cost = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_cost_amount();
		init_analyze_state();
		init_analyze_client();
		init_attribution_failure();
		init_key_refresh_modal();
		_tmpl$ = /*#__PURE__*/ template(`<label><input type=file accept=.tfstate,.json,application/json>`);
		_tmpl$2 = /*#__PURE__*/ template(`<svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z">`);
		_tmpl$3 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Refresh cost attribution from saved state"title="Refresh cost attribution from saved state"><svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7">`);
		_tmpl$4 = /*#__PURE__*/ template(`<p role=status>Loading attributed cost.`);
		_tmpl$5 = /*#__PURE__*/ template(`<p role=alert>Attributed cost could not be loaded. The rest of the details remain available.`);
		_tmpl$6 = /*#__PURE__*/ template(`<p role=status>Updating cost attribution.`);
		_tmpl$7 = /*#__PURE__*/ template(`<p>`);
		_tmpl$8 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Show cost attribution error">Error details`);
		_tmpl$9 = /*#__PURE__*/ template(`<p>Cost downloads are missing for <!>. Download these periods again before attribution can complete.`);
		_tmpl$0 = /*#__PURE__*/ template(`<div class=topology-cost-period><span>Cost attribution failed.</span><button type=button class=topology-cost-icon-button aria-label="Show cost attribution error">Error details`);
		_tmpl$1 = /*#__PURE__*/ template(`<p>No published cost periods are available.`);
		_tmpl$10 = /*#__PURE__*/ template(`<p>No costs matched this subject in the covered periods.`);
		_tmpl$11 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$12 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Add state`);
		_tmpl$13 = /*#__PURE__*/ template(`<p role=status>Starting analysis.`);
		_tmpl$14 = /*#__PURE__*/ template(`<section class=topology-attributed-cost aria-label=Cost><div class=topology-details-section><span>Cost</span></div><div class=topology-cost-source-stack><div class=topology-cost-add-row>`);
		_tmpl$15 = /*#__PURE__*/ template(`<span>`);
		_tmpl$16 = /*#__PURE__*/ template(`<div class=topology-cost-period>`);
		_tmpl$17 = /*#__PURE__*/ template(`<span><strong></strong> for `);
		_tmpl$18 = /*#__PURE__*/ template(`<div class=topology-cost-source-row><span></span><button type=button class=topology-cost-icon-button><svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v7m4-7v7">`);
		_tmpl$19 = /*#__PURE__*/ template(`<p role=status>`);
		_tmpl$20 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Show analysis error">Error details`);
		delegateEvents(["click"]);
	})))();
}
export { InlineCode as C, init_review_parts as D, TypeMark as E, FactRow as S, ParkedExplainer as T, unitProgress as _, subjectCostDateRange as a, EvidenceButton as b, discoverySuggestion as c, forwardActReason as d, init_review_progress as f, unitListSummary as g, unitListLabel as h, subjectCostCoverageMessage as i, init_review_suggestion as l, marksResolution as m, init_subject_cost as n, StageIndicator as o, marksCandidate as p, init_subject_cost_state as r, init_stage_indicator as s, SubjectCost as t, suggestionWords as u, ApplicationPicker as v, MergedNote as w, Explainer as x, CreatedServiceRow as y };
