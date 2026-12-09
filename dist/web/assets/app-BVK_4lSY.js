import { n as __esmMin, r as __toESM } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, C as createEffect, D as createSignal, M as on, N as onCleanup, P as onMount, T as createRenderEffect, _ as Show, a as init_web, d as template, f as use, i as delegateEvents, l as setAttribute, m as For, n as addEventListener, o as insert, r as className, s as memo, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { _ as link_default, a as DEFAULT_EDGE_CURVATURE, c as init_y, d as x_default, f as init_manyBody, g as init_link, h as simulation_default, i as init_sigma_node_border_esm, l as y_default, m as init_simulation, n as init_sigma_node_image_esm, o as EdgeCurvedArrowProgram, p as manyBody_default, r as NodeBorderProgram, s as init_sigma_edge_curve_esm, t as createNodeImageProgram, u as init_x, v as collide_default, y as init_collide } from "./vendor-CalXHP5j.js";
import { t as init_src } from "./app-C6y1M7Wy.js";
import { _ as TOPOLOGY_ADD_PATH, v as TOPOLOGY_DELETE_PATH, y as TOPOLOGY_EDIT_PATH } from "./app-NWKEtUjW.js";
import { d as surfaceNoun, f as templatedSurfaceNames, l as resolveSurfaceNames, o as askedExpressions, u as surfaceNamePreview } from "./app-CVlao_QW.js";
import { a as topologyEditResponseSchema, i as topologyDeleteResponseSchema, n as topologyAddResponseSchema, u as executionSurfaceLabel } from "./app-E6RuD0a8.js";
import { Dt as init_components, It as init_icons, Nt as LockIcon, _t as Alert, yt as Button } from "./app-B-t3wpHq.js";
import { d as useAccount, o as LogInAction, s as init_account_picker, u as init_account_context } from "./app-Bmv4ZaZD.js";
import { F as trapDialogFocus, P as init_dialog_focus } from "./app-DUGwg8Xe.js";
import { C as undoTakenOut, c as init_topology_adapter, s as handAddedId, x as init_taken_out_client } from "./app-CQw0-_GX.js";
import { D as init_provider_icons, E as KIND_GLYPHS, O as nodeIdentityGlyph, a as init_rendering_decisions, at as undoNote, c as relationshipLabelPlacement, l as requiredRendererNodeColor, lt as withPlacementsNotMoved, ot as whenLabel, rt as init_removed_wording, st as init_placements_not_moved } from "./app-CGQVK-Ru.js";
import { i as init_graphology, t as require_random } from "./vendor-DaRHXrBY.js";
import { m as createNodeCompoundProgram, p as createEdgeCompoundProgram, v as init_index_fad77a13_esm } from "./vendor-3BBkMe2b.js";
// src/topology/latest-request.ts
function createLatestRequestController() {
	let revision = 0;
	let controller;
	return {
		next() {
			const mine = ++revision;
			controller?.abort();
			controller = new AbortController();
			return {
				signal: controller.signal,
				accept: () => mine === revision
			};
		},
		dispose() {
			revision += 1;
			controller?.abort();
		}
	};
}
function init_latest_request() {
	return (init_latest_request = __esmMin((() => {})))();
}
// src/topology/name-surface-dialog.tsx
/**
* Where an Instance runs, asked for one Environment, on a surface that needs a
* name. Two answers, as pills. Provide the value asks for what the repository
* did not set: the template as declared, a row for each expression without a
* value (one discovery inferred shown as its placeholder, with the lines it was read from; the
* whole name where the staged row carries no segments), and the name those
* values build, as they are typed. Select a surface offers every committed
* Execution Surface instead, by kind, the busiest first. Switching keeps what
* was typed or picked. OK applies the active pill once its answer is complete
* and, for a name, one its resource type can carry. Ignore placement sets the
* placement aside; Escape closes and changes nothing, so there is no Cancel.
*/
function NameSurfaceDialog(props) {
	const names = templatedSurfaceNames(props.surface);
	const asked = askedExpressions(names);
	const shown = names.filter((name, index) => names.findIndex((other) => other.declared === name.declared) === index);
	const templates = [...new Set(shown.map((name) => name.template))];
	const [mode, setMode] = createSignal(props.chosen === void 0 ? "value" : "surface");
	const [values, setValues] = createSignal(new Map(asked.map(({ expression }) => [expression, props.values?.get(expression) ?? ""])));
	const [picked, setPicked] = createSignal(props.chosen === void 0 ? null : props.chosen.cloudResourceKey ?? NOWHERE);
	const resolved = () => resolveSurfaceNames(props.surface, values());
	const failure = () => {
		const result = resolved();
		return result.ok || result.failure.code === "missing" ? null : result.failure.message;
	};
	const label = executionSurfaceLabel(props.surface.sourceKind, props.surface.resourceType) ?? props.surface.resourceType;
	const noun = surfaceNoun(props.surface);
	const declared = props.surface.appliedWith === null ? props.sharedWith.length > 0 ? `declared once, also used by ${props.sharedWith.join(", ")}` : "declared once" : `applied with ${props.surface.appliedWith}`;
	const found = shown.map((name) => surfaceNamePreview(name, /* @__PURE__ */ new Map()).map((part) => part.text).join("")).join(", ");
	const ready = () => mode() === "value" ? resolved().ok : picked() !== null;
	const ok = () => {
		if (mode() === "value") {
			props.onOk(values());
			return;
		}
		const choice = picked();
		if (choice !== null) props.onChoose(choice === NOWHERE ? null : choice);
	};
	const pickedName = () => {
		const choice = picked();
		if (choice === null) return null;
		if (choice === NOWHERE) return "no declared Execution Surface";
		return props.choices.find((candidate) => candidate.cloudResourceKey === choice)?.name ?? choice;
	};
	let pillMoved = false;
	const movePill = (event) => {
		const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
		if (step === 0) return;
		event.preventDefault();
		const at = MODES.findIndex(([value]) => value === mode());
		const next = MODES[(at + step + MODES.length) % MODES.length];
		if (next === void 0) return;
		pillMoved = true;
		setMode(next[0]);
		[...event.currentTarget.parentElement?.querySelectorAll("[role=radio]") ?? []][MODES.indexOf(next)]?.focus();
	};
	let panel;
	trapDialogFocus(() => panel, () => {
		props.onClose();
	});
	return (() => {
		var _el$ = _tmpl$8$1(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild;
		_el$4.firstChild;
		var _el$6 = _el$4.nextSibling, _el$9 = _el$6.firstChild.nextSibling;
		_el$9.nextSibling;
		var _el$0 = _el$6.nextSibling, _el$1 = _el$0.firstChild, _el$13 = _el$1.nextSibling, _el$11 = _el$13.nextSibling.nextSibling;
		_el$11.nextSibling;
		var _el$14 = _el$3.nextSibling, _el$41 = _el$14.nextSibling;
		var _ref$ = panel;
		typeof _ref$ === "function" ? use(_ref$, _el$2) : panel = _el$2;
		insert(_el$4, () => props.environmentKey, null);
		insert(_el$6, () => props.deployedName, _el$9);
		insert(_el$6, () => props.environmentKey, null);
		insert(_el$0, label, _el$1);
		insert(_el$0, () => props.surface.root, _el$13);
		insert(_el$11, () => props.surface.address);
		insert(_el$0, declared, null);
		insert(_el$14, createComponent(Show, {
			get when() {
				return props.choices.length > 0;
			},
			get children() {
				var _el$15 = _tmpl$$6();
				insert(_el$15, createComponent(For, {
					each: MODES,
					children: ([value, text]) => (() => {
						var _el$42 = _tmpl$9$1();
						_el$42.$$keydown = (event) => {
							movePill(event);
						};
						_el$42.$$click = () => {
							setMode(value);
						};
						insert(_el$42, text);
						createRenderEffect((_p$) => {
							var _v$ = mode() === value, _v$2 = mode() === value ? 0 : -1;
							_v$ !== _p$.e && setAttribute(_el$42, "aria-checked", _p$.e = _v$);
							_v$2 !== _p$.t && setAttribute(_el$42, "tabindex", _p$.t = _v$2);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						return _el$42;
					})()
				}));
				return _el$15;
			}
		}), null);
		insert(_el$14, createComponent(Show, {
			get when() {
				return mode() === "value";
			},
			get fallback() {
				return [
					(() => {
						var _el$43 = _tmpl$0$1(), _el$47 = _el$43.firstChild.nextSibling, _el$46 = _el$47.nextSibling.nextSibling;
						insert(_el$43, noun, _el$47);
						insert(_el$46, found);
						return _el$43;
					})(),
					createComponent(SurfaceList, {
						get choices() {
							return props.choices;
						},
						get offersNowhere() {
							return props.offersNowhere;
						},
						openKind: label,
						get picked() {
							return picked();
						},
						onPick: setPicked
					}),
					createComponent(Show, {
						get when() {
							return pickedName();
						},
						children: (name) => (() => {
							var _el$48 = _tmpl$1$1(), _el$50 = _el$48.firstChild.nextSibling;
							insert(_el$50, name);
							return _el$48;
						})()
					})
				];
			},
			get children() {
				return [
					(() => {
						var _el$16 = _tmpl$2$5(), _el$19 = _el$16.firstChild.nextSibling.nextSibling;
						insert(_el$19, () => templates.join(", "));
						return _el$16;
					})(),
					(() => {
						var _el$20 = _tmpl$3$5(), _el$22 = _el$20.firstChild.nextSibling;
						insert(_el$22, createComponent(For, {
							each: asked,
							children: (entry, index) => (() => {
								var _el$51 = _tmpl$11$1(), _el$52 = _el$51.firstChild, _el$53 = _el$52.firstChild, _el$54 = _el$52.nextSibling, _el$55 = _el$54.firstChild;
								insert(_el$53, () => entry.expression);
								_el$55.$$input = (event) => {
									const typed = event.currentTarget.value;
									setValues((current) => new Map([...current, [entry.expression, typed]]));
								};
								use((element) => {
									if (index() === 0 && !pillMoved) queueMicrotask(() => {
										element.focus();
									});
								}, _el$55);
								insert(_el$54, createComponent(Show, {
									get when() {
										return entry.inferred !== null;
									},
									get children() {
										var _el$56 = _tmpl$10$1();
										_el$56.firstChild;
										insert(_el$56, () => entry.cites.length > 0 ? " from " : "", null);
										insert(_el$56, createComponent(For, {
											get each() {
												return entry.cites;
											},
											children: (cite, citeIndex) => [memo(() => citeIndex() > 0 ? ", " : ""), (() => {
												var _el$58 = _tmpl$12$1(), _el$59 = _el$58.firstChild;
												insert(_el$58, () => cite.sourceFile, _el$59);
												insert(_el$58, () => cite.sourceLine, null);
												return _el$58;
											})()]
										}), null);
										return _el$56;
									}
								}), null);
								createRenderEffect((_p$) => {
									var _v$3 = `Value for ${entry.expression}`, _v$4 = entry.inferred ?? void 0;
									_v$3 !== _p$.e && setAttribute(_el$55, "aria-label", _p$.e = _v$3);
									_v$4 !== _p$.t && setAttribute(_el$55, "placeholder", _p$.t = _v$4);
									return _p$;
								}, {
									e: void 0,
									t: void 0
								});
								createRenderEffect(() => _el$55.value = values().get(entry.expression) ?? "");
								return _el$51;
							})()
						}));
						return _el$20;
					})(),
					createComponent(Show, {
						get when() {
							return memo(() => props.surface.appliedWith === null)() && props.sharedWith.length > 0;
						},
						get children() {
							var _el$23 = _tmpl$4$4(), _el$28 = _el$23.firstChild.nextSibling, _el$29 = _el$28.nextSibling.nextSibling, _el$30 = _el$29.nextSibling.nextSibling;
							_el$30.nextSibling;
							insert(_el$23, () => [props.environmentKey, ...props.sharedWith].join(" and "), _el$28);
							insert(_el$23, () => props.environmentKey, _el$29);
							insert(_el$23, noun, _el$30);
							return _el$23;
						}
					}),
					createComponent(Show, {
						get when() {
							return memo(() => props.surface.appliedWith !== null)() && props.sharedWith.length > 0;
						},
						get children() {
							var _el$31 = _tmpl$5$3(), _el$35 = _el$31.firstChild.nextSibling, _el$36 = _el$35.nextSibling.nextSibling;
							_el$36.nextSibling;
							insert(_el$31, noun, _el$35);
							insert(_el$31, () => [props.environmentKey, ...props.sharedWith].join(" and "), _el$36);
							return _el$31;
						}
					}),
					createComponent(Show, {
						get when() {
							return asked.some((entry) => entry.inferred !== null);
						},
						get children() {
							return _tmpl$6$1();
						}
					}),
					(() => {
						var _el$38 = _tmpl$7$1();
						_el$38.firstChild;
						insert(_el$38, createComponent(For, {
							each: shown,
							children: (name, index) => [memo(() => index() > 0 ? ", " : ""), (() => {
								var _el$60 = _tmpl$13$1();
								insert(_el$60, createComponent(For, {
									get each() {
										return surfaceNamePreview(name, values());
									},
									children: (part) => (() => {
										var _el$61 = _tmpl$14$1();
										insert(_el$61, () => part.text);
										createRenderEffect(() => _el$61.classList.toggle("review-name-missing", !!part.missing));
										return _el$61;
									})()
								}));
								return _el$60;
							})()]
						}), null);
						return _el$38;
					})(),
					createComponent(Show, {
						get when() {
							return failure();
						},
						children: (message) => (() => {
							var _el$62 = _tmpl$15$1();
							insert(_el$62, message);
							return _el$62;
						})()
					})
				];
			}
		}), null);
		insert(_el$41, createComponent(Button, {
			type: "button",
			get disabled() {
				return !ready();
			},
			onClick: ok,
			children: "OK"
		}), null);
		insert(_el$41, createComponent(Button, {
			type: "button",
			variant: "subtle",
			onClick: () => {
				props.onIgnore();
			},
			children: "Ignore placement"
		}), null);
		return _el$;
	})();
}
/**
* The committed Execution Surfaces, by kind, as radios. A short list shows
* every kind open. Past `SURFACE_LIST_FOLDS_ABOVE` each kind folds, with its
* count, the found surface's kind open; a filter matches a name or the
* repository declaring it and opens every kind with a match; and an open kind
* shows its busiest few before "Show N more", filtered or not. "Does not run on a declared
* Execution Surface" stays below the kinds, never folded away.
*/
function SurfaceList(props) {
	const folds = props.choices.length > 8;
	const kindOf = (choice) => choice.proposed ? PROPOSED_KIND : choice.namedInReview === true ? NAMED_KIND : choice.surfaceLabel ?? "Execution Surface";
	const kinds = [...new Set(props.choices.map(kindOf))];
	const [filter, setFilter] = createSignal("");
	const [open, setOpen] = createSignal(new Set(kinds.filter((kind) => kind === props.openKind || kind === PROPOSED_KIND || kind === NAMED_KIND)));
	const [uncapped, setUncapped] = createSignal(/* @__PURE__ */ new Set());
	const filtering = () => filter().trim() !== "";
	const matching = (kind) => {
		const needle = filter().trim().toLowerCase();
		return props.choices.filter((choice) => kindOf(choice) === kind && (needle === "" || choice.name.toLowerCase().includes(needle) || (choice.repoName ?? "").toLowerCase().includes(needle)));
	};
	const isOpen = (kind) => !folds || filtering() || open().has(kind);
	const toggle = (kind) => {
		setOpen((current) => {
			const next = new Set(current);
			if (next.has(kind)) next.delete(kind);
			else next.add(kind);
			return next;
		});
	};
	const visible = (kind) => {
		const all = matching(kind);
		return !folds || uncapped().has(kind) ? all : all.slice(0, SHOWN_PER_KIND);
	};
	const detail = (choice) => {
		return [choice.namedInReview === true ? `${choice.surfaceLabel ?? "Execution Surface"}, named on this card` : choice.instanceCount === void 0 ? null : choice.instanceCount === 0 ? "nothing runs here yet" : `runs ${String(choice.instanceCount)} instance${choice.instanceCount === 1 ? "" : "s"}`, choice.repoName === void 0 ? null : `declared in ${choice.repoName}`].filter((part) => part !== null).join(" · ");
	};
	const radio = (value, content, about) => (() => {
		var _el$63 = _tmpl$17$1(), _el$64 = _el$63.firstChild, _el$65 = _el$64.nextSibling;
		_el$64.addEventListener("change", () => {
			props.onPick(value);
		});
		_el$64.value = value;
		insert(_el$65, content);
		insert(_el$63, createComponent(Show, {
			when: about !== "",
			get children() {
				var _el$66 = _tmpl$16$1();
				insert(_el$66, about);
				return _el$66;
			}
		}), null);
		createRenderEffect(() => _el$63.classList.toggle("is-picked", !!(props.picked === value)));
		createRenderEffect(() => _el$64.checked = props.picked === value);
		return _el$63;
	})();
	return [
		createComponent(Show, {
			when: folds,
			get children() {
				var _el$67 = _tmpl$18$1();
				_el$67.$$input = (event) => {
					setFilter(event.currentTarget.value);
				};
				createRenderEffect(() => _el$67.value = filter());
				return _el$67;
			}
		}),
		(() => {
			var _el$68 = _tmpl$21$1();
			insert(_el$68, createComponent(For, {
				get each() {
					return kinds.filter((kind) => matching(kind).length > 0);
				},
				children: (kind) => (() => {
					var _el$72 = _tmpl$25$1();
					insert(_el$72, createComponent(Show, {
						when: folds,
						get fallback() {
							return (() => {
								var _el$83 = _tmpl$26$1();
								insert(_el$83, kind);
								return _el$83;
							})();
						},
						get children() {
							var _el$73 = _tmpl$23$1(), _el$74 = _el$73.firstChild, _el$78 = _el$74.nextSibling.nextSibling, _el$77 = _el$78.nextSibling.nextSibling;
							_el$73.$$click = () => {
								toggle(kind);
							};
							insert(_el$74, () => isOpen(kind) ? "▾" : "▸");
							insert(_el$73, kind, _el$78);
							insert(_el$77, () => matching(kind).length);
							createRenderEffect(() => setAttribute(_el$73, "aria-expanded", isOpen(kind)));
							return _el$73;
						}
					}), null);
					insert(_el$72, createComponent(Show, {
						get when() {
							return isOpen(kind);
						},
						get children() {
							return [createComponent(For, {
								get each() {
									return visible(kind);
								},
								children: (choice) => radio(choice.cloudResourceKey, (() => {
									var _el$84 = _tmpl$27$1();
									insert(_el$84, () => choice.name);
									return _el$84;
								})(), detail(choice))
							}), createComponent(Show, {
								get when() {
									return matching(kind).length > visible(kind).length;
								},
								get children() {
									var _el$79 = _tmpl$24$1(), _el$82 = _el$79.firstChild.nextSibling;
									_el$82.nextSibling;
									_el$79.$$click = () => {
										setUncapped((current) => /* @__PURE__ */ new Set([...current, kind]));
									};
									insert(_el$79, () => matching(kind).length - visible(kind).length, _el$82);
									return _el$79;
								}
							})];
						}
					}), null);
					return _el$72;
				})()
			}), null);
			insert(_el$68, createComponent(Show, {
				get when() {
					return memo(() => !!filtering())() && kinds.every((kind) => matching(kind).length === 0);
				},
				get children() {
					return _tmpl$19$1();
				}
			}), null);
			insert(_el$68, createComponent(Show, {
				get when() {
					return props.offersNowhere;
				},
				get children() {
					var _el$70 = _tmpl$20$1();
					insert(_el$70, () => radio(NOWHERE, "Does not run on a declared Execution Surface", ""));
					return _el$70;
				}
			}), null);
			return _el$68;
		})(),
		_tmpl$22$1()
	];
}
var _tmpl$$6, _tmpl$2$5, _tmpl$3$5, _tmpl$4$4, _tmpl$5$3, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11$1, _tmpl$12$1, _tmpl$13$1, _tmpl$14$1, _tmpl$15$1, _tmpl$16$1, _tmpl$17$1, _tmpl$18$1, _tmpl$19$1, _tmpl$20$1, _tmpl$21$1, _tmpl$22$1, _tmpl$23$1, _tmpl$24$1, _tmpl$25$1, _tmpl$26$1, _tmpl$27$1, SHOWN_PER_KIND, NOWHERE, PROPOSED_KIND, NAMED_KIND, MODES;
function init_name_surface_dialog() {
	return (init_name_surface_dialog = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components();
		init_dialog_focus();
		_tmpl$$6 = /*#__PURE__*/ template(`<div class=review-name-pills role=radiogroup aria-label="How to answer">`);
		_tmpl$2$5 = /*#__PURE__*/ template(`<p class=review-name-declared><span class=review-muted>Declared as</span> <code>`);
		_tmpl$3$5 = /*#__PURE__*/ template(`<table class=review-name-values aria-label="Values to provide"><thead><tr><th scope=col>Name</th><th scope=col>Value</th></tr></thead><tbody>`);
		_tmpl$4$4 = /*#__PURE__*/ template(`<p class="review-muted review-name-hint">Declared once for <!>. The value you enter names it for <!> only, as its own <!>.`);
		_tmpl$5$3 = /*#__PURE__*/ template(`<p class="review-muted review-name-hint">One <!> for <!>, so it has one name: give it the same on each card, as it opens with once named on one.`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<p class="review-muted review-name-hint">A greyed value is one discovery inferred. Type it to confirm it, or the right one.`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<p class=review-name-runs-on aria-live=polite>This service runs on `);
		_tmpl$8$1 = /*#__PURE__*/ template(`<div class=review-summary-backdrop><div class="review-summary review-name-dialog"role=dialog aria-modal=true aria-labelledby=name-surface-title tabindex=-1><header class=review-summary-head><span class=review-name-environment>Environment: </span><h3 id=name-surface-title>Where <!> runs in </h3><p class=review-muted> · root <!> · <code class=review-name-code></code> · </p></header><div class=review-name-body></div><footer class=review-summary-foot>`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<button type=button role=radio>`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<p class=review-name-found>Instead of the <!> discovery found, <code class=review-name-code></code>, which needs to be resolved`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<p class=review-name-runs-on aria-live=polite>This service runs on <code>`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<span class="review-muted review-name-inferred">Inferred by discovery`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<tr><td><code class=review-name-code></code></td><td><input>`);
		_tmpl$12$1 = /*#__PURE__*/ template(`<code class=review-name-code>:`);
		_tmpl$13$1 = /*#__PURE__*/ template(`<code>`);
		_tmpl$14$1 = /*#__PURE__*/ template(`<span>`);
		_tmpl$15$1 = /*#__PURE__*/ template(`<p class=form-message role=alert>`);
		_tmpl$16$1 = /*#__PURE__*/ template(`<span class="review-muted review-name-choice-detail">`);
		_tmpl$17$1 = /*#__PURE__*/ template(`<label class=review-name-choice><input type=radio name=name-surface-choice><span class=review-name-choice-name>`);
		_tmpl$18$1 = /*#__PURE__*/ template(`<input class=review-name-filter type=search placeholder="Filter by name or repository"aria-label="Filter surfaces">`);
		_tmpl$19$1 = /*#__PURE__*/ template(`<p class="review-muted review-name-none">No surface matches.`);
		_tmpl$20$1 = /*#__PURE__*/ template(`<div class=review-name-nowhere>`);
		_tmpl$21$1 = /*#__PURE__*/ template(`<div class=review-name-choices role=radiogroup aria-label="Where it runs">`);
		_tmpl$22$1 = /*#__PURE__*/ template(`<p class="review-muted review-name-hint">Every Execution Surface already added, from any repository, not only the ones this scan read.`);
		_tmpl$23$1 = /*#__PURE__*/ template(`<button type=button class=review-name-kind-head><span aria-hidden=true></span> <!> <span class=review-name-count>`);
		_tmpl$24$1 = /*#__PURE__*/ template(`<button type=button class="review-link review-name-more">Show <!> more`);
		_tmpl$25$1 = /*#__PURE__*/ template(`<section class=review-name-kind>`);
		_tmpl$26$1 = /*#__PURE__*/ template(`<h4 class=review-name-kind-head>`);
		_tmpl$27$1 = /*#__PURE__*/ template(`<code class=review-name-code>`);
		SHOWN_PER_KIND = 8;
		NOWHERE = "nowhere";
		PROPOSED_KIND = "Discovery's proposal";
		NAMED_KIND = "Named in this review";
		MODES = [["value", "Provide the value"], ["surface", "Select a surface"]];
		delegateEvents([
			"click",
			"keydown",
			"input"
		]);
	})))();
}
// src/topology/forward-bar.tsx
/**
* Confirm and continue, and moving on without confirming, in a bar that
* stays in view while the card scrolls. Where the act is unavailable its
* reason sits beside it. Undo and Reset act on the card, so they sit apart
* at the other end.
*/
function ForwardBar(props) {
	const reason = () => props.confirmed ? void 0 : props.act?.reason;
	const confirmLabel = () => {
		if (props.confirmed) return props.last ? "Confirmed" : "Continue →";
		return props.last ? `Confirm ${props.label}` : "Confirm and continue →";
	};
	return (() => {
		var _el$ = _tmpl$$5(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$2.nextSibling;
		insert(_el$, createComponent(Show, {
			get when() {
				return props.awaitingName;
			},
			children: (awaiting) => (() => {
				var _el$6 = _tmpl$2$4(), _el$7 = _el$6.firstChild, _el$8 = _el$7.firstChild, _el$1 = _el$8.nextSibling, _el$10 = _el$1.nextSibling.nextSibling;
				_el$10.nextSibling;
				var _el$11 = _el$7.nextSibling;
				insert(_el$7, () => listed$1(awaiting().instances), _el$8);
				insert(_el$7, () => awaiting().instances.length === 1 ? "still runs" : "still run", _el$1);
				insert(_el$7, () => awaiting().instances.length === 1 ? "that placement" : "those placements", _el$10);
				insert(_el$11, createComponent(Button, {
					type: "button",
					onClick: () => {
						awaiting().onResolve();
					},
					children: "Resolve now"
				}), null);
				insert(_el$11, createComponent(Button, {
					type: "button",
					variant: "subtle",
					onClick: () => {
						awaiting().onConfirmAnyway();
					},
					children: "Confirm anyway"
				}), null);
				return _el$6;
			})()
		}), _el$2);
		_el$3.$$click = () => {
			props.onUndo();
		};
		_el$4.$$click = () => {
			props.onReset();
		};
		insert(_el$5, createComponent(Show, {
			get when() {
				return reason();
			},
			children: (text) => (() => {
				var _el$12 = _tmpl$3$4();
				insert(_el$12, text, null);
				insert(_el$12, createComponent(Show, {
					get when() {
						return (props.act?.remaining ?? 0) > 0;
					},
					get children() {
						return [
							" ",
							"and ",
							memo(() => String(props.act?.remaining)),
							" more"
						];
					}
				}), null);
				return _el$12;
			})()
		}), null);
		insert(_el$5, createComponent(Show, {
			get when() {
				return !props.last;
			},
			get children() {
				return createComponent(Button, {
					type: "button",
					variant: "subtle",
					onClick: () => {
						props.onSkip();
					},
					children: "Skip for now"
				});
			}
		}), null);
		insert(_el$5, createComponent(Button, {
			type: "button",
			get disabled() {
				return memo(() => !!props.confirmed)() && props.last || reason() !== void 0;
			},
			onClick: () => {
				props.onConfirm();
			},
			get children() {
				return confirmLabel();
			}
		}), null);
		return _el$;
	})();
}
function listed$1(names) {
	if (names.length <= 1) return names.join("");
	return `${names.slice(0, -1).join(", ")} and ${names.at(-1) ?? ""}`;
}
var _tmpl$$5, _tmpl$2$4, _tmpl$3$4;
function init_forward_bar() {
	return (init_forward_bar = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		_tmpl$$5 = /*#__PURE__*/ template(`<div class=review-forward><div class=review-forward-edit><button type=button class=review-link>Undo edit</button><button type=button class=review-link>Reset</button></div><div class=review-forward-act>`);
		_tmpl$2$4 = /*#__PURE__*/ template(`<div class=review-forward-warning role=alert><p> <!> on a surface that needs a name. Confirming now leaves <!> pending until a later review.</p><div class=review-forward-warning-act>`);
		_tmpl$3$4 = /*#__PURE__*/ template(`<p class=review-forward-reason role=status>`);
		delegateEvents(["click"]);
	})))();
}
// src/topology/inline-registration.tsx
function RegistrationChip() {
	const [open, setOpen] = createSignal(false);
	return (() => {
		var _el$ = _tmpl$2$3(), _el$2 = _el$.firstChild;
		_el$2.$$click = () => setOpen(!open());
		insert(_el$, createComponent(Show, {
			get when() {
				return open();
			},
			get children() {
				var _el$3 = _tmpl$$4();
				insert(_el$3, createComponent(InlineRegistration, { alongside: {
					label: "Not now",
					onClick: () => setOpen(false)
				} }));
				return _el$3;
			}
		}), null);
		createRenderEffect(() => setAttribute(_el$2, "aria-expanded", open()));
		return _el$;
	})();
}
/** Stays on the review screen so drafts and the current task remain intact. */
function InlineRegistration(props) {
	const complete = useAccount().registered;
	return (() => {
		var _el$4 = _tmpl$3$3();
		_el$4.firstChild;
		insert(_el$4, createComponent(Show, {
			get when() {
				return complete() === false;
			},
			get fallback() {
				return (() => {
					var _el$6 = _tmpl$4$3();
					insert(_el$6, () => complete() === true ? "Registration is complete." : "Saved registration state is unavailable.");
					return _el$6;
				})();
			},
			get children() {
				return createComponent(LogInAction, {});
			}
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return props.alongside;
			},
			children: (alongside) => createComponent(Button, {
				type: "button",
				variant: "subtle",
				get onClick() {
					return alongside().onClick;
				},
				get children() {
					return alongside().label;
				}
			})
		}), null);
		return _el$4;
	})();
}
var _tmpl$$4, _tmpl$2$3, _tmpl$3$3, _tmpl$4$3;
function init_inline_registration() {
	return (init_inline_registration = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_account_picker();
		init_account_context();
		_tmpl$$4 = /*#__PURE__*/ template(`<div class=registration-chip-popover>`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<div class=registration-chip><button type=button class=registration-chip-toggle>Not registered · Log in`);
		_tmpl$3$3 = /*#__PURE__*/ template(`<div class=form><p class=review-hint>Log in so your model can read the saved estate. Profile details stay out of model responses.`);
		_tmpl$4$3 = /*#__PURE__*/ template(`<p role=status>`);
		delegateEvents(["click"]);
	})))();
}
// src/topology/landing.ts
function writtenText(summary) {
	const written = listed([
		{
			count: summary.reposConfirmed,
			one: "repository",
			many: "repositories"
		},
		{
			count: summary.applicationsCommitted,
			one: "Application",
			many: "Applications"
		},
		{
			count: summary.servicesCommitted,
			one: "logical Service",
			many: "logical Services"
		},
		{
			count: summary.pipelinesCommitted,
			one: "Pipeline",
			many: "Pipelines"
		},
		{
			count: summary.environmentsCommitted,
			one: "Environment",
			many: "Environments"
		},
		{
			count: summary.serviceInstancesCommitted,
			one: "Service Instance",
			many: "Service Instances"
		},
		{
			count: summary.cloudResourcesCommitted,
			one: "Cloud Resource",
			many: "Cloud Resources"
		},
		{
			count: summary.coreInfrastructureCommitted,
			one: "Core Infrastructure root",
			many: "Core Infrastructure roots"
		},
		{
			count: summary.cloudAccountsCommitted,
			one: "cloud account",
			many: "cloud accounts"
		},
		{
			count: summary.aliasesRecorded,
			one: "alternate name",
			many: "alternate names"
		},
		{
			count: summary.reposIgnored,
			one: "repository set aside",
			many: "repositories set aside"
		}
	]);
	if (written !== void 0) return written;
	if (summary.decisionsRecorded > 0) return `${String(summary.decisionsRecorded)} ${summary.decisionsRecorded === 1 ? "decision" : "decisions"}`;
}
/**
* The sentence both the handoff and the landing use for what was added, and
* what was taken out with it. An add that only took something out says that
* alone, rather than that it added nothing.
*/
function addedToContextGraph(summary) {
	const written = writtenText(summary);
	const removed = listed([{
		count: summary.jobsDeleted,
		one: "job",
		many: "jobs"
	}, {
		count: summary.aliasesRemoved,
		one: "alternate name",
		many: "alternate names"
	}]);
	const added = `Added ${written ?? "nothing yet"} to the topology.`;
	const tookOut = removed === void 0 ? void 0 : `Took out ${removed}.`;
	const text = tookOut === void 0 ? added : written === void 0 ? tookOut : `${added} ${tookOut}`;
	return withPlacementsNotMoved(text, summary.placementsNotMoved);
}
/**
* Where an add lands, and what is said there.
*
* The wording around the shared summary lives here so both destinations say
* the same counts the same way, and it carries no counts of what remains:
* candidates are this model's unit rather than a practitioner's, which is the
* navigation badge's rule too.
*
* Landing on the view with no acknowledgment would read as the add having
* vanished, so the view carries the summary. A review that opens says nothing:
* the open card and the Confirm badge already say there is work, and a
* templated sentence over them restated it.
*/
function landingAfterCommit(stage, summary) {
	if (stage === "nothing_to_review") return {
		kind: "view",
		note: addedToContextGraph(summary)
	};
	const unitKeys = [...new Set((summary.placementsConfirmable ?? []).flatMap((entry) => entry.environments.map((env) => env.environmentKey)))];
	if (unitKeys.length === 0) return { kind: "review" };
	return {
		kind: "review",
		opens: {
			scope: "environment",
			unitKeys
		}
	};
}
/**
* Which review opens after an add: the stage the practitioner chose, then the
* one the landing opens (`opens`, where the add made placements confirmable),
* then the stage that resolved. A choice is never overridden by where the add
* would otherwise land: the handoff names the stage on its button, and opening
* another one breaks that promise.
*
* The landing's notice travels to whichever stage opens, so placements made
* confirmable are still said when hierarchy review opens instead. Its unit
* opens only in the stage that unit belongs to.
*/
function reviewOpening(chosen, landing, resolved) {
	const opens = landing?.kind === "review" ? landing.opens : void 0;
	const scope = chosen ?? opens?.scope ?? resolved;
	return {
		scope,
		openUnitKeys: scope === opens?.scope ? opens.unitKeys : []
	};
}
function listed(kinds) {
	const parts = kinds.filter((kind) => kind.count > 0).map((kind) => `${String(kind.count)} ${kind.count === 1 ? kind.one : kind.many}`);
	return parts.length === 0 ? void 0 : joined(parts);
}
function joined(parts) {
	if (parts.length <= 1) return parts[0] ?? "";
	return `${parts.slice(0, -1).join(", ")} and ${parts.at(-1) ?? ""}`;
}
/**
* Whether a resolved stage is one there is a review to open.
*
* Opening Confirm with nothing reviewable is an arrival at the estate, not an
* empty review: a page saying there is nothing to do, one step from the
* topology the reviewing built, strands a practitioner at exactly the moment
* the estate is the thing to look at.
*
* A predicate rather than a returned destination, so the page branches on the
* rule and narrows the stage by the same call: a second inline spelling of
* "nothing to review" beside it is how the tested rule and the shipped one
* drift apart.
*/
/**
* The unit a review opens on, from its units in review order. An add that made
* placements confirmable names where they are, and the first of those in the
* review's order opens, even when work on another unit was kept from before:
* the kept edits are resumed either way, only where the review starts changes.
*/
function openingUnitKey(units, landingUnitKeys, keptUnitKey) {
	const named = new Set(landingUnitKeys);
	return units.find((unit) => named.has(unit.unitKey))?.unitKey ?? keptUnitKey;
}
function isReviewableStage(stage) {
	return stage !== "nothing_to_review";
}
/**
* What the context graph says when Confirm is opened and neither stage has a
* reviewable unit.
*
* Distinct from `landingAfterCommit`: that one says what a commit wrote, and
* this one is the arrival that has nothing to announce except that the review
* is empty. A page that says there is nothing to do, one step from the graph
* the review built, is the arrival this replaces.
*/
function nothingWaitingNote() {
	return "Nothing is waiting for review.";
}
/**
* The note a navigation carried onto the context graph, if it carried one.
*
* Read once, at the moment the page mounts. The history entry is cleared
* afterwards so a reload does not announce the same moment again.
*/
function committedNoteFromState(state) {
	const note = state?.committedNote;
	return typeof note === "string" && note.length > 0 ? note : void 0;
}
/**
* Drops the note from the history entry without navigating.
*
* A router replace is another navigation. The page has just been reached by
* the navigation that carried the note, and a second one started from its
* mount still sits inside the first: the state is replaced before the note
* can be shown, or the two navigations recurse until the router gives up.
* `replaceState` does not notify the router, so the note already captured on
* the page stays, and a reload reads an entry that no longer has it.
*/
function releaseCommittedNote(history) {
	const current = history.state;
	if (current === null || typeof current !== "object" || !("committedNote" in current)) return;
	const { committedNote: _note, ...rest } = current;
	history.replaceState(rest, "");
}
/**
* Clears the note once the navigation that wrote it has finished.
*
* The page mounts, and reads the note, while that navigation is still in
* flight. History receives the note only after the page's mount, so clearing
* during the mount finds an entry that does not have it yet and the note
* stays for the next reload. A timer waits out that write; it is not a
* router navigation, which is what dropped the note in the first place.
*/
function scheduleCommittedNoteRelease(history) {
	setTimeout(() => {
		releaseCommittedNote(history);
	}, 0);
}
function init_landing() {
	return (init_landing = __esmMin((() => {
		init_placements_not_moved();
	})))();
}
// src/topology/holds-wording.ts
function holdsChoiceWords(choice, serviceCount) {
	switch (choice) {
		case "application": return {
			label: "An Application",
			detail: "A product or capability that delivers value to end users."
		};
		case "service": return serviceCount > 1 ? {
			label: "Services",
			detail: `${String(serviceCount)} deployable units, each belonging to an Application below.`
		} : {
			label: "A Service",
			detail: "A deployable runtime unit that implements part of an Application."
		};
		case "neither": return {
			label: "Nothing logical",
			detail: "No Application or Service. Say below what else it holds."
		};
	}
}
/** The heading over Applications this repository names but does not implement. */
function namedApplicationsHeading(count) {
	return count > 1 ? "Applications named in this repository" : "Application named in this repository";
}
/** The hint under that heading: what is not recorded, why, and what the tick still does. */
function namedApplicationsHint(repository, count, withheld) {
	const subject = count > 1 ? "these Applications" : "this Application";
	return `${(() => {
		switch (withheld.kind) {
			case "answered": return `Because you answered "${holdsChoiceWords(withheld.choice, withheld.serviceCount).label}", ${repository} isn't recorded as implementing ${subject}.`;
			case "unanswered": return `${repository} isn't recorded as implementing ${subject} unless you answer "${holdsChoiceWords("application", 0).label}" above.`;
			case "settled": return `${repository}'s role was settled when it was confirmed, so it isn't recorded as implementing ${subject}.`;
		}
	})()} ${count > 1 ? "They're still recorded on their own while they stay ticked. Untick any you want to leave out." : "It's still recorded on its own while it stays ticked. Untick it to leave it out."}`;
}
function init_holds_wording() {
	return (init_holds_wording = __esmMin((() => {})))();
}
// src/topology/missing-service-form-state.ts
function emptyMissingServiceForm(unitKey) {
	return {
		unitKey,
		name: "",
		applicationKey: ""
	};
}
/**
* The form as it should be for the unit now being reviewed.
*
* A name typed for one repository, left sitting in the form on the next, is a
* Service created for the wrong Repo, and it would look exactly like one the
* practitioner meant.
*
* `defaultApplicationKey` seeds a freshly-shown form's Application choice.
* Passed in rather than looked up here, because that lookup reads
* `ReviewDraftState` and this module stays state-free by design (see the file
* header); the caller already has the draft and computes it once per read.
* Applied only while building a fresh form for a unit not yet in progress:
* once a practitioner has this unit's form open, whatever they left in it,
* including an empty choice they cleared on purpose, stands.
*/
function missingServiceFormFor(form, unitKey, defaultApplicationKey = "") {
	return form.unitKey === unitKey ? form : {
		...emptyMissingServiceForm(unitKey),
		applicationKey: defaultApplicationKey
	};
}
/**
* Removes a form selection whose backing Application is no longer part of the
* draft. The signal deliberately retains the old value so Redo can restore
* the selection; every rendered and submitted read goes through this function,
* so an undone assertion can never become a hidden stale endpoint.
*/
function retainAvailableApplication(form, availableApplicationKeys) {
	return form.applicationKey.length === 0 || availableApplicationKeys.has(form.applicationKey) ? form : {
		...form,
		applicationKey: ""
	};
}
function init_missing_service_form_state() {
	return (init_missing_service_form_state = __esmMin((() => {})))();
}
// src/topology/hand-edit-client.ts
async function addToTopology(send, body) {
	const answer = await send({
		method: "POST",
		path: TOPOLOGY_ADD_PATH,
		schema: topologyAddResponseSchema,
		attempted: "add to the topology",
		body
	});
	return answer.ok ? {
		ok: true,
		value: answer.value.value
	} : answer;
}
async function deleteFromTopology(send, body) {
	const answer = await send({
		method: "POST",
		path: TOPOLOGY_DELETE_PATH,
		schema: topologyDeleteResponseSchema,
		attempted: body.confirm ? "delete from the topology" : "preview a delete from the topology",
		body
	});
	return answer.ok ? {
		ok: true,
		value: answer.value.value
	} : answer;
}
async function editTopologyNode(send, body) {
	const answer = await send({
		method: "POST",
		path: TOPOLOGY_EDIT_PATH,
		schema: topologyEditResponseSchema,
		attempted: "save an edit to the topology",
		body
	});
	return answer.ok ? {
		ok: true,
		value: answer.value.value
	} : answer;
}
function init_hand_edit_client() {
	return (init_hand_edit_client = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/hand-edit-form.ts
function emptyAddForm(kind = "application") {
	return {
		kind,
		name: "",
		source: "",
		applicationKey: "",
		repoKey: "",
		environmentKey: "",
		logicalServiceName: "",
		surfaceType: "",
		accountId: "",
		instanceKeys: []
	};
}
/** The parent a kind needs picked, or null where it needs none. */
function parentNeeded(kind) {
	if (kind === "environment") return "application";
	if (kind === "service_instance") return "environment";
	return null;
}
/** Why the form cannot be sent yet, or null once it can. */
function addFormProblem(form) {
	if (form.name.trim() === "") return "Name it.";
	const parent = parentNeeded(form.kind);
	if (parent === "application" && form.applicationKey === "") return "Choose the Application it belongs to.";
	if (parent === "environment" && form.environmentKey === "") return "Choose the Environment it runs in.";
	if (form.kind === "service_instance" && form.logicalServiceName.trim() === "") return "Name the Service it deploys.";
	if (form.kind === "cloud_resource" && form.surfaceType === "") return "Choose what kind of resource it is.";
	return null;
}
/** The request for a complete form; an optional field left empty is left off. */
function buildAddRequest(form) {
	if (addFormProblem(form) !== null) return null;
	const name = form.name.trim();
	const source = form.source.trim();
	const withSource = source === "" ? {} : { source };
	switch (form.kind) {
		case "application": return {
			kind: "application",
			name,
			...withSource
		};
		case "service": return {
			kind: "service",
			name,
			...form.applicationKey === "" ? {} : { applicationKey: form.applicationKey },
			...form.repoKey === "" ? {} : { repoKey: form.repoKey },
			...withSource
		};
		case "environment": return {
			kind: "environment",
			name,
			applicationKey: form.applicationKey,
			...withSource
		};
		case "service_instance": return {
			kind: "service_instance",
			name,
			environmentKey: form.environmentKey,
			logicalServiceName: form.logicalServiceName.trim(),
			...withSource
		};
		case "cloud_resource": {
			const [provider, resourceType] = form.surfaceType.split("::");
			if (provider === void 0 || resourceType === void 0) return null;
			const accountId = form.accountId.trim();
			return {
				kind: "cloud_resource",
				name,
				provider,
				resourceType,
				...accountId === "" ? {} : { accountId },
				instanceKeys: [...form.instanceKeys],
				...withSource
			};
		}
	}
}
var ADD_KINDS;
function init_hand_edit_form() {
	return (init_hand_edit_form = __esmMin((() => {
		ADD_KINDS = [
			{
				kind: "application",
				label: "Application"
			},
			{
				kind: "service",
				label: "Service"
			},
			{
				kind: "environment",
				label: "Environment"
			},
			{
				kind: "service_instance",
				label: "Service instance"
			},
			{
				kind: "cloud_resource",
				label: "Cloud resource"
			}
		];
	})))();
}
// src/topology/node-edit.ts
/** The kinds the panel edits; every other kind on the graph stays read-only. */
function editableKind(node) {
	switch (node.kind) {
		case "application":
		case "service":
		case "environment":
		case "service_instance":
		case "repo": return node.kind;
		default: return;
	}
}
function targetOf(graph, node, edgeKind, targetKind) {
	const byId = new Map(graph.nodes.map((entry) => [entry.key, entry]));
	for (const edge of graph.edges) {
		if (edge.kind !== edgeKind || edge.source !== node.key) continue;
		const target = byId.get(edge.target);
		if (target?.kind === targetKind) return target;
	}
}
/** The form a node opens with. */
function formOf(graph, node, local) {
	const application = node.kind === "service" ? node.applicationKeys[0] : node.kind === "environment" ? node.applicationKey : void 0;
	return {
		name: local?.name ?? node.label,
		applicationKey: (local?.applicationKeys === void 0 ? application : local.applicationKeys[0]) ?? "",
		serviceKey: (local?.serviceKey === void 0 ? node.serviceKey : local.serviceKey) ?? "",
		runsOnKey: local?.runsOnKey !== void 0 ? local.runsOnKey ?? "" : node.kind === "service_instance" ? targetOf(graph, node, "runs_on", "execution_surface")?.entityKey ?? "" : "",
		repoKey: node.kind === "service" ? targetOf(graph, node, "implemented_in", "repo")?.entityKey ?? "" : ""
	};
}
/**
* A Service that belongs to several Applications has no one Application to
* choose from a list, and saving one would silently drop the others.
*/
function applicationIsEditable(node, local) {
	return node.kind === "environment" || node.kind === "service" && (local?.applicationKeys ?? node.applicationKeys).length <= 1;
}
function placementDifference(graph, node, local) {
	if (local === void 0 || node.factLabel?.kind !== "team_current") return void 0;
	const keys = (key) => key === null ? [] : [key];
	const hasTeamEdge = (kind) => graph.edges.some((edge) => edge.source === node.key && edge.kind === kind && edge.factLabel?.kind === "team_current");
	const downloaded = node.kind === "service" ? (node.applicationMemberships ?? []).filter((edge) => edge.factLabel.kind === "team_current").map((edge) => edge.applicationKey) : node.kind === "environment" && hasTeamEdge("placed_under") ? keys(node.applicationKey) : node.kind === "service_instance" && hasTeamEdge("instantiated_from") ? keys(node.serviceKey) : [];
	const saved = node.kind === "service_instance" && local.serviceKey !== void 0 ? keys(local.serviceKey) : local.applicationKeys;
	if (saved === void 0 || saved.length === downloaded.length && saved.every((key) => downloaded.includes(key))) return void 0;
	return {
		downloaded,
		saved
	};
}
/** Only a Service added by hand with no repository can be given one; every other repository is part of the Service's key. */
function canGiveRepository(node, form, handAdded) {
	return node.kind === "service" && form.repoKey === "" && handAdded.has(handAddedId("service", node.entityKey));
}
/** The committed Services a repository already implements, so a likely duplicate is visible before the repository is chosen. */
function servicesOfRepository(graph, repoKey) {
	const repo = graph.nodes.find((node) => node.kind === "repo" && node.entityKey === repoKey);
	if (repo === void 0) return [];
	const byId = new Map(graph.nodes.map((node) => [node.key, node]));
	return graph.edges.filter((edge) => edge.kind === "implemented_in" && edge.target === repo.key).flatMap((edge) => {
		const source = byId.get(edge.source);
		return source?.kind === "service" ? [source.label] : [];
	}).sort((left, right) => left.localeCompare(right));
}
/** The Services an Instance can be linked to: those in its Environment's Application first. */
function serviceChoices(graph, instance) {
	const application = graph.nodes.find((node) => node.kind === "environment" && node.entityKey === instance.environmentKey)?.applicationKey ?? null;
	const services = graph.nodes.filter((node) => node.kind === "service").sort((left, right) => left.label.localeCompare(right.label));
	const likely = application === null ? [] : services.filter((service) => service.applicationKeys.includes(application));
	return {
		likely,
		others: services.filter((service) => !likely.includes(service))
	};
}
/** An Instance with no Service is drawn unlinked and its panel offers the Services it could run. */
function isUnlinkedInstance(node) {
	return node.kind === "service_instance" && node.serviceKey === null;
}
/** Why the form cannot be saved yet, or null once it can. */
function editProblem(original, form) {
	if (form.name.trim() === "") return "Name it.";
	return changedFields(original, form).length === 0 ? "Nothing has changed." : null;
}
function changedFields(original, form) {
	return [
		"name",
		"applicationKey",
		"serviceKey",
		"runsOnKey",
		"repoKey"
	].filter((key) => key === "name" ? form.name.trim() !== original.name : form[key] !== original[key]);
}
/**
* The request for what changed: a field left as it was is left off, and a
* relationship emptied is sent as null so the daemon removes it.
*/
function buildEditRequest(kind, key, original, form, readAt) {
	if (editProblem(original, form) !== null) return null;
	const changed = new Set(changedFields(original, form));
	const nullable = (value) => value === "" ? null : value;
	const expectedRelationships = {
		...changed.has("applicationKey") ? { applicationKey: nullable(original.applicationKey) } : {},
		...changed.has("serviceKey") ? { serviceKey: nullable(original.serviceKey) } : {},
		...changed.has("runsOnKey") ? { runsOnKey: nullable(original.runsOnKey) } : {}
	};
	return {
		kind,
		key,
		readAt,
		...Object.keys(expectedRelationships).length > 0 ? { expectedRelationships } : {},
		...changed.has("name") ? { name: form.name.trim() } : {},
		...changed.has("applicationKey") ? { applicationKey: nullable(form.applicationKey) } : {},
		...changed.has("serviceKey") ? { serviceKey: nullable(form.serviceKey) } : {},
		...changed.has("runsOnKey") ? { runsOnKey: nullable(form.runsOnKey) } : {},
		...changed.has("repoKey") && form.repoKey !== "" ? { repoKey: form.repoKey } : {}
	};
}
/** The sentence under an Instance's read-only Environment; an Instance the Team graph holds says so. */
function environmentReadOnlyReason(shared) {
	const base = "Its Environment is part of what identifies this Service instance, so it cannot be changed here. Moving it is a delete and an add";
	return shared ? `${base}, and this Instance is shared with the Team, so removing it comes in a later release.` : `${base}.`;
}
/**
* What the Undo request names for an entry. An undo of an edit or of an add is itself undone through the
* same kind, which the daemon answers by reversing it in turn; a delete, and an undone delete, have no
* Undo on the panel because the node is not there to open it.
*/
function undoKindOf(entry) {
	switch (entry.act) {
		case "edit":
		case "undo_edit": return "edit";
		case "add":
		case "undo_add": return "add";
		case "delete": return "delete";
		default: return;
	}
}
function visibleChanges(changes, showAll) {
	return showAll ? changes : changes.slice(0, 3);
}
/** "just now", "5 min ago", "3 h ago", "2 d ago"; an older or unreadable time is left to the caller to print in full. */
function relativeTime(iso, now) {
	const then = new Date(iso).getTime();
	if (Number.isNaN(then)) return null;
	const seconds = Math.max(0, Math.round((now.getTime() - then) / 1e3));
	if (seconds < 60) return "just now";
	const minutes = Math.round(seconds / 60);
	if (minutes < 60) return `${String(minutes)} min ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${String(hours)} h ago`;
	const days = Math.round(hours / 24);
	return days <= 14 ? `${String(days)} d ago` : null;
}
/** The label a graph node has for an entity key, or the key itself where the node is not drawn. */
function labelOfEntity(graph, kind, entityKey) {
	return graph.nodes.find((node) => node.kind === kind && node.entityKey === entityKey)?.label ?? entityKey;
}
function init_node_edit() {
	return (init_node_edit = __esmMin((() => {
		init_topology_adapter();
	})))();
}
// src/topology/node-edit-panel.tsx
/** A value shown where a field is not editable, with the reason beneath it. */
function Locked(props) {
	return [(() => {
		var _el$ = _tmpl$$3();
		insert(_el$, () => props.value);
		createRenderEffect(() => setAttribute(_el$, "id", props.id));
		return _el$;
	})(), (() => {
		var _el$2 = _tmpl$2$2(), _el$3 = _el$2.firstChild;
		insert(_el$2, createComponent(LockIcon, {}), _el$3);
		insert(_el$3, () => props.reason);
		return _el$2;
	})()];
}
function None() {
	return _tmpl$3$2();
}
function PlacementComparison(props) {
	return (() => {
		var _el$5 = _tmpl$4$2(), _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$9 = _el$7.firstChild.nextSibling, _el$10 = _el$7.nextSibling.firstChild.nextSibling, _el$11 = _el$6.nextSibling;
		insert(_el$9, () => props.downloaded);
		insert(_el$10, () => props.saved);
		insert(_el$11, () => props.blocked ? "Publication blocked. Open Teams for the next step." : "Unpublished change");
		return _el$5;
	})();
}
/**
* The editable part of a committed node's detail panel: its facts as a
* summary that reads first and an Edit button that turns those same rows into
* fields in place. Save commits straight
* away; a refusal stays above the footer, where the fields still are.
* Selecting another node while editing discards what was typed.
*/
function NodeEditPanel(props) {
	let root;
	const original = createMemo(() => formOf(props.graph, props.node, props.nodeEdit.local));
	const placement = createMemo(() => placementDifference(props.graph, props.node, props.nodeEdit.local));
	const editing = () => props.editing;
	const setEditing = (next) => {
		props.onEditingChange(next);
	};
	const [form, setForm] = createSignal(original());
	const [problem, setProblem] = createSignal();
	const [stale, setStale] = createSignal(false);
	const [pending, setPending] = createSignal(false);
	const change = (patch) => {
		setForm((current) => ({
			...current,
			...patch
		}));
	};
	const kind = () => editableKind(props.node);
	const focusField = (id) => {
		queueMicrotask(() => {
			root?.querySelector(`#${id}`)?.focus();
		});
	};
	createEffect(on(editing, (open) => {
		if (!open) return;
		setForm(original());
		setProblem(void 0);
		setStale(false);
		focusField("edit-name");
	}, { defer: true }));
	const startEdit = (focusId = "edit-name") => {
		setEditing(true);
		focusField(focusId);
	};
	const stopEdit = () => {
		setEditing(false);
		setForm(original());
		setProblem(void 0);
		setStale(false);
		queueMicrotask(() => {
			document.getElementById("edit-node-button")?.focus();
		});
	};
	const nodeKey = createMemo(() => props.node.key);
	createEffect(on(nodeKey, () => {
		setEditing(false);
	}, { defer: true }));
	const formSource = createMemo(() => JSON.stringify([props.node.key, original()]));
	createEffect(on(formSource, () => {
		setForm(original());
		setProblem(void 0);
		setStale(false);
	}, { defer: true }));
	const save = async (event) => {
		event?.preventDefault();
		const target = kind();
		if (target === void 0 || pending()) return;
		const request = buildEditRequest(target, props.node.entityKey, original(), form(), props.nodeEdit.readAt);
		if (request === null) return;
		setPending(true);
		setProblem(void 0);
		setStale(false);
		const answer = await editTopologyNode(props.send, request);
		setPending(false);
		if (!answer.ok) {
			setProblem(answer.error.message);
			return;
		}
		const outcome = answer.value;
		if (outcome.outcome === "refused") {
			setProblem(outcome.message);
			setStale(outcome.code === "stale");
			return;
		}
		stopEdit();
		props.onSaved({
			kind: outcome.kind,
			key: outcome.newKey ?? outcome.key,
			rekeyed: outcome.newKey !== void 0,
			label: outcome.name ?? props.node.label,
			entryId: outcome.entryId,
			changes: outcome.changes
		});
	};
	const choices = () => props.node.kind === "service_instance" ? serviceChoices(props.graph, props.node) : void 0;
	const surfaces = () => props.graph.nodes.filter((node) => node.kind === "execution_surface").sort((left, right) => left.label.localeCompare(right.label));
	const applications = () => props.graph.nodes.filter((node) => node.kind === "application").sort((left, right) => left.label.localeCompare(right.label));
	const repositories = () => props.graph.nodes.filter((node) => node.kind === "repo").sort((left, right) => left.entityKey.localeCompare(right.entityKey));
	const sharedServices = () => servicesOfRepository(props.graph, form().repoKey).filter((name) => name !== props.node.label);
	const applicationText = () => {
		return (props.node.kind === "service" ? props.node.applicationKeys : props.node.applicationKey === null ? [] : [props.node.applicationKey]).map((key) => labelOfEntity(props.graph, "application", key)).join(", ");
	};
	const placementText = (keys, target) => keys.length === 0 ? target === "service" ? "Not linked" : "None" : keys.map((key) => labelOfEntity(props.graph, target, key)).join(", ");
	const environmentText = () => labelOfEntity(props.graph, "environment", props.node.environmentKey ?? "");
	const hasApplication = () => props.node.kind === "service" || props.node.kind === "environment";
	const canSave = () => editProblem(original(), form()) === null && !pending();
	const onKeyDown = (event) => {
		if (event.key === "Escape" && editing() && !pending()) {
			event.stopPropagation();
			stopEdit();
		}
	};
	return createComponent(Show, {
		get when() {
			return kind();
		},
		get children() {
			var _el$12 = _tmpl$17(), _el$14 = _el$12.firstChild.nextSibling, _el$15 = _el$14.firstChild, _el$18 = _el$15.firstChild.firstChild.nextSibling;
			_el$12.$$keydown = onKeyDown;
			var _ref$ = root;
			typeof _ref$ === "function" ? use(_ref$, _el$12) : root = _el$12;
			_el$14.addEventListener("submit", (event) => {
				save(event);
			});
			insert(_el$18, createComponent(Show, {
				get when() {
					return editing();
				},
				get fallback() {
					return (() => {
						var _el$47 = _tmpl$$3();
						insert(_el$47, () => props.node.label);
						return _el$47;
					})();
				},
				get children() {
					var _el$19 = _tmpl$5$2(), _el$20 = _el$19.firstChild;
					_el$20.$$input = (event) => {
						change({ name: event.currentTarget.value });
					};
					createRenderEffect(() => _el$20.value = form().name);
					return _el$19;
				}
			}));
			insert(_el$15, createComponent(Show, {
				get when() {
					return props.nodeEdit.alternateNames.length > 0;
				},
				get children() {
					var _el$21 = _tmpl$7(), _el$23 = _el$21.firstChild.nextSibling, _el$24 = _el$23.firstChild;
					insert(_el$24, createComponent(For, {
						get each() {
							return props.nodeEdit.alternateNames;
						},
						children: (name) => (() => {
							var _el$48 = _tmpl$18();
							insert(_el$48, name);
							return _el$48;
						})()
					}));
					insert(_el$23, createComponent(Show, {
						get when() {
							return editing();
						},
						get children() {
							return _tmpl$6();
						}
					}), null);
					return _el$21;
				}
			}), null);
			insert(_el$15, createComponent(Show, {
				get when() {
					return hasApplication();
				},
				get children() {
					var _el$26 = _tmpl$0(), _el$28 = _el$26.firstChild.nextSibling;
					insert(_el$28, createComponent(Show, {
						get when() {
							return memo(() => !!editing())() && applicationIsEditable(props.node, props.nodeEdit.local);
						},
						get fallback() {
							return createComponent(Show, {
								get when() {
									return editing();
								},
								get fallback() {
									return createComponent(Show, {
										get when() {
											return placement();
										},
										get fallback() {
											return createComponent(Show, {
												get when() {
													return applicationText() !== "";
												},
												get fallback() {
													return createComponent(None, {});
												},
												get children() {
													return applicationText();
												}
											});
										},
										children: (values) => createComponent(PlacementComparison, {
											get downloaded() {
												return placementText(values().downloaded, "application");
											},
											get saved() {
												return placementText(values().saved, "application");
											},
											get blocked() {
												return props.nodeEdit.placementPublicationBlocked === true;
											}
										})
									});
								},
								get children() {
									return createComponent(Locked, {
										id: "edit-application-readonly",
										get value() {
											return placementText(props.nodeEdit.local?.applicationKeys ?? props.node.applicationKeys, "application");
										},
										reason: "This Service belongs to more than one Application, which cannot be changed here."
									});
								}
							});
						},
						get children() {
							var _el$29 = _tmpl$9(), _el$30 = _el$29.firstChild;
							_el$30.addEventListener("change", (event) => {
								change({ applicationKey: event.currentTarget.value });
							});
							insert(_el$30, createComponent(Show, {
								get when() {
									return props.node.kind === "service" || original().applicationKey === "";
								},
								get children() {
									return _tmpl$8();
								}
							}), null);
							insert(_el$30, createComponent(For, {
								get each() {
									return applications();
								},
								children: (application) => (() => {
									var _el$49 = _tmpl$19();
									insert(_el$49, () => application.label);
									createRenderEffect(() => _el$49.value = application.entityKey);
									return _el$49;
								})()
							}), null);
							createRenderEffect(() => _el$30.value = form().applicationKey);
							return _el$29;
						}
					}));
					return _el$26;
				}
			}), null);
			insert(_el$15, createComponent(Show, {
				get when() {
					return props.node.kind === "service";
				},
				get children() {
					var _el$32 = _tmpl$12(), _el$34 = _el$32.firstChild.nextSibling;
					insert(_el$34, createComponent(Show, {
						get when() {
							return memo(() => !!editing())() && canGiveRepository(props.node, original(), props.handAdded);
						},
						get fallback() {
							return createComponent(Show, {
								get when() {
									return editing();
								},
								get fallback() {
									return createComponent(Show, {
										get when() {
											return original().repoKey !== "";
										},
										get fallback() {
											return createComponent(None, {});
										},
										get children() {
											var _el$50 = _tmpl$20();
											insert(_el$50, () => original().repoKey);
											return _el$50;
										}
									});
								},
								get children() {
									return createComponent(Locked, {
										id: "edit-repository-readonly",
										get value() {
											return memo(() => original().repoKey === "")() ? "None" : original().repoKey;
										},
										reason: "A Service is known by its repository, so it cannot be changed here."
									});
								}
							});
						},
						get children() {
							return [
								(() => {
									var _el$35 = _tmpl$1(), _el$36 = _el$35.firstChild;
									_el$36.firstChild;
									_el$36.addEventListener("change", (event) => {
										change({ repoKey: event.currentTarget.value });
									});
									insert(_el$36, createComponent(For, {
										get each() {
											return repositories();
										},
										children: (repo) => (() => {
											var _el$51 = _tmpl$19();
											insert(_el$51, () => repo.label);
											createRenderEffect(() => _el$51.value = repo.entityKey);
											return _el$51;
										})()
									}), null);
									createRenderEffect(() => _el$36.value = form().repoKey);
									return _el$35;
								})(),
								(() => {
									var _el$38 = _tmpl$10();
									insert(_el$38, () => repositories().length === 0 ? "No repository has been confirmed yet. Confirm a repository first, then give this Service one." : "Optional. Giving this Service a repository keys it as a scan of that repository would, so it can be shared with a Team.");
									return _el$38;
								})(),
								createComponent(Show, {
									get when() {
										return sharedServices().length > 0;
									},
									get children() {
										var _el$39 = _tmpl$11(), _el$42 = _el$39.firstChild.nextSibling;
										_el$42.nextSibling;
										insert(_el$39, () => sharedServices().join(", "), _el$42);
										return _el$39;
									}
								})
							];
						}
					}));
					return _el$32;
				}
			}), null);
			insert(_el$15, createComponent(Show, {
				get when() {
					return choices();
				},
				children: (offered) => [
					(() => {
						var _el$52 = _tmpl$25(), _el$54 = _el$52.firstChild.nextSibling;
						insert(_el$54, createComponent(Show, {
							get when() {
								return editing();
							},
							get fallback() {
								return createComponent(Show, {
									get when() {
										return placement();
									},
									get fallback() {
										return createComponent(Show, {
											get when() {
												return isUnlinkedInstance(props.node);
											},
											get fallback() {
												return (() => {
													var _el$72 = _tmpl$$3();
													insert(_el$72, () => labelOfEntity(props.graph, "service", props.node.serviceKey ?? ""));
													return _el$72;
												})();
											},
											get children() {
												return [_tmpl$29(), (() => {
													var _el$71 = _tmpl$30();
													_el$71.$$click = () => {
														startEdit("edit-service");
													};
													return _el$71;
												})()];
											}
										});
									},
									children: (values) => createComponent(PlacementComparison, {
										get downloaded() {
											return placementText(values().downloaded, "service");
										},
										get saved() {
											return placementText(values().saved, "service");
										},
										get blocked() {
											return props.nodeEdit.placementPublicationBlocked === true;
										}
									})
								});
							},
							get children() {
								return [(() => {
									var _el$55 = _tmpl$23(), _el$56 = _el$55.firstChild;
									_el$56.firstChild;
									_el$56.addEventListener("change", (event) => {
										change({ serviceKey: event.currentTarget.value });
									});
									insert(_el$56, createComponent(Show, {
										get when() {
											return offered().likely.length > 0;
										},
										get fallback() {
											return createComponent(For, {
												get each() {
													return offered().others;
												},
												children: (service) => (() => {
													var _el$73 = _tmpl$19();
													insert(_el$73, () => service.label);
													createRenderEffect(() => _el$73.value = service.entityKey);
													return _el$73;
												})()
											});
										},
										get children() {
											return [(() => {
												var _el$58 = _tmpl$21();
												insert(_el$58, createComponent(For, {
													get each() {
														return offered().likely;
													},
													children: (service) => (() => {
														var _el$74 = _tmpl$19();
														insert(_el$74, () => service.label);
														createRenderEffect(() => _el$74.value = service.entityKey);
														return _el$74;
													})()
												}));
												return _el$58;
											})(), createComponent(Show, {
												get when() {
													return offered().others.length > 0;
												},
												get children() {
													var _el$59 = _tmpl$22();
													insert(_el$59, createComponent(For, {
														get each() {
															return offered().others;
														},
														children: (service) => (() => {
															var _el$75 = _tmpl$19();
															insert(_el$75, () => service.label);
															createRenderEffect(() => _el$75.value = service.entityKey);
															return _el$75;
														})()
													}));
													return _el$59;
												}
											})];
										}
									}), null);
									createRenderEffect(() => _el$56.value = form().serviceKey);
									return _el$55;
								})(), createComponent(Show, {
									get when() {
										return original().serviceKey === "";
									},
									get children() {
										return _tmpl$24();
									}
								})];
							}
						}));
						return _el$52;
					})(),
					(() => {
						var _el$61 = _tmpl$27(), _el$63 = _el$61.firstChild.nextSibling;
						insert(_el$63, createComponent(Show, {
							get when() {
								return editing();
							},
							get fallback() {
								return createComponent(Show, {
									get when() {
										return original().runsOnKey !== "";
									},
									get fallback() {
										return createComponent(None, {});
									},
									get children() {
										return labelOfEntity(props.graph, "execution_surface", original().runsOnKey);
									}
								});
							},
							get children() {
								var _el$64 = _tmpl$26(), _el$65 = _el$64.firstChild;
								_el$65.firstChild;
								_el$65.addEventListener("change", (event) => {
									change({ runsOnKey: event.currentTarget.value });
								});
								insert(_el$65, createComponent(For, {
									get each() {
										return surfaces();
									},
									children: (surface) => (() => {
										var _el$76 = _tmpl$19();
										insert(_el$76, () => surface.label);
										createRenderEffect(() => _el$76.value = surface.entityKey);
										return _el$76;
									})()
								}), null);
								createRenderEffect(() => _el$65.value = form().runsOnKey);
								return _el$64;
							}
						}));
						return _el$61;
					})(),
					(() => {
						var _el$67 = _tmpl$28(), _el$69 = _el$67.firstChild.nextSibling;
						insert(_el$69, createComponent(Show, {
							get when() {
								return editing();
							},
							get fallback() {
								return environmentText();
							},
							get children() {
								return createComponent(Locked, {
									id: "edit-environment-readonly",
									get value() {
										return environmentText();
									},
									get reason() {
										return environmentReadOnlyReason(props.nodeEdit.shared);
									}
								});
							}
						}));
						return _el$67;
					})()
				]
			}), null);
			insert(_el$14, createComponent(Show, {
				get when() {
					return editing();
				},
				get children() {
					return [
						createComponent(Show, {
							get when() {
								return props.node.kind === "application";
							},
							get children() {
								return _tmpl$13();
							}
						}),
						(() => {
							var _el$44 = _tmpl$14();
							insert(_el$44, createComponent(Show, {
								get when() {
									return problem();
								},
								children: (message) => createComponent(Alert, {
									onDismiss: () => {
										setProblem(void 0);
										setStale(false);
									},
									dismissLabel: "Dismiss message",
									get children() {
										return [memo(() => message()), createComponent(Show, {
											get when() {
												return stale();
											},
											get children() {
												return [" ", (() => {
													var _el$77 = _tmpl$31();
													addEventListener(_el$77, "click", props.onReload, true);
													return _el$77;
												})()];
											}
										})];
									}
								})
							}));
							return _el$44;
						})(),
						(() => {
							var _el$45 = _tmpl$15();
							insert(_el$45, createComponent(Button, {
								type: "button",
								variant: "subtle",
								get disabled() {
									return pending();
								},
								onClick: stopEdit,
								children: "Cancel"
							}), null);
							insert(_el$45, createComponent(Button, {
								get disabled() {
									return !canSave();
								},
								children: "Save"
							}), null);
							return _el$45;
						})(),
						_tmpl$16()
					];
				}
			}), null);
			createRenderEffect(() => _el$14.classList.toggle("topology-edit--editing", !!editing()));
			return _el$12;
		}
	});
}
var _tmpl$$3, _tmpl$2$2, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, _tmpl$31;
function init_node_edit_panel() {
	return (init_node_edit_panel = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_icons();
		init_hand_edit_client();
		init_node_edit();
		_tmpl$$3 = /*#__PURE__*/ template(`<span>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<small class="topology-details-note topology-details-note--locked"><span>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<span class=topology-details-none>None`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<div class=topology-placement-comparison><dl><div><dt>Downloaded Team</dt><dd></dd></div><div><dt>Saved on this device</dt><dd></dd></div></dl><small class=topology-details-note>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<div class=field><input id=edit-name type=text autocomplete=off aria-labelledby=edit-name-label>`);
		_tmpl$6 = /*#__PURE__*/ template(`<small class=topology-details-note>A rescan reading one of these still matches this node.`);
		_tmpl$7 = /*#__PURE__*/ template(`<div><dt>Also known as</dt><dd><ul class=topology-chips aria-label="Also known as">`);
		_tmpl$8 = /*#__PURE__*/ template(`<option value>None`);
		_tmpl$9 = /*#__PURE__*/ template(`<div class=field><select id=edit-application aria-labelledby=edit-application-label>`);
		_tmpl$0 = /*#__PURE__*/ template(`<div><dt id=edit-application-label>Application</dt><dd>`);
		_tmpl$1 = /*#__PURE__*/ template(`<div class=field><select id=edit-repository aria-labelledby=edit-repository-label><option value>None`);
		_tmpl$10 = /*#__PURE__*/ template(`<small class=topology-details-note>`);
		_tmpl$11 = /*#__PURE__*/ template(`<small class=topology-details-note role=status>This repository already has <!>. Saving still gives this Service its own place beside them.`);
		_tmpl$12 = /*#__PURE__*/ template(`<div><dt id=edit-repository-label>Repository</dt><dd>`);
		_tmpl$13 = /*#__PURE__*/ template(`<p class=topology-details-note>An Application has no parent, so only its name can be edited.`);
		_tmpl$14 = /*#__PURE__*/ template(`<div class=topology-edit-feedback aria-live=polite>`);
		_tmpl$15 = /*#__PURE__*/ template(`<div class=topology-edit-actions>`);
		_tmpl$16 = /*#__PURE__*/ template(`<p class="topology-details-note topology-edit-helper">Saved at once as your change. Undo stays in History.`);
		_tmpl$17 = /*#__PURE__*/ template(`<section class=topology-details-block aria-label=Details><div class=topology-details-block-head><h4>Details</h4></div><form class=topology-edit><dl class="topology-details-facts topology-details-facts--editable"><div><dt id=edit-name-label>Name</dt><dd>`);
		_tmpl$18 = /*#__PURE__*/ template(`<li class=badge>`);
		_tmpl$19 = /*#__PURE__*/ template(`<option>`);
		_tmpl$20 = /*#__PURE__*/ template(`<span class=topology-details-key>`);
		_tmpl$21 = /*#__PURE__*/ template(`<optgroup label="Could run here">`);
		_tmpl$22 = /*#__PURE__*/ template(`<optgroup label="Other Services">`);
		_tmpl$23 = /*#__PURE__*/ template(`<div class=field><select id=edit-service aria-labelledby=edit-service-label><option value>Not linked`);
		_tmpl$24 = /*#__PURE__*/ template(`<small class=topology-details-note>Not linked yet. Choose the Service it runs.`);
		_tmpl$25 = /*#__PURE__*/ template(`<div><dt id=edit-service-label>Service</dt><dd>`);
		_tmpl$26 = /*#__PURE__*/ template(`<div class=field><select id=edit-runs-on aria-labelledby=edit-runs-on-label><option value>None`);
		_tmpl$27 = /*#__PURE__*/ template(`<div><dt id=edit-runs-on-label>Runs on</dt><dd>`);
		_tmpl$28 = /*#__PURE__*/ template(`<div><dt>Environment</dt><dd>`);
		_tmpl$29 = /*#__PURE__*/ template(`<span class=topology-unlinked-badge>Not linked`);
		_tmpl$30 = /*#__PURE__*/ template(`<button type=button class=topology-link-button>Choose the Service it runs`);
		_tmpl$31 = /*#__PURE__*/ template(`<button type=button class="button button--subtle topology-alert-action">Reload`);
		delegateEvents([
			"keydown",
			"input",
			"click"
		]);
	})))();
}
// src/topology/node-history.tsx
/**
* A committed node's changes, newest first: the latest few with "Show all"
* for the rest, an Undo on every entry that can be undone, and nothing at
* all when there are none. It sits beneath the node's other details, so it
* reads the same whether or not the node is being edited.
*/
function NodeHistory(props) {
	const [showAll, setShowAll] = createSignal(false);
	const [pending, setPending] = createSignal(false);
	const [note, setNote] = createSignal();
	const nodeKey = createMemo(() => props.nodeKey);
	createEffect(on(nodeKey, () => {
		setShowAll(false);
		setNote(void 0);
	}, { defer: true }));
	const undo = async (entry) => {
		const undoKind = undoKindOf(entry);
		if (undoKind === void 0 || pending()) return;
		setPending(true);
		const answer = await undoTakenOut(props.send, {
			kind: undoKind,
			entryId: entry.id
		});
		setPending(false);
		const said = undoNote(answer);
		setNote(said);
		if (said.tone === "done") props.onUndone();
	};
	return createComponent(Show, {
		get when() {
			return props.changes.length > 0;
		},
		get children() {
			var _el$ = _tmpl$2$1(), _el$2 = _el$.firstChild;
			_el$2.firstChild;
			var _el$5 = _el$2.nextSibling, _el$6 = _el$5.nextSibling;
			insert(_el$2, createComponent(Show, {
				get when() {
					return props.changes.length > 3;
				},
				get children() {
					var _el$4 = _tmpl$$2();
					_el$4.$$click = () => {
						setShowAll((current) => !current);
					};
					insert(_el$4, (() => {
						var _c$ = memo(() => !!showAll());
						return () => _c$() ? "Show fewer" : `Show all ${String(props.changes.length)}`;
					})());
					createRenderEffect(() => setAttribute(_el$4, "aria-expanded", showAll()));
					return _el$4;
				}
			}), null);
			insert(_el$5, createComponent(For, {
				get each() {
					return visibleChanges(props.changes, showAll());
				},
				children: (entry) => (() => {
					var _el$7 = _tmpl$4$1(), _el$9 = _el$7.firstChild.firstChild, _el$0 = _el$9.nextSibling;
					insert(_el$9, () => entry.description);
					insert(_el$0, () => relativeTime(entry.at, /* @__PURE__ */ new Date()) ?? whenLabel(entry.at));
					insert(_el$7, createComponent(Show, {
						get when() {
							return memo(() => !!entry.canUndo)() && undoKindOf(entry) !== void 0;
						},
						get children() {
							var _el$1 = _tmpl$3$1();
							_el$1.$$click = () => {
								undo(entry);
							};
							createRenderEffect(() => _el$1.disabled = pending());
							return _el$1;
						}
					}), null);
					createRenderEffect(() => setAttribute(_el$0, "title", whenLabel(entry.at)));
					return _el$7;
				})()
			}));
			insert(_el$6, createComponent(Show, {
				get when() {
					return note();
				},
				children: (said) => (() => {
					var _el$10 = _tmpl$5$1();
					insert(_el$10, () => said().text);
					createRenderEffect(() => className(_el$10, `topology-undo-note topology-undo-note--${said().tone}`));
					return _el$10;
				})()
			}));
			return _el$;
		}
	});
}
var _tmpl$$2, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1;
function init_node_history() {
	return (init_node_history = __esmMin((() => {
		init_web();
		init_solid();
		init_node_edit();
		init_removed_wording();
		init_taken_out_client();
		_tmpl$$2 = /*#__PURE__*/ template(`<button type=button class=topology-link-button>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<div class=topology-history aria-labelledby=topology-history-title><div class=topology-details-block-head><h4 id=topology-history-title>History</h4></div><ol class=topology-timeline></ol><div aria-live=polite>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle topology-history-undo">Undo`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<li><div class=topology-timeline-text><span></span><small>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p>`);
		delegateEvents(["click"]);
	})))();
}
// src/topology/importance.ts
/** Per-node in/out degree across an edge list. */
function countDegrees(edges) {
	const degrees = /* @__PURE__ */ new Map();
	const bump = (key, field) => {
		const entry = degrees.get(key) ?? {
			dependents: 0,
			dependencies: 0
		};
		entry[field] += 1;
		degrees.set(key, entry);
	};
	for (const edge of edges) {
		bump(edge.target, "dependents");
		bump(edge.source, "dependencies");
	}
	return degrees;
}
/** Score and size one entity. See the module comment for the formula. */
function importanceOf(kind, degree) {
	const dependents = degree?.dependents ?? 0;
	const dependencies = degree?.dependencies ?? 0;
	const score = Math.sqrt(DEPENDENT_WEIGHT * dependents + dependencies);
	return {
		dependents,
		dependencies,
		score: Math.round(score * 100) / 100,
		size: Math.round((KIND_BASE[kind] + GAIN * score) * 10) / 10
	};
}
var KIND_BASE, GAIN, DEPENDENT_WEIGHT;
function init_importance() {
	return (init_importance = __esmMin((() => {
		KIND_BASE = {
			application: 16,
			environment: 14,
			identity: 13,
			system_ref: 13,
			service: 13,
			service_instance: 11,
			repo: 12,
			deployed_resource: 9,
			execution_surface: 12,
			declared_resource: 10
		};
		GAIN = 3.2;
		DEPENDENT_WEIGHT = 2;
	})))();
}
// src/topology/graph-model.ts
var GRAPH_NODE_KINDS;
function init_graph_model() {
	return (init_graph_model = __esmMin((() => {
		GRAPH_NODE_KINDS = [
			"application",
			"environment",
			"service",
			"service_instance",
			"identity",
			"system_ref",
			"repo",
			"deployed_resource",
			"execution_surface",
			"declared_resource"
		];
	})))();
}
// src/topology/page-state.ts
/**
* Whether the estate holds confirmed topology. Approving a credential commits
* no topology node, so this is the unfiltered node count and nothing else.
*/
function hasConfirmedEstate(graph) {
	return graph.totals.nodeCount > 0;
}
function classifyTopologyPage(graph, review, confirmAvailable) {
	if (graph === void 0) return { kind: "loading" };
	if (!graph.ok) return {
		kind: "graph_failure",
		error: graph.error
	};
	if (hasConfirmedEstate(graph.value)) return { kind: "graph" };
	if (review === void 0) return { kind: "loading" };
	if (!review.ok) return {
		kind: "indeterminate",
		error: review.error
	};
	if (review.value.value.count > 0) return {
		kind: "reviewable",
		count: review.value.value.count,
		confirmAvailable
	};
	return { kind: "empty" };
}
/** One shell line: what the canvas is showing, and how large it is. */
function topologyViewSubtitle(showing, nodeCount, edgeCount) {
	return `${showing} · ${nodeCount.toLocaleString()} nodes · ${edgeCount.toLocaleString()} relationships`;
}
function init_page_state() {
	return (init_page_state = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/graph-layout.ts
function seededRandom(seed) {
	let state = seed;
	return () => {
		state = Math.imul(state, 1664525) + 1013904223 | 0;
		return (state >>> 0) % 1e6 / 1e6;
	};
}
/** Drop positions for nodes that are no longer in the visible slice. */
function forgetPositionsOutside(positions, visibleKeys) {
	for (const key of [...positions.keys()]) if (!visibleKeys.has(key)) positions.delete(key);
}
/** Preserve the current automatic layout across graph reconciliation. */
function rememberGraphPositions(graph, positions) {
	graph.forEachNode((key, attributes) => {
		positions.set(key, {
			x: attributes.x,
			y: attributes.y
		});
	});
}
/** Mean position of already-placed neighbors, when any exist. */
function seedPositionFromPlacedNeighbors(nodeKey, edges, placed) {
	const neighbors = [];
	for (const edge of edges) {
		if (edge.source === nodeKey) {
			const position = placed.get(edge.target);
			if (position !== void 0) neighbors.push(position);
		}
		if (edge.target === nodeKey) {
			const position = placed.get(edge.source);
			if (position !== void 0) neighbors.push(position);
		}
	}
	if (neighbors.length === 0) return;
	let x = 0;
	let y = 0;
	for (const neighbor of neighbors) {
		x += neighbor.x;
		y += neighbor.y;
	}
	return {
		x: x / neighbors.length,
		y: y / neighbors.length
	};
}
/**
* Lay out a graph whose membership changed while preserving remembered and
* manual positions. Returns whether any prior positions were carried over.
*/
function layoutGraphWithCarryOver(graph, remembered, manual, edges, ticks = 320) {
	const pinned = new Map(manual);
	let carried = false;
	graph.forEachNode((key) => {
		const position = remembered.get(key);
		if (position === void 0) return;
		graph.setNodeAttribute(key, "x", position.x);
		graph.setNodeAttribute(key, "y", position.y);
		pinned.set(key, position);
		carried = true;
	});
	if (pinned.size === 0) {
		applyForceLayout(graph);
		return false;
	}
	const newKeys = [];
	graph.forEachNode((key) => {
		if (!pinned.has(key)) newKeys.push(key);
	});
	const seeds = seedsForCarryOver(newKeys, pinned, edges);
	for (const [key, seed] of seeds) {
		graph.setNodeAttribute(key, "x", seed.x);
		graph.setNodeAttribute(key, "y", seed.y);
	}
	applyForceLayout(graph, pinned, seeds, ticks);
	return carried;
}
/** Where each new node starts before the force simulation moves it. */
function seedsForCarryOver(keys, pinned, edges) {
	let originX = 0;
	let originY = 0;
	for (const position of pinned.values()) {
		originX += position.x;
		originY += position.y;
	}
	const center = pinned.size === 0 ? void 0 : {
		x: originX / pinned.size,
		y: originY / pinned.size
	};
	const seeds = /* @__PURE__ */ new Map();
	for (const key of keys) {
		if (pinned.has(key)) continue;
		const seed = seedPositionFromPlacedNeighbors(key, edges, pinned) ?? center;
		if (seed !== void 0) seeds.set(key, seed);
	}
	return seeds;
}
/**
* Runs a deterministic force layout while preserving manually placed nodes.
*/
function applyForceLayout(graph, pinned = /* @__PURE__ */ new Map(), seeded = /* @__PURE__ */ new Map(), ticks = 320) {
	import_random.default.assign(graph, {
		rng: seededRandom(7),
		scale: 80
	});
	const nodes = graph.mapNodes((id, attributes) => {
		const fixed = pinned.get(id);
		if (fixed !== void 0) return {
			id,
			x: fixed.x,
			y: fixed.y,
			fx: fixed.x,
			fy: fixed.y
		};
		const seed = seeded.get(id);
		if (seed !== void 0) return {
			id,
			x: seed.x,
			y: seed.y
		};
		return {
			id,
			x: attributes.x,
			y: attributes.y
		};
	});
	const links = graph.mapEdges((_edge, _attributes, source, target) => ({
		source,
		target
	}));
	const simulation = simulation_default(nodes).force("link", link_default(links).id((node) => node.id).distance(145).strength(.75)).force("charge", manyBody_default().strength(-300).distanceMax(460)).force("collide", collide_default().radius(62)).force("x", x_default(0).strength(.06)).force("y", y_default(0).strength(.06)).stop();
	for (let tick = 0; tick < ticks; tick += 1) simulation.tick();
	for (const node of nodes) {
		graph.setNodeAttribute(node.id, "x", node.x);
		graph.setNodeAttribute(node.id, "y", node.y);
	}
}
function kindForNode(nodeKey, kindByKey) {
	const kind = kindByKey.get(nodeKey);
	if (kind === void 0) throw new TypeError(`Topology path references missing node "${nodeKey}".`);
	return kind;
}
/**
* A fence may be included in the highlighted path, but traversal does not
* continue through it.
*/
function isPathFence(nodeKey, activeKey, kindByKey) {
	if (nodeKey === activeKey) return false;
	if (kindForNode(activeKey, kindByKey) === "application") return false;
	const kind = kindForNode(nodeKey, kindByKey);
	return kind === "application" || kind === "environment" || kind === "service" || kind === "repo" || kind === "identity" || kind === "system_ref";
}
function collectConnectedPath(activeKey, nodes, edges) {
	const kindByKey = new Map(nodes.map((node) => [node.key, node.kind]));
	kindForNode(activeKey, kindByKey);
	const adjacency = /* @__PURE__ */ new Map();
	for (const edge of edges) {
		const sourceEdges = adjacency.get(edge.source) ?? [];
		sourceEdges.push({
			edgeKey: edge.key,
			otherKey: edge.target
		});
		adjacency.set(edge.source, sourceEdges);
		const targetEdges = adjacency.get(edge.target) ?? [];
		targetEdges.push({
			edgeKey: edge.key,
			otherKey: edge.source
		});
		adjacency.set(edge.target, targetEdges);
	}
	const pathNodes = /* @__PURE__ */ new Set([activeKey]);
	const pathEdges = /* @__PURE__ */ new Set();
	const pending = [activeKey];
	for (let index = 0; index < pending.length; index += 1) {
		const current = pending[index];
		if (current === void 0) continue;
		for (const adjacent of adjacency.get(current) ?? []) {
			pathEdges.add(adjacent.edgeKey);
			if (pathNodes.has(adjacent.otherKey)) continue;
			pathNodes.add(adjacent.otherKey);
			if (!isPathFence(adjacent.otherKey, activeKey, kindByKey)) pending.push(adjacent.otherKey);
		}
	}
	for (const edge of edges) if (pathNodes.has(edge.source) && pathNodes.has(edge.target)) pathEdges.add(edge.key);
	return {
		nodes: pathNodes,
		edges: pathEdges
	};
}
var import_random;
function init_graph_layout() {
	return (init_graph_layout = __esmMin((() => {
		init_collide(), init_link(), init_manyBody(), init_simulation(), init_x(), init_y();
		init_graphology();
		import_random = /* @__PURE__ */ __toESM(require_random(), 1);
	})))();
}
// src/topology/graph-rendering.ts
function setCanvasGraphPalette(palette) {
	canvasPalette = palette;
}
function activePalette() {
	if (canvasPalette === void 0) throw new TypeError("Topology canvas palette was not initialized before rendering.");
	return canvasPalette;
}
function optionalStringAttribute(data, attribute) {
	const value = data[attribute];
	if (value === void 0) return void 0;
	if (typeof value !== "string") throw new TypeError(`Topology renderer attribute "${attribute}" must be a string.`);
	return value;
}
function canvasNodeData(data) {
	const kind = data["kind"];
	if (typeof kind !== "string" || !GRAPH_NODE_KIND_SET.has(kind)) throw new TypeError("Topology renderer node has an invalid or missing kind.");
	return {
		kind,
		color: requiredRendererNodeColor(data["color"]),
		image: optionalStringAttribute(data, "image"),
		glyph: optionalStringAttribute(data, "glyph"),
		iconShellColor: optionalStringAttribute(data, "iconShellColor"),
		iconBorderColor: optionalStringAttribute(data, "iconBorderColor")
	};
}
function canvasEdgeCurvature(data) {
	const curvature = data["curvature"];
	if (curvature === void 0) return DEFAULT_EDGE_CURVATURE;
	if (typeof curvature !== "number" || !Number.isFinite(curvature)) throw new TypeError("Topology renderer edge curvature must be a finite number.");
	return curvature;
}
function fillRoundedRect(context, x, y, width, height, radius) {
	const corner = Math.min(radius, width / 2, height / 2);
	context.beginPath();
	context.moveTo(x + corner, y);
	context.lineTo(x + width - corner, y);
	context.quadraticCurveTo(x + width, y, x + width, y + corner);
	context.lineTo(x + width, y + height - corner);
	context.quadraticCurveTo(x + width, y + height, x + width - corner, y + height);
	context.lineTo(x + corner, y + height);
	context.quadraticCurveTo(x, y + height, x, y + height - corner);
	context.lineTo(x, y + corner);
	context.quadraticCurveTo(x, y, x + corner, y);
	context.closePath();
	context.fill();
}
function paintNodeCaption(context, text, x, y, size) {
	const palette = activePalette();
	const width = context.measureText(text).width;
	const boxWidth = Math.ceil(width + 10);
	const boxHeight = Math.ceil(size + 6);
	context.fillStyle = palette.captionHalo;
	fillRoundedRect(context, x - boxWidth / 2, y - 1, boxWidth, boxHeight, 4);
	context.fillStyle = palette.caption;
	context.fillText(text, x, y);
}
var canvasPalette, GRAPH_NODE_KIND_SET, drawNodeIdentity, drawNodeLabelBelow, drawNodeHoverBelow, drawMidpointEdgeLabel, NodeGlyphProgram, NodeIconProgram, EdgeCurvedArrowMidpointLabelProgram;
function init_graph_rendering() {
	return (init_graph_rendering = __esmMin((() => {
		init_sigma_edge_curve_esm();
		init_sigma_node_border_esm();
		init_sigma_node_image_esm();
		init_index_fad77a13_esm();
		init_graph_model();
		init_provider_icons();
		init_rendering_decisions();
		GRAPH_NODE_KIND_SET = new Set(GRAPH_NODE_KINDS);
		drawNodeIdentity = (context, data, settings) => {
			const palette = activePalette();
			const custom = canvasNodeData(data);
			if (custom.image !== void 0) {
				context.save();
				context.beginPath();
				context.arc(data.x, data.y, data.size * .82, 0, Math.PI * 2);
				context.strokeStyle = custom.iconShellColor ?? custom.color;
				context.lineWidth = Math.max(4, data.size * .36);
				context.stroke();
				context.beginPath();
				context.arc(data.x, data.y, data.size, 0, Math.PI * 2);
				context.strokeStyle = custom.iconBorderColor ?? palette.iconBorder;
				context.lineWidth = 1.5;
				context.stroke();
				context.restore();
			}
			const glyph = nodeIdentityGlyph(custom);
			if (glyph !== void 0) {
				context.fillStyle = palette.glyphColors[custom.kind];
				context.font = `600 ${String(Math.round(data.size * 1.15))}px ` + settings.labelFont;
				context.textAlign = "center";
				context.textBaseline = "middle";
				context.fillText(glyph, data.x, data.y);
			}
		};
		drawNodeLabelBelow = (context, data, settings) => {
			const label = data.label;
			if (label === null || label.length === 0) return;
			const size = settings.labelSize;
			context.font = `${settings.labelWeight} ${String(size)}px ` + settings.labelFont;
			context.textAlign = "center";
			context.textBaseline = "top";
			paintNodeCaption(context, label, data.x, data.y + data.size + 6, size);
		};
		drawNodeHoverBelow = (context, data, settings) => {
			const palette = activePalette();
			context.save();
			context.beginPath();
			context.arc(data.x, data.y, data.size + 4, 0, Math.PI * 2);
			context.strokeStyle = palette.hoverRing;
			context.lineWidth = 2;
			context.stroke();
			context.restore();
			drawNodeLabelBelow(context, data, settings);
		};
		drawMidpointEdgeLabel = (context, edgeData, sourceData, targetData, settings) => {
			const label = edgeData.label;
			if (label === null || label.length === 0) return;
			const placement = relationshipLabelPlacement({
				x: sourceData.x,
				y: sourceData.y,
				size: sourceData.size
			}, {
				x: targetData.x,
				y: targetData.y,
				size: targetData.size
			}, canvasEdgeCurvature(edgeData));
			if (placement === null) return;
			const palette = activePalette();
			const size = settings.edgeLabelSize;
			let displayLabel = label;
			context.save();
			context.font = `${settings.edgeLabelWeight} ${String(size)}px ` + settings.edgeLabelFont;
			let textWidth = context.measureText(displayLabel).width;
			if (textWidth > placement.availableWidth) {
				displayLabel = `${displayLabel}...`;
				textWidth = context.measureText(displayLabel).width;
				while (displayLabel.length > 4 && textWidth > placement.availableWidth) {
					displayLabel = `${displayLabel.slice(0, -4)}...`;
					textWidth = context.measureText(displayLabel).width;
				}
			}
			if (displayLabel.length <= 3 || textWidth > placement.availableWidth) {
				context.restore();
				return;
			}
			const boxWidth = Math.ceil(textWidth + 16);
			const boxHeight = Math.ceil(Math.max(size + 10, edgeData.size * 4 + 8));
			context.fillStyle = palette.captionHalo;
			fillRoundedRect(context, placement.x - boxWidth / 2, placement.y - boxHeight / 2, boxWidth, boxHeight, 4);
			context.fillStyle = palette.edgeLabel;
			context.textAlign = "center";
			context.textBaseline = "middle";
			context.fillText(displayLabel, placement.x, placement.y + .5);
			context.restore();
		};
		NodeGlyphProgram = createNodeCompoundProgram([NodeBorderProgram], drawNodeLabelBelow);
		NodeIconProgram = createNodeCompoundProgram([NodeBorderProgram, createNodeImageProgram({
			correctCentering: true,
			drawingMode: "background",
			keepWithinCircle: true,
			objectFit: "contain",
			padding: .18,
			size: {
				mode: "force",
				value: 128
			}
		})], drawNodeLabelBelow);
		EdgeCurvedArrowMidpointLabelProgram = createEdgeCompoundProgram([EdgeCurvedArrowProgram], drawMidpointEdgeLabel);
	})))();
}
// src/topology/kind-mark.tsx
/** The shared letter mark used wherever topology entity kinds are named. */
function TopologyKindMark(props) {
	return (() => {
		var _el$ = _tmpl$$1();
		insert(_el$, () => KIND_GLYPHS[props.kind]);
		createRenderEffect(() => className(_el$, `topology-kind-mark topology-kind-mark--${props.kind}`));
		return _el$;
	})();
}
var _tmpl$$1;
function init_kind_mark$1() {
	return (init_kind_mark$1 = __esmMin((() => {
		init_web();
		init_provider_icons();
		_tmpl$$1 = /*#__PURE__*/ template(`<span aria-hidden=true>`);
	})))();
}
// src/topology/key-refresh-modal.tsx
function KeyRefreshModal(props) {
	const listed = [...props.sources];
	let dialog;
	onMount(() => dialog?.showModal());
	onCleanup(() => {
		if (dialog?.open) dialog.close();
	});
	const added = (id) => props.addedBindingIds.includes(id);
	return (() => {
		var _el$ = _tmpl$2(), _el$2 = _el$.firstChild, _el$4 = _el$2.firstChild.nextSibling, _el$5 = _el$2.nextSibling, _el$7 = _el$5.firstChild.nextSibling, _el$8 = _el$7.firstChild, _el$0 = _el$8.nextSibling;
		_el$0.nextSibling;
		_el$.addEventListener("cancel", (event) => {
			event.preventDefault();
			props.onClose();
		});
		var _ref$ = dialog;
		typeof _ref$ === "function" ? use(_ref$, _el$) : dialog = _el$;
		addEventListener(_el$4, "click", props.onClose, true);
		insert(_el$7, () => props.addedBindingIds.length, _el$8);
		insert(_el$7, () => listed.length, _el$0);
		insert(_el$5, createComponent(For, {
			each: listed,
			children: (source) => (() => {
				var _el$11 = _tmpl$4(), _el$13 = _el$11.firstChild.firstChild, _el$14 = _el$13.nextSibling;
				insert(_el$13, () => source.label);
				insert(_el$14, (() => {
					var _c$ = memo(() => !!added(source.bindingId));
					return () => _c$() ? "Added and analyzed." : `Previously uploaded on ${new Date(source.observedAt ?? source.confirmedAt).toLocaleString()}`;
				})());
				insert(_el$11, createComponent(Show, {
					get when() {
						return !added(source.bindingId);
					},
					get fallback() {
						return _tmpl$5();
					},
					get children() {
						var _el$15 = _tmpl$3(), _el$17 = _el$15.firstChild.nextSibling;
						_el$17.addEventListener("change", (event) => {
							const file = event.currentTarget.files?.[0];
							if (file !== void 0) props.onChoose(source, file);
							event.currentTarget.value = "";
						});
						createRenderEffect((_p$) => {
							var _v$ = `Choose state file for ${source.label}`, _v$2 = props.pending;
							_v$ !== _p$.e && setAttribute(_el$17, "aria-label", _p$.e = _v$);
							_v$2 !== _p$.t && (_el$17.disabled = _p$.t = _v$2);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						return _el$15;
					}
				}), null);
				return _el$11;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.addedBindingIds.length > 0;
			},
			get children() {
				var _el$1 = _tmpl$(), _el$10 = _el$1.firstChild;
				addEventListener(_el$10, "click", props.onClose, true);
				return _el$1;
			}
		}), null);
		return _el$;
	})();
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5;
function init_key_refresh_modal$1() {
	return (init_key_refresh_modal$1 = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$ = /*#__PURE__*/ template(`<footer><button type=button class="button button--primary">Done`);
		_tmpl$2 = /*#__PURE__*/ template(`<dialog class=key-refresh-modal aria-labelledby=key-refresh-title><header><h3 id=key-refresh-title>Add your state files again</h3><button type=button class=topology-cost-icon-button aria-label=Close>×</button></header><div class=key-refresh-body><p>Resource identity rules updated - please add your state files again.</p><p class=key-refresh-count role=status> of <!> state files added`);
		_tmpl$3 = /*#__PURE__*/ template(`<label class="button button--subtle topology-cost-file-button">Choose file<input type=file accept=.tfstate,.json,application/json>`);
		_tmpl$4 = /*#__PURE__*/ template(`<div class=key-refresh-source><div><div class=key-refresh-name></div><div class=key-refresh-time>`);
		_tmpl$5 = /*#__PURE__*/ template(`<span class=key-refresh-added>Added`);
		delegateEvents(["click"]);
	})))();
}
export { landingAfterCommit as $, NodeEditPanel as A, init_hand_edit_client as B, GRAPH_NODE_KINDS as C, init_importance as D, importanceOf as E, emptyAddForm as F, holdsChoiceWords as G, init_missing_service_form_state as H, init_hand_edit_form as I, namedApplicationsHint as J, init_holds_wording as K, parentNeeded as L, ADD_KINDS as M, addFormProblem as N, NodeHistory as O, buildAddRequest as P, isReviewableStage as Q, addToTopology as R, topologyViewSubtitle as S, countDegrees as T, missingServiceFormFor as U, emptyMissingServiceForm as V, retainAvailableApplication as W, committedNoteFromState as X, addedToContextGraph as Y, init_landing as Z, init_graph_layout as _, EdgeCurvedArrowMidpointLabelProgram as a, init_inline_registration as at, classifyTopologyPage as b, drawMidpointEdgeLabel as c, NameSurfaceDialog as ct, drawNodeLabelBelow as d, init_latest_request as dt, nothingWaitingNote as et, init_graph_rendering as f, forgetPositionsOutside as g, collectConnectedPath as h, init_kind_mark$1 as i, RegistrationChip as it, init_node_edit_panel as j, init_node_history as k, drawNodeHoverBelow as l, init_name_surface_dialog as lt, applyForceLayout as m, init_key_refresh_modal$1 as n, reviewOpening as nt, NodeGlyphProgram as o, ForwardBar as ot, setCanvasGraphPalette as p, namedApplicationsHeading as q, TopologyKindMark as r, scheduleCommittedNoteRelease as rt, NodeIconProgram as s, init_forward_bar as st, KeyRefreshModal as t, openingUnitKey as tt, drawNodeIdentity as u, createLatestRequestController as ut, layoutGraphWithCarryOver as v, init_graph_model as w, init_page_state as x, rememberGraphPositions as y, deleteFromTopology as z };
