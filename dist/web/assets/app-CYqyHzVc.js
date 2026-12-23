import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { B as untrack, E as createRenderEffect, N as on, O as createSignal, P as onCleanup, S as createComponent, T as createMemo, a as delegateEvents, c as memo, f as template, g as Index, h as For, i as className, j as init_solid, k as createUniqueId, o as init_web, p as use, s as insert, u as setAttribute, v as Show, w as createEffect } from "./vendor-DMJt4-BD.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { C as TOPOLOGY_ENTRIES_COMMIT_PREVIEW_PATH, S as TOPOLOGY_ENTRIES_COMMIT_PATH } from "./app-DRtD4REF.js";
import { k as teamGraphNodeRefSchema } from "./app-73oIsIiR.js";
import { a as topologyCommitResponseSchema, i as topologyCommitPreviewResponseSchema } from "./app-BugsvegW.js";
import { Lt as init_icons, Mt as ChevronRightIcon, ot as init_instant_view, st as localInstant } from "./app-CT4l7Q1l.js";
import { $ as pickAccount, A as runsOnOffer, D as answerRunsOn, H as ValueRow, J as YES_NO_WORDS, K as init_question_shapes$1, M as init_runs_on_dialog, O as init_runs_on, R as FactRow, U as ValueTable, V as PickChoice, W as createFolds, X as init_question_shapes, Y as foldedLines, at as REPO_ANSWERS, et as pickField, it as ANSWER_WORDS, j as RunsOnDialog, k as runsOnLine, lt as init_repo_answers, nt as sourceAccount, ot as answerReadings, z as Folding } from "./app-CVEK5tGo.js";
import { _ as init_step_lines, d as init_topology_adapter, f as relationshipDisplayLabel, g as infrastructureStepLines, m as factActs, p as CORE_INFRASTRUCTURE_DEFINITION, v as instancesStepLines, y as pipelinesStepLines } from "./app-BhB0_Hnb.js";
import { K as init_landing, W as addedToContextGraph } from "./app-CsUdoKWG.js";
import { C as init_commit_preview, D as init_committed_signal, O as markTopologyCommitted, S as entryChanges, T as staysLocal, b as init_application_step, v as AddApplication, w as sharedChanges, x as declaredRoots, y as NameAndEnvironments } from "./app-CsxQaoQG.js";
import { c as trapDialogFocus, s as init_dialog_focus } from "./app-DPjDiKQI.js";
import { Bt as stepOf, D as confirmedKeys, E as confirmEntry, F as entryBlockers, G as holdsWork, I as entryFoldedInto, J as isConfirmed, Jt as unresolvedPlacements, K as init_entry_draft, Kt as toggleSetAside, L as entryOf, Lt as skipEntry, M as entriesFoldedInto, Mt as setAnswer, N as entriesRequest, Nt as setAsideLabel, O as createEntryDraft, Ot as runsOnValueId, P as entryAnswers, R as entryState, Rt as skipTarget, St as rowEffective, T as confirmActs, Tt as rowOf, U as goToStep, Vt as stepsOf, W as holdsValue, X as isSetAside, Yt as withEntriesNamed, _t as railEntries, d as adjacentStep, dt as pickChosen, f as afterAdd, g as applicationPickOf, i as STEP_TITLES, lt as openEntry, n as APPLICATION_PICK, q as instancesOf, qt as undoConfirm, r as ENTRY_KIND_WORDS, t as ADD_CONFIRMED_LABEL, u as addedSurfaceProblem, v as awaitsConfirmation, vt as reloadEntryDraft, x as choosePick, z as entryTitle, zt as stepBadge } from "./app-BwtTFRH3.js";
// src/topology/entry-review.tsx
function EntryReview(props) {
	const [draft, setDraft] = createSignal(createEntryDraft(props.projection));
	const [message, setMessage] = createSignal(void 0);
	const [adding, setAdding] = createSignal(false);
	const [pending, setPending] = createSignal(false);
	const [addPreview, setAddPreview] = createSignal(void 0);
	const [stepPreview, setStepPreview] = createSignal(void 0);
	const [added, setAdded] = createSignal(void 0);
	onCleanup(props.trackWork(() => pending() || holdsWork(draft())));
	const change = (next) => {
		setDraft(next);
		setMessage(void 0);
	};
	const current = () => {
		const key = draft().current;
		return key === null ? void 0 : entryOf(draft(), key);
	};
	const step = () => {
		const key = draft().current;
		return key === null ? void 0 : stepOf(draft(), key);
	};
	/**
	* Asks the daemon what a request writes. An answer is kept only while its
	* asking is still the one the preview shows: asking again, the same request
	* or another, or closing it, replaces or clears that, so an earlier answer
	* arriving late is dropped.
	*/
	let attempts = 0;
	async function preview(request, shown, set) {
		const key = JSON.stringify(request);
		attempts += 1;
		const attempt = attempts;
		set({
			kind: "loading",
			request: key,
			attempt
		});
		const still = () => shown()?.attempt === attempt;
		const answer = await props.send({
			method: "POST",
			path: TOPOLOGY_ENTRIES_COMMIT_PREVIEW_PATH,
			schema: topologyCommitPreviewResponseSchema,
			attempted: "preview what confirming writes",
			body: request
		});
		if (!still()) return;
		if (!answer.ok) {
			set({
				kind: "failed",
				request: key,
				attempt,
				message: `${answer.error.message} (while trying to ${answer.error.attempted})`
			});
			return;
		}
		const outcome = answer.value.value;
		if (outcome.outcome === "previewed") {
			set({
				kind: "ready",
				request: key,
				attempt,
				sent: request,
				preview: outcome.preview
			});
			return;
		}
		if (outcome.outcome === "stale") {
			await reloadStale(outcome.staleUnitKeys, still);
			return;
		}
		set({
			kind: "failed",
			request: key,
			attempt,
			message: outcome.message
		});
	}
	const stepRequest = createMemo(() => {
		const key = draft().current;
		return key === null || step() !== "confirm" || entryBlockers(draft(), key).length > 0 ? void 0 : entriesRequest(draft(), withEntriesNamed(draft(), [key]));
	});
	const previewedNow = () => {
		const request = stepRequest();
		const shown = stepPreview();
		return request !== void 0 && shown?.kind === "ready" && shown.request === JSON.stringify(request);
	};
	createEffect(() => {
		const request = stepRequest();
		if (request === void 0) {
			setStepPreview(void 0);
			return;
		}
		const key = JSON.stringify(request);
		if (stepPreview()?.request === key) return;
		preview(request, stepPreview, setStepPreview);
	});
	let entryPanel;
	createEffect(on(() => `${draft().current ?? ""}\u0000${step() ?? ""}`, () => {
		if (entryPanel === void 0) return;
		const top = entryPanel.getBoundingClientRect().top;
		if (top < 0 || top > window.innerHeight) entryPanel.scrollIntoView({ block: "start" });
	}, { defer: true }));
	/** Reads the projection again, keeping every entry's work but those the daemon named as changed. */
	async function reloadStale(staleKeys, still = () => true) {
		const reloaded = await props.reload();
		if (!still()) return;
		if (typeof reloaded === "string") {
			setMessage(reloaded);
			return;
		}
		setDraft(reloadEntryDraft(draft(), reloaded));
		setAdding(false);
		setMessage(`These changed while you were working, and were read again: ${staleKeys.join(", ")}. Your work on the rest is intact.`);
	}
	/**
	* Where an add lands: the review is read again, since what it wrote has left
	* and what it committed can make other rows reviewable. Where anything is
	* left on the rail as the add leaves it (`afterAdd`), an Application added
	* from the rail that the add did not carry included, the rail opens on the
	* first entry not yet confirmed, every other entry keeping its work; where
	* nothing is, the context graph.
	*/
	async function landAfterAdd(summary, offerPublish, added) {
		const reloaded = await props.reload();
		const note = addedToContextGraph(summary);
		if (typeof reloaded === "string") {
			setMessage(`${note} The review could not be read again: ${reloaded}`);
			return;
		}
		const next = afterAdd(draft(), reloaded, added);
		if (next.entries.length === 0) {
			props.onNothingLeft(summary, offerPublish);
			return;
		}
		setDraft(next);
		setMessage(void 0);
		setAdded({
			note,
			offerPublish
		});
	}
	let addOpener;
	const openAdd = (opener) => {
		addOpener = opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : void 0);
		setAdding(true);
		setMessage(void 0);
		preview(entriesRequest(draft(), confirmedKeys(draft())), addPreview, setAddPreview);
	};
	const closeAdd = () => {
		if (pending()) return;
		setAdding(false);
		setAddPreview(void 0);
		const opener = addOpener;
		queueMicrotask(() => {
			(opener?.isConnected === true && !opener.matches(":disabled") ? opener : document.querySelector(".rail-add"))?.focus();
		});
	};
	async function add() {
		const shown = addPreview();
		if (shown?.kind !== "ready") return;
		setPending(true);
		const answer = await props.send({
			method: "POST",
			path: TOPOLOGY_ENTRIES_COMMIT_PATH,
			schema: topologyCommitResponseSchema,
			attempted: "add what you confirmed to your topology",
			body: {
				...shown.sent,
				fingerprint: shown.preview.fingerprint
			}
		});
		setPending(false);
		if (!answer.ok) {
			setMessage(`${answer.error.message} (while trying to ${answer.error.attempted})`);
			return;
		}
		const outcome = answer.value.value;
		if (outcome.outcome === "committed") {
			setAdding(false);
			setAddPreview(void 0);
			markTopologyCommitted();
			const carried = [...shown.sent.entries.map((entry) => entry.entryKey), ...shown.sent.createdApplications.map((created) => created.applicationKey)];
			await landAfterAdd(outcome.summary, staysLocal(props.workspace, shown.preview.items).length > 0, carried);
			return;
		}
		if (outcome.outcome === "changed") {
			setAddPreview({
				...shown,
				preview: outcome.preview
			});
			setMessage("What adding writes changed since it was shown, and nothing was written. This is what it writes now.");
			return;
		}
		if (outcome.outcome === "stale") {
			await reloadStale(outcome.staleUnitKeys);
			return;
		}
		setMessage(outcome.message);
	}
	const openFromStep = (entryKey, opened) => {
		change(openEntry(draft(), entryKey, opened));
		queueMicrotask(() => {
			document.getElementById("entry-title")?.focus();
		});
	};
	const confirm = (opener) => {
		const before = draft();
		const after = confirmEntry(before);
		if (after === before) return;
		change(after);
		if (after.current !== before.current) queueMicrotask(() => {
			document.getElementById("entry-title")?.focus();
		});
		else if (before.current !== null && isConfirmed(after, before.current)) openAdd(opener);
	};
	return (() => {
		var _el$ = _tmpl$$1();
		insert(_el$, createComponent(EntryRail, {
			get draft() {
				return draft();
			},
			get workspace() {
				return props.workspace;
			},
			get stepPreview() {
				return stepPreview();
			},
			get addedNote() {
				return added()?.note;
			},
			get offerPublish() {
				return added()?.offerPublish === true;
			},
			get onPublish() {
				return props.onPublish;
			},
			onOpen: (entryKey, opened) => {
				change(openEntry(draft(), entryKey, opened));
			},
			onChange: change,
			onAdd: openAdd
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return current();
			},
			children: (entry) => (() => {
				var _el$2 = _tmpl$2$1(), _el$3 = _el$2.firstChild, _el$5 = _el$3.firstChild.firstChild, _el$6 = _el$5.nextSibling;
				use((element) => {
					entryPanel = element;
				}, _el$2);
				insert(_el$5, () => ENTRY_KIND_WORDS[entry().kind]);
				insert(_el$6, () => entryTitle(draft(), entry()));
				insert(_el$3, createComponent(Show, {
					get when() {
						return step();
					},
					children: (on) => {
						const steps = () => stepsOf(draft(), entry().entryKey);
						return (() => {
							var _el$7 = _tmpl$3$1(), _el$1 = _el$7.firstChild.nextSibling, _el$10 = _el$1.nextSibling.nextSibling;
							_el$10.nextSibling;
							insert(_el$7, () => String(steps().indexOf(on()) + 1), _el$1);
							insert(_el$7, () => String(steps().length), _el$10);
							insert(_el$7, () => STEP_TITLES[on()], null);
							return _el$7;
						})();
					}
				}), null);
				insert(_el$2, createComponent(StepView, {
					get draft() {
						return draft();
					},
					get entry() {
						return entry();
					},
					get step() {
						return step() ?? "confirm";
					},
					get workspace() {
						return props.workspace;
					},
					get stepPreview() {
						return stepPreview();
					},
					onChange: change,
					onOpen: openFromStep
				}), null);
				insert(_el$2, createComponent(Show, {
					get when() {
						return message();
					},
					children: (text) => (() => {
						var _el$11 = _tmpl$4$1();
						insert(_el$11, text);
						return _el$11;
					})()
				}), null);
				insert(_el$2, createComponent(ForwardBar, {
					get draft() {
						return draft();
					},
					get entry() {
						return entry();
					},
					get step() {
						return step() ?? "confirm";
					},
					get previewed() {
						return previewedNow();
					},
					onChange: change,
					onConfirm: confirm,
					onOpen: openFromStep,
					onAdd: openAdd
				}), null);
				return _el$2;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return adding();
			},
			get children() {
				return createComponent(AddDialog, {
					get draft() {
						return draft();
					},
					get previewed() {
						return addPreview();
					},
					get workspace() {
						return props.workspace;
					},
					get pending() {
						return pending();
					},
					get message() {
						return message();
					},
					onAdd: () => {
						add();
					},
					onClose: closeAdd
				});
			}
		}), null);
		return _el$;
	})();
}
function EntryRail(props) {
	const sections = () => [{
		title: "Applications",
		entries: railEntries(props.draft).filter((entry) => entry.kind === "application"),
		adds: true
	}, {
		title: "Repositories",
		entries: railEntries(props.draft).filter((entry) => entry.kind === "repository"),
		adds: false
	}].filter((section) => section.adds || section.entries.length > 0);
	const confirmed = () => railEntries(props.draft).filter((entry) => isConfirmed(props.draft, entry.entryKey)).length;
	const confirmChanges = () => {
		const shown = props.stepPreview;
		if (shown?.kind !== "ready" || props.draft.current === null) return void 0;
		const current = props.draft.current;
		const count = [current, ...entriesFoldedInto(props.draft, current)].flatMap((carried) => entryChanges(props.workspace, shown.preview.items, carried, declaredRoots(entryOf(props.draft, carried)))).length;
		return `${String(count)} ${count === 1 ? "change" : "changes"}`;
	};
	return (() => {
		var _el$12 = _tmpl$7(), _el$13 = _el$12.firstChild, _el$14 = _el$13.firstChild, _el$16 = _el$14.nextSibling;
		_el$16.nextSibling;
		var _el$17 = _el$13.nextSibling;
		insert(_el$13, () => String(confirmed()), _el$14);
		insert(_el$13, () => String(railEntries(props.draft).length), _el$16);
		insert(_el$12, createComponent(For, {
			get each() {
				return sections();
			},
			children: (section) => (() => {
				var _el$20 = _tmpl$8(), _el$21 = _el$20.firstChild;
				insert(_el$21, () => section.title);
				insert(_el$20, createComponent(For, {
					get each() {
						return section.entries;
					},
					children: (entry) => {
						const here = () => props.draft.current === entry.entryKey;
						const state = () => entryState(props.draft, entry.entryKey);
						return (() => {
							var _el$22 = _tmpl$0(), _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild, _el$26 = _el$24.firstChild.nextSibling, _el$27 = _el$24.nextSibling;
							_el$23.$$click = () => {
								props.onOpen(entry.entryKey);
							};
							insert(_el$26, () => entryTitle(props.draft, entry));
							insert(_el$27, () => state().detail);
							insert(_el$22, createComponent(Show, {
								get when() {
									return here();
								},
								get children() {
									var _el$28 = _tmpl$9();
									insert(_el$28, createComponent(For, {
										get each() {
											return stepsOf(props.draft, entry.entryKey);
										},
										children: (id) => {
											const badge = () => id === "confirm" ? confirmChanges() : stepBadge(props.draft, entry.entryKey, id);
											return (() => {
												var _el$29 = _tmpl$1(), _el$30 = _el$29.firstChild, _el$31 = _el$30.firstChild;
												_el$30.$$click = () => {
													props.onOpen(entry.entryKey, id);
												};
												insert(_el$31, () => STEP_TITLES[id]);
												insert(_el$30, createComponent(Show, {
													get when() {
														return badge();
													},
													children: (text) => (() => {
														var _el$32 = _tmpl$10();
														insert(_el$32, text);
														createRenderEffect(() => _el$32.classList.toggle("is-to-decide", !!/to check$/.test(text())));
														return _el$32;
													})()
												}), null);
												createRenderEffect(() => setAttribute(_el$30, "aria-current", stepOf(props.draft, entry.entryKey) === id ? "step" : void 0));
												return _el$29;
											})();
										}
									}));
									return _el$28;
								}
							}), null);
							createRenderEffect((_p$) => {
								var _v$ = state().state, _v$2 = here() ? "true" : void 0;
								_v$ !== _p$.e && setAttribute(_el$23, "data-state", _p$.e = _v$);
								_v$2 !== _p$.t && setAttribute(_el$23, "aria-current", _p$.t = _v$2);
								return _p$;
							}, {
								e: void 0,
								t: void 0
							});
							return _el$22;
						})();
					}
				}), null);
				insert(_el$20, createComponent(Show, {
					get when() {
						return section.adds;
					},
					get children() {
						return createComponent(AddApplication, {
							get draft() {
								return props.draft;
							},
							get onChange() {
								return props.onChange;
							}
						});
					}
				}), null);
				return _el$20;
			})()
		}), _el$17);
		insert(_el$17, createComponent(Show, {
			get when() {
				return confirmed() > 0;
			},
			get children() {
				return [(() => {
					var _el$18 = _tmpl$5$1();
					_el$18.$$click = (event) => {
						props.onAdd(event.currentTarget);
					};
					insert(_el$18, ADD_CONFIRMED_LABEL);
					return _el$18;
				})(), (() => {
					var _el$19 = _tmpl$6$1();
					insert(_el$19, () => props.workspace.kind === "team" ? "Writes what you confirmed to your own topology. Undo your own changes until you publish." : "Writes what you confirmed to your topology.");
					return _el$19;
				})()];
			}
		}), null);
		insert(_el$17, createComponent(Show, {
			get when() {
				return props.addedNote;
			},
			children: (note) => (() => {
				var _el$33 = _tmpl$12(), _el$34 = _el$33.firstChild;
				insert(_el$34, note, null);
				insert(_el$34, () => props.offerPublish ? " Not yet published." : "", null);
				insert(_el$33, createComponent(Show, {
					get when() {
						return props.offerPublish;
					},
					get children() {
						var _el$35 = _tmpl$11();
						_el$35.$$click = () => {
							props.onPublish();
						};
						return _el$35;
					}
				}), null);
				return _el$33;
			})()
		}), null);
		return _el$12;
	})();
}
function StepView(props) {
	const repository = () => props.entry.kind === "repository" ? props.entry : void 0;
	return [
		createComponent(Show, {
			get when() {
				return memo(() => props.step === "whatItHolds")() ? repository() : void 0;
			},
			children: (entry) => createComponent(WhatItHolds, {
				get draft() {
					return props.draft;
				},
				get entry() {
					return entry();
				},
				get onChange() {
					return props.onChange;
				},
				get onOpen() {
					return props.onOpen;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return memo(() => props.step === "pipelines")() ? repository() : void 0;
			},
			children: (entry) => createComponent(PipelinesStep, {
				get draft() {
					return props.draft;
				},
				get entry() {
					return entry();
				},
				get onChange() {
					return props.onChange;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return memo(() => props.step === "infrastructure")() ? repository() : void 0;
			},
			children: (entry) => createComponent(InfrastructureStep, {
				get draft() {
					return props.draft;
				},
				get entry() {
					return entry();
				},
				get onChange() {
					return props.onChange;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return memo(() => props.step === "instances")() ? repository() : void 0;
			},
			children: (entry) => createComponent(InstancesStep, {
				get draft() {
					return props.draft;
				},
				get entry() {
					return entry();
				},
				get onChange() {
					return props.onChange;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return memo(() => !!(props.step === "nameAndEnvironments" && props.entry.kind === "application"))() ? props.entry : void 0;
			},
			keyed: true,
			children: (entry) => createComponent(NameAndEnvironments, {
				get draft() {
					return props.draft;
				},
				entry,
				get onChange() {
					return props.onChange;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return props.step === "confirm";
			},
			get children() {
				return createComponent(ConfirmStep, {
					get draft() {
						return props.draft;
					},
					get entry() {
						return props.entry;
					},
					get workspace() {
						return props.workspace;
					},
					get previewed() {
						return props.stepPreview;
					},
					get onChange() {
						return props.onChange;
					},
					get onOpen() {
						return props.onOpen;
					}
				});
			}
		})
	];
}
/** What it holds: the Application the repository belongs to, above the holds grid. */
function WhatItHolds(props) {
	const key = () => props.entry.entryKey;
	const aside = () => isSetAside(props.draft, key());
	return [
		createComponent(Show, {
			get when() {
				return aside();
			},
			get children() {
				var _el$36 = _tmpl$13(), _el$38 = _el$36.firstChild.nextSibling;
				insert(_el$38, () => props.entry.repo.committed ? "As answered, this repository holds nothing, so adding it removes what it contributed, for you and, once you publish, the Team. Future rescans on this workstation will ignore it. Choose “Skip for now” if you’d rather configure it later." : "As answered, this repository holds nothing, so once you add it, future rescans on this workstation will ignore it. Choose “Skip for now” if you’d rather configure it later.");
				return _el$36;
			}
		}),
		createComponent(Show, {
			get when() {
				return memo(() => !!!aside())() ? applicationPickOf(props.draft, key()) : null;
			},
			children: (value) => {
				const chosen = () => pickChosen(props.draft, key(), APPLICATION_PICK);
				const field = () => pickField(value(), (applicationKey) => awaitsConfirmation(props.draft, applicationKey) ? "unconfirmed" : void 0);
				return (() => {
					var _el$39 = _tmpl$14(), _el$40 = _el$39.firstChild;
					insert(_el$39, createComponent(ValueTable, {
						get label() {
							return `The Application ${props.entry.name} is part of`;
						},
						get children() {
							return createComponent(ValueRow, {
								key: "pick",
								label: "This repository is part of the Application",
								get account() {
									return pickAccount(value(), chosen(), "None");
								},
								get children() {
									return createComponent(PickChoice, {
										label: "The Application this repository is part of",
										get tagged() {
											return field().tagged;
										},
										get others() {
											return field().others;
										},
										othersHeading: "Other Applications",
										get none() {
											return memo(() => field().none === null)() ? void 0 : {
												label: "None",
												tag: field().none?.tag
											};
										},
										get selected() {
											return chosen();
										},
										notListed: "Not listed? Add it under Applications in the list on the left.",
										onChange: (keys) => {
											props.onChange(choosePick(props.draft, key(), APPLICATION_PICK, keys));
										}
									});
								}
							});
						}
					}), _el$40);
					return _el$39;
				})();
			}
		}),
		createComponent(BlockerNotes, {
			get blockers() {
				return entryBlockers(props.draft, key()).filter((blocker) => blocker.field === "pick");
			},
			get draft() {
				return props.draft;
			}
		}),
		createComponent(AnswerGrid, {
			get draft() {
				return props.draft;
			},
			get entry() {
				return props.entry;
			},
			get onChange() {
				return props.onChange;
			}
		}),
		createComponent(BuiltFrom, {
			get draft() {
				return props.draft;
			},
			get entry() {
				return props.entry;
			},
			get onOpen() {
				return props.onOpen;
			}
		})
	];
}
/**
* Instances built from this repository and declared by another: a line per
* declaring repository saying how many are confirmed there, with the way to
* its Instances step where it is on the rail.
*/
function BuiltFrom(props) {
	const declaring = () => {
		const byRepo = /* @__PURE__ */ new Map();
		for (const built of props.entry.steps.whatItHolds.builtFrom) {
			const found = byRepo.get(built.declaredBy.repoKey);
			if (found === void 0) byRepo.set(built.declaredBy.repoKey, {
				name: built.declaredBy.name,
				count: 1
			});
			else found.count += 1;
		}
		return [...byRepo].map(([repoKey, { name, count }]) => ({
			repoKey,
			name,
			count
		}));
	};
	const opens = (repoKey) => props.draft.entries.some((entry) => entry.entryKey === repoKey) && stepsOf(props.draft, repoKey).includes("instances");
	return createComponent(For, {
		get each() {
			return declaring();
		},
		children: (line) => (() => {
			var _el$41 = _tmpl$16(), _el$42 = _el$41.firstChild, _el$43 = _el$42.firstChild, _el$47 = _el$43.nextSibling, _el$48 = _el$47.nextSibling.nextSibling, _el$49 = _el$48.nextSibling.nextSibling;
			_el$49.nextSibling;
			insert(_el$42, () => String(line.count), _el$43);
			insert(_el$42, () => line.count === 1 ? "Instance" : "Instances", _el$47);
			insert(_el$42, () => line.count === 1 ? "is" : "are", _el$48);
			insert(_el$42, () => line.name, _el$49);
			insert(_el$41, createComponent(Show, {
				get when() {
					return opens(line.repoKey);
				},
				get children() {
					var _el$50 = _tmpl$15(), _el$53 = _el$50.firstChild.nextSibling;
					_el$53.nextSibling;
					_el$50.$$click = () => {
						props.onOpen(line.repoKey, "instances");
					};
					insert(_el$50, () => line.name, _el$53);
					return _el$50;
				}
			}), null);
			return _el$41;
		})()
	});
}
/**
* A Repository's three answers, a row each (`ValueRow`) with Yes and No and
* what the sources say of it. An answer that stops the entry being confirmed
* says so under it.
*/
function AnswerGrid(props) {
	const answers = () => entryAnswers(props.draft, props.entry.entryKey);
	const awaited = () => new Set(entryBlockers(props.draft, props.entry.entryKey).map((blocker) => blocker.field));
	const choose = (answer, value) => {
		props.onChange(setAnswer(props.draft, props.entry.entryKey, answer, value));
	};
	return createComponent(ValueTable, {
		get label() {
			return `What ${props.entry.name} holds`;
		},
		get children() {
			return createComponent(For, {
				each: REPO_ANSWERS,
				children: (answer) => {
					const needed = () => awaited().has(`answer:${answer}`);
					const account = () => sourceAccount(answerReadings(props.entry.repo.answers[answer]), answers()[answer], YES_NO_WORDS);
					return createComponent(ValueRow, {
						key: `answer:${answer}`,
						get label() {
							return ANSWER_WORDS[answer];
						},
						get needed() {
							return needed();
						},
						get note() {
							return needed() ? "Needs an answer." : void 0;
						},
						get account() {
							return account();
						},
						get children() {
							var _el$54 = _tmpl$17(), _el$55 = _el$54.firstChild, _el$56 = _el$55.nextSibling;
							_el$55.$$click = () => {
								choose(answer, true);
							};
							_el$56.$$click = () => {
								choose(answer, false);
							};
							createRenderEffect((_p$) => {
								var _v$3 = `Confirm ${ANSWER_WORDS[answer].toLowerCase()} as`, _v$4 = answers()[answer] === true, _v$5 = answers()[answer] === false;
								_v$3 !== _p$.e && setAttribute(_el$54, "aria-label", _p$.e = _v$3);
								_v$4 !== _p$.t && setAttribute(_el$55, "aria-pressed", _p$.t = _v$4);
								_v$5 !== _p$.a && setAttribute(_el$56, "aria-pressed", _p$.a = _v$5);
								return _p$;
							}, {
								e: void 0,
								t: void 0,
								a: void 0
							});
							return _el$54;
						}
					});
				}
			});
		}
	});
}
/** What stops an entry, each said in full, with the way to the entry that resolves it where another does. */
function BlockerNotes(props) {
	return createComponent(For, {
		get each() {
			return props.blockers;
		},
		children: (blocker) => (() => {
			var _el$57 = _tmpl$18(), _el$58 = _el$57.firstChild;
			insert(_el$58, () => blocker.says);
			insert(_el$57, createComponent(Show, {
				get when() {
					return blocker.opens;
				},
				children: (opens) => (() => {
					var _el$59 = _tmpl$19();
					_el$59.firstChild;
					_el$59.$$click = () => {
						props.onOpen?.(opens());
					};
					insert(_el$59, () => entryTitle(props.draft, entryOf(props.draft, opens())), null);
					return _el$59;
				})()
			}), null);
			return _el$57;
		})()
	});
}
/** The connections confirming leaves as they are although it takes what their address was found through. */
function RestingConnections(props) {
	return createComponent(Show, {
		get when() {
			return props.resting.length > 0;
		},
		get children() {
			return [_tmpl$20(), (() => {
				var _el$62 = _tmpl$21();
				insert(_el$62, createComponent(For, {
					get each() {
						return props.resting;
					},
					children: (resting) => (() => {
						var _el$63 = _tmpl$22(), _el$64 = _el$63.firstChild, _el$67 = _el$64.nextSibling, _el$68 = _el$67.nextSibling.nextSibling;
						_el$68.nextSibling;
						insert(_el$63, () => resting.sourceName, _el$64);
						insert(_el$63, () => resting.targetName, _el$67);
						insert(_el$63, () => resting.address, _el$68);
						insert(_el$63, () => resting.restsOnName, null);
						return _el$63;
					})()
				}));
				return _el$62;
			})()];
		}
	});
}
function ChangeList(props) {
	return (() => {
		var _el$69 = _tmpl$23();
		insert(_el$69, createComponent(Show, {
			get when() {
				return props.changes.length > 0;
			},
			get fallback() {
				return _tmpl$24();
			},
			get children() {
				return createComponent(For, {
					get each() {
						return props.changes;
					},
					children: (change) => (() => {
						var _el$71 = _tmpl$26(), _el$72 = _el$71.firstChild;
						insert(_el$72, () => change.verb);
						insert(_el$71, createComponent(Show, {
							get when() {
								return change.each.length > 0;
							},
							get fallback() {
								return (() => {
									var _el$76 = _tmpl$27();
									insert(_el$76, () => change.text);
									return _el$76;
								})();
							},
							get children() {
								var _el$73 = _tmpl$25(), _el$74 = _el$73.firstChild, _el$75 = _el$74.nextSibling;
								insert(_el$74, () => change.text);
								insert(_el$75, createComponent(For, {
									get each() {
										return change.each;
									},
									children: (one) => typeof one === "string" ? (() => {
										var _el$77 = _tmpl$28();
										insert(_el$77, one);
										return _el$77;
									})() : (() => {
										var _el$78 = _tmpl$29(), _el$80 = _el$78.firstChild.firstChild, _el$81 = _el$80.nextSibling;
										insert(_el$80, () => one.text);
										insert(_el$81, createComponent(For, {
											get each() {
												return one.each;
											},
											children: (fact) => (() => {
												var _el$82 = _tmpl$28();
												insert(_el$82, fact);
												return _el$82;
											})()
										}));
										return _el$78;
									})()
								}));
								return _el$73;
							}
						}), null);
						createRenderEffect(() => className(_el$72, `changes-verb ${VERB_CLASS[change.verb]}`));
						return _el$71;
					})()
				});
			}
		}));
		return _el$69;
	})();
}
/** What confirming the entry records, as the add's preview lists it for this entry alone. */
function ConfirmStep(props) {
	const blockers = () => entryBlockers(props.draft, props.entry.entryKey);
	const unresolved = () => props.entry.kind === "repository" ? unresolvedPlacements(props.draft, props.entry.entryKey) : [];
	const naming = createRunsOnDialog();
	return [
		createComponent(For, {
			get each() {
				return unresolved();
			},
			children: (placement) => (() => {
				var _el$83 = _tmpl$30(), _el$84 = _el$83.firstChild, _el$85 = _el$84.firstChild, _el$86 = _el$84.nextSibling;
				insert(_el$84, () => placement.deployedName, _el$85);
				_el$86.$$click = (event) => {
					naming.open(placement.rowId, event.currentTarget);
				};
				return _el$83;
			})()
		}),
		createComponent(Show, {
			get when() {
				return naming.rowId();
			},
			children: (rowId) => createComponent(RunsOnDialogFor, {
				get draft() {
					return props.draft;
				},
				get entryKey() {
					return props.entry.entryKey;
				},
				get rowId() {
					return rowId();
				},
				get onChange() {
					return props.onChange;
				},
				get onClose() {
					return naming.close;
				}
			})
		}),
		createComponent(Show, {
			get when() {
				return blockers().length === 0;
			},
			get fallback() {
				return createComponent(BlockerNotes, {
					get blockers() {
						return blockers();
					},
					get draft() {
						return props.draft;
					},
					get onOpen() {
						return props.onOpen;
					}
				});
			},
			get children() {
				return createComponent(Show, {
					get when() {
						return props.previewed;
					},
					keyed: true,
					children: (view) => {
						if (view.kind === "loading") return _tmpl$31();
						if (view.kind === "failed") return (() => {
							var _el$88 = _tmpl$4$1();
							insert(_el$88, () => view.message);
							return _el$88;
						})();
						return [createComponent(ChangeList, { get changes() {
							return [props.entry.entryKey, ...entriesFoldedInto(props.draft, props.entry.entryKey)].flatMap((carried) => entryChanges(props.workspace, view.preview.items, carried, declaredRoots(entryOf(props.draft, carried))));
						} }), createComponent(RestingConnections, { get resting() {
							return view.preview.restingConnections ?? [];
						} })];
					}
				});
			}
		})
	];
}
/**
* The help beside "Core Infrastructure": a button showing the one shared
* definition while pointed at or focused, and hiding it again on Escape.
*/
function CoreInfrastructureHelp() {
	const id = createUniqueId();
	const [shown, setShown] = createSignal(false);
	return (() => {
		var _el$89 = _tmpl$32(), _el$90 = _el$89.firstChild, _el$91 = _el$90.nextSibling;
		_el$91.firstChild.nextSibling;
		_el$89.addEventListener("mouseleave", () => {
			setShown(false);
		});
		_el$89.addEventListener("mouseenter", () => {
			setShown(true);
		});
		_el$90.$$keydown = (event) => {
			if (event.key === "Escape") setShown(false);
		};
		_el$90.addEventListener("blur", () => {
			setShown(false);
		});
		_el$90.addEventListener("focus", () => {
			setShown(true);
		});
		setAttribute(_el$90, "aria-describedby", id);
		setAttribute(_el$91, "id", id);
		insert(_el$91, CORE_INFRASTRUCTURE_DEFINITION, null);
		createRenderEffect(() => _el$91.hidden = !shown());
		return _el$89;
	})();
}
/** What a box's header draws in place of a label: "Instances in", its kind in small capitals with help where it is Core Infrastructure, its name, its configuration, and the Pipeline a job is in. */
function BoxHeadLabel(props) {
	return (() => {
		var _el$94 = _tmpl$33(), _el$95 = _el$94.firstChild, _el$96 = _el$95.firstChild, _el$97 = _el$96.nextSibling;
		insert(_el$95, createComponent(Show, {
			get when() {
				return props.head.prefix;
			},
			children: (prefix) => (() => {
				var _el$98 = _tmpl$34();
				insert(_el$98, prefix);
				return _el$98;
			})()
		}), _el$96);
		insert(_el$96, () => props.head.kind);
		insert(_el$95, createComponent(Show, {
			get when() {
				return props.head.kind === "Core Infrastructure";
			},
			get children() {
				return createComponent(CoreInfrastructureHelp, {});
			}
		}), _el$97);
		insert(_el$97, () => props.head.name);
		insert(_el$95, createComponent(Show, {
			get when() {
				return props.head.appliedWith;
			},
			children: (appliedWith) => (() => {
				var _el$99 = _tmpl$35();
				_el$99.firstChild;
				insert(_el$99, appliedWith, null);
				return _el$99;
			})()
		}), null);
		insert(_el$94, createComponent(Show, {
			get when() {
				return props.head.pipelinePath;
			},
			children: (path) => (() => {
				var _el$101 = _tmpl$36(), _el$105 = _el$101.firstChild.nextSibling.nextSibling.nextSibling;
				insert(_el$105, path);
				return _el$101;
			})()
		}), null);
		return _el$94;
	})();
}
/** How a box is named to a screen reader and on its toggle: "Core Infrastructure terraform/clusters with prod.tfvars". */
function boxName(head) {
	return `${head.prefix === void 0 ? "" : `${head.prefix} `}${head.kind} ${head.name}${head.appliedWith === null || head.appliedWith === void 0 ? "" : ` with ${head.appliedWith}`}`;
}
/** An open-and-close state the page alone keeps, like a disclosure: nothing is decided by it. */
function createOpened(initial = () => /* @__PURE__ */ new Set()) {
	const [opened, setOpened] = createSignal(initial());
	return {
		has: (key) => opened().has(key),
		toggle: (key) => {
			const next = new Set(opened());
			if (!next.delete(key)) next.add(key);
			setOpened(next);
		}
	};
}
/**
* A step as boxes (`StepBox`): each with its header, then its bands, each
* with its heading where it has one, then its rows. A box's header carries
* Keep and Drop where the box is decided here, and says where it is decided
* otherwise. Any of the three opens and closes to what is under it; a box or
* row at Drop is drawn closed, with no toggle. A row listing rows drawn
* closed until opened, as a root's Declared resources, opens to them. An
* Instance's Runs on is a line under its name (`runsOn`).
*/
function StepBoxes(props) {
	const folds = createFolds(() => props.boxes.flatMap((box) => [...box.decides === null ? [] : [box.decides], ...box.bands.flatMap((band) => band.lines)]));
	const listed = createOpened();
	const shut = createOpened();
	const shown = (band) => foldedLines(band.lines, folds.closed()).flatMap(({ line, fold }) => {
		const under = band.opens.get(line.key);
		if (under === void 0 || line.kind === "heading") return [{
			line,
			opens: fold === void 0 ? void 0 : {
				open: fold.open,
				toggle: () => {
					folds.toggle(line.key);
				}
			}
		}];
		if (line.choice === "drop") return [{
			line,
			opens: void 0
		}];
		const open = listed.has(line.key);
		return [{
			line,
			opens: {
				open,
				toggle: () => {
					listed.toggle(line.key);
				}
			}
		}, ...open ? under.map((resource) => ({
			line: resource,
			opens: void 0
		})) : []];
	});
	return (() => {
		var _el$106 = _tmpl$37();
		insert(_el$106, createComponent(Index, {
			get each() {
				return props.boxes;
			},
			children: (box) => {
				const hasRows = () => box().bands.some((band) => band.title !== void 0 || band.lines.length > 0);
				const dropped = () => box().decides?.choice === "drop";
				const boxKey = () => box().decides?.key ?? `box:${box().key}`;
				const open = () => !dropped() && (box().decides === null ? !shut.has(boxKey()) : !folds.closed().has(boxKey()));
				const fold = () => !hasRows() || dropped() ? void 0 : { open: open() };
				const toggle = () => {
					if (box().decides === null) shut.toggle(boxKey());
					else folds.toggle(boxKey());
				};
				return (() => {
					var _el$107 = _tmpl$38();
					insert(_el$107, createComponent(Folding, {
						get label() {
							return boxName(box().head);
						},
						depth: 0,
						heads: true,
						get fold() {
							return fold();
						},
						onToggle: toggle,
						get children() {
							return createComponent(Show, {
								get when() {
									return box().decides;
								},
								get fallback() {
									return (() => {
										var _el$108 = _tmpl$39(), _el$109 = _el$108.firstChild, _el$110 = _el$109.firstChild, _el$111 = _el$109.nextSibling;
										insert(_el$110, createComponent(BoxHeadLabel, { get head() {
											return box().head;
										} }));
										insert(_el$111, () => box().decidedOn ?? "");
										return _el$108;
									})();
								},
								children: (line) => createComponent(FactRow, {
									get line() {
										return line();
									},
									get columns() {
										return props.columns;
									},
									get acts() {
										return props.acts;
									},
									head: true,
									get labelContent() {
										return createComponent(BoxHeadLabel, { get head() {
											return box().head;
										} });
									}
								})
							});
						}
					}), null);
					insert(_el$107, createComponent(Show, {
						get when() {
							return open();
						},
						get children() {
							return createComponent(Index, {
								get each() {
									return box().bands;
								},
								children: (band) => {
									const bandKey = () => `band:${band().key}`;
									const bandOpen = () => !shut.has(bandKey());
									return [createComponent(Show, {
										get when() {
											return band().title;
										},
										children: (title) => createComponent(Folding, {
											get label() {
												return title();
											},
											depth: 0,
											heads: true,
											get fold() {
												return memo(() => band().lines.length > 0)() ? { open: bandOpen() } : void 0;
											},
											onToggle: () => {
												shut.toggle(bandKey());
											},
											get children() {
												var _el$112 = _tmpl$40(), _el$113 = _el$112.firstChild, _el$116 = _el$113.firstChild.firstChild.nextSibling, _el$117 = _el$113.nextSibling;
												insert(_el$116, title);
												insert(_el$117, () => band().sub ?? "");
												return _el$112;
											}
										})
									}), createComponent(Show, {
										get when() {
											return band().title === void 0 || bandOpen();
										},
										get children() {
											return createComponent(Index, {
												get each() {
													return shown(band());
												},
												children: (item) => memo(() => memo(() => item().line.kind === "heading")() ? createComponent(FactHeadingRow, { get line() {
													return item().line;
												} }) : createComponent(StepRow, {
													get line() {
														return item().line;
													},
													get columns() {
														return props.columns;
													},
													get acts() {
														return props.acts;
													},
													get opens() {
														return item().opens;
													},
													get notes() {
														return band().notes.get(item().line.key) ?? [];
													},
													get runsOn() {
														return memo(() => !!(props.runsOn !== void 0 && band().runsOn.has(item().line.key)))() ? props.runsOn : void 0;
													}
												}))
											});
										}
									})];
								}
							});
						}
					}), null);
					createRenderEffect(() => setAttribute(_el$107, "aria-label", boxName(box().head)));
					return _el$107;
				})();
			}
		}));
		createRenderEffect(() => setAttribute(_el$106, "aria-label", props.label));
		return _el$106;
	})();
}
/** A line between rows with no act of its own, as "Deployed by" with no pipeline found, or a parked Instance. */
function FactHeadingRow(props) {
	return (() => {
		var _el$118 = _tmpl$41(), _el$119 = _el$118.firstChild, _el$120 = _el$119.firstChild;
		insert(_el$120, () => props.line.label, null);
		insert(_el$120, createComponent(Show, {
			get when() {
				return props.line.sub;
			},
			children: (sub) => (() => {
				var _el$121 = _tmpl$42();
				insert(_el$121, sub);
				return _el$121;
			})()
		}), null);
		createRenderEffect(() => setAttribute(_el$119, "data-depth", String(props.line.depth ?? 0)));
		return _el$118;
	})();
}
/** One fact row of a step, with the way to open what it lists, its Runs on line under its name, and what is said under it. */
function StepRow(props) {
	return (() => {
		var _el$122 = _tmpl$43();
		insert(_el$122, createComponent(Show, {
			get when() {
				return props.opens;
			},
			children: (opens) => (() => {
				var _el$123 = _tmpl$44();
				_el$123.$$click = () => {
					opens().toggle();
				};
				insert(_el$123, createComponent(ChevronRightIcon, {}));
				createRenderEffect((_p$) => {
					var _v$6 = String(props.line.depth), _v$7 = opens().open, _v$8 = `${opens().open ? "Hide" : "Show"} ${props.line.label}`;
					_v$6 !== _p$.e && setAttribute(_el$123, "data-depth", _p$.e = _v$6);
					_v$7 !== _p$.t && setAttribute(_el$123, "aria-expanded", _p$.t = _v$7);
					_v$8 !== _p$.a && setAttribute(_el$123, "aria-label", _p$.a = _v$8);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				return _el$123;
			})()
		}), null);
		insert(_el$122, createComponent(FactRow, {
			get line() {
				return props.line;
			},
			get columns() {
				return props.columns;
			},
			get acts() {
				return props.acts;
			},
			get under() {
				return createComponent(Show, {
					get when() {
						return memo(() => props.runsOn === void 0)() ? void 0 : props.line.key;
					},
					keyed: true,
					children: (rowId) => untrack(() => props.runsOn?.(rowId))
				});
			}
		}), null);
		insert(_el$122, createComponent(For, {
			get each() {
				return props.notes;
			},
			children: (note) => (() => {
				var _el$124 = _tmpl$45();
				insert(_el$124, note);
				createRenderEffect(() => setAttribute(_el$124, "data-depth", String(props.line.depth)));
				return _el$124;
			})()
		}), null);
		createRenderEffect(() => _el$122.classList.toggle("has-opens", !!(props.opens !== void 0)));
		return _el$122;
	})();
}
/** A Repository's Pipelines step: a box per job, headed by the job and the Pipeline it is in. */
function PipelinesStep(props) {
	return [_tmpl$46(), createComponent(StepBoxes, {
		get label() {
			return `${props.entry.name}'s Pipelines`;
		},
		get columns() {
			return props.entry.columns;
		},
		get boxes() {
			return pipelinesStepLines(props.draft, props.entry);
		},
		get acts() {
			return factActs(() => props.draft, () => props.entry.entryKey, props.onChange);
		}
	})];
}
/** A Repository's Infrastructure step: a box per root and the configuration it is applied with. */
function InfrastructureStep(props) {
	return [_tmpl$47(), createComponent(StepBoxes, {
		get label() {
			return `Infrastructure in ${props.entry.name}`;
		},
		get columns() {
			return props.entry.columns;
		},
		get boxes() {
			return infrastructureStepLines(props.draft, props.entry);
		},
		get acts() {
			return factActs(() => props.draft, () => props.entry.entryKey, props.onChange);
		}
	})];
}
/**
* A Repository's Instances step: a box per Application, with a band per
* Environment, and a box per Core Infrastructure installing Instances, each
* Instance's Runs on a line under its name opening its dialog.
*/
function InstancesStep(props) {
	let step;
	const dialog = createRunsOnDialog();
	const lineOf = (rowId) => [...step?.querySelectorAll("[data-runs-on]") ?? []].find((line) => line.getAttribute("data-runs-on") === rowId)?.querySelector(".choice-link") ?? null;
	return (() => {
		var _el$127 = _tmpl$48();
		_el$127.firstChild;
		var _ref$ = step;
		typeof _ref$ === "function" ? use(_ref$, _el$127) : step = _el$127;
		insert(_el$127, createComponent(StepBoxes, {
			get label() {
				return `Instances in ${props.entry.name}`;
			},
			get columns() {
				return props.entry.columns;
			},
			get boxes() {
				return instancesStepLines(props.draft, props.entry);
			},
			get acts() {
				return factActs(() => props.draft, () => props.entry.entryKey, props.onChange);
			},
			runsOn: (rowId) => createComponent(RunsOnLineView, {
				get draft() {
					return props.draft;
				},
				get entryKey() {
					return props.entry.entryKey;
				},
				rowId,
				onOpen: () => {
					dialog.open(rowId, () => lineOf(rowId));
				}
			})
		}), null);
		insert(_el$127, createComponent(Show, {
			get when() {
				return dialog.rowId();
			},
			children: (rowId) => createComponent(RunsOnDialogFor, {
				get draft() {
					return props.draft;
				},
				get entryKey() {
					return props.entry.entryKey;
				},
				get rowId() {
					return rowId();
				},
				get onChange() {
					return props.onChange;
				},
				get onClose() {
					return dialog.close;
				}
			})
		}), null);
		return _el$127;
	})();
}
/**
* Which Instance's Runs on dialog is open, and where focus goes when it
* closes: where `focusTo` says, while it is still there and usable, else the
* step's Next or Confirm.
*/
function createRunsOnDialog() {
	const [rowId, setRowId] = createSignal(void 0);
	let focusTo;
	return {
		rowId,
		open: (row, to) => {
			focusTo = typeof to === "function" ? to : () => to;
			setRowId(row);
		},
		close: () => {
			setRowId(void 0);
			const target = focusTo;
			setTimeout(() => {
				const found = target?.();
				(found?.isConnected === true && !found.matches(":disabled") ? found : document.querySelector(".forward .button--primary"))?.focus();
			}, 0);
		}
	};
}
/**
* Where an Instance runs, under its name: "Select where this Instance runs",
* with "Needed to confirm" where its placement is a row to decide, or "Runs
* on" the surface, its kind, where the answer came from, and "Change". Either
* opens the dialog. A dropped Instance has no Runs on to write, so nothing
* opens it.
*/
function RunsOnLineView(props) {
	const line = () => holdsValue(props.draft, props.entryKey, runsOnValueId(props.rowId)) ? runsOnLine(props.draft, props.entryKey, props.rowId) : {
		kind: "unanswered",
		needed: false,
		setAside: false
	};
	const dropped = () => rowEffective(props.draft, rowOf(props.draft, props.entryKey, props.rowId)) === "drop";
	return (() => {
		var _el$129 = _tmpl$49();
		insert(_el$129, createComponent(Show, {
			get when() {
				return memo(() => line().kind === "answered")() ? line() : void 0;
			},
			get fallback() {
				return createComponent(Show, {
					get when() {
						return memo(() => line().kind === "waits")() ? line() : void 0;
					},
					get fallback() {
						return [
							(() => {
								var _el$130 = _tmpl$50();
								_el$130.$$click = () => {
									props.onOpen();
								};
								createRenderEffect(() => _el$130.disabled = dropped());
								return _el$130;
							})(),
							createComponent(Show, {
								get when() {
									return memo(() => line().kind === "unanswered")() && line().needed;
								},
								get children() {
									return _tmpl$51();
								}
							}),
							createComponent(Show, {
								get when() {
									return memo(() => line().kind === "unanswered")() && line().setAside;
								},
								get children() {
									return _tmpl$52();
								}
							})
						];
					},
					children: (waits) => [(() => {
						var _el$133 = _tmpl$53(), _el$135 = _el$133.firstChild.nextSibling, _el$138 = _el$135.nextSibling.nextSibling;
						_el$138.nextSibling;
						insert(_el$135, () => waits().found);
						insert(_el$133, () => waits().environmentName, _el$138);
						return _el$133;
					})(), (() => {
						var _el$139 = _tmpl$54(), _el$141 = _el$139.firstChild.nextSibling;
						_el$141.$$click = () => {
							props.onOpen();
						};
						createRenderEffect((_p$) => {
							var _v$9 = dropped(), _v$0 = `Choose another place ${instanceName(props.draft, props.entryKey, props.rowId)} runs`;
							_v$9 !== _p$.e && (_el$141.disabled = _p$.e = _v$9);
							_v$0 !== _p$.t && setAttribute(_el$141, "aria-label", _p$.t = _v$0);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						return _el$139;
					})()]
				});
			},
			children: (answered) => [
				_tmpl$55(),
				(() => {
					var _el$143 = _tmpl$56();
					insert(_el$143, () => answered().name);
					return _el$143;
				})(),
				createComponent(Show, {
					get when() {
						return answered().surfaceKind;
					},
					children: (kind) => (() => {
						var _el$148 = _tmpl$59();
						insert(_el$148, kind);
						return _el$148;
					})()
				}),
				(() => {
					var _el$144 = _tmpl$57();
					insert(_el$144, () => answered().tag);
					return _el$144;
				})(),
				(() => {
					var _el$145 = _tmpl$58(), _el$147 = _el$145.firstChild.nextSibling;
					_el$147.$$click = () => {
						props.onOpen();
					};
					createRenderEffect((_p$) => {
						var _v$1 = dropped(), _v$10 = `Change where ${instanceName(props.draft, props.entryKey, props.rowId)} runs`;
						_v$1 !== _p$.e && (_el$147.disabled = _p$.e = _v$1);
						_v$10 !== _p$.t && setAttribute(_el$147, "aria-label", _p$.t = _v$10);
						return _p$;
					}, {
						e: void 0,
						t: void 0
					});
					return _el$145;
				})()
			]
		}));
		createRenderEffect(() => setAttribute(_el$129, "data-runs-on", props.rowId));
		return _el$129;
	})();
}
/** An Instance's deployed name, as its dialog and its Change link name it. */
function instanceName(draft, entryKey, rowId) {
	return instancesOf(draft, entryKey).find((placed) => placed.instance.rowId === rowId)?.instance.deployedName ?? rowId;
}
/** The Runs on dialog for one Instance, answered through the draft's writers. */
function RunsOnDialogFor(props) {
	const offer = runsOnOffer(props.draft, props.entryKey, props.rowId);
	return createComponent(RunsOnDialog, {
		get deployedName() {
			return instanceName(props.draft, props.entryKey, props.rowId);
		},
		get found() {
			return offer.found;
		},
		get topology() {
			return offer.topology;
		},
		get templated() {
			return offer.templated;
		},
		offersNew: true,
		newProblem: (name, type) => addedSurfaceProblem(props.draft, name, type),
		get offersNowhere() {
			return offer.offersNowhere;
		},
		get offersIgnore() {
			return offer.offersIgnore;
		},
		get picked() {
			return offer.picked;
		},
		onConfirm: (answer) => {
			props.onChange(answerRunsOn(props.draft, props.entryKey, props.rowId, answer));
			props.onClose();
		},
		get onCancel() {
			return props.onClose;
		}
	});
}
/**
* Back, then the set-aside toggle, Skip for now, and Next, or on the Confirm
* step what `confirmActs` says: Confirm, which waits while anything stops it
* (the step says what, in full, above), or on a confirmed entry Undo confirm
* and a way on.
*/
function ForwardBar(props) {
	const key = () => props.entry.entryKey;
	const back = () => adjacentStep(props.draft, -1);
	const next = () => adjacentStep(props.draft, 1);
	const blockers = () => entryBlockers(props.draft, key());
	const acts = () => confirmActs(props.draft, key());
	const secondary = () => props.step === "confirm" ? acts().secondary : skipTarget(props.draft) === void 0 ? void 0 : "Skip for now";
	let primary;
	const pressPrimary = (pressed) => {
		const shown = acts();
		if (shown.primary.kind === "confirm") props.onConfirm(pressed);
		else if (shown.primary.kind === "next") props.onOpen(shown.primary.entryKey);
		else props.onAdd(pressed);
	};
	const undo = () => {
		props.onChange(undoConfirm(props.draft));
		queueMicrotask(() => {
			(primary !== void 0 && !primary.disabled ? primary : document.getElementById("entry-title"))?.focus();
		});
	};
	const asideAct = () => props.entry.kind === "repository" && props.step !== "confirm" ? setAsideLabel(props.draft, props.entry) : void 0;
	return (() => {
		var _el$149 = _tmpl$64(), _el$150 = _el$149.firstChild, _el$151 = _el$150.nextSibling;
		_el$150.$$click = () => {
			const to = back();
			if (to !== void 0) props.onChange(goToStep(props.draft, to));
		};
		insert(_el$151, createComponent(Show, {
			get when() {
				return asideAct();
			},
			children: (label) => (() => {
				var _el$156 = _tmpl$65();
				_el$156.$$click = () => {
					props.onChange(toggleSetAside(props.draft, key()));
				};
				insert(_el$156, label);
				createRenderEffect((_p$) => {
					var _v$11 = !isSetAside(props.draft, key()), _v$12 = !!isSetAside(props.draft, key());
					_v$11 !== _p$.e && _el$156.classList.toggle("forward-aside", _p$.e = _v$11);
					_v$12 !== _p$.t && _el$156.classList.toggle("forward-keep", _p$.t = _v$12);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				return _el$156;
			})()
		}), null);
		insert(_el$151, createComponent(Show, {
			get when() {
				return memo(() => props.step === "confirm")() && acts().confirmed;
			},
			get children() {
				return _tmpl$60();
			}
		}), null);
		insert(_el$151, createComponent(Show, {
			get when() {
				return secondary() === "Undo confirm";
			},
			get children() {
				var _el$153 = _tmpl$61();
				_el$153.$$click = undo;
				return _el$153;
			}
		}), null);
		insert(_el$151, createComponent(Show, {
			get when() {
				return secondary() === "Skip for now";
			},
			get children() {
				var _el$154 = _tmpl$62();
				_el$154.$$click = () => {
					props.onChange(skipEntry(props.draft));
				};
				return _el$154;
			}
		}), null);
		insert(_el$151, createComponent(Show, {
			get when() {
				return props.step === "confirm";
			},
			get fallback() {
				return (() => {
					var _el$157 = _tmpl$66();
					_el$157.$$click = () => {
						const to = next();
						if (to !== void 0) props.onChange(goToStep(props.draft, to));
					};
					return _el$157;
				})();
			},
			get children() {
				var _el$155 = _tmpl$63();
				_el$155.$$click = (event) => {
					pressPrimary(event.currentTarget);
				};
				use((element) => {
					primary = element;
				}, _el$155);
				insert(_el$155, () => acts().primary.label);
				createRenderEffect(() => _el$155.disabled = acts().primary.kind === "confirm" && (blockers().length > 0 || !props.previewed));
				return _el$155;
			}
		}), null);
		createRenderEffect(() => _el$150.disabled = back() === void 0);
		return _el$149;
	})();
}
/** How many changes a section of the add holds, in words. */
function changeCount(count) {
	return count === 0 ? "nothing changes" : count === 1 ? "1 change" : `${String(count)} changes`;
}
/** One entry's part of the add, or what the entries write between them: closed to its heading and count until opened. */
function AddSection(props) {
	return (() => {
		var _el$158 = _tmpl$67(), _el$160 = _el$158.firstChild.firstChild, _el$161 = _el$160.nextSibling;
		insert(_el$160, () => props.children);
		insert(_el$161, () => changeCount(props.changes.length));
		insert(_el$158, createComponent(ChangeList, { get changes() {
			return props.changes;
		} }), null);
		return _el$158;
	})();
}
/**
* Everything confirmed, in one place, as the daemon's preview lists it for
* each entry, before anything is written. Keep reviewing closes it while the
* write has not left; once it has, nothing closes it.
*/
function AddDialog(props) {
	let panel;
	trapDialogFocus(() => panel, props.onClose);
	const keys = () => confirmedKeys(props.draft);
	const items = () => props.previewed?.kind === "ready" ? props.previewed.preview.items : [];
	return (() => {
		var _el$162 = _tmpl$68(), _el$163 = _el$162.firstChild, _el$165 = _el$163.firstChild.nextSibling, _el$168 = _el$165.firstChild.nextSibling;
		_el$168.nextSibling;
		var _el$169 = _el$165.nextSibling, _el$170 = _el$169.firstChild, _el$171 = _el$170.nextSibling;
		var _ref$2 = panel;
		typeof _ref$2 === "function" ? use(_ref$2, _el$163) : panel = _el$163;
		insert(_el$165, () => props.workspace.kind === "team" ? ", and nobody else sees it until you publish" : "", _el$168);
		insert(_el$163, createComponent(Show, {
			get when() {
				return props.previewed;
			},
			keyed: true,
			children: (view) => {
				if (view.kind === "loading") return _tmpl$69();
				if (view.kind === "failed") return (() => {
					var _el$173 = _tmpl$4$1();
					insert(_el$173, () => view.message);
					return _el$173;
				})();
				return [
					createComponent(For, {
						get each() {
							return keys().filter((key) => entryFoldedInto(props.draft, key) === null);
						},
						children: (key) => createComponent(AddSection, {
							get changes() {
								return [key, ...entriesFoldedInto(props.draft, key)].flatMap((carried) => entryChanges(props.workspace, items(), carried, declaredRoots(entryOf(props.draft, carried))));
							},
							get children() {
								return [
									memo(() => ENTRY_KIND_WORDS[entryOf(props.draft, key).kind]),
									" ",
									(() => {
										var _el$174 = _tmpl$70();
										insert(_el$174, () => entryTitle(props.draft, entryOf(props.draft, key)));
										return _el$174;
									})()
								];
							}
						})
					}),
					createComponent(Show, {
						get when() {
							return sharedChanges(props.workspace, items()).length > 0;
						},
						get children() {
							return createComponent(AddSection, {
								get changes() {
									return sharedChanges(props.workspace, items());
								},
								children: "Shared by several repositories"
							});
						}
					}),
					createComponent(RestingConnections, { get resting() {
						return view.preview.restingConnections ?? [];
					} })
				];
			}
		}), _el$169);
		insert(_el$163, createComponent(Show, {
			get when() {
				return props.message;
			},
			children: (text) => (() => {
				var _el$175 = _tmpl$4$1();
				insert(_el$175, text);
				return _el$175;
			})()
		}), _el$169);
		_el$170.$$click = () => {
			props.onClose();
		};
		_el$171.$$click = () => {
			props.onAdd();
		};
		insert(_el$171, () => props.pending ? "Adding." : "Add to your topology");
		createRenderEffect((_p$) => {
			var _v$13 = props.pending, _v$14 = props.pending || props.previewed?.kind !== "ready";
			_v$13 !== _p$.e && (_el$170.disabled = _p$.e = _v$13);
			_v$14 !== _p$.t && (_el$171.disabled = _p$.t = _v$14);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$162;
	})();
}
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, _tmpl$31, _tmpl$32, _tmpl$33, _tmpl$34, _tmpl$35, _tmpl$36, _tmpl$37, _tmpl$38, _tmpl$39, _tmpl$40, _tmpl$41, _tmpl$42, _tmpl$43, _tmpl$44, _tmpl$45, _tmpl$46, _tmpl$47, _tmpl$48, _tmpl$49, _tmpl$50, _tmpl$51, _tmpl$52, _tmpl$53, _tmpl$54, _tmpl$55, _tmpl$56, _tmpl$57, _tmpl$58, _tmpl$59, _tmpl$60, _tmpl$61, _tmpl$62, _tmpl$63, _tmpl$64, _tmpl$65, _tmpl$66, _tmpl$67, _tmpl$68, _tmpl$69, _tmpl$70, VERB_CLASS;
function init_entry_review$1() {
	return (init_entry_review$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_dialog_focus();
		init_committed_signal();
		init_commit_preview();
		init_landing();
		init_entry_draft();
		init_icons();
		init_question_shapes$1();
		init_application_step();
		init_question_shapes();
		init_repo_answers();
		init_step_lines();
		init_runs_on_dialog();
		init_runs_on();
		_tmpl$$1 = /*#__PURE__*/ template(`<div class=entries>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<main class=entry aria-labelledby=entry-title><header class=entry-head><div><span class=entry-kind></span><h2 id=entry-title class=entry-name tabindex=-1>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<span class=entry-step-line>Step <!> of <!>: `);
		_tmpl$4$1 = /*#__PURE__*/ template(`<p class=form-message role=alert>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<button type=button class="button button--primary rail-add">`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<p class=rail-foot-note>`);
		_tmpl$7 = /*#__PURE__*/ template(`<aside class=rail aria-label="What to confirm"><p class=rail-count> of <!> confirmed</p><div class=rail-foot>`);
		_tmpl$8 = /*#__PURE__*/ template(`<section class=rail-section><h2 class=rail-heading>`);
		_tmpl$9 = /*#__PURE__*/ template(`<ol class=rail-steps>`);
		_tmpl$0 = /*#__PURE__*/ template(`<div class=rail-entry><button type=button class=rail-entry-button><span class=rail-entry-name><span class=rail-dot aria-hidden=true></span><span class=is-mono></span></span><span class=rail-detail>`);
		_tmpl$1 = /*#__PURE__*/ template(`<li><button type=button class=rail-step><span>`);
		_tmpl$10 = /*#__PURE__*/ template(`<span class=rail-step-badge>`);
		_tmpl$11 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Publish to the Team`);
		_tmpl$12 = /*#__PURE__*/ template(`<div class=rail-added role=status><p>`);
		_tmpl$13 = /*#__PURE__*/ template(`<div class=entry-aside role=status><strong>Set aside</strong><p>`);
		_tmpl$14 = /*#__PURE__*/ template(`<div class=entry-pick><p class=entry-muted>The Application's name and its Environments are confirmed on the Application, not here.`);
		_tmpl$15 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Open <!>'s Instances`);
		_tmpl$16 = /*#__PURE__*/ template(`<div class=entry-built-from><p> <!> built from this repository <!> confirmed on <!>.`);
		_tmpl$17 = /*#__PURE__*/ template(`<span class=segmented role=group><button type=button>Yes</button><button type=button>No`);
		_tmpl$18 = /*#__PURE__*/ template(`<div class=entry-needs role=status><p>`);
		_tmpl$19 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Open `);
		_tmpl$20 = /*#__PURE__*/ template(`<p class=entry-muted>Not changed, though the address was found through something confirming removes or renames:`);
		_tmpl$21 = /*#__PURE__*/ template(`<ul class=changes-each>`);
		_tmpl$22 = /*#__PURE__*/ template(`<li> connects to <!> at <!>, which named `);
		_tmpl$23 = /*#__PURE__*/ template(`<ul class=changes>`);
		_tmpl$24 = /*#__PURE__*/ template(`<li><span class=changes-verb>Keep</span><span>Nothing changes. Confirming records that you checked it.`);
		_tmpl$25 = /*#__PURE__*/ template(`<details class=changes-group><summary></summary><ul class=changes-each>`);
		_tmpl$26 = /*#__PURE__*/ template(`<li><span>`);
		_tmpl$27 = /*#__PURE__*/ template(`<span>`);
		_tmpl$28 = /*#__PURE__*/ template(`<li>`);
		_tmpl$29 = /*#__PURE__*/ template(`<li><details class=changes-group><summary></summary><ul class=changes-each>`);
		_tmpl$30 = /*#__PURE__*/ template(`<div class=entry-needs role=status><p> still runs on a surface that needs a name. Confirming leaves its placement pending.</p><button type=button class="button button--subtle">Resolve now`);
		_tmpl$31 = /*#__PURE__*/ template(`<p class=entry-muted>Working out what confirming records.`);
		_tmpl$32 = /*#__PURE__*/ template(`<span class=ci-help><button type=button class=ci-help-button aria-label="What is Core Infrastructure?">?</button><span role=tooltip class=ci-help-tip><strong>Core Infrastructure</strong> `);
		_tmpl$33 = /*#__PURE__*/ template(`<span class=step-box-title><span class=step-box-name-line><span class=facts-group-kind></span><span class=facts-group-title>`);
		_tmpl$34 = /*#__PURE__*/ template(`<span class=step-box-prefix>`);
		_tmpl$35 = /*#__PURE__*/ template(`<span class=step-box-with>with `);
		_tmpl$36 = /*#__PURE__*/ template(`<span class=step-box-in>in <span class=facts-group-kind>Pipeline</span> <span class=is-mono>`);
		_tmpl$37 = /*#__PURE__*/ template(`<div class="step-boxes is-folding"role=table>`);
		_tmpl$38 = /*#__PURE__*/ template(`<div class=step-box role=rowgroup>`);
		_tmpl$39 = /*#__PURE__*/ template(`<div class="facts-row is-head"role=row><span class=facts-what role=rowheader data-depth=0><span class=facts-label></span></span><span class="facts-confirm step-box-decided"role=cell>`);
		_tmpl$40 = /*#__PURE__*/ template(`<div class="facts-row step-band-head"role=row><span class=facts-what role=rowheader data-depth=0><span class=facts-label><span class=facts-group-kind>Environment</span><span class=step-band-name></span></span></span><span class="facts-confirm step-box-decided"role=cell>`);
		_tmpl$41 = /*#__PURE__*/ template(`<div class="facts-row is-said"role=row><span class=facts-what role=rowheader><span class=facts-label></span></span><span class=facts-confirm role=cell>`);
		_tmpl$42 = /*#__PURE__*/ template(`<span class=facts-said>`);
		_tmpl$43 = /*#__PURE__*/ template(`<div class=step-row>`);
		_tmpl$44 = /*#__PURE__*/ template(`<button type=button class=step-row-open>`);
		_tmpl$45 = /*#__PURE__*/ template(`<p class=facts-note>`);
		_tmpl$46 = /*#__PURE__*/ template(`<p class=entry-intro>Read from this repository's Pipelines: one box per job, named with the Pipeline it is in. Keep what is still true; drop what is gone. Dropping a job drops everything under it. A Pipeline is kept while anything it triggers, is triggered by or deploys is kept, here or on another repository.`);
		_tmpl$47 = /*#__PURE__*/ template(`<p class=entry-intro>Read from this repository's infrastructure code, one box per root. Keep what still exists; drop what is gone.`);
		_tmpl$48 = /*#__PURE__*/ template(`<div class=entry-step-groups><p class=entry-intro>Read from this repository's manifests: one box per Application or Core Infrastructure, one band per Environment, then each Instance and where it runs. Keep what is still true; drop what is gone.`);
		_tmpl$49 = /*#__PURE__*/ template(`<span class=runs-on-line>`);
		_tmpl$50 = /*#__PURE__*/ template(`<button type=button class=choice-link>Select where this Instance runs`);
		_tmpl$51 = /*#__PURE__*/ template(`<span class=runs-on-needed>Needed to confirm`);
		_tmpl$52 = /*#__PURE__*/ template(`<span class=facts-tag>Placement set aside`);
		_tmpl$53 = /*#__PURE__*/ template(`<span>Waits on <code class=is-mono></code> being named for <!>, where an Instance of it runs there too`);
		_tmpl$54 = /*#__PURE__*/ template(`<span class=runs-on-change><span aria-hidden=true>·</span><button type=button class=choice-link>Choose another`);
		_tmpl$55 = /*#__PURE__*/ template(`<span>Runs on`);
		_tmpl$56 = /*#__PURE__*/ template(`<span class="is-mono runs-on-name">`);
		_tmpl$57 = /*#__PURE__*/ template(`<span class=facts-tag>`);
		_tmpl$58 = /*#__PURE__*/ template(`<span class=runs-on-change><span aria-hidden=true>·</span><button type=button class=choice-link>Change`);
		_tmpl$59 = /*#__PURE__*/ template(`<span class=runs-on-kind>`);
		_tmpl$60 = /*#__PURE__*/ template(`<span class=forward-status>Confirmed`);
		_tmpl$61 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Undo confirm`);
		_tmpl$62 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Skip for now`);
		_tmpl$63 = /*#__PURE__*/ template(`<button type=button class="button button--primary">`);
		_tmpl$64 = /*#__PURE__*/ template(`<div class=forward><button type=button class="button button--subtle">Back</button><div class=forward-acts>`);
		_tmpl$65 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">`);
		_tmpl$66 = /*#__PURE__*/ template(`<button type=button class="button button--primary">Next`);
		_tmpl$67 = /*#__PURE__*/ template(`<details class=add-entry><summary><span class=add-entry-title></span><span class=add-entry-count>`);
		_tmpl$68 = /*#__PURE__*/ template(`<div class=review-summary-backdrop><div class="review-summary add-dialog"role=dialog aria-modal=true aria-labelledby=add-title tabindex=-1><h2 id=add-title>Add confirmed items to your topology</h2><p class=entry-muted>Everything you confirmed, in one place. Nothing is written until you add it<!>.</p><footer class=add-dialog-foot><button type=button class="button button--subtle">Keep reviewing</button><button type=button class="button button--primary">`);
		_tmpl$69 = /*#__PURE__*/ template(`<p class=entry-muted>Working out what adding writes.`);
		_tmpl$70 = /*#__PURE__*/ template(`<span class=is-mono>`);
		VERB_CLASS = {
			Add: "is-add",
			Change: "is-change",
			Remove: "is-remove"
		};
		delegateEvents(["click", "keydown"]);
	})))();
}
// src/topology/fact-context.tsx
function factStatus(label) {
	switch (label.kind) {
		case "team_current": return label.installedRevision === null ? "Team current" : `Team current (revision ${label.installedRevision})`;
		case "local_unpublished": return "Local unpublished";
		case "not_yet_shared": return "Not yet shared";
		case "local_inferred": return "Local inferred";
	}
}
function identityName(ref) {
	switch (ref.class) {
		case "Application": return ref.key;
		case "Environment": return `${ref.key.applicationName}/${ref.key.name}`;
		case "Repository": return `${ref.key.host}/${ref.key.path}`;
		case "Service": return `${ref.key.repository.host}/${ref.key.repository.path}: ${ref.key.name}`;
		case "CoreInfrastructure": return `${ref.key.repository.host}/${ref.key.repository.path}: ${ref.key.root}${ref.key.appliedWith === null ? "" : ` (${ref.key.appliedWith})`}`;
		case "ServiceInstance": return `${identityName(ref.key.scope)}/${ref.key.name}`;
	}
}
function valueText(value) {
	if (value === null || value === void 0) return "Not set";
	if (typeof value === "string") return value;
	if (Array.isArray(value)) return value.map(valueText).join(", ");
	const identity = teamGraphNodeRefSchema.safeParse(value);
	if (identity.success) return identityName(identity.data);
	if (typeof value === "object" && "kind" in value && "source" in value && "target" in value && typeof value.kind === "string") {
		const source = teamGraphNodeRefSchema.safeParse(value.source);
		const target = teamGraphNodeRefSchema.safeParse(value.target);
		if (source.success && target.success) return `${identityName(source.data)}: ${relationshipDisplayLabel(value.kind.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`))} ${identityName(target.data)}`;
	}
	if (typeof value === "object" && "software" in value && "hasIaC" in value && typeof value.software === "string" && typeof value.hasIaC === "boolean") return `${value.software}, ${value.hasIaC ? "includes infrastructure code" : "no infrastructure code"}`;
	return JSON.stringify(value);
}
function evidenceText(item) {
	switch (item.kind) {
		case "repo_file": return `${item.repoKey}: ${item.path}:${String(item.line)} (${item.commitSha})`;
		case "api_response": return `${item.systemKey}, read ${localInstant(item.capturedAt)}${item.locator === void 0 ? "" : `, ${item.locator}`}`;
		case "operator_note":
		case "derived_note": return item.text;
	}
}
/** Kept beside the selected fact so Team content and local work read separately. */
function TopologyFactContext(props) {
	return createComponent(Show, {
		get when() {
			return props.label;
		},
		children: (label) => (() => {
			var _el$ = _tmpl$2(), _el$2 = _el$.firstChild;
			insert(_el$2, () => factStatus(label()));
			insert(_el$, createComponent(Show, {
				get when() {
					return label().localAlternatives.length > 0;
				},
				get children() {
					var _el$3 = _tmpl$();
					_el$3.firstChild;
					insert(_el$3, createComponent(For, {
						get each() {
							return label().localAlternatives;
						},
						children: (alternative) => (() => {
							var _el$5 = _tmpl$4(), _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling;
							_el$7.firstChild;
							insert(_el$6, createComponent(For, {
								get each() {
									return alternative.values;
								},
								children: (value) => (() => {
									var _el$0 = _tmpl$5(), _el$1 = _el$0.firstChild, _el$10 = _el$1.nextSibling;
									insert(_el$1, () => FIELD_LABELS[value.field] ?? value.field);
									insert(_el$10, () => valueText(value.value));
									return _el$0;
								})()
							}));
							insert(_el$7, () => alternative.provenance, null);
							insert(_el$5, createComponent(Show, {
								get when() {
									return alternative.evidence.length > 0;
								},
								get children() {
									var _el$9 = _tmpl$3();
									insert(_el$9, createComponent(For, {
										get each() {
											return alternative.evidence;
										},
										children: (item) => (() => {
											var _el$11 = _tmpl$6();
											insert(_el$11, () => evidenceText(item));
											return _el$11;
										})()
									}));
									return _el$9;
								}
							}), null);
							return _el$5;
						})()
					}), null);
					return _el$3;
				}
			}), null);
			return _el$;
		})()
	});
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, FIELD_LABELS;
function init_fact_context() {
	return (init_fact_context = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_instant_view();
		init_topology_adapter();
		_tmpl$ = /*#__PURE__*/ template(`<details><summary>Local unpublished alternatives`);
		_tmpl$2 = /*#__PURE__*/ template(`<div class=topology-fact-context><p>`);
		_tmpl$3 = /*#__PURE__*/ template(`<ul aria-label="Local evidence">`);
		_tmpl$4 = /*#__PURE__*/ template(`<div class=topology-fact-alternative><dl class=topology-details-facts></dl><p>Provenance: `);
		_tmpl$5 = /*#__PURE__*/ template(`<div><dt></dt><dd>`);
		_tmpl$6 = /*#__PURE__*/ template(`<li>`);
		FIELD_LABELS = {
			name: "Name",
			environmentTier: "Environment tier",
			contains: "Repository contents",
			aliases: "Alternate names",
			edge: "Recorded relationship"
		};
	})))();
}
export { init_entry_review$1 as i, init_fact_context as n, EntryReview as r, TopologyFactContext as t };
