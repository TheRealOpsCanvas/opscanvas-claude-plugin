import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { B as untrack, C as createContext, E as createRenderEffect, F as onMount, M as mergeProps, N as on, O as createSignal, P as onCleanup, S as createComponent, T as createMemo, V as useContext, a as delegateEvents, c as memo, f as template, h as For, i as className, j as init_solid, k as createUniqueId, o as init_web, p as use, r as addEventListener, s as insert, u as setAttribute, v as Show, w as createEffect } from "./vendor-DMJt4-BD.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { Ot as topologyAnalyzeResourcePath, rt as analyzeResourceSummaryResponseSchema } from "./app-DRtD4REF.js";
import { G as executionSurfaceLabel, K as handAddableSurfaceTypes, a as askedExpressions, c as surfaceNamePreview, i as topologyNameCollisionGuidance, l as templatedSurfaceNames, s as resolveSurfaceNames } from "./app-73oIsIiR.js";
import { a as accountName, c as runtimeAuthorityAccount, i as RUNTIME_AUTHORITY_KINDS, o as authorityKindName } from "./app-aT91OYUh.js";
import { Et as init_components, G as init_gitlab, H as init_kubernetes, It as TrashIcon, J as aws_default, K as github_default, Lt as init_icons, Mt as ChevronRightIcon, Nt as LockIcon, U as kubernetes_default, W as gitlab_default, Y as init_aws, _t as Alert, q as init_github, vt as Button, yt as Card } from "./app-CT4l7Q1l.js";
import { h as TOPOLOGY_REMOVED_ROUTE, y as init_navigation_destinations } from "./app-DE5fmGR4.js";
import { i as init_cost_amount, r as formatAttributedCostAmount } from "./app-CVcE-L4i.js";
import { c as init_workspace_context, l as useWorkspace } from "./app-BTW4YxZ7.js";
import { C as readTakenOut, S as init_taken_out_client, a as subjectCostDateRange, d as init_topology_adapter, i as subjectCostCoverageMessage, u as handAddedId, w as undoTakenOut } from "./app-BhB0_Hnb.js";
import { B as listedNames, C as importanceOf, F as editTopologyNode, I as init_hand_edit_client, S as countDegrees, V as createLatestRequestController, w as init_importance } from "./app-CsUdoKWG.js";
import { D as init_committed_signal, O as markTopologyCommitted, f as cloudResourceIconUrl, p as init_cloud_resource_icons } from "./app-CsxQaoQG.js";
import { c as trapDialogFocus, o as focusReturn, s as init_dialog_focus } from "./app-DPjDiKQI.js";
import { $ as linkedPlacement, Dt as runsOnPickChoices, Jt as unresolvedPlacements, K as init_entry_draft, Ot as runsOnValueId, Pt as setPlacementAside, St as rowEffective, Tt as rowOf, Ut as surfaceValues, Wt as templatedSurfacesFor, dt as pickChosen, ft as pickValueOf, mt as placementNaming, ot as nameSurface, q as instancesOf, s as addSurface, x as choosePick } from "./app-BwtTFRH3.js";
// src/topology/placements-not-moved.ts
/**
* What a commit or hand edit says of automatic placements it left where they
* were, one sentence each, or nothing when there are none.
*/
function placementsNotMovedText(notMoved) {
	return (notMoved ?? []).map((placement) => `Environment ${placement.environmentName} stays where it is instead of moving under ${placement.applicationName}, because ${placement.applicationName} already has an Environment named ${placement.name}. ` + topologyNameCollisionGuidance("the other Environment")).join(" ");
}
/** `text`, followed by what `notMoved` says, if anything. */
function withPlacementsNotMoved(text, notMoved) {
	const said = placementsNotMovedText(notMoved);
	return said === "" ? text : `${text} ${said}`;
}
function init_placements_not_moved() {
	return (init_placements_not_moved = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/removed-read.ts
/** Whether Removed has anything to list. Waiting-for-scan notes are not items. */
function hasTakenOut(held) {
	return held.handAdded.length > 0 || held.ignored.length > 0 || held.applicationConfirmations.length > 0 || held.repositories.some((repository) => repository.deleted.length > 0 || repository.decisions.length > 0 || repository.deletedJobs.length > 0 || repository.confirmations.length > 0);
}
/**
* An older daemon has no taken-out route and answers 404 as plain text. The
* request layer reports that as `daemon_unreachable` with "the daemon answered
* 404". For the person looking, that is an empty list: there is nothing to
* show them, and the status is not a message.
*/
function missingTakenOutList(error) {
	return error.code === "daemon_unreachable" && error.message.startsWith("the daemon answered 404");
}
function removedPageRead(answer) {
	if (answer.ok) return {
		kind: "list",
		held: answer.value
	};
	if (missingTakenOutList(answer.error)) return {
		kind: "list",
		held: NOTHING
	};
	return {
		kind: "problem",
		message: REMOVED_UNAVAILABLE
	};
}
/** The link is offered only once a read has named something that was taken out. */
function removedStrip(answer) {
	if (answer?.ok !== true) return {
		link: false,
		waiting: []
	};
	return {
		link: hasTakenOut(answer.value),
		waiting: answer.value.waiting
	};
}
var NOTHING_REMOVED_TITLE, NOTHING_REMOVED, REMOVED_UNAVAILABLE, NOTHING;
function init_removed_read() {
	return (init_removed_read = __esmMin((() => {
		init_src();
		NOTHING_REMOVED_TITLE = "Nothing has been removed";
		NOTHING_REMOVED = "Nothing has been deleted, dismissed, set aside or ignored.";
		REMOVED_UNAVAILABLE = "Removed items could not be loaded. Reload the page to try again.";
		NOTHING = {
			repositories: [],
			handAdded: [],
			ignored: [],
			waiting: [],
			applicationConfirmations: []
		};
	})))();
}
// src/topology/removed-wording.ts
function candidateLabel(kind) {
	return CANDIDATE_LABELS[kind] ?? kind.replaceAll("_", " ");
}
/**
* What adding a deleted node back by hand did to its delete: it leaves Removed,
* and the nodes it took along are named when they do not come back with it.
*/
function readdSentence(replaced) {
	const lost = replaced.notRestored.map((node) => `${candidateLabel(node.kind)} ${node.name}`);
	return `${`${replaced.name} was added back, which replaces its earlier delete, so it is no longer listed in Removed.`}${lost.length === 0 ? "" : ` What was deleted with it does not come back: ${lost.join(", ")}.`}${replaced.offeredAtNextScan ? " What discovery reads behind it is offered for review at the next scan." : ""}`;
}
/** A decision made before dismissals recorded their name is listed by its kind. */
function decisionTitle(decision) {
	return decision.name ?? `${candidateLabel(decision.candidateKind)} (name not recorded)`;
}
function decisionHow(decision) {
	return decision.act === "set_aside" ? "Set aside in review" : "Dismissed in review";
}
function undoneSentence(outcome) {
	if (outcome.outcome === "restored") return `${outcome.name} is back in topology, with what was removed with it.`;
	if (outcome.outcome === "confirmation_undone") return `What confirming ${outcome.name} removed is back in topology, with the answers it had before.`;
	if (outcome.outcome === "job_restored") return `${outcome.name} is back in topology, with the provenance and evidence it had.`;
	if (outcome.outcome === "reverted") return `${outcome.name} was reverted to its previous state.`;
	if (outcome.outcome === "removed") return `${outcome.name} was removed from topology.`;
	const what = outcome.name ?? "That item";
	return outcome.offered === "now" ? `${what} is offered for review again. Nothing was committed.` : `${what} will be offered at the next scan of its repository. Nothing was committed.`;
}
/** What a Repo's confirmation removed, as its row in Removed is titled. */
function removedByConfirmationTitle(item) {
	return item.removes.join(", ");
}
function waitingSentence(name, repository) {
	return `${name} will be offered the next time ${repository} is scanned.`;
}
/** "5 Nov, 14:02" style time, in the viewer's zone. */
function whenLabel(iso) {
	const date = new Date(iso);
	return Number.isNaN(date.getTime()) ? iso : date.toLocaleString(void 0, {
		day: "numeric",
		month: "short",
		hour: "2-digit",
		minute: "2-digit"
	});
}
/** The note for an Undo's answer: a refusal or a failed request says why, anything else says what came back. */
function undoNote(answer) {
	if (!answer.ok) return {
		tone: "refused",
		text: `${answer.error.message} (while trying to ${answer.error.attempted})`
	};
	if (answer.value.outcome === "refused") return {
		tone: "refused",
		text: answer.value.message
	};
	return {
		tone: "done",
		text: withPlacementsNotMoved(undoneSentence(answer.value), answer.value.outcome === "restored" || answer.value.outcome === "reverted" ? answer.value.placementsNotMoved : void 0)
	};
}
var CANDIDATE_LABELS;
function init_removed_wording() {
	return (init_removed_wording = __esmMin((() => {
		init_placements_not_moved();
		CANDIDATE_LABELS = {
			application: "Application",
			service: "Service",
			environment: "Environment",
			service_instance: "Service instance",
			cloud_resource: "Cloud resource",
			runs_on: "Placement",
			deploys: "Deploy job",
			builds: "Build job",
			triggers: "Trigger",
			delivers_to: "Delivery",
			implemented_in: "Implemented in",
			deployed_from: "Deployed from",
			application_service_membership: "Membership"
		};
	})))();
}
// src/topology/removed-strip.tsx
/**
* Link and waiting notes for the latest read of what was taken out. It reads on
* mount and again whenever `revision` changes, so a delete or an undo on a page
* that stays mounted is reflected without a reload; only the newest read is shown.
*/
function RemovedStripView(props) {
	const [answer, setAnswer] = createSignal();
	const reads = createLatestRequestController();
	onCleanup(reads.dispose);
	createEffect(on(() => props.revision?.() ?? 0, () => {
		const read = reads.next();
		readTakenOut(props.send).then((result) => {
			if (read.accept() && props.current()) setAnswer(result);
		});
	}));
	const strip = createMemo(() => {
		const value = removedStrip(answer());
		return value.link || value.waiting.length > 0 ? value : void 0;
	});
	return createComponent(Show, {
		get when() {
			return strip();
		},
		children: (value) => (() => {
			var _el$ = _tmpl$2$6(), _el$2 = _el$.firstChild;
			insert(_el$2, createComponent(Show, {
				get when() {
					return value().link;
				},
				get children() {
					var _el$3 = _tmpl$$6();
					createRenderEffect(() => setAttribute(_el$3, "href", props.href));
					return _el$3;
				}
			}), null);
			insert(_el$2, createComponent(For, {
				get each() {
					return value().waiting;
				},
				children: (item) => (() => {
					var _el$4 = _tmpl$3$6();
					insert(_el$4, () => waitingSentence(item.name, item.repoKey));
					return _el$4;
				})()
			}), null);
			createRenderEffect(() => className(_el$, props.alignEnd === true ? "topology-add-bar" : void 0));
			return _el$;
		})()
	});
}
var _tmpl$$6, _tmpl$2$6, _tmpl$3$6;
function init_removed_strip() {
	return (init_removed_strip = __esmMin((() => {
		init_web();
		init_solid();
		init_taken_out_client();
		init_removed_read();
		init_removed_wording();
		_tmpl$$6 = /*#__PURE__*/ template(`<a class=removed-link>Removed`);
		_tmpl$2$6 = /*#__PURE__*/ template(`<div><div class=removed-strip>`);
		_tmpl$3$6 = /*#__PURE__*/ template(`<p class=removed-waiting role=status>`);
	})))();
}
// src/topology/removed-view.tsx
function ItemRow(props) {
	return (() => {
		var _el$ = _tmpl$$5(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.firstChild;
		insert(_el$3, () => props.title);
		insert(_el$4, () => props.how, _el$5);
		insert(_el$4, () => whenLabel(props.at), null);
		insert(_el$2, createComponent(Show, {
			get when() {
				return props.detail;
			},
			children: (detail) => (() => {
				var _el$6 = _tmpl$2$5();
				insert(_el$6, detail);
				return _el$6;
			})()
		}), null);
		insert(_el$2, createComponent(Show, {
			get when() {
				return props.said;
			},
			children: (said) => (() => {
				var _el$7 = _tmpl$3$5();
				insert(_el$7, () => said().text);
				createRenderEffect((_p$) => {
					var _v$ = `removed-item-said removed-item-said--${said().tone}`, _v$2 = said().tone === "refused" ? "alert" : "status";
					_v$ !== _p$.e && className(_el$7, _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$7, "role", _p$.t = _v$2);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				return _el$7;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.onUndo;
			},
			children: (undo) => createComponent(Button, {
				type: "button",
				variant: "subtle",
				get disabled() {
					return props.pending;
				},
				get onClick() {
					return undo();
				},
				children: "Undo"
			})
		}), null);
		return _el$;
	})();
}
/**
* Everything taken out of topology in one place: nodes deleted, candidates
* dismissed and placements set aside in review, and repositories ignored.
* Undo answers beside the item it was pressed on, so a refusal names its
* reason where the practitioner is looking.
*/
function RemovedView(props) {
	const [taken, setTaken] = createSignal();
	const [failure, setFailure] = createSignal();
	const [done, setDone] = createSignal();
	const [said, setSaid] = createSignal(/* @__PURE__ */ new Map());
	const [pending, setPending] = createSignal();
	const refresh = async () => {
		const answer = await readTakenOut(props.send);
		if (!props.current()) return;
		const read = removedPageRead(answer);
		if (read.kind === "list") {
			setFailure(void 0);
			setTaken(read.held);
		} else {
			setTaken(void 0);
			setFailure(read.message);
		}
	};
	onMount(() => {
		refresh();
	});
	const undo = async (id, request) => {
		setPending(id);
		const answer = await undoTakenOut(props.send, request);
		if (!props.current()) return;
		setPending(void 0);
		const note = undoNote(answer);
		setDone(void 0);
		if (note.tone === "refused") {
			setSaid((current) => new Map(current).set(id, note));
			return;
		}
		setSaid(/* @__PURE__ */ new Map());
		setDone(note.text);
		markTopologyCommitted();
		await refresh();
	};
	const deleteRow = (item) => {
		const id = `delete:${String(item.entryId)}`;
		return createComponent(ItemRow, {
			get title() {
				return item.name;
			},
			get how() {
				return memo(() => item.publishedRevision === void 0)() ? "Deleted" : `Deletion shared in Team revision ${item.publishedRevision}`;
			},
			get at() {
				return item.at;
			},
			get detail() {
				return memo(() => item.removes.length === 0)() ? void 0 : `Went with it: ${item.removes.join("; ")}`;
			},
			get said() {
				return said().get(id);
			},
			get pending() {
				return pending() === id;
			},
			get onUndo() {
				return item.publishedRevision === void 0 ? () => {
					undo(id, {
						kind: "delete",
						entryId: item.entryId
					});
				} : void 0;
			}
		});
	};
	const jobRow = (item) => {
		const id = `job:${String(item.entryId)}`;
		return createComponent(ItemRow, {
			get title() {
				return item.name;
			},
			how: "Deleted",
			get at() {
				return item.at;
			},
			get said() {
				return said().get(id);
			},
			get pending() {
				return pending() === id;
			},
			onUndo: () => {
				undo(id, {
					kind: "job",
					entryId: item.entryId
				});
			}
		});
	};
	const confirmationRow = (item) => {
		const id = `confirmation:${String(item.entryId)}`;
		return createComponent(ItemRow, {
			get title() {
				return removedByConfirmationTitle(item);
			},
			get how() {
				return memo(() => item.publishedRevision === void 0)() ? `Confirming what ${item.name} holds` : `Confirmation shared in Team revision ${item.publishedRevision}`;
			},
			get at() {
				return item.at;
			},
			detail: "Undo restores them with the answers they were removed by.",
			get said() {
				return said().get(id);
			},
			get pending() {
				return pending() === id;
			},
			get onUndo() {
				return item.publishedRevision === void 0 ? () => {
					undo(id, {
						kind: "repo_confirmation",
						entryId: item.entryId
					});
				} : void 0;
			}
		});
	};
	const applicationConfirmationRow = (item) => {
		const id = `application-confirmation:${String(item.entryId)}`;
		return createComponent(ItemRow, {
			get title() {
				return removedByConfirmationTitle(item);
			},
			get how() {
				return memo(() => item.publishedRevision === void 0)() ? `Confirming ${item.name}` : `Confirmation shared in Team revision ${item.publishedRevision}`;
			},
			get at() {
				return item.at;
			},
			get said() {
				return said().get(id);
			},
			get pending() {
				return pending() === id;
			},
			get onUndo() {
				return item.publishedRevision === void 0 ? () => {
					undo(id, {
						kind: "application_confirmation",
						entryId: item.entryId
					});
				} : void 0;
			}
		});
	};
	const decisionRow = (item) => {
		const id = `decision:${item.candidateKind}:${item.candidateIdentity}:${item.payloadFingerprint}`;
		return createComponent(ItemRow, {
			get title() {
				return decisionTitle(item);
			},
			get how() {
				return decisionHow(item);
			},
			get at() {
				return item.at;
			},
			get said() {
				return said().get(id);
			},
			get pending() {
				return pending() === id;
			},
			onUndo: () => {
				undo(id, {
					kind: "decision",
					candidateKind: item.candidateKind,
					candidateIdentity: item.candidateIdentity,
					payloadFingerprint: item.payloadFingerprint
				});
			}
		});
	};
	return (() => {
		var _el$8 = _tmpl$5$5();
		insert(_el$8, createComponent(Show, {
			get when() {
				return failure();
			},
			children: (message) => (() => {
				var _el$0 = _tmpl$6$4(), _el$1 = _el$0.firstChild;
				insert(_el$1, message);
				return _el$0;
			})()
		}), null);
		insert(_el$8, createComponent(Show, {
			get when() {
				return done();
			},
			children: (text) => (() => {
				var _el$10 = _tmpl$7$4();
				insert(_el$10, text);
				return _el$10;
			})()
		}), null);
		insert(_el$8, createComponent(Show, {
			get when() {
				return memo(() => taken() === void 0)() && failure() === void 0;
			},
			get children() {
				return _tmpl$4$5();
			}
		}), null);
		insert(_el$8, createComponent(Show, {
			get when() {
				return taken();
			},
			children: (held) => createComponent(Show, {
				get when() {
					return hasTakenOut(held());
				},
				get fallback() {
					return (() => {
						var _el$17 = _tmpl$10$4(), _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling;
						insert(_el$18, NOTHING_REMOVED_TITLE);
						insert(_el$19, NOTHING_REMOVED);
						return _el$17;
					})();
				},
				get children() {
					return [
						createComponent(For, {
							get each() {
								return held().repositories;
							},
							children: (repository) => createComponent(Card, { get children() {
								return [(() => {
									var _el$20 = _tmpl$11$3();
									insert(_el$20, () => repository.name);
									return _el$20;
								})(), (() => {
									var _el$21 = _tmpl$9$4();
									insert(_el$21, createComponent(For, {
										get each() {
											return repository.deleted;
										},
										children: deleteRow
									}), null);
									insert(_el$21, createComponent(For, {
										get each() {
											return repository.decisions;
										},
										children: decisionRow
									}), null);
									insert(_el$21, createComponent(For, {
										get each() {
											return repository.deletedJobs;
										},
										children: jobRow
									}), null);
									insert(_el$21, createComponent(For, {
										get each() {
											return repository.confirmations;
										},
										children: confirmationRow
									}), null);
									return _el$21;
								})()];
							} })
						}),
						createComponent(Show, {
							get when() {
								return held().applicationConfirmations.length > 0;
							},
							get children() {
								return createComponent(Card, { get children() {
									return [_tmpl$8$4(), (() => {
										var _el$12 = _tmpl$9$4();
										insert(_el$12, createComponent(For, {
											get each() {
												return held().applicationConfirmations;
											},
											children: applicationConfirmationRow
										}));
										return _el$12;
									})()];
								} });
							}
						}),
						createComponent(Show, {
							get when() {
								return held().handAdded.length > 0;
							},
							get children() {
								return createComponent(Card, { get children() {
									return [_tmpl$0$4(), (() => {
										var _el$14 = _tmpl$9$4();
										insert(_el$14, createComponent(For, {
											get each() {
												return held().handAdded;
											},
											children: deleteRow
										}));
										return _el$14;
									})()];
								} });
							}
						}),
						createComponent(Show, {
							get when() {
								return held().ignored.length > 0;
							},
							get children() {
								return createComponent(Card, { get children() {
									return [_tmpl$1$4(), (() => {
										var _el$16 = _tmpl$9$4();
										insert(_el$16, createComponent(For, {
											get each() {
												return held().ignored;
											},
											children: (item) => {
												const id = `ignored:${item.repoKey}`;
												return createComponent(ItemRow, {
													get title() {
														return item.name;
													},
													how: "Ignored",
													get at() {
														return item.at;
													},
													get said() {
														return said().get(id);
													},
													get pending() {
														return pending() === id;
													},
													onUndo: () => {
														undo(id, {
															kind: "ignored_repository",
															repoKey: item.repoKey
														});
													}
												});
											}
										}));
										return _el$16;
									})()];
								} });
							}
						})
					];
				}
			})
		}), null);
		return _el$8;
	})();
}
var _tmpl$$5, _tmpl$2$5, _tmpl$3$5, _tmpl$4$5, _tmpl$5$5, _tmpl$6$4, _tmpl$7$4, _tmpl$8$4, _tmpl$9$4, _tmpl$0$4, _tmpl$1$4, _tmpl$10$4, _tmpl$11$3;
function init_removed_view() {
	return (init_removed_view = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_taken_out_client();
		init_committed_signal();
		init_removed_read();
		init_removed_wording();
		_tmpl$$5 = /*#__PURE__*/ template(`<li class=removed-item><div class=removed-item-main><span class=removed-item-title></span><span class=removed-item-how>, `);
		_tmpl$2$5 = /*#__PURE__*/ template(`<span class=removed-item-detail>`);
		_tmpl$3$5 = /*#__PURE__*/ template(`<p>`);
		_tmpl$4$5 = /*#__PURE__*/ template(`<p>Reading what was taken out.`);
		_tmpl$5$5 = /*#__PURE__*/ template(`<div class=removed-page>`);
		_tmpl$6$4 = /*#__PURE__*/ template(`<div class=removed-empty-panel role=alert><p class=removed-empty>`);
		_tmpl$7$4 = /*#__PURE__*/ template(`<p class="removed-item-said removed-item-said--done"role=status>`);
		_tmpl$8$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>Applications`);
		_tmpl$9$4 = /*#__PURE__*/ template(`<ul class=removed-list>`);
		_tmpl$0$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>Added by hand, then deleted`);
		_tmpl$1$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>Ignored repositories`);
		_tmpl$10$4 = /*#__PURE__*/ template(`<div class=removed-empty-panel role=status><h3></h3><p class=removed-empty>`);
		_tmpl$11$3 = /*#__PURE__*/ template(`<h3 class=removed-heading>`);
	})))();
}
// src/topology/removed-page.tsx
function RemovedPage() {
	const workspace = useWorkspace();
	return createComponent(RemovedView, {
		get send() {
			return workspace.send;
		},
		current: () => workspace.current()
	});
}
/**
* The link to Removed, and a sentence for each item an Undo returned to review
* that no scan has offered yet. The link stays off until a read names something
* that was taken out, so an empty topology does not offer a page with nothing on it.
* A page that stays mounted while things are taken out or undone passes
* `revision` and bumps it, so the strip reads again.
*/
function RemovedStrip(props) {
	const workspace = useWorkspace();
	return createComponent(RemovedStripView, mergeProps(() => props.alignEnd === true ? { alignEnd: true } : {}, () => props.revision === void 0 ? {} : { revision: props.revision }, {
		get send() {
			return workspace.send;
		},
		get href() {
			return workspace.href(TOPOLOGY_REMOVED_ROUTE);
		},
		current: () => workspace.current()
	}));
}
function init_removed_page$1() {
	return (init_removed_page$1 = __esmMin((() => {
		init_web();
		init_navigation_destinations();
		init_workspace_context();
		init_removed_strip();
		init_removed_view();
	})))();
}
// src/topology/repo-answers.ts
/** Where each answer starts, as the daemon puts it: a value no source states stays not answered. */
function startingAnswers(repo) {
	return {
		code: repo.answers.code.start,
		iac: repo.answers.iac.start,
		pipelines: repo.answers.pipelines.start
	};
}
/** Whether two sets of answers say the same. */
function sameAnswers(left, right) {
	return REPO_ANSWERS.every((answer) => left[answer] === right[answer]);
}
/** Whether the answers say the Repo holds none of the three, which sets it aside. */
function holdsNothing(answers) {
	return REPO_ANSWERS.every((answer) => answers[answer] === false);
}
/** An answer's readings as every value's are read (`sourceAccount`): a cell stating nothing is absent. */
function answerReadings(cells) {
	return {
		local: cells.local ?? void 0,
		team: cells.team ?? void 0,
		discovered: cells.discovered ?? void 0,
		localLags: cells.localLags
	};
}
/**
* The answers still not answered that stop the Repo being confirmed: any on a
* Repo not yet committed, and on a committed one, one a source still states,
* which is one answered before that the Team has not since dropped. Not
* answered is sent as nothing and writes nothing, so only an answer nothing
* states any more may go so.
*/
function awaitedAnswers(repo, answers) {
	const stillStated = (answer) => {
		const cells = repo.answers[answer];
		return cells.team !== null || cells.local !== null && !cells.localLags;
	};
	return REPO_ANSWERS.filter((answer) => answers[answer] === null && (!repo.committed || stillStated(answer)));
}
var REPO_ANSWERS, ANSWER_WORDS;
function init_repo_answers() {
	return (init_repo_answers = __esmMin((() => {
		REPO_ANSWERS = [
			"code",
			"iac",
			"pipelines"
		];
		ANSWER_WORDS = {
			code: "Code",
			iac: "Infrastructure as code",
			pipelines: "Pipelines"
		};
	})))();
}
// src/topology/question-shapes.ts
/** A name value as its control is given it: each source's name once, in source order, tagged with every source giving it. */
function nameField(value) {
	const bySource = /* @__PURE__ */ new Map();
	for (const source of SOURCES) {
		const name = value[source];
		if (name !== void 0) bySource.set(name, [...bySource.get(name) ?? [], source]);
	}
	return {
		options: [...bySource].map(([name, sources]) => ({
			name,
			tag: sourcesTag(sources)
		})),
		initial: value.start
	};
}
/** Sources as a tag: "Team · Local · Discovered". */
function sourcesTag(sources) {
	return sources.map((source) => SOURCE_WORDS[source]).join(" · ");
}
/** Whether two picks choose the same keys, in any order; null is nothing chosen. */
function sameKeys(left, right) {
	return left === null || right === null ? left === right : keysHandle(left) === keysHandle(right);
}
function choiceNamed(value, key) {
	const found = value.choices.find((choice) => choice.key === key);
	if (found === void 0) throw new TypeError(`a pick names ${key}, which it does not offer`);
	return found;
}
/** The keys' names as a person reads them, listed together: "shop and registry". */
function pickLabel(value, keys, mark = () => void 0) {
	return keys.map((key) => {
		const choice = choiceNamed(value, key);
		const said = mark(key);
		return said === void 0 ? choice.name : `${choice.name} (${said})`;
	}).join(" and ");
}
/**
* A pick value as its control is given it. A source choosing nothing tags
* none, where none is offered. A choice a source names is not listed again
* among the others. Where discovery's choice would replace one a
* practitioner made, the pick starts at theirs, and discovery's says it
* would replace it.
*/
function pickField(value, mark = () => void 0) {
	const bySet = /* @__PURE__ */ new Map();
	for (const source of SOURCES) {
		const keys = value[source];
		if (keys === void 0) continue;
		const handle = keysHandle(keys);
		const found = bySet.get(handle);
		if (found === void 0) bySet.set(handle, {
			keys,
			sources: [source]
		});
		else found.sources.push(source);
	}
	const replaced = value.discoveredReplacesChoice === true && value.start !== null && value.start.length > 0 ? pickLabel(value, value.start) : void 0;
	const noneSources = bySet.get(keysHandle([]))?.sources ?? [];
	const tagged = [...bySet.values()].filter((entry) => entry.keys.length > 0).map((entry) => {
		const detail = entry.keys.length === 1 ? choiceNamed(value, entry.keys[0] ?? "").detail ?? void 0 : void 0;
		const replaces = replaced !== void 0 && entry.sources.includes("discovered") && !sameKeys(entry.keys, value.start);
		return {
			keys: entry.keys,
			label: pickLabel(value, entry.keys, mark),
			tag: sourcesTag(entry.sources),
			detail,
			note: replaces ? `Would replace ${replaced}` : void 0
		};
	});
	const named = new Set(tagged.flatMap((option) => option.keys.length === 1 ? option.keys : []));
	return {
		tagged,
		others: value.choices.filter((choice) => !named.has(choice.key)).map((choice) => ({
			keys: [choice.key],
			label: pickLabel(value, [choice.key], mark),
			detail: choice.detail ?? void 0
		})),
		none: value.offersNone ? { tag: noneSources.length > 0 ? sourcesTag(noneSources) : void 0 } : null
	};
}
/** Whether an option is the one chosen. */
function isChosen(option, chosen) {
	return chosen !== null && sameKeys(option.keys, chosen);
}
function namesOf(sources) {
	const phrases = sources.map((source) => SOURCE_PHRASES[source]);
	return phrases.length <= 1 ? phrases.join("") : `${phrases.slice(0, -1).join(", ")} and ${phrases.at(-1) ?? ""}`;
}
/**
* What the sources say of one value, against what is selected now. One rule
* for every shape: only how a value is said differs, which `words` gives.
*/
function sourceAccount(readings, selected, words) {
	const stated = SAID_ORDER.filter((source) => readings[source] !== void 0);
	const groups = [];
	for (const source of stated) {
		const value = readings[source];
		const group = groups.find((candidate) => words.same(candidate.value, value));
		if (group === void 0) groups.push({
			value,
			sources: [source]
		});
		else group.sources.push(source);
	}
	const cells = SAID_ORDER.flatMap((source) => {
		if (source === "discovered" && readings.notRescanned === true) return [{
			source,
			label: SOURCE_LABELS[source],
			words: "not rescanned"
		}];
		const value = readings[source];
		return value === void 0 ? [] : [{
			source,
			label: SOURCE_LABELS[source],
			words: words.cell(value)
		}];
	});
	if (groups.length <= 1) {
		const only = stated.length === 1 ? stated[0] : void 0;
		return {
			disagree: false,
			tag: only !== void 0 ? SOURCE_LABELS[only] : void 0,
			says: void 0,
			cells
		};
	}
	const { local, team } = readings;
	const disagreement = {
		kind: local !== void 0 && team !== void 0 && !words.same(local, team) ? readings.localLags === true ? "teammate" : "unpublished" : "scan",
		local,
		team,
		scan: readings.discovered,
		groups
	};
	return {
		disagree: true,
		tag: void 0,
		says: words.says(disagreement, selected),
		cells
	};
}
function joined(parts, clause) {
	const [first, second] = parts;
	return parts.length === 2 && first !== void 0 && second !== void 0 ? `${capitalized(clause(first))}, but ${clause(second)}.` : parts.map((part) => `${capitalized(clause(part))}.`).join(" ");
}
function regroup(groups, sources) {
	return groups.map((group) => ({
		value: group.value,
		sources: sources.filter((source) => group.sources.includes(source))
	})).filter((group) => group.sources.length > 0).sort((left, right) => sources.indexOf(left.sources[0] ?? "local") - sources.indexOf(right.sources[0] ?? "local"));
}
/**
* Who says what of a value chosen among the sources' values ("the Team says
* yes"), then which is selected and what to choose to go with each other
* source. For any value whose control offers the values themselves, so saying
* the value is saying the choice: a yes or no answer, a name, a pick.
*/
function choiceSays(words) {
	return (disagreement, selected) => {
		const clause = (group) => `${namesOf(group.sources)} ${group.sources.length > 1 ? "say" : "says"} ${words.cell(group.value)}`;
		const local = disagreement.local;
		const yours = local === void 0 ? "" : capitalized(clause({
			value: local,
			sources: ["local"]
		}));
		const rest = regroup(disagreement.groups, ["team", "discovered"]);
		return `${disagreement.kind === "teammate" ? `A teammate changed this. ${joined(rest, clause)} ${yours}.` : disagreement.kind === "unpublished" ? `${yours}, which you haven't published. ${joined(rest, clause)}` : joined(disagreement.groups, clause)} ${selected === null ? "Nothing is selected yet." : [`${words.choice(selected)} is selected.`, ...disagreement.groups.filter((group) => !words.same(group.value, selected)).map((group) => `Choose ${words.choice(group.value)} to go with ${namesOf(group.sources)}.`)].join(" ")}`;
	};
}
/** A pick's keys, said as the choices' names, and none as `noneLabel`. */
function pickWords(value, noneLabel) {
	const said = (keys) => keys.length === 0 ? noneLabel : pickLabel(value, keys);
	const same = (left, right) => sameKeys(left, right);
	return {
		same,
		choice: said,
		cell: said,
		says: choiceSays({
			same,
			choice: said,
			cell: said
		})
	};
}
/**
* A fact's readings, for the sources this entry has a column for: a source
* with a column and nothing for the row does not have it, and the scan that
* did not rescan says so. A value starts at the Team's only where your
* topology lags it (the start rule's lag check, `readingLags`), so that is
* how the projection says a teammate changed it.
*/
function factReadings(value, columns) {
	const reading = (source) => {
		if (!columns.includes(source)) return void 0;
		const said = value[source];
		return said === "not_rescanned" ? void 0 : said === true;
	};
	return {
		local: reading("local"),
		team: reading("team"),
		discovered: reading("discovered"),
		notRescanned: columns.includes("discovered") && value.discovered === "not_rescanned",
		localLags: value.startsAt === "team"
	};
}
/** The readings of a value each source states, read as the start rule reads them: it starts at the Team's only where your topology lags it. */
function statedReadings(value) {
	return {
		local: value.local,
		team: value.team,
		discovered: value.discovered,
		localLags: value.startsAt === "team"
	};
}
/**
* What the sources say of a name, against the name chosen. A source with no
* name states nothing, rather than no, so it is not listed.
*/
function nameAccount(value, chosen) {
	return sourceAccount(statedReadings(value), chosen, NAME_WORDS);
}
/** What the sources say of a yes or no answer, such as an Environment's production answer, against the answer chosen. */
function yesNoAccount(value, chosen) {
	return sourceAccount(statedReadings(value), chosen, YES_NO_WORDS);
}
/** What the sources say of a pick, against what is chosen; none is said as `noneLabel`. */
function pickAccount(value, chosen, noneLabel) {
	return sourceAccount(statedReadings(value), chosen, pickWords(value, noneLabel));
}
/**
* The lines a table draws, each opening to the lines under it: a row to the
* lines after it drawn deeper, a heading that heads rows to those after it at
* its depth, each up to the next line as shallow as it or a heading standing
* on its own. Such a line starts open and closes while its key is in
* `closed`. A row at Drop has nothing under it to choose, so it is drawn
* closed, with no toggle; a heading is never dropped. Lines under a closed
* one are not drawn.
*/
function foldedLines(lines, closed) {
	const levelOf = (line) => line.depth === void 0 ? -1 : line.kind === "heading" && line.heads === true ? line.depth - .5 : line.depth;
	const above = [];
	const drawn = [];
	lines.forEach((line, index) => {
		const level = levelOf(line);
		while (above.length > 0 && (above.at(-1)?.level ?? -1) >= level) above.pop();
		const hidden = above.some((row) => row.hides);
		const next = lines[index + 1];
		if (!(level >= 0 && next !== void 0 && levelOf(next) > level)) {
			if (!hidden) drawn.push({
				line,
				fold: void 0
			});
			return;
		}
		const dropped = line.kind === "fact" && line.choice === "drop";
		const open = !dropped && !closed.has(line.key);
		above.push({
			level,
			hides: !open
		});
		if (!hidden) drawn.push({
			line,
			fold: dropped ? void 0 : { open }
		});
	});
	return drawn;
}
var SOURCE_WORDS, SOURCES, keysHandle, SOURCE_LABELS, SOURCE_PHRASES, SAID_ORDER, capitalized, YES_NO_WORDS, NAME_WORDS, FACT_WORDS, NO_SOURCES;
function init_question_shapes() {
	return (init_question_shapes = __esmMin((() => {
		SOURCE_WORDS = {
			team: "Team",
			local: "Local",
			discovered: "Discovered"
		};
		SOURCES = [
			"team",
			"local",
			"discovered"
		];
		keysHandle = (keys) => [...keys].sort().join("\0");
		SOURCE_LABELS = {
			local: "In your topology",
			team: "Published to the Team",
			discovered: "Found by the scan"
		};
		SOURCE_PHRASES = {
			local: "your topology",
			team: "the Team",
			discovered: "the scan"
		};
		SAID_ORDER = [
			"local",
			"team",
			"discovered"
		];
		capitalized = (text) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
		YES_NO_WORDS = {
			same: (left, right) => left === right,
			choice: (value) => value ? "Yes" : "No",
			cell: (value) => value ? "yes" : "no",
			says: choiceSays({
				same: (left, right) => left === right,
				choice: (value) => value ? "Yes" : "No",
				cell: (value) => value ? "yes" : "no"
			})
		};
		NAME_WORDS = {
			same: (left, right) => left === right,
			choice: (name) => name,
			cell: (name) => name,
			says: choiceSays({
				same: (left, right) => left === right,
				choice: (name) => name,
				cell: (name) => name
			})
		};
		FACT_WORDS = {
			same: (left, right) => left === right,
			choice: (present) => present ? "Keep" : "Drop",
			cell: (present) => present ? "yes" : "no",
			says: ({ kind, local, team, scan }) => {
				const ending = local === true ? "Select Keep so it stays in your topology, or Drop to remove it." : "Select Keep to add it to your topology, or Drop to leave it out.";
				const scanSaid = scan === void 0 ? "" : scan ? " The scan found it." : " The scan didn't find it.";
				if (kind === "unpublished") return local === true ? `You added this to your topology and haven't published it, so the Team doesn't have it.${scanSaid} ${ending}` : `You dropped this from your topology and haven't published it, so the Team still has it.${scanSaid} ${ending}`;
				if (kind === "teammate") return team === true ? `A teammate added this to the Team. It isn't in your topology.${scanSaid} ${ending}` : `A teammate removed this from the Team. It's still in your topology.${scanSaid} ${ending}`;
				const recorded = ["local", "team"].filter((source) => (source === "local" ? local : team) !== void 0);
				if (scan === true) return `The scan found this, but ${recorded.length > 1 ? `neither ${namesOf(["local"])} nor ${namesOf(["team"])} has it` : `${namesOf(recorded)} doesn't have it`}. ${ending}`;
				return `${capitalized(namesOf(recorded))} ${recorded.length > 1 ? "have" : "has"} this, but the scan didn't find it. ${ending}`;
			}
		};
		NO_SOURCES = {
			disagree: false,
			tag: void 0,
			says: void 0,
			cells: []
		};
	})))();
}
// src/topology/question-shapes.tsx
/**
* What the sources say of a value, folded under it where they disagree:
* "Sources disagree", opening who says what and what is selected, then each
* source's reading. Where they agree nothing is drawn.
*/
function SourceDetails(props) {
	return createComponent(Show, {
		get when() {
			return props.account.says;
		},
		children: (says) => (() => {
			var _el$ = _tmpl$$4(), _el$3 = _el$.firstChild.nextSibling, _el$4 = _el$3.firstChild;
			insert(_el$4, says);
			insert(_el$3, createComponent(SourceCells, { get cells() {
				return props.account.cells;
			} }), null);
			return _el$;
		})()
	});
}
function SourceCells(props) {
	return (() => {
		var _el$5 = _tmpl$2$4();
		insert(_el$5, createComponent(For, {
			get each() {
				return props.cells;
			},
			children: (cell) => (() => {
				var _el$6 = _tmpl$3$4(), _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling;
				insert(_el$6, () => cell.label, _el$7);
				insert(_el$8, () => cell.words);
				return _el$6;
			})()
		}));
		return _el$5;
	})();
}
/**
* One value as a row: what it is, with a tag where the sources agree, the
* control that confirms it, why it is locked or still needed where it is,
* and what the sources say. A row whose sources disagree is marked along its
* edge, whatever is selected, since the mark is about the sources.
*/
function ValueRow(props) {
	const depth = () => String(props.depth ?? 0);
	return (() => {
		var _el$9 = _tmpl$4$4(), _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$0.nextSibling, _el$11 = _el$10.nextSibling;
		insert(_el$1, createComponent(Show, {
			get when() {
				return props.mark;
			},
			children: (mark) => (() => {
				var _el$12 = _tmpl$5$4();
				insert(_el$12, mark);
				return _el$12;
			})()
		}), null);
		insert(_el$1, () => props.labelContent ?? props.label, null);
		insert(_el$1, createComponent(Show, {
			get when() {
				return props.account.tag;
			},
			children: (tag) => (() => {
				var _el$13 = _tmpl$6$3();
				insert(_el$13, tag);
				return _el$13;
			})()
		}), null);
		insert(_el$1, createComponent(For, {
			get each() {
				return props.tags ?? [];
			},
			children: (tag) => (() => {
				var _el$14 = _tmpl$7$3();
				insert(_el$14, tag);
				return _el$14;
			})()
		}), null);
		insert(_el$1, () => props.afterLabel, null);
		insert(_el$0, createComponent(Show, {
			get when() {
				return props.sub;
			},
			children: (sub) => (() => {
				var _el$15 = _tmpl$8$3();
				insert(_el$15, sub);
				return _el$15;
			})()
		}), null);
		insert(_el$0, () => props.beside, null);
		insert(_el$10, () => props.children);
		insert(_el$9, createComponent(Show, {
			get when() {
				return props.note;
			},
			children: (text) => (() => {
				var _el$16 = _tmpl$9$3();
				insert(_el$16, text);
				createRenderEffect((_p$) => {
					var _v$0 = !!(props.locked === true), _v$1 = !!(props.needed === true), _v$10 = depth();
					_v$0 !== _p$.e && _el$16.classList.toggle("is-locked", _p$.e = _v$0);
					_v$1 !== _p$.t && _el$16.classList.toggle("is-needed", _p$.t = _v$1);
					_v$10 !== _p$.a && setAttribute(_el$16, "data-depth", _p$.a = _v$10);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				return _el$16;
			})()
		}), _el$11);
		insert(_el$11, createComponent(SourceDetails, { get account() {
			return props.account;
		} }));
		createRenderEffect((_p$) => {
			var _v$ = !!(props.dropped === true), _v$2 = !!(props.locked === true), _v$3 = !!(props.needed === true), _v$4 = !!props.account.disagree, _v$5 = !!(props.head === true), _v$6 = props.key, _v$7 = depth(), _v$8 = !!(props.mono === true && props.labelContent === void 0), _v$9 = depth();
			_v$ !== _p$.e && _el$9.classList.toggle("is-dropped", _p$.e = _v$);
			_v$2 !== _p$.t && _el$9.classList.toggle("is-locked", _p$.t = _v$2);
			_v$3 !== _p$.a && _el$9.classList.toggle("is-needed", _p$.a = _v$3);
			_v$4 !== _p$.o && _el$9.classList.toggle("is-disagree", _p$.o = _v$4);
			_v$5 !== _p$.i && _el$9.classList.toggle("is-head", _p$.i = _v$5);
			_v$6 !== _p$.n && setAttribute(_el$9, "data-row", _p$.n = _v$6);
			_v$7 !== _p$.s && setAttribute(_el$0, "data-depth", _p$.s = _v$7);
			_v$8 !== _p$.h && _el$1.classList.toggle("is-mono", _p$.h = _v$8);
			_v$9 !== _p$.r && setAttribute(_el$11, "data-depth", _p$.r = _v$9);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0,
			i: void 0,
			n: void 0,
			s: void 0,
			h: void 0,
			r: void 0
		});
		return _el$9;
	})();
}
/**
* Values as a table: a row each (`ValueRow`), with no row of column headings,
* since Keep and Drop, or the control on each row, say what the right side is.
*/
function ValueTable(props) {
	return (() => {
		var _el$17 = _tmpl$0$3();
		insert(_el$17, () => props.children);
		createRenderEffect((_p$) => {
			var _v$11 = !!(props.folding === true), _v$12 = props.label;
			_v$11 !== _p$.e && _el$17.classList.toggle("is-folding", _p$.e = _v$11);
			_v$12 !== _p$.t && setAttribute(_el$17, "aria-label", _p$.t = _v$12);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$17;
	})();
}
/**
* Which lines of a table are closed: the page's alone, like a disclosure, so
* nothing is decided by closing one. A row at Drop is drawn closed whatever
* was chosen, and is open again once kept, so a row dropped is no longer
* remembered closed.
*/
function createFolds(lines) {
	const [closed, setClosed] = createSignal(/* @__PURE__ */ new Set());
	createEffect(() => {
		const dropped = lines().filter((line) => line.kind === "fact" && line.choice === "drop" && untrack(closed).has(line.key));
		if (dropped.length === 0) return;
		const next = new Set(untrack(closed));
		for (const line of dropped) next.delete(line.key);
		setClosed(next);
	});
	return {
		closed,
		toggle: (key) => {
			const next = new Set(closed());
			if (!next.delete(key)) next.add(key);
			setClosed(next);
		}
	};
}
/**
* One row's opening, where a row is drawn on its own rather than in a table
* of lines: open until closed; at Drop closed, with no toggle, and open again
* once kept; and while `held`, as while its name stops the entry, open with no
* toggle, so what is under it stays in sight and stays open once it no longer
* holds.
*/
function createRowFold(dropped, held = () => false) {
	const [open, setOpen] = createSignal(true);
	createEffect(() => {
		if (dropped() || held()) setOpen(true);
	});
	return {
		fold: () => dropped() || held() ? void 0 : { open: open() },
		shown: () => !dropped() && (open() || held()),
		toggle: () => {
			setOpen(!open());
		}
	};
}
/**
* A line, with the toggle that opens and closes what is under it where it has
* one (`foldedLines`), sat in its indent before its label.
*/
function Folding(props) {
	return (() => {
		var _el$18 = _tmpl$1$3();
		insert(_el$18, createComponent(Show, {
			get when() {
				return props.fold;
			},
			children: (fold) => (() => {
				var _el$19 = _tmpl$10$3();
				_el$19.$$click = () => {
					props.onToggle();
				};
				insert(_el$19, createComponent(ChevronRightIcon, {}));
				createRenderEffect((_p$) => {
					var _v$13 = String(props.depth), _v$14 = !!(props.heads === true), _v$15 = fold().open, _v$16 = `${fold().open ? "Hide" : "Show"} ${props.label}`;
					_v$13 !== _p$.e && setAttribute(_el$19, "data-depth", _p$.e = _v$13);
					_v$14 !== _p$.t && _el$19.classList.toggle("is-heading", _p$.t = _v$14);
					_v$15 !== _p$.a && setAttribute(_el$19, "aria-expanded", _p$.a = _v$15);
					_v$16 !== _p$.o && setAttribute(_el$19, "aria-label", _p$.o = _v$16);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0
				});
				return _el$19;
			})()
		}), null);
		insert(_el$18, () => props.children, null);
		createRenderEffect(() => _el$18.classList.toggle("has-opens", !!(props.fold !== void 0)));
		return _el$18;
	})();
}
/** One fact as a row of a fact table: Keep or Drop, Same as, and Discovered as. Steps that lay their facts out otherwise draw each with it, as an Environment's Name and Production. */
function FactRow(props) {
	const locked = () => props.line.locked !== void 0;
	const account = () => sourceAccount(factReadings(props.line.value, props.columns), props.line.choice === "withdrawn" ? null : props.line.choice === "keep", FACT_WORDS);
	const rowId = () => props.line.key;
	return createComponent(ValueRow, {
		get key() {
			return props.line.key;
		},
		get label() {
			return props.line.label;
		},
		get sub() {
			return props.line.sub;
		},
		get mark() {
			return props.line.mark;
		},
		get depth() {
			return props.line.depth;
		},
		get mono() {
			return props.line.mono;
		},
		get dropped() {
			return props.line.choice === "drop";
		},
		get locked() {
			return locked();
		},
		get note() {
			return props.line.locked;
		},
		get account() {
			return account();
		},
		get tags() {
			return props.line.tags;
		},
		get labelContent() {
			return props.labelContent;
		},
		get head() {
			return props.head;
		},
		get afterLabel() {
			return createComponent(Show, {
				get when() {
					return props.line.sameAs;
				},
				children: (field) => createComponent(SameAsLink, {
					get label() {
						return props.line.label;
					},
					get field() {
						return field();
					},
					get disabled() {
						return locked();
					},
					onChoose: (choice) => {
						props.acts.onSameAs?.(rowId(), choice);
					}
				})
			});
		},
		get beside() {
			return [
				createComponent(Show, {
					get when() {
						return props.line.sameAsNote;
					},
					children: (note) => createComponent(SameAsNote, {
						get note() {
							return note();
						},
						onSplit: () => {
							props.acts.onSameAs?.(rowId(), null);
						}
					})
				}),
				createComponent(Show, {
					get when() {
						return props.line.discoveredAs;
					},
					children: (discovered) => createComponent(DiscoveredAs, {
						get names() {
							return discovered().names;
						},
						get removed() {
							return discovered().removed;
						},
						onRemove: (name) => {
							props.acts.onRemoveName?.(rowId(), name);
						}
					})
				}),
				memo(() => props.under)
			];
		},
		get children() {
			var _el$20 = _tmpl$11$2(), _el$21 = _el$20.firstChild, _el$22 = _el$21.firstChild, _el$23 = _el$22.nextSibling;
			_el$22.$$click = () => {
				props.acts.onChoose(rowId(), "keep");
			};
			_el$23.$$click = () => {
				props.acts.onChoose(rowId(), "drop");
			};
			createRenderEffect((_p$) => {
				var _v$17 = `Confirm ${props.line.label} as`, _v$18 = props.line.mixed !== true && props.line.choice === "keep", _v$19 = locked(), _v$20 = props.line.mixed !== true && props.line.choice === "drop", _v$21 = locked();
				_v$17 !== _p$.e && setAttribute(_el$21, "aria-label", _p$.e = _v$17);
				_v$18 !== _p$.t && setAttribute(_el$22, "aria-pressed", _p$.t = _v$18);
				_v$19 !== _p$.a && (_el$22.disabled = _p$.a = _v$19);
				_v$20 !== _p$.o && setAttribute(_el$23, "aria-pressed", _p$.o = _v$20);
				_v$21 !== _p$.i && (_el$23.disabled = _p$.i = _v$21);
				return _p$;
			}, {
				e: void 0,
				t: void 0,
				a: void 0,
				o: void 0,
				i: void 0
			});
			return _el$20;
		}
	});
}
/** The note on the row a Same as pair is shown as, with Not the same; it takes focus where a Same as was just marked. */
function SameAsNote(props) {
	let button;
	onMount(() => {
		if (!pairFocusPending) return;
		pairFocusPending = false;
		button?.focus();
	});
	return (() => {
		var _el$24 = _tmpl$12$2(), _el$25 = _el$24.firstChild;
		insert(_el$24, () => props.note, _el$25);
		_el$25.$$click = () => {
			props.onSplit();
		};
		var _ref$ = button;
		typeof _ref$ === "function" ? use(_ref$, _el$25) : button = _el$25;
		return _el$24;
	})();
}
/**
* "Same as…": a link that opens a modal asking whether the row is one of its
* choices, each with what is known of it, saying what choosing one does
* before it is confirmed. It says what was chosen and nothing else: the
* container decides what follows.
*/
function SameAsLink(props) {
	const [open, setOpen] = createSignal(false);
	const focus = focusReturn();
	const close = () => {
		setOpen(false);
		focus.restore();
	};
	const marked = (choice) => {
		setOpen(false);
		pairFocusPending = true;
		props.onChoose(choice);
		queueMicrotask(() => {
			if (!pairFocusPending) return;
			pairFocusPending = false;
			focus.restore();
		});
	};
	return [(() => {
		var _el$26 = _tmpl$13$2();
		_el$26.$$click = () => {
			focus.remember();
			setOpen(true);
		};
		createRenderEffect((_p$) => {
			var _v$22 = `Same as: is ${props.label} one you already have?`, _v$23 = props.disabled === true;
			_v$22 !== _p$.e && setAttribute(_el$26, "aria-label", _p$.e = _v$22);
			_v$23 !== _p$.t && (_el$26.disabled = _p$.t = _v$23);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$26;
	})(), createComponent(Show, {
		get when() {
			return open();
		},
		get children() {
			return createComponent(SameAsModal, {
				get field() {
					return props.field;
				},
				onConfirm: marked,
				onCancel: close
			});
		}
	})];
}
/** The Same as modal: the question, each choice to pick one of, what picking it does, then Cancel and Mark as the same. */
function SameAsModal(props) {
	let panel;
	trapDialogFocus(() => panel, props.onCancel);
	const id = createUniqueId();
	const [picked, setPicked] = createSignal(props.field.chosen ?? props.field.choices.find((choice) => !choice.disabled)?.key ?? null);
	return (() => {
		var _el$27 = _tmpl$14$2(), _el$28 = _el$27.firstChild, _el$29 = _el$28.firstChild, _el$30 = _el$29.nextSibling, _el$31 = _el$30.nextSibling, _el$32 = _el$31.firstChild, _el$33 = _el$32.nextSibling;
		var _ref$2 = panel;
		typeof _ref$2 === "function" ? use(_ref$2, _el$28) : panel = _el$28;
		setAttribute(_el$28, "aria-labelledby", `${id}-title`);
		setAttribute(_el$29, "id", `${id}-title`);
		insert(_el$29, () => props.field.question);
		setAttribute(_el$30, "aria-labelledby", `${id}-title`);
		insert(_el$30, createComponent(For, {
			get each() {
				return props.field.choices;
			},
			children: (choice) => (() => {
				var _el$34 = _tmpl$15$2(), _el$35 = _el$34.firstChild, _el$36 = _el$35.nextSibling, _el$37 = _el$36.firstChild;
				_el$35.addEventListener("change", () => {
					setPicked(choice.key);
				});
				setAttribute(_el$35, "name", `${id}-choice`);
				insert(_el$37, () => choice.label);
				insert(_el$36, createComponent(Show, {
					get when() {
						return choice.detail;
					},
					children: (detail) => (() => {
						var _el$38 = _tmpl$16$2();
						insert(_el$38, detail);
						return _el$38;
					})()
				}), null);
				createRenderEffect((_p$) => {
					var _v$24 = !!(picked() === choice.key), _v$25 = !!choice.disabled, _v$26 = choice.disabled;
					_v$24 !== _p$.e && _el$34.classList.toggle("is-picked", _p$.e = _v$24);
					_v$25 !== _p$.t && _el$34.classList.toggle("is-disabled", _p$.t = _v$25);
					_v$26 !== _p$.a && (_el$35.disabled = _p$.a = _v$26);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				createRenderEffect(() => _el$35.checked = picked() === choice.key);
				return _el$34;
			})()
		}));
		insert(_el$28, createComponent(Show, {
			get when() {
				return picked();
			},
			children: (key) => (() => {
				var _el$39 = _tmpl$17$2();
				insert(_el$39, () => props.field.says(key()));
				return _el$39;
			})()
		}), _el$31);
		_el$32.$$click = () => {
			props.onCancel();
		};
		_el$33.$$click = () => {
			const key = picked();
			if (key !== null) props.onConfirm(key);
		};
		createRenderEffect(() => _el$33.disabled = picked() === null);
		return _el$27;
	})();
}
/**
* A dropdown's open state: closed by choosing or by Escape, both putting focus
* back on the toggle, since the option that had it is gone; and by a press
* anywhere outside it, which leaves focus where the press put it.
*/
function useDropdown() {
	const [open, setOpen] = createSignal(false);
	let root;
	let toggleButton;
	const closeToToggle = () => {
		toggleButton?.focus();
		setOpen(false);
	};
	createEffect(() => {
		if (!open()) return;
		const outside = (event) => {
			if (event.target instanceof Node && root?.contains(event.target) === true) return;
			setOpen(false);
		};
		const escape = (event) => {
			if (event.key !== "Escape") return;
			closeToToggle();
		};
		document.addEventListener("pointerdown", outside);
		document.addEventListener("keydown", escape);
		onCleanup(() => {
			document.removeEventListener("pointerdown", outside);
			document.removeEventListener("keydown", escape);
		});
	});
	return {
		open,
		toggle: () => {
			setOpen(!open());
		},
		close: closeToToggle,
		container: (element) => {
			root = element;
		},
		button: (element) => {
			toggleButton = element;
		}
	};
}
function ChevronDown() {
	return _tmpl$18$2();
}
/** One choice in a dropdown: what it is, its tag, and what is said of it on a line of its own. */
function OptionButton(props) {
	return (() => {
		var _el$41 = _tmpl$20$2(), _el$42 = _el$41.firstChild, _el$43 = _el$42.firstChild;
		_el$41.$$click = () => {
			props.onPick();
		};
		insert(_el$43, () => props.label);
		insert(_el$42, createComponent(Show, {
			get when() {
				return props.detail;
			},
			children: (detail) => (() => {
				var _el$45 = _tmpl$16$2();
				insert(_el$45, detail);
				return _el$45;
			})()
		}), null);
		insert(_el$41, createComponent(Show, {
			get when() {
				return props.tag !== void 0 || props.note !== void 0;
			},
			get children() {
				var _el$44 = _tmpl$19$2();
				insert(_el$44, createComponent(Show, {
					get when() {
						return props.tag;
					},
					children: (tag) => (() => {
						var _el$46 = _tmpl$21$2();
						insert(_el$46, tag);
						return _el$46;
					})()
				}), null);
				insert(_el$44, createComponent(Show, {
					get when() {
						return props.note;
					},
					children: (note) => (() => {
						var _el$47 = _tmpl$22$2();
						insert(_el$47, note);
						return _el$47;
					})()
				}), null);
				return _el$44;
			}
		}), null);
		createRenderEffect((_p$) => {
			var _v$27 = props.selected, _v$28 = !!props.mono;
			_v$27 !== _p$.e && setAttribute(_el$41, "aria-selected", _p$.e = _v$27);
			_v$28 !== _p$.t && _el$43.classList.toggle("is-mono", _p$.t = _v$28);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$41;
	})();
}
/**
* A name: a dropdown of the names offered, each with its tag, then a field
* for a name of one's own, which is the name chosen as soon as it is typed.
* Closed, it shows only the name chosen: where the name came from is said in
* the list.
* What is typed is kept as typed, so typing an offered name on the way to
* another does not empty the field; emptying it goes back to `initial`.
* `problem` is what is wrong with the name chosen, said under it.
*/
function NameChoice(props) {
	const dropdown = useDropdown();
	const id = createUniqueId();
	const [own, setOwn] = createSignal(props.options.some((option) => option.name === props.selected) ? "" : props.selected);
	const typed = (text) => {
		setOwn(text);
		props.onChange(text.trim() === "" ? props.initial : text);
	};
	return (() => {
		var _el$48 = _tmpl$25$2(), _el$49 = _el$48.firstChild;
		var _ref$3 = dropdown.container;
		typeof _ref$3 === "function" ? use(_ref$3, _el$48) : dropdown.container = _el$48;
		addEventListener(_el$49, "click", dropdown.toggle, true);
		var _ref$4 = dropdown.button;
		typeof _ref$4 === "function" ? use(_ref$4, _el$49) : dropdown.button = _el$49;
		setAttribute(_el$49, "aria-controls", id);
		insert(_el$49, createComponent(Show, {
			get when() {
				return props.selected !== "";
			},
			get fallback() {
				return _tmpl$26$1();
			},
			get children() {
				var _el$50 = _tmpl$23$2(), _el$51 = _el$50.firstChild;
				insert(_el$51, () => props.selected);
				return _el$50;
			}
		}), null);
		insert(_el$49, createComponent(ChevronDown, {}), null);
		insert(_el$48, createComponent(Show, {
			get when() {
				return dropdown.open();
			},
			get children() {
				var _el$52 = _tmpl$24$2(), _el$53 = _el$52.firstChild, _el$55 = _el$53.firstChild.nextSibling;
				setAttribute(_el$52, "id", id);
				insert(_el$52, createComponent(For, {
					get each() {
						return props.options;
					},
					children: (option) => createComponent(OptionButton, {
						get label() {
							return option.name;
						},
						get tag() {
							return option.tag;
						},
						get selected() {
							return option.name === props.selected;
						},
						mono: true,
						onPick: () => {
							setOwn("");
							props.onChange(option.name);
							dropdown.close();
						}
					})
				}), _el$53);
				_el$55.$$input = (event) => {
					typed(event.currentTarget.value);
				};
				createRenderEffect(() => setAttribute(_el$52, "aria-label", `${props.label} choices`));
				createRenderEffect(() => _el$55.value = own());
				return _el$52;
			}
		}), null);
		insert(_el$48, createComponent(Show, {
			get when() {
				return props.problem;
			},
			children: (problem) => (() => {
				var _el$57 = _tmpl$27$1();
				insert(_el$57, problem);
				return _el$57;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$29 = props.label, _v$30 = dropdown.open(), _v$31 = props.problem !== void 0;
			_v$29 !== _p$.e && setAttribute(_el$49, "aria-label", _p$.e = _v$29);
			_v$30 !== _p$.t && setAttribute(_el$49, "aria-expanded", _p$.t = _v$30);
			_v$31 !== _p$.a && setAttribute(_el$49, "aria-invalid", _p$.a = _v$31);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		return _el$48;
	})();
}
/**
* A pick: a dropdown of the sources' choices at the top, each tagged, then
* every other choice under `othersHeading`, then none where it is offered.
* Choosing never creates anything: `notListed` says where something not
* offered is added.
*/
function PickChoice(props) {
	const dropdown = useDropdown();
	const id = createUniqueId();
	const noneOption = () => props.none === void 0 ? null : {
		keys: [],
		label: props.none.label,
		tag: props.none.tag
	};
	const all = () => {
		const none = noneOption();
		return [
			...props.tagged,
			...props.others,
			...none === null ? [] : [none]
		];
	};
	const current = () => all().find((option) => isChosen(option, props.selected));
	const pick = (option) => {
		props.onChange(option.keys);
		dropdown.close();
	};
	const toggleLabel = (option) => option.keys.length === 0 ? props.none?.chosenLabel ?? option.label : `${props.chosenPrefix ?? ""}${option.label}`;
	return (() => {
		var _el$58 = _tmpl$25$2(), _el$59 = _el$58.firstChild;
		var _ref$5 = dropdown.container;
		typeof _ref$5 === "function" ? use(_ref$5, _el$58) : dropdown.container = _el$58;
		addEventListener(_el$59, "click", dropdown.toggle, true);
		var _ref$6 = dropdown.button;
		typeof _ref$6 === "function" ? use(_ref$6, _el$59) : dropdown.button = _el$59;
		setAttribute(_el$59, "aria-controls", id);
		insert(_el$59, createComponent(Show, {
			get when() {
				return current();
			},
			get fallback() {
				return (() => {
					var _el$62 = _tmpl$30$1();
					insert(_el$62, () => props.placeholder ?? "Nothing chosen");
					return _el$62;
				})();
			},
			children: (option) => (() => {
				var _el$63 = _tmpl$31$1(), _el$64 = _el$63.firstChild;
				insert(_el$64, () => toggleLabel(option()));
				insert(_el$63, createComponent(Show, {
					get when() {
						return option().tag;
					},
					children: (tag) => (() => {
						var _el$65 = _tmpl$21$2();
						insert(_el$65, tag);
						return _el$65;
					})()
				}), null);
				createRenderEffect(() => _el$64.classList.toggle("is-mono", !!(option().keys.length > 0)));
				return _el$63;
			})()
		}), null);
		insert(_el$59, createComponent(ChevronDown, {}), null);
		insert(_el$58, createComponent(Show, {
			get when() {
				return dropdown.open();
			},
			get children() {
				var _el$60 = _tmpl$29$1();
				setAttribute(_el$60, "id", id);
				insert(_el$60, createComponent(For, {
					get each() {
						return props.tagged;
					},
					children: (option) => createComponent(OptionButton, {
						get label() {
							return option.label;
						},
						get tag() {
							return option.tag;
						},
						get note() {
							return option.note;
						},
						get detail() {
							return option.detail;
						},
						get selected() {
							return isChosen(option, props.selected);
						},
						mono: true,
						onPick: () => {
							pick(option);
						}
					})
				}), null);
				insert(_el$60, createComponent(Show, {
					get when() {
						return props.others.length > 0;
					},
					get children() {
						return [(() => {
							var _el$61 = _tmpl$28$1();
							insert(_el$61, () => props.othersHeading);
							return _el$61;
						})(), createComponent(For, {
							get each() {
								return props.others;
							},
							children: (option) => createComponent(OptionButton, {
								get label() {
									return option.label;
								},
								get tag() {
									return option.tag;
								},
								get note() {
									return option.note;
								},
								get detail() {
									return option.detail;
								},
								get selected() {
									return isChosen(option, props.selected);
								},
								mono: true,
								onPick: () => {
									pick(option);
								}
							})
						})];
					}
				}), null);
				insert(_el$60, createComponent(Show, {
					get when() {
						return noneOption();
					},
					children: (none) => createComponent(OptionButton, {
						get label() {
							return none().label;
						},
						get tag() {
							return none().tag;
						},
						get selected() {
							return isChosen(none(), props.selected);
						},
						mono: false,
						onPick: () => {
							pick(none());
						}
					})
				}), null);
				insert(_el$60, createComponent(Show, {
					get when() {
						return props.notListed;
					},
					children: (text) => (() => {
						var _el$66 = _tmpl$32();
						insert(_el$66, text);
						return _el$66;
					})()
				}), null);
				createRenderEffect(() => setAttribute(_el$60, "aria-label", `${props.label} choices`));
				return _el$60;
			}
		}), null);
		insert(_el$58, createComponent(Show, {
			get when() {
				return props.problem;
			},
			children: (problem) => (() => {
				var _el$67 = _tmpl$27$1();
				insert(_el$67, problem);
				return _el$67;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$32 = props.label, _v$33 = dropdown.open(), _v$34 = props.problem !== void 0, _v$35 = props.disabled === true;
			_v$32 !== _p$.e && setAttribute(_el$59, "aria-label", _p$.e = _v$32);
			_v$33 !== _p$.t && setAttribute(_el$59, "aria-expanded", _p$.t = _v$33);
			_v$34 !== _p$.a && setAttribute(_el$59, "aria-invalid", _p$.a = _v$34);
			_v$35 !== _p$.o && (_el$59.disabled = _p$.o = _v$35);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0
		});
		return _el$58;
	})();
}
/**
* Other names: the names a committed node answers to beside its own, as
* Discovered as lists them, drawn under its name. Remove, a wastebasket, is
* offered only where `removable` says; a name removed reads as such and
* offers Undo. A name other repositories still read says which, since it
* stays while they do.
* Given only the other names, it draws nothing where there are none.
*/
function DiscoveredAs(props) {
	return createComponent(Show, {
		get when() {
			return props.names.length > 0;
		},
		get children() {
			var _el$68 = _tmpl$33();
			_el$68.firstChild;
			insert(_el$68, createComponent(For, {
				get each() {
					return props.names;
				},
				children: (entry) => (() => {
					var _el$70 = _tmpl$35(), _el$71 = _el$70.firstChild;
					insert(_el$71, () => entry.name);
					insert(_el$70, createComponent(Show, {
						get when() {
							return memo(() => !!(entry.keptBy !== void 0 && entry.keptBy.length > 0))() ? entry.keptBy : void 0;
						},
						children: (keptBy) => (() => {
							var _el$73 = _tmpl$36();
							_el$73.firstChild;
							insert(_el$73, () => listedNames(keptBy().map((reader) => reader.name)), null);
							return _el$73;
						})()
					}), null);
					insert(_el$70, createComponent(Show, {
						get when() {
							return entry.removable;
						},
						get children() {
							var _el$72 = _tmpl$34();
							_el$72.$$click = () => {
								props.onRemove(entry.name);
							};
							insert(_el$72, createComponent(Show, {
								get when() {
									return props.removed.has(entry.name);
								},
								get fallback() {
									return createComponent(TrashIcon, {});
								},
								children: "Undo"
							}));
							createRenderEffect((_p$) => {
								var _v$36 = `${props.removed.has(entry.name) ? "Keep" : "Remove"} ${entry.name}`, _v$37 = props.removed.has(entry.name) ? void 0 : `Remove ${entry.name}`;
								_v$36 !== _p$.e && setAttribute(_el$72, "aria-label", _p$.e = _v$36);
								_v$37 !== _p$.t && setAttribute(_el$72, "title", _p$.t = _v$37);
								return _p$;
							}, {
								e: void 0,
								t: void 0
							});
							return _el$72;
						}
					}), null);
					createRenderEffect(() => _el$70.classList.toggle("is-removed", !!props.removed.has(entry.name)));
					return _el$70;
				})()
			}), null);
			return _el$68;
		}
	});
}
var _tmpl$$4, _tmpl$2$4, _tmpl$3$4, _tmpl$4$4, _tmpl$5$4, _tmpl$6$3, _tmpl$7$3, _tmpl$8$3, _tmpl$9$3, _tmpl$0$3, _tmpl$1$3, _tmpl$10$3, _tmpl$11$2, _tmpl$12$2, _tmpl$13$2, _tmpl$14$2, _tmpl$15$2, _tmpl$16$2, _tmpl$17$2, _tmpl$18$2, _tmpl$19$2, _tmpl$20$2, _tmpl$21$2, _tmpl$22$2, _tmpl$23$2, _tmpl$24$2, _tmpl$25$2, _tmpl$26$1, _tmpl$27$1, _tmpl$28$1, _tmpl$29$1, _tmpl$30$1, _tmpl$31$1, _tmpl$32, _tmpl$33, _tmpl$34, _tmpl$35, _tmpl$36, pairFocusPending;
function init_question_shapes$1() {
	return (init_question_shapes$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_icons();
		init_dialog_focus();
		init_question_shapes();
		_tmpl$$4 = /*#__PURE__*/ template(`<details class="sources is-disagree"><summary>Sources disagree</summary><div class=sources-says><p>`);
		_tmpl$2$4 = /*#__PURE__*/ template(`<ul class=sources-cells>`);
		_tmpl$3$4 = /*#__PURE__*/ template(`<li>: <strong>`);
		_tmpl$4$4 = /*#__PURE__*/ template(`<div class=facts-row role=row><span class=facts-what role=rowheader><span class=facts-label></span></span><span class=facts-confirm role=cell></span><div class=facts-sources>`);
		_tmpl$5$4 = /*#__PURE__*/ template(`<span class=facts-mark>`);
		_tmpl$6$3 = /*#__PURE__*/ template(`<span class=facts-tag>`);
		_tmpl$7$3 = /*#__PURE__*/ template(`<span class="facts-tag is-status">`);
		_tmpl$8$3 = /*#__PURE__*/ template(`<span class=facts-sub>`);
		_tmpl$9$3 = /*#__PURE__*/ template(`<p class=facts-note>`);
		_tmpl$0$3 = /*#__PURE__*/ template(`<div class=facts role=table>`);
		_tmpl$1$3 = /*#__PURE__*/ template(`<div class=fold-row>`);
		_tmpl$10$3 = /*#__PURE__*/ template(`<button type=button class=step-row-open>`);
		_tmpl$11$2 = /*#__PURE__*/ template(`<span class=facts-answers><span class=segmented role=group><button type=button>Keep</button><button type=button>Drop`);
		_tmpl$12$2 = /*#__PURE__*/ template(`<span class=same-as-note><button type=button class=choice-link>Not the same`);
		_tmpl$13$2 = /*#__PURE__*/ template(`<button type=button class="choice-link same-as-link"aria-haspopup=dialog>Same as…`);
		_tmpl$14$2 = /*#__PURE__*/ template(`<div class=same-as-backdrop><div class=same-as-dialog role=dialog aria-modal=true tabindex=-1><h2></h2><div class=same-as-choices role=radiogroup></div><footer class=same-as-foot><button type=button class="button button--subtle">Cancel</button><button type=button class="button button--primary">Mark as the same`);
		_tmpl$15$2 = /*#__PURE__*/ template(`<label class=same-as-choice><input type=radio><span><span class=is-mono>`);
		_tmpl$16$2 = /*#__PURE__*/ template(`<span class=choice-detail>`);
		_tmpl$17$2 = /*#__PURE__*/ template(`<p class=same-as-says>`);
		_tmpl$18$2 = /*#__PURE__*/ template(`<svg aria-hidden=true width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.6><path d="M4 6l4 4 4-4">`);
		_tmpl$19$2 = /*#__PURE__*/ template(`<span class=choice-option-tags>`);
		_tmpl$20$2 = /*#__PURE__*/ template(`<button type=button role=option class=choice-option><span class=choice-option-what><span>`);
		_tmpl$21$2 = /*#__PURE__*/ template(`<span class=choice-tag>`);
		_tmpl$22$2 = /*#__PURE__*/ template(`<span class=choice-note>`);
		_tmpl$23$2 = /*#__PURE__*/ template(`<span class=choice-current><span class=is-mono>`);
		_tmpl$24$2 = /*#__PURE__*/ template(`<div class=choice-list role=listbox><label class=choice-own><span class=choice-heading>Or name it yourself</span><input class=is-mono placeholder="A new name">`);
		_tmpl$25$2 = /*#__PURE__*/ template(`<div class=choice><button type=button class=choice-toggle>`);
		_tmpl$26$1 = /*#__PURE__*/ template(`<span class="choice-current choice-nothing is-needed">Needs a name`);
		_tmpl$27$1 = /*#__PURE__*/ template(`<p class=choice-problem role=alert>`);
		_tmpl$28$1 = /*#__PURE__*/ template(`<span class=choice-heading>`);
		_tmpl$29$1 = /*#__PURE__*/ template(`<div class=choice-list role=listbox>`);
		_tmpl$30$1 = /*#__PURE__*/ template(`<span class="choice-current choice-nothing">`);
		_tmpl$31$1 = /*#__PURE__*/ template(`<span class=choice-current><span>`);
		_tmpl$32 = /*#__PURE__*/ template(`<span class=choice-hint>`);
		_tmpl$33 = /*#__PURE__*/ template(`<span class=discovered-as><span class=discovered-as-label>Other names`);
		_tmpl$34 = /*#__PURE__*/ template(`<button type=button class="choice-link discovered-as-remove">`);
		_tmpl$35 = /*#__PURE__*/ template(`<span class=discovered-as-name><code>`);
		_tmpl$36 = /*#__PURE__*/ template(`<span class=discovered-as-kept>Still read by `);
		pairFocusPending = false;
		delegateEvents(["click", "input"]);
	})))();
}
// src/topology/pipeline-edge-line.ts
/**
* The trigger's far end, the ref it targets where it names one, what the job
* sends, and, by name only, any variable left out as a likely secret. What it
* sends is shown because a changed value is a different deployment: it is
* what a practitioner reviews on a revision.
*/
function triggerEdgeLine(trigger) {
	const act = trigger.direction === "triggers" ? `Triggers ${trigger.farEndPipelineName}` : `Triggered by ${trigger.farEndPipelineName}`;
	return [trigger.targetRef === null ? act : `${act} at ${trigger.targetRef}`, ...sent(trigger)].join("; ");
}
/** What a trigger sends, and by name only what it withholds as a likely secret. */
function sent(trigger) {
	const parts = [];
	if (trigger.variables.length > 0) parts.push(`sends ${trigger.variables.map((variable) => `${variable.name}=${variable.value}`).join(", ")}`);
	if (trigger.excludedVariables.length > 0) parts.push(`withholds ${trigger.excludedVariables.map((name) => `\`${name}\``).join(", ")}, a likely secret`);
	return parts;
}
function deliveryEdgeLine(delivery) {
	return `Delivers to ${delivery.name} (${delivery.provider === null ? delivery.kind : `${delivery.provider} ${delivery.kind}`})`;
}
/** The account an authority's own value carries, read as the daemon reads it, or null where it carries none. */
function accountOfAuthority(kind, value) {
	return kind in RUNTIME_AUTHORITY_KINDS ? runtimeAuthorityAccount(kind, value)?.accountId ?? null : null;
}
/** The identity a job acts as, and the account its value carries where it carries one. */
function runsAsEdgeLine(runsAs) {
	const provider = RUNTIME_AUTHORITY_KINDS[runsAs.authorityKind]?.provider;
	const inAccount = runsAs.accountId === null || provider === void 0 ? "" : `, in ${accountName(provider, runsAs.accountId)}`;
	return `Acts as ${authorityKindName(runsAs.authorityKind)} ${runsAs.identifier}${inAccount}`;
}
/**
* A credential a practitioner holds for an Environment, as its `accessed_as`
* carries it: a credential name as a name the repository passes, never as a
* system the Environment connects to; an Identity with the account its value
* carries where it carries one; and the account the credential is used in,
* in its provider's words, beside either or alone.
*/
function accessedAsEdgeLine(accessedAs) {
	const { provider, identityKind, identifier, credentialName, credentialKind, account } = accessedAs;
	const own = identityKind === null || identifier === null ? null : accountOfAuthority(identityKind, identifier);
	const inAccount = own === null ? "" : `, in ${accountName(provider, own)}`;
	const identity = identityKind === null || identifier === null ? null : `${authorityKindName(identityKind)} ${identifier}${inAccount}`;
	const usedIn = account === null ? "" : `, in ${accountName(account.provider, account.accountId)}`;
	if (credentialName === null || credentialKind === null) return identity === null ? `Accessed in ${account === null ? "" : accountName(account.provider, account.accountId)}` : `Accessed as ${identity}${account === null ? "" : `, used in ${accountName(account.provider, account.accountId)}`}`;
	const name = `Accessed with ${authorityKindName(credentialKind)} ${credentialName}, a name the repository passes${usedIn}`;
	return identity === null ? name : `${name}, as ${identity}`;
}
function init_pipeline_edge_line() {
	return (init_pipeline_edge_line = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/runs-on-dialog.tsx
/** A templated surface's names, each shown once though a name and an alias may be one template. */
function shownNames(surface) {
	const names = templatedSurfaceNames(surface);
	return names.filter((name, index) => names.findIndex((other) => other.declared === name.declared) === index);
}
/** A name with what is missing marked, as found or as the values typed so far build it. */
function NamePreview(props) {
	return createComponent(For, {
		get each() {
			return shownNames(props.surface);
		},
		children: (name, index) => [memo(() => index() > 0 ? ", " : ""), createComponent(For, {
			get each() {
				return surfaceNamePreview(name, props.values);
			},
			children: (part) => (() => {
				var _el$ = _tmpl$$3();
				insert(_el$, () => part.text);
				createRenderEffect(() => _el$.classList.toggle("runs-on-missing", !!part.missing));
				return _el$;
			})()
		})]
	});
}
/**
* The dialog, "Where does <instance> run?". One choice at a time, in groups:
* "Found by the scan", "Already in your topology" (by kind, folding past
* `TOPOLOGY_LIST_FOLDS_ABOVE`, with a filter and "Show N more"), "Found by
* the scan, part of the name missing" (a field per missing part, between the
* fixed text around it, inferred values filled in and marked, and the name
* they build), and "Not listed" (Something new, a name and a kind), then
* Nowhere and Ignore placement where they are answers. The confirm button
* names the answer and waits for what it needs; Cancel and Escape change
* nothing.
*/
function RunsOnDialog(props) {
	let panel;
	trapDialogFocus(() => panel, props.onCancel);
	const id = createUniqueId();
	const [picked, setPicked] = createSignal(props.picked);
	const [values, setValues] = createSignal(new Map(props.templated.map((option) => [option.key, new Map(askedExpressions(templatedSurfaceNames(option.surface)).map(({ expression, inferred }) => [expression, option.values?.get(expression) ?? inferred ?? ""]))])));
	const types = handAddableSurfaceTypes();
	const [newName, setNewName] = createSignal("");
	const [newType, setNewType] = createSignal(null);
	const chosenType = () => {
		const index = newType();
		return index === null ? void 0 : types[index];
	};
	const valuesOf = (key) => values().get(key) ?? /* @__PURE__ */ new Map();
	const setValue = (key, expression, value) => {
		setValues((current) => new Map([...current, [key, new Map([...valuesOf(key), [expression, value]])]]));
	};
	const named = (option) => resolveSurfaceNames(option.surface, valuesOf(option.key));
	const optionNamed = (key) => [...props.found, ...props.topology].find((option) => option.key === key);
	/** What confirming answers, or why it cannot yet: the button names either. */
	const answer = () => {
		const choice = picked();
		if (choice === null) return {
			answer: null,
			label: "Choose where it runs"
		};
		if (choice === "nowhere") return {
			answer: { kind: "nowhere" },
			label: "Runs nowhere"
		};
		if (choice === "ignore") return {
			answer: { kind: "ignore" },
			label: "Ignore placement"
		};
		if (choice === "new") {
			const name = newName().trim();
			const type = chosenType();
			if (name === "") return {
				answer: null,
				label: "Name it to confirm"
			};
			if (type === void 0) return {
				answer: null,
				label: "Choose its kind to confirm"
			};
			return props.newProblem(name, type) === null ? {
				answer: {
					kind: "new",
					name,
					type
				},
				label: `Runs on ${name}`
			} : {
				answer: null,
				label: "Name it to confirm"
			};
		}
		if (choice.startsWith("named:")) {
			const key = choice.slice(6);
			const option = props.templated.find((found) => found.key === key);
			const resolved = option === void 0 ? null : named(option);
			return resolved?.ok === true ? {
				answer: {
					kind: "named",
					key,
					values: valuesOf(key)
				},
				label: `Runs on ${resolved.name}`
			} : {
				answer: null,
				label: "Fill in the name to confirm"
			};
		}
		const key = choice.slice(8);
		return {
			answer: {
				kind: "surface",
				key
			},
			label: `Runs on ${optionNamed(key)?.name ?? key}`
		};
	};
	const confirm = () => {
		const shown = answer();
		if (shown.answer !== null) props.onConfirm(shown.answer);
	};
	const radio = (value, content, detail, tag, note) => (() => {
		var _el$2 = _tmpl$3$3(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.firstChild;
		_el$3.addEventListener("change", () => {
			setPicked(value);
		});
		setAttribute(_el$3, "name", `${id}-choice`);
		_el$3.value = value;
		insert(_el$5, content);
		insert(_el$4, createComponent(Show, {
			when: detail,
			children: (text) => (() => {
				var _el$7 = _tmpl$4$3();
				insert(_el$7, text);
				return _el$7;
			})()
		}), null);
		insert(_el$2, createComponent(Show, {
			when: tag !== void 0 || note !== void 0,
			get children() {
				var _el$6 = _tmpl$2$3();
				insert(_el$6, createComponent(Show, {
					when: tag,
					children: (text) => (() => {
						var _el$8 = _tmpl$5$3();
						insert(_el$8, text);
						return _el$8;
					})()
				}), null);
				insert(_el$6, createComponent(Show, {
					when: note,
					children: (text) => (() => {
						var _el$9 = _tmpl$6$2();
						insert(_el$9, text);
						return _el$9;
					})()
				}), null);
				return _el$6;
			}
		}), null);
		createRenderEffect(() => _el$2.classList.toggle("is-picked", !!(picked() === value)));
		createRenderEffect(() => _el$3.checked = picked() === value);
		return _el$2;
	})();
	return (() => {
		var _el$0 = _tmpl$11$1(), _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$12 = _el$10.firstChild.nextSibling, _el$13 = _el$10.nextSibling, _el$32 = _el$13.nextSibling.firstChild, _el$33 = _el$32.nextSibling;
		var _ref$ = panel;
		typeof _ref$ === "function" ? use(_ref$, _el$1) : panel = _el$1;
		setAttribute(_el$1, "aria-labelledby", `${id}-title`);
		setAttribute(_el$10, "id", `${id}-title`);
		insert(_el$12, () => props.deployedName);
		setAttribute(_el$13, "aria-labelledby", `${id}-title`);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.found.length > 0;
			},
			get children() {
				var _el$14 = _tmpl$7$2();
				_el$14.firstChild;
				insert(_el$14, createComponent(For, {
					get each() {
						return props.found;
					},
					children: (option) => radio(`surface:${option.key}`, (() => {
						var _el$34 = _tmpl$12$1();
						insert(_el$34, () => option.name);
						return _el$34;
					})(), [option.kind, option.detail].filter((part) => part !== void 0 && part !== "").join(", "), option.tag, option.note)
				}), null);
				return _el$14;
			}
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.topology.length > 0;
			},
			get children() {
				var _el$16 = _tmpl$8$2();
				_el$16.firstChild;
				insert(_el$16, createComponent(TopologyList, {
					get options() {
						return props.topology;
					},
					get picked() {
						return picked();
					},
					radio
				}), null);
				return _el$16;
			}
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.templated.length > 0;
			},
			get children() {
				var _el$18 = _tmpl$9$2();
				_el$18.firstChild;
				insert(_el$18, createComponent(For, {
					get each() {
						return props.templated;
					},
					children: (option) => [memo(() => radio(`named:${option.key}`, (() => {
						var _el$35 = _tmpl$12$1();
						insert(_el$35, createComponent(NamePreview, {
							get surface() {
								return option.surface;
							},
							values: /* @__PURE__ */ new Map()
						}));
						return _el$35;
					})(), option.detail, option.tag)), createComponent(Show, {
						get when() {
							return picked() === `named:${option.key}`;
						},
						get children() {
							return createComponent(NameFields, {
								option,
								get values() {
									return valuesOf(option.key);
								},
								onValue: (expression, value) => {
									setValue(option.key, expression, value);
								}
							});
						}
					})]
				}), null);
				return _el$18;
			}
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.offersNew;
			},
			get children() {
				var _el$20 = _tmpl$1$2();
				_el$20.firstChild;
				insert(_el$20, () => radio("new", "Something new", void 0, void 0), null);
				insert(_el$20, createComponent(Show, {
					get when() {
						return picked() === "new";
					},
					get children() {
						var _el$22 = _tmpl$0$2(), _el$23 = _el$22.firstChild, _el$25 = _el$23.firstChild.nextSibling, _el$28 = _el$23.nextSibling.firstChild.nextSibling;
						_el$28.firstChild;
						_el$25.$$input = (event) => {
							setNewName(event.currentTarget.value);
						};
						_el$28.addEventListener("change", (event) => {
							setNewType(event.currentTarget.value === "" ? null : Number(event.currentTarget.value));
						});
						insert(_el$28, createComponent(For, {
							each: types,
							children: (type, index) => (() => {
								var _el$36 = _tmpl$13$1(), _el$37 = _el$36.firstChild, _el$39 = _el$37.nextSibling;
								_el$39.nextSibling;
								insert(_el$36, () => type.label, _el$37);
								insert(_el$36, () => type.resourceType, _el$39);
								createRenderEffect(() => _el$36.value = String(index()));
								return _el$36;
							})()
						}), null);
						insert(_el$22, createComponent(Show, {
							get when() {
								return memo(() => !!(newName().trim() === "" || chosenType() === void 0))() ? null : props.newProblem(newName().trim(), chosenType());
							},
							children: (problem) => (() => {
								var _el$40 = _tmpl$14$1();
								insert(_el$40, problem);
								return _el$40;
							})()
						}), null);
						createRenderEffect(() => _el$25.value = newName());
						createRenderEffect(() => _el$28.value = newType() === null ? "" : String(newType()));
						return _el$22;
					}
				}), null);
				return _el$20;
			}
		}), null);
		insert(_el$13, createComponent(Show, {
			get when() {
				return props.offersNowhere || props.offersIgnore;
			},
			get children() {
				var _el$30 = _tmpl$10$2();
				insert(_el$30, createComponent(Show, {
					get when() {
						return props.offersNowhere;
					},
					get children() {
						return radio("nowhere", "Nowhere: not running anywhere now", void 0, void 0);
					}
				}), null);
				insert(_el$30, createComponent(Show, {
					get when() {
						return props.offersIgnore;
					},
					get children() {
						return radio("ignore", "Ignore placement", "Set it aside until its name changes in the code", void 0);
					}
				}), null);
				return _el$30;
			}
		}), null);
		_el$32.$$click = () => {
			props.onCancel();
		};
		_el$33.$$click = confirm;
		insert(_el$33, () => answer().label);
		createRenderEffect(() => _el$33.disabled = answer().answer === null);
		return _el$0;
	})();
}
/**
* A templated surface's fields: a field per asked expression, "Value of
* <expression>", between the fixed text around it, an inferred value filled
* in and marked with where it was read, then the name the values build, and
* what is wrong with it where something is.
*/
function NameFields(props) {
	const names = shownNames(props.option.surface);
	const asked = askedExpressions(names);
	const resolved = () => resolveSurfaceNames(props.option.surface, props.values);
	const failure = () => {
		const result = resolved();
		return result.ok || result.failure.code === "missing" ? null : result.failure.message;
	};
	/** The fixed text either side of an expression's field, in the first name asking it, other missing parts as typed so far. */
	const around = (expression) => {
		const name = names.find((candidate) => candidate.parts.some((part) => part.kind === "asked" && part.expression === expression));
		if (name === void 0) return {
			before: "",
			after: ""
		};
		const at = name.parts.findIndex((part) => part.kind === "asked" && part.expression === expression);
		const preview = surfaceNamePreview(name, props.values);
		return {
			before: preview.slice(0, at).map((part) => part.text).join(""),
			after: preview.slice(at + 1).map((part) => part.text).join("")
		};
	};
	return (() => {
		var _el$41 = _tmpl$15$1(), _el$42 = _el$41.firstChild, _el$44 = _el$42.firstChild.nextSibling;
		insert(_el$41, createComponent(For, {
			each: asked,
			children: (entry, index) => {
				const inputId = createUniqueId();
				const inferred = () => entry.inferred !== null && props.values.get(entry.expression) === entry.inferred;
				return (() => {
					var _el$45 = _tmpl$18$1(), _el$46 = _el$45.firstChild, _el$48 = _el$46.firstChild.nextSibling, _el$49 = _el$46.nextSibling, _el$51 = _el$49.firstChild;
					setAttribute(_el$46, "for", inputId);
					insert(_el$48, () => entry.expression);
					insert(_el$49, createComponent(Show, {
						get when() {
							return around(entry.expression).before !== "";
						},
						get children() {
							var _el$50 = _tmpl$16$1();
							insert(_el$50, () => around(entry.expression).before);
							return _el$50;
						}
					}), _el$51);
					_el$51.$$input = (event) => {
						props.onValue(entry.expression, event.currentTarget.value);
					};
					use((element) => {
						if (index() === 0) queueMicrotask(() => {
							element.focus();
						});
					}, _el$51);
					setAttribute(_el$51, "id", inputId);
					insert(_el$49, createComponent(Show, {
						get when() {
							return around(entry.expression).after !== "";
						},
						get children() {
							var _el$52 = _tmpl$16$1();
							insert(_el$52, () => around(entry.expression).after);
							return _el$52;
						}
					}), null);
					insert(_el$45, createComponent(Show, {
						get when() {
							return inferred();
						},
						get children() {
							var _el$53 = _tmpl$17$1();
							_el$53.firstChild;
							insert(_el$53, () => entry.cites.length > 0 ? " from " : "", null);
							insert(_el$53, createComponent(For, {
								get each() {
									return entry.cites;
								},
								children: (cite, at) => [memo(() => at() > 0 ? ", " : ""), (() => {
									var _el$55 = _tmpl$19$1(), _el$56 = _el$55.firstChild;
									insert(_el$55, () => cite.sourceFile, _el$56);
									insert(_el$55, () => cite.sourceLine, null);
									return _el$55;
								})()]
							}), null);
							return _el$53;
						}
					}), null);
					createRenderEffect(() => _el$51.value = props.values.get(entry.expression) ?? "");
					return _el$45;
				})();
			}
		}), _el$42);
		insert(_el$44, createComponent(NamePreview, {
			get surface() {
				return props.option.surface;
			},
			get values() {
				return props.values;
			}
		}));
		insert(_el$41, createComponent(Show, {
			get when() {
				return failure();
			},
			children: (message) => (() => {
				var _el$57 = _tmpl$14$1();
				insert(_el$57, message);
				return _el$57;
			})()
		}), null);
		return _el$41;
	})();
}
/**
* "Already in your topology": every surface by kind. A short list shows every
* kind open; past `TOPOLOGY_LIST_FOLDS_ABOVE` each kind folds with its count,
* the picked one's kind open, a filter matches a name and opens every kind
* with a match, and an open kind shows its first few before "Show N more".
*/
function TopologyList(props) {
	const folds = props.options.length > 8;
	const kinds = [...new Set(props.options.map((option) => option.kind ?? ""))];
	const pickedOption = props.options.find((option) => props.picked === `surface:${option.key}`);
	const pickedKind = pickedOption === void 0 ? void 0 : pickedOption.kind ?? "";
	const [filter, setFilter] = createSignal("");
	const [open, setOpen] = createSignal(new Set(pickedKind === void 0 ? [] : [pickedKind]));
	const [uncapped, setUncapped] = createSignal(/* @__PURE__ */ new Set());
	const filtering = () => filter().trim() !== "";
	const matching = (kind) => {
		const needle = filter().trim().toLowerCase();
		return props.options.filter((option) => (option.kind ?? "") === kind && (needle === "" || option.name.toLowerCase().includes(needle) || (option.detail ?? "").toLowerCase().includes(needle)));
	};
	const isOpen = (kind) => !folds || filtering() || open().has(kind);
	const visible = (kind) => !folds || uncapped().has(kind) ? matching(kind) : matching(kind).slice(0, SHOWN_PER_KIND);
	const toggle = (kind) => {
		setOpen((current) => {
			const next = new Set(current);
			if (!next.delete(kind)) next.add(kind);
			return next;
		});
	};
	return [
		createComponent(Show, {
			when: folds,
			get children() {
				var _el$58 = _tmpl$20$1();
				_el$58.$$input = (event) => {
					setFilter(event.currentTarget.value);
				};
				createRenderEffect(() => _el$58.value = filter());
				return _el$58;
			}
		}),
		createComponent(For, {
			get each() {
				return kinds.filter((kind) => matching(kind).length > 0);
			},
			children: (kind) => (() => {
				var _el$60 = _tmpl$24$1();
				insert(_el$60, createComponent(Show, {
					when: folds,
					get fallback() {
						return createComponent(Show, {
							when: kind !== "",
							get children() {
								var _el$68 = _tmpl$25$1();
								insert(_el$68, kind);
								return _el$68;
							}
						});
					},
					get children() {
						var _el$61 = _tmpl$22$1(), _el$62 = _el$61.firstChild, _el$63 = _el$62.nextSibling;
						_el$61.$$click = () => {
							toggle(kind);
						};
						insert(_el$61, kind === "" ? "Others" : kind, _el$62);
						insert(_el$63, () => matching(kind).length);
						createRenderEffect(() => setAttribute(_el$61, "aria-expanded", isOpen(kind)));
						return _el$61;
					}
				}), null);
				insert(_el$60, createComponent(Show, {
					get when() {
						return isOpen(kind);
					},
					get children() {
						return [createComponent(For, {
							get each() {
								return visible(kind);
							},
							children: (option) => props.radio(`surface:${option.key}`, (() => {
								var _el$69 = _tmpl$12$1();
								insert(_el$69, () => option.name);
								return _el$69;
							})(), option.detail, option.tag)
						}), createComponent(Show, {
							get when() {
								return matching(kind).length > visible(kind).length;
							},
							get children() {
								var _el$64 = _tmpl$23$1(), _el$67 = _el$64.firstChild.nextSibling;
								_el$67.nextSibling;
								_el$64.$$click = () => {
									setUncapped((current) => /* @__PURE__ */ new Set([...current, kind]));
								};
								insert(_el$64, () => matching(kind).length - visible(kind).length, _el$67);
								return _el$64;
							}
						})];
					}
				}), null);
				return _el$60;
			})()
		}),
		createComponent(Show, {
			get when() {
				return memo(() => !!filtering())() && kinds.every((kind) => matching(kind).length === 0);
			},
			get children() {
				return _tmpl$21$1();
			}
		})
	];
}
var _tmpl$$3, _tmpl$2$3, _tmpl$3$3, _tmpl$4$3, _tmpl$5$3, _tmpl$6$2, _tmpl$7$2, _tmpl$8$2, _tmpl$9$2, _tmpl$0$2, _tmpl$1$2, _tmpl$10$2, _tmpl$11$1, _tmpl$12$1, _tmpl$13$1, _tmpl$14$1, _tmpl$15$1, _tmpl$16$1, _tmpl$17$1, _tmpl$18$1, _tmpl$19$1, _tmpl$20$1, _tmpl$21$1, _tmpl$22$1, _tmpl$23$1, _tmpl$24$1, _tmpl$25$1, SHOWN_PER_KIND;
function init_runs_on_dialog() {
	return (init_runs_on_dialog = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_dialog_focus();
		_tmpl$$3 = /*#__PURE__*/ template(`<span>`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<span class=runs-on-choice-tags>`);
		_tmpl$3$3 = /*#__PURE__*/ template(`<label class=runs-on-choice><input type=radio><span class=runs-on-choice-what><span class=runs-on-choice-name>`);
		_tmpl$4$3 = /*#__PURE__*/ template(`<span class=runs-on-choice-detail>`);
		_tmpl$5$3 = /*#__PURE__*/ template(`<span class=runs-on-choice-tag>`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<span class=runs-on-choice-note>`);
		_tmpl$7$2 = /*#__PURE__*/ template(`<section class=runs-on-group><h3 class=runs-on-group-head>Found by the scan`);
		_tmpl$8$2 = /*#__PURE__*/ template(`<section class=runs-on-group><h3 class=runs-on-group-head>Already in your topology`);
		_tmpl$9$2 = /*#__PURE__*/ template(`<section class=runs-on-group><h3 class=runs-on-group-head>Found by the scan, part of the name missing`);
		_tmpl$0$2 = /*#__PURE__*/ template(`<div class=runs-on-new><label class=runs-on-field><span>Name</span><input class=is-mono></label><label class=runs-on-field><span>Kind</span><select><option value disabled>Choose a kind`);
		_tmpl$1$2 = /*#__PURE__*/ template(`<section class=runs-on-group><h3 class=runs-on-group-head>Not listed`);
		_tmpl$10$2 = /*#__PURE__*/ template(`<section class=runs-on-group>`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<div class=review-summary-backdrop><div class="review-summary runs-on-dialog"role=dialog aria-modal=true tabindex=-1><h2>Where does <code></code> run?</h2><div class=runs-on-groups role=radiogroup></div><footer class=runs-on-foot><button type=button class="button button--subtle">Cancel</button><button type=button class="button button--primary">`);
		_tmpl$12$1 = /*#__PURE__*/ template(`<code>`);
		_tmpl$13$1 = /*#__PURE__*/ template(`<option> (<!>)`);
		_tmpl$14$1 = /*#__PURE__*/ template(`<p class=form-message role=alert>`);
		_tmpl$15$1 = /*#__PURE__*/ template(`<div class=runs-on-fill><p class=runs-on-will-be aria-live=polite>The name will be <code>`);
		_tmpl$16$1 = /*#__PURE__*/ template(`<span class=runs-on-fixed>`);
		_tmpl$17$1 = /*#__PURE__*/ template(`<span class=runs-on-inferred>Inferred by discovery`);
		_tmpl$18$1 = /*#__PURE__*/ template(`<div class=runs-on-fill-row><label>Value of <code></code></label><span class=runs-on-fill-line><input class=is-mono>`);
		_tmpl$19$1 = /*#__PURE__*/ template(`<code>:`);
		_tmpl$20$1 = /*#__PURE__*/ template(`<input class=runs-on-filter type=search placeholder="Filter by name"aria-label="Filter surfaces already in your topology">`);
		_tmpl$21$1 = /*#__PURE__*/ template(`<p class=entry-muted>No surface matches.`);
		_tmpl$22$1 = /*#__PURE__*/ template(`<button type=button class=runs-on-kind-head> <span class=runs-on-count>`);
		_tmpl$23$1 = /*#__PURE__*/ template(`<button type=button class="choice-link runs-on-more">Show <!> more`);
		_tmpl$24$1 = /*#__PURE__*/ template(`<div class=runs-on-kind>`);
		_tmpl$25$1 = /*#__PURE__*/ template(`<h4 class=runs-on-kind-head>`);
		SHOWN_PER_KIND = 8;
		delegateEvents(["input", "click"]);
	})))();
}
// src/topology/runs-on.ts
/** A templated surface's kind, as the dialog says it: "Kubernetes cluster". */
function templatedKind(surface) {
	return executionSurfaceLabel(surface.sourceKind, surface.resourceType) ?? surface.resourceType;
}
/** The sources naming a surface as where the Instance runs. */
function sourcesNaming(draft, entryKey, rowId, key) {
	const value = pickValueOf(draft, entryKey, runsOnValueId(rowId));
	return SOURCE_ORDER.filter((source) => {
		const keys = value[source];
		return keys !== void 0 && keys.length === 1 && keys[0] === key;
	});
}
/**
* A surface's kind, as the line and the dialog say it: what is committed of
* it, else what its choice says it is before where it is declared; nothing
* where neither says, rather than a word standing in for it.
*/
function kindOf(draft, choice) {
	const said = draft.surfaces.find((surface) => surface.cloudResourceKey === choice.key)?.surfaceLabel ?? choice.detail?.split(", ")[0];
	return said === void 0 || said === "" ? void 0 : said;
}
/** Where a choice was declared, from what its choice says after its kind. */
function detailOf(choice) {
	const rest = (choice.detail ?? "").split(", ").slice(1).join(", ");
	return rest === "" ? void 0 : rest;
}
/**
* What the dialog lists: the surfaces a source names, tagged with each, in
* "Found by the scan"; every other surface the pick can take in "Already in
* your topology"; and every surface whose name is still a template that this
* Instance's Runs on can name (`templatedSurfacesFor`), only ever there,
* with the values already given it. It opens on the answer as it stands.
*/
function runsOnOffer(draft, entryKey, rowId) {
	const value = pickValueOf(draft, entryKey, runsOnValueId(rowId));
	const templated = templatedSurfacesFor(draft, entryKey, rowId);
	const placed = instancesOf(draft, entryKey).find((found) => found.instance.rowId === rowId);
	if (placed === void 0) throw new TypeError(`no Instance ${rowId} on ${entryKey}`);
	const { namingKey } = placed;
	const templatedKeys = new Set(templated.map((surface) => surface.cloudResourceKey));
	const choices = runsOnPickChoices(draft, entryKey, rowId).filter((choice) => !templatedKeys.has(choice.key));
	const replaced = value.discoveredReplacesChoice === true && value.start !== null && value.start.length > 0 ? choices.find((choice) => sameKeys([choice.key], value.start))?.name : void 0;
	const option = (choice, sources) => ({
		key: choice.key,
		name: choice.name,
		kind: kindOf(draft, choice),
		detail: detailOf(choice),
		tag: sources.length === 0 ? draft.surfaces.some((surface) => surface.cloudResourceKey === choice.key) ? "LOCAL" : void 0 : sources.map((source) => source.toUpperCase()).join(" · "),
		note: replaced !== void 0 && sources.includes("discovered") && !sameKeys([choice.key], value.start) ? `Would replace ${replaced}` : void 0
	});
	const linked = linkedPlacement(draft, entryKey, rowId);
	const sourced = choices.flatMap((choice) => {
		const sources = sourcesNaming(draft, entryKey, rowId, choice.key);
		return sources.length === 0 ? [] : [option(choice, sources)];
	});
	const found = linked === null ? sourced : [...sourced.filter((choice) => choice.key !== linked.cloudResourceKey), {
		...sourced.find((choice) => choice.key === linked.cloudResourceKey),
		...linkedOption(linked)
	}];
	const named = new Set(found.map((choice) => choice.key));
	const chosen = pickChosen(draft, entryKey, runsOnValueId(rowId));
	const naming = placementNaming(draft, entryKey, rowId);
	const [key] = chosen ?? [];
	const picked = naming?.setAside === true && chosen === null ? "ignore" : chosen === null || chosen.length > 1 ? null : key === void 0 ? "nowhere" : templatedKeys.has(key) ? surfaceValues(draft, namingKey, key) !== null ? `named:${key}` : null : `surface:${key}`;
	return {
		found,
		topology: choices.filter((choice) => !named.has(choice.key)).map((choice) => option(choice, [])),
		templated: templated.map((surface) => ({
			key: surface.cloudResourceKey,
			surface: surface.surface,
			detail: `${templatedKind(surface.surface)}, declared in ${surface.surface.root}`,
			tag: surface.own ? "DISCOVERED" : void 0,
			values: surfaceValues(draft, namingKey, surface.cloudResourceKey)
		})),
		offersNowhere: value.offersNone,
		offersIgnore: naming !== null && placed.environmentKey !== null,
		picked
	};
}
/** A linked placement's surface, as "Found by the scan" offers it: its declaring entry's name and kind for it, tagged as discovery's. */
function linkedOption(linked) {
	return {
		key: linked.cloudResourceKey,
		name: linked.name,
		kind: linked.kind,
		tag: "DISCOVERED"
	};
}
/** Writes the dialog's answer through the draft's writers. */
function answerRunsOn(draft, entryKey, rowId, answer) {
	const valueId = runsOnValueId(rowId);
	switch (answer.kind) {
		case "surface": return choosePick(draft, entryKey, valueId, [answer.key]);
		case "nowhere": return choosePick(draft, entryKey, valueId, []);
		case "ignore": return setPlacementAside(draft, entryKey, rowId);
		case "named": return nameSurface(draft, entryKey, rowId, answer.values, answer.key);
		case "new": return addSurface(draft, entryKey, rowId, answer.name, answer.type);
	}
}
/**
* What the line under an Instance's name says: "Select where this Instance
* runs", needed to confirm where its placement is a row to decide; or "Runs
* on" the surface, its kind and where the answer came from: the sources
* naming it, or the practitioner where they chose or named it. A Core
* Infrastructure's Instance on a surface an Environment's Instance is also
* placed on, which is named there, says it waits on that naming until
* another answer is chosen.
*/
function runsOnLine(draft, entryKey, rowId) {
	const chosen = pickChosen(draft, entryKey, runsOnValueId(rowId));
	const waits = instancesOf(draft, entryKey).find((placed) => placed.instance.rowId === rowId)?.instance.runsOn.waitsOnNaming;
	if (chosen === null && waits !== void 0) return {
		kind: "waits",
		found: waits.found,
		environmentName: waits.environmentName
	};
	const linked = linkedPlacement(draft, entryKey, rowId);
	if (linked?.startsHere === true && chosen !== null && sameKeys(chosen, [linked.cloudResourceKey])) return {
		kind: "answered",
		name: linked.name,
		surfaceKind: linked.kind,
		tag: SOURCE_LABELS.discovered
	};
	const naming = placementNaming(draft, entryKey, rowId);
	if (chosen === null || naming !== null && !naming.answered && sameKeys(chosen, [naming.needsName.cloudResourceKey])) {
		const dropped = rowEffective(draft, rowOf(draft, entryKey, rowId)) === "drop";
		const value = pickValueOf(draft, entryKey, runsOnValueId(rowId));
		const waitsElsewhere = instancesOf(draft, entryKey).find((placed) => placed.instance.rowId === rowId)?.instance.runsOn.waitsOn !== void 0;
		const named = chosen === null && naming === null && !waitsElsewhere && [
			value.team,
			value.local,
			value.discovered
		].some((keys) => keys !== void 0 && keys.length > 0);
		return {
			kind: "unanswered",
			needed: !dropped && (named || unresolvedPlacements(draft, entryKey).some((placement) => placement.rowId === rowId)),
			setAside: naming?.setAside === true
		};
	}
	if (chosen.length === 0) return {
		kind: "answered",
		name: "Nowhere",
		surfaceKind: void 0,
		tag: tagOf(draft, entryKey, rowId, chosen)
	};
	const offered = runsOnPickChoices(draft, entryKey, rowId);
	const choices = chosen.map((key) => offered.find((found) => found.key === key) ?? null);
	const kinds = new Set(choices.map((choice) => choice === null ? void 0 : kindOf(draft, choice)));
	const [surfaceKind] = kinds.size === 1 ? [...kinds] : [void 0];
	return {
		kind: "answered",
		name: listedNames(choices.map((choice, index) => choice?.name ?? chosen[index] ?? "")),
		surfaceKind,
		tag: tagOf(draft, entryKey, rowId, chosen)
	};
}
/** Where an answer came from: the sources reading it, else the practitioner. */
function tagOf(draft, entryKey, rowId, chosen) {
	const value = pickValueOf(draft, entryKey, runsOnValueId(rowId));
	const sources = SOURCE_ORDER.filter((source) => value[source] !== void 0 && sameKeys(value[source] ?? [], chosen));
	return sources.length === 0 ? "Picked by you" : sources.map((source) => SOURCE_LABELS[source]).join(" · ");
}
var SOURCE_ORDER;
function init_runs_on() {
	return (init_runs_on = __esmMin((() => {
		init_src();
		init_entry_draft();
		init_question_shapes();
		SOURCE_ORDER = [
			"team",
			"local",
			"discovered"
		];
	})))();
}
// src/topology/pending-review-context.tsx
function PendingReviewProvider(props) {
	return createComponent(PendingReviewContext.Provider, {
		get value() {
			return props.value;
		},
		get children() {
			return props.children;
		}
	});
}
function usePendingReview() {
	const value = useContext(PendingReviewContext);
	if (value === void 0) throw new TypeError("Topology pending-review context is unavailable.");
	return value;
}
var PendingReviewContext;
function init_pending_review_context() {
	return (init_pending_review_context = __esmMin((() => {
		init_web();
		init_solid();
		PendingReviewContext = createContext();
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
		var _el$ = _tmpl$$2();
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
						var _el$47 = _tmpl$$2();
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
					var _el$21 = _tmpl$7$1(), _el$23 = _el$21.firstChild.nextSibling, _el$24 = _el$23.firstChild;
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
							return _tmpl$6$1();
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
					var _el$26 = _tmpl$0$1(), _el$28 = _el$26.firstChild.nextSibling;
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
							var _el$29 = _tmpl$9$1(), _el$30 = _el$29.firstChild;
							_el$30.addEventListener("change", (event) => {
								change({ applicationKey: event.currentTarget.value });
							});
							insert(_el$30, createComponent(Show, {
								get when() {
									return props.node.kind === "service" || original().applicationKey === "";
								},
								get children() {
									return _tmpl$8$1();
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
									var _el$35 = _tmpl$1$1(), _el$36 = _el$35.firstChild;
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
									var _el$38 = _tmpl$10$1();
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
													var _el$72 = _tmpl$$2();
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
var _tmpl$$2, _tmpl$2$2, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, _tmpl$31;
function init_node_edit_panel() {
	return (init_node_edit_panel = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_icons();
		init_hand_edit_client();
		init_node_edit();
		_tmpl$$2 = /*#__PURE__*/ template(`<span>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<small class="topology-details-note topology-details-note--locked"><span>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<span class=topology-details-none>None`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<div class=topology-placement-comparison><dl><div><dt>Downloaded Team</dt><dd></dd></div><div><dt>Saved on this device</dt><dd></dd></div></dl><small class=topology-details-note>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<div class=field><input id=edit-name type=text autocomplete=off aria-labelledby=edit-name-label>`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<small class=topology-details-note>A rescan reading one of these still matches this node.`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<div><dt>Also known as</dt><dd><ul class=topology-chips aria-label="Also known as">`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<option value>None`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<div class=field><select id=edit-application aria-labelledby=edit-application-label>`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<div><dt id=edit-application-label>Application</dt><dd>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<div class=field><select id=edit-repository aria-labelledby=edit-repository-label><option value>None`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<small class=topology-details-note>`);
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
					var _el$4 = _tmpl$$1();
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
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1;
function init_node_history() {
	return (init_node_history = __esmMin((() => {
		init_web();
		init_solid();
		init_node_edit();
		init_removed_wording();
		init_taken_out_client();
		_tmpl$$1 = /*#__PURE__*/ template(`<button type=button class=topology-link-button>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<div class=topology-history aria-labelledby=topology-history-title><div class=topology-details-block-head><h4 id=topology-history-title>History</h4></div><ol class=topology-timeline></ol><div aria-live=polite>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle topology-history-undo">Undo`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<li><div class=topology-timeline-text><span></span><small>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p>`);
		delegateEvents(["click"]);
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
// src/topology/provider-icons.ts
/** The kind mark painted for a node whose identity is not a provider image. */
function nodeIdentityGlyph(input) {
	return input.glyph ?? (input.image === void 0 ? KIND_GLYPHS[input.kind] : void 0);
}
function canonicalProvider(provider) {
	const normalized = provider.trim().toLowerCase();
	return PROVIDER_ALIASES[normalized] ?? normalized;
}
function singleKnownProvider(providers) {
	const canonical = [...new Set(providers.map(canonicalProvider))];
	if (canonical.length !== 1) return void 0;
	const provider = canonical[0];
	if (provider === void 0) return void 0;
	return PROVIDER_ICON_URLS[provider] !== void 0 ? provider : void 0;
}
function providerIconUrl(provider, _theme) {
	if (provider === void 0) return void 0;
	const canonical = canonicalProvider(provider);
	return PROVIDER_ICON_URLS[canonical];
}
/** Title-case a provider identifier for chips and details. */
function providerDisplayLabel(provider) {
	const canonical = canonicalProvider(provider);
	const known = PROVIDER_DISPLAY_LABELS[canonical];
	if (known !== void 0) return known;
	if (provider.length === 0) return provider;
	return `${provider.slice(0, 1).toLocaleUpperCase()}${provider.slice(1)}`;
}
/** Distinguish a node's provider identity from its provider associations. */
function providerDetailLabel(kind) {
	return kind === "identity" || kind === "system_ref" ? "Provider" : "Associated providers";
}
/**
* GitHub and GitLab hosts in a repo key are the repo's identity, not a
* guess from a mixed cloud list. Other kinds do not infer from keys.
*/
function inferredVcsHost(entityKey) {
	const key = entityKey.toLowerCase();
	if (key.includes("github")) return "github";
	if (key.includes("gitlab")) return "gitlab";
}
function knownProviderForNode(providers, identity) {
	if (identity.kind === "repo" && identity.entityKey !== void 0) {
		const host = inferredVcsHost(identity.entityKey);
		if (host !== void 0) return host;
	}
	return identity.kind === "identity" || identity.kind === "system_ref" ? singleKnownProvider(providers) : void 0;
}
/** Disc color for a node that shows a provider mark. */
function providerNodeColor(provider) {
	if (provider === void 0) return void 0;
	return PROVIDER_NODE_COLORS[canonicalProvider(provider)];
}
function iconForNode(providers, theme, identity) {
	return providerIconUrl(knownProviderForNode(providers, identity), theme);
}
var KIND_GLYPHS, PROVIDER_ICON_URLS, PROVIDER_ALIASES, PROVIDER_NODE_COLORS, PROVIDER_DISPLAY_LABELS;
function init_provider_icons() {
	return (init_provider_icons = __esmMin((() => {
		init_aws();
		init_github();
		init_gitlab();
		init_kubernetes();
		KIND_GLYPHS = {
			application: "A",
			environment: "E",
			service: "S",
			service_instance: "I",
			identity: "Id",
			system_ref: "C",
			repo: "R",
			deployed_resource: "D",
			execution_surface: "X",
			declared_resource: "SR"
		};
		PROVIDER_ICON_URLS = {
			aws: aws_default,
			github: github_default,
			gitlab: gitlab_default,
			kubernetes: kubernetes_default
		};
		PROVIDER_ALIASES = {
			git: "github",
			k8s: "kubernetes"
		};
		PROVIDER_NODE_COLORS = {
			aws: "#ED7100",
			github: "#181717",
			gitlab: "#E24329",
			kubernetes: "#326CE5"
		};
		PROVIDER_DISPLAY_LABELS = {
			aws: "AWS",
			github: "GitHub",
			gitlab: "GitLab",
			kubernetes: "Kubernetes",
			gcp: "GCP"
		};
	})))();
}
// src/topology/rendering-decisions.ts
/** Select the Sigma node program from the projected node identity. */
function nodeProgramType(node) {
	return node.image === void 0 ? "glyph" : "icon";
}
/** Read the required projected node color used by canvas rendering. */
function requiredRendererNodeColor(value) {
	if (typeof value !== "string" || value.trim().length === 0) throw new TypeError("Topology renderer node has an invalid or missing color.");
	return value;
}
/** Whether the graph should suppress optional dense-graph work. */
function isDenseGraph(nodeCount) {
	return nodeCount > 250;
}
/**
* Whether Sigma should keep a node's caption visible.
*
* Service instances and repositories share short names and sit in the
* crowded middle of the graph. Their labels stay off until hover or
* selection. Deployed-resource names appear only on hover because they
* are often too long to show across the graph. Application, Environment,
* Service, and connected-system labels remain visible when not dense.
*/
function shouldForceNodeLabel(input) {
	if (input.kind === "deployed_resource") return input.hovered;
	if (input.hovered || input.selected) return true;
	if (input.dense) return false;
	return input.kind !== "service_instance" && input.kind !== "repo";
}
/** Retain interaction state only while its node remains in the visible graph. */
function retainVisibleNodeKey(key, visibleKeys) {
	return key !== null && visibleKeys.has(key) ? key : null;
}
/**
* Find the midpoint of the quadratic curve used by Sigma's curved edge.
*/
function curvedRelationshipMidpoint(source, target, curvature) {
	const centerX = (source.x + target.x) / 2;
	const centerY = (source.y + target.y) / 2;
	const controlX = centerX + (target.y - source.y) * curvature;
	const controlY = centerY - (target.x - source.x) * curvature;
	return {
		x: .25 * source.x + .5 * controlX + .25 * target.x,
		y: .25 * source.y + .5 * controlY + .25 * target.y
	};
}
/**
* Decide whether a relationship has enough room for a label and where that
* label belongs.
*/
function relationshipLabelPlacement(source, target, curvature) {
	const availableWidth = Math.hypot(target.x - source.x, target.y - source.y) - source.size - target.size - 12;
	if (availableWidth < 48) return null;
	return {
		...curvedRelationshipMidpoint(source, target, curvature),
		availableWidth: Math.min(150, availableWidth)
	};
}
function init_rendering_decisions() {
	return (init_rendering_decisions = __esmMin((() => {})))();
}
// src/topology/projection.ts
function unlinked(node) {
	return node.kind === "service_instance" && node.serviceKey === null;
}
/**
* Convert one page-model node into Sigma-compatible node attributes.
*/
function projectNode(node, degrees, presentation) {
	const importance = importanceOf(node.kind, degrees.get(node.key));
	const identity = {
		kind: node.kind,
		entityKey: node.entityKey
	};
	const image = node.kind === "deployed_resource" ? node.resource === void 0 ? void 0 : cloudResourceIconUrl(node.resource.resourceType) : iconForNode(node.providers, presentation.theme, identity);
	const rendererIdentity = image === void 0 ? { glyph: KIND_GLYPHS[node.kind] } : { image };
	return {
		...node,
		...rendererIdentity,
		/**
		* The force layout replaces these initial coordinates before Sigma draws
		* the graph. They are present here because Graphology and Sigma require
		* finite coordinates on every node.
		*/
		x: 0,
		y: 0,
		size: importance.size,
		dependents: importance.dependents,
		dependencies: importance.dependencies,
		importance: importance.score,
		color: unlinked(node) ? presentation.unlinkedColor : (node.kind === "deployed_resource" ? void 0 : providerNodeColor(knownProviderForNode(node.providers, identity))) ?? presentation.nodeColors[node.kind],
		borderColor: presentation.nodeBorderColor
	};
}
/**
* Convert one page-model relationship into Sigma-compatible edge attributes.
*/
function projectEdge(edge, presentation) {
	return {
		...edge,
		color: presentation.edgeColor,
		size: presentation.edgeSize
	};
}
/**
* Produce the graph that Graphology and Sigma render.
*
* `visible` is already focused and filtered. `wholeEstate` must be the
* unfiltered committed graph returned by the topology API.
*/
function projectRendererGraph(visible, wholeEstate, presentation) {
	const estateDegrees = countDegrees(wholeEstate.edges);
	return {
		nodes: visible.nodes.map((node) => projectNode(node, estateDegrees, presentation)),
		edges: visible.edges.map((edge) => projectEdge(edge, presentation))
	};
}
function init_projection() {
	return (init_projection = __esmMin((() => {
		init_importance();
		init_cloud_resource_icons();
		init_provider_icons();
	})))();
}
// src/topology/resource-cost.tsx
function ResourceCost(props) {
	const [value, setValue] = createSignal();
	createEffect(() => {
		const { bindingId, sourceAddress, discriminator } = props.resource;
		setValue(void 0);
		let stopped = false;
		let controller;
		let timer;
		const poll = async () => {
			controller = new AbortController();
			const result = await props.sender({
				method: "GET",
				path: topologyAnalyzeResourcePath(bindingId, sourceAddress, discriminator),
				schema: analyzeResourceSummaryResponseSchema,
				attempted: "read attributed resource cost",
				signal: controller.signal
			});
			if (!stopped) setValue(() => result);
			if (!stopped) timer = setTimeout(() => {
				poll();
			}, 2500);
		};
		poll();
		onCleanup(() => {
			stopped = true;
			controller?.abort();
			if (timer !== void 0) clearTimeout(timer);
		});
	});
	const summary = () => {
		const current = value();
		return current?.ok === true ? current.value.value : void 0;
	};
	return (() => {
		var _el$ = _tmpl$9();
		_el$.firstChild;
		insert(_el$, createComponent(Show, {
			get when() {
				return value() === void 0;
			},
			get children() {
				return _tmpl$();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return value()?.ok === false;
			},
			get children() {
				return _tmpl$2();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return summary()?.status === "not_analyzed";
			},
			get children() {
				return _tmpl$3();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return summary()?.status === "pending";
			},
			get children() {
				return _tmpl$4();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return summary()?.status === "needs_recomputation";
			},
			get children() {
				return _tmpl$5();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return summary()?.status === "failed";
			},
			get children() {
				return _tmpl$6();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return memo(() => summary()?.status === "complete")() && summary()?.periods.length === 0;
			},
			get children() {
				return _tmpl$7();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return memo(() => !!(summary()?.status === "complete" && summary()?.periods.length !== 0 && summary()?.periods.some((period) => period.completeThrough !== null)))() && summary()?.periods.every((period) => period.amounts.length === 0);
			},
			get children() {
				return _tmpl$8();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return summary()?.status === "complete";
			},
			get children() {
				return createComponent(For, {
					get each() {
						return summary()?.periods;
					},
					children: (period) => (() => {
						var _el$1 = _tmpl$1();
						insert(_el$1, createComponent(For, {
							get each() {
								return period.amounts;
							},
							children: (amount) => (() => {
								var _el$11 = _tmpl$10(), _el$12 = _el$11.firstChild;
								_el$12.nextSibling;
								insert(_el$12, () => formatAttributedCostAmount(amount.currency, amount.billed, amount.effective));
								insert(_el$11, () => subjectCostDateRange(period.billingPeriod, period.completeThrough), null);
								return _el$11;
							})()
						}), null);
						insert(_el$1, createComponent(Show, {
							get when() {
								return period.amounts.length === 0;
							},
							get children() {
								var _el$10 = _tmpl$0();
								insert(_el$10, () => subjectCostCoverageMessage(period.billingPeriod, period.completeThrough));
								return _el$10;
							}
						}), null);
						return _el$1;
					})()
				});
			}
		}), null);
		return _el$;
	})();
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10;
function init_resource_cost() {
	return (init_resource_cost = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_cost_amount();
		_tmpl$ = /*#__PURE__*/ template(`<p role=status>Loading attributed cost.`);
		_tmpl$2 = /*#__PURE__*/ template(`<p role=alert>Attributed cost could not be loaded. The rest of the details remain available.`);
		_tmpl$3 = /*#__PURE__*/ template(`<p>Cost attribution has not run.`);
		_tmpl$4 = /*#__PURE__*/ template(`<p role=status>Updating cost attribution.`);
		_tmpl$5 = /*#__PURE__*/ template(`<p>Saved attribution is not current.`);
		_tmpl$6 = /*#__PURE__*/ template(`<p>Cost attribution failed.`);
		_tmpl$7 = /*#__PURE__*/ template(`<p>No published cost periods are available.`);
		_tmpl$8 = /*#__PURE__*/ template(`<p>No costs matched this resource in the covered periods.`);
		_tmpl$9 = /*#__PURE__*/ template(`<section class=topology-attributed-cost aria-label=Cost><div class=topology-details-section><span>Cost`);
		_tmpl$0 = /*#__PURE__*/ template(`<span>`);
		_tmpl$1 = /*#__PURE__*/ template(`<div class=topology-cost-period>`);
		_tmpl$10 = /*#__PURE__*/ template(`<span><strong></strong> for `);
	})))();
}
export { pickAccount as $, runsOnOffer as A, NameChoice as B, init_node_edit_panel as C, answerRunsOn as D, usePendingReview as E, init_pipeline_edge_line as F, createRowFold as G, ValueRow as H, runsAsEdgeLine as I, YES_NO_WORDS as J, init_question_shapes$1 as K, triggerEdgeLine as L, init_runs_on_dialog as M, accessedAsEdgeLine as N, init_runs_on as O, deliveryEdgeLine as P, nameField as Q, FactRow as R, NodeEditPanel as S, init_pending_review_context as T, ValueTable as U, PickChoice as V, createFolds as W, init_question_shapes as X, foldedLines as Y, nameAccount as Z, classifyTopologyPage as _, undoNote as _t, init_rendering_decisions as a, REPO_ANSWERS as at, NodeHistory as b, withPlacementsNotMoved as bt, relationshipLabelPlacement as c, holdsNothing as ct, shouldForceNodeLabel as d, startingAnswers as dt, pickField as et, KIND_GLYPHS as f, RemovedPage as ft, providerDisplayLabel as g, readdSentence as gt, providerDetailLabel as h, init_removed_wording as ht, projectRendererGraph as i, ANSWER_WORDS as it, RunsOnDialog as j, runsOnLine as k, requiredRendererNodeColor as l, init_repo_answers as lt, nodeIdentityGlyph as m, init_removed_page$1 as mt, init_resource_cost as n, sourceAccount as nt, isDenseGraph as o, answerReadings as ot, init_provider_icons as p, RemovedStrip as pt, NO_SOURCES as q, init_projection as r, yesNoAccount as rt, nodeProgramType as s, awaitedAnswers as st, ResourceCost as t, sameKeys as tt, retainVisibleNodeKey as u, sameAnswers as ut, init_page_state as v, init_placements_not_moved as vt, PendingReviewProvider as w, init_node_history as x, topologyViewSubtitle as y, placementsNotMovedText as yt, Folding as z };
