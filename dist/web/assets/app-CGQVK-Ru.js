import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, C as createEffect, D as createSignal, M as on, N as onCleanup, P as onMount, S as createContext, T as createRenderEffect, V as useContext, _ as Show, a as init_web, d as template, f as use, h as Index, i as delegateEvents, j as mergeProps, l as setAttribute, m as For, o as insert, r as className, s as memo, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { t as init_src } from "./app-C6y1M7Wy.js";
import { X as analyzeResourceSummaryResponseSchema, vt as topologyAnalyzeResourcePath } from "./app-NWKEtUjW.js";
import { a as topologyNameCollisionGuidance, b as applicationKeyV1, n as pipelineHasStages, r as splitStagedJob$1 } from "./app-CVlao_QW.js";
import { f as topologyRepoReferenceValue } from "./app-D6NEfp9x.js";
import { i as runtimeAuthorityAccount, n as RUNTIME_AUTHORITY_KINDS } from "./app-CNLOFAof.js";
import { $ as init_aws, Dt as init_components, J as gitlab_default, K as init_kubernetes, Q as aws_default, X as github_default, Y as init_gitlab, Z as init_github, bt as Card, nt as Chevron, q as kubernetes_default, rt as init_chevron, wt as Field, yt as Button } from "./app-B-t3wpHq.js";
import { m as TOPOLOGY_REMOVED_ROUTE, v as init_navigation_destinations } from "./app-3Im8EZtl.js";
import { i as init_cost_amount, r as formatAttributedCostAmount } from "./app-Bmv4ZaZD.js";
import { c as init_workspace_context, l as useWorkspace } from "./app-Bs-poPQY.js";
import { A as init_clusters_section, L as init_committed_signal, R as markTopologyCommitted, f as cloudResourceIconUrl, k as ClustersSection, p as init_cloud_resource_icons } from "./app-DUGwg8Xe.js";
import { D as init_importance, E as importanceOf, G as holdsChoiceWords, J as namedApplicationsHint, T as countDegrees, U as missingServiceFormFor, V as emptyMissingServiceForm, W as retainAvailableApplication, q as namedApplicationsHeading, ut as createLatestRequestController } from "./app-BVK_4lSY.js";
import { C as undoTakenOut, S as readTakenOut, g as placementSentence, p as init_where_things_run, v as surfaceNamed, x as init_taken_out_client } from "./app-CQw0-_GX.js";
import { $t as unitCategories, A as committingUnitKeys, At as removeSuppliedJob, B as describeRepoRole, Bt as setCandidateIncluded, C as clearSameAs, Ct as placementRows, Dt as relationshipSummary, Et as relationshipNotes, F as createService, Ft as sameAsOf, G as editCandidate, Gt as setUnitCategories, H as draftHierarchy, Ht as setParkedRowIncluded, I as createdServiceFact, It as selectApplication, Jt as soleApplicationKey, K as effectivePayload, L as declaredResourceSection, Lt as serviceCreationError, M as coreInfrastructureNameByKey, N as createApplication, Nt as restoreAlternateName, O as committingCandidates, Ot as removeAlternateName, Q as instanceRows, R as deleteJobNoLongerRead, Rt as serviceFacts, St as placeUnderNewApplication, U as draftRepositories, Wt as setSameAs, X as inboundParkedRows, Xt as surfaceChoices, Yt as supportingEvidenceCount, Z as init_review_draft, _t as parkedRowStatus, at as isIncluded, bt as placeService, c as answeredImplementations, d as applicationKeysAvailableToUnit, en as unitHasAnswer, et as isAliasRemoved, f as applicationNameFor, ft as looseRelationships, g as canEditJobEdge, j as composeChanges, k as committingChosenSurfaces, kt as removeCreatedService, l as applicationCreationError, lt as isUnitIgnored, nt as isEnvironmentRowIncluded, o as addSuppliedJob, ot as isJobDeleted, q as environmentFact, qt as settledRepoRole, rt as isEnvironmentRowIncludedOn, st as isJobEdgeIncluded, tt as isDismissed, u as applicationFacts, ut as keepJobNoLongerRead, v as canExclude, vt as parkedRowTarget, zt as serviceInstanceFacts } from "./app-7hZH6bCn.js";
import { C as InlineCode, D as init_review_parts, E as TypeMark, S as FactRow, T as ParkedExplainer, a as subjectCostDateRange, b as EvidenceButton, c as discoverySuggestion, f as init_review_progress, h as unitListLabel, i as subjectCostCoverageMessage, m as marksResolution, p as marksCandidate, u as suggestionWords, v as ApplicationPicker, x as Explainer, y as CreatedServiceRow } from "./app-cPDDaHvu.js";
// src/topology/removed-read.ts
/** Whether Removed has anything to list. Waiting-for-scan notes are not items. */
function hasTakenOut(held) {
	return held.handAdded.length > 0 || held.ignored.length > 0 || held.repositories.some((repository) => repository.deleted.length > 0 || repository.decisions.length > 0 || repository.deletedJobs.length > 0);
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
			waiting: []
		};
	})))();
}
// src/topology/placements-not-moved.ts
/**
* What a commit or hand edit says of automatic placements it left where they
* were, one sentence each, or nothing when there are none.
*/
function placementsNotMovedText(notMoved) {
	return (notMoved ?? []).map((placement) => `Environment ${placement.environmentName} stays where it was rather than moving under Application ${placement.applicationName}, where another Environment already answers to ${JSON.stringify(placement.name)}. ` + topologyNameCollisionGuidance("the other Environment")).join(" ");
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
	if (outcome.outcome === "job_restored") return `${outcome.name} is back in topology, with the provenance and evidence it had.`;
	if (outcome.outcome === "reverted") return `${outcome.name} was reverted to its previous state.`;
	if (outcome.outcome === "removed") return `${outcome.name} was removed from topology.`;
	const what = outcome.name ?? "That item";
	return outcome.offered === "now" ? `${what} is offered for review again. Nothing was committed.` : `${what} will be offered at the next scan of its repository. Nothing was committed.`;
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
		text: withPlacementsNotMoved(undoneSentence(answer.value), answer.value.outcome === "restored" ? answer.value.placementsNotMoved : void 0)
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
					var _el$4 = _tmpl$3$5();
					insert(_el$4, () => waitingSentence(item.name, item.repoKey));
					return _el$4;
				})()
			}), null);
			createRenderEffect(() => className(_el$, props.alignEnd === true ? "topology-add-bar" : void 0));
			return _el$;
		})()
	});
}
var _tmpl$$6, _tmpl$2$6, _tmpl$3$5;
function init_removed_strip() {
	return (init_removed_strip = __esmMin((() => {
		init_web();
		init_solid();
		init_taken_out_client();
		init_removed_read();
		init_removed_wording();
		_tmpl$$6 = /*#__PURE__*/ template(`<a class=removed-link>Removed`);
		_tmpl$2$6 = /*#__PURE__*/ template(`<div><div class=removed-strip>`);
		_tmpl$3$5 = /*#__PURE__*/ template(`<p class=removed-waiting role=status>`);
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
				var _el$7 = _tmpl$3$4();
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
		var _el$8 = _tmpl$5$4();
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
				return _tmpl$4$4();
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
						var _el$15 = _tmpl$1$4(), _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling;
						insert(_el$16, NOTHING_REMOVED_TITLE);
						insert(_el$17, NOTHING_REMOVED);
						return _el$15;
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
									var _el$18 = _tmpl$10$4();
									insert(_el$18, () => repository.name);
									return _el$18;
								})(), (() => {
									var _el$19 = _tmpl$9$4();
									insert(_el$19, createComponent(For, {
										get each() {
											return repository.deleted;
										},
										children: deleteRow
									}), null);
									insert(_el$19, createComponent(For, {
										get each() {
											return repository.decisions;
										},
										children: decisionRow
									}), null);
									insert(_el$19, createComponent(For, {
										get each() {
											return repository.deletedJobs;
										},
										children: jobRow
									}), null);
									return _el$19;
								})()];
							} })
						}),
						createComponent(Show, {
							get when() {
								return held().handAdded.length > 0;
							},
							get children() {
								return createComponent(Card, { get children() {
									return [_tmpl$8$4(), (() => {
										var _el$12 = _tmpl$9$4();
										insert(_el$12, createComponent(For, {
											get each() {
												return held().handAdded;
											},
											children: deleteRow
										}));
										return _el$12;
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
									return [_tmpl$0$4(), (() => {
										var _el$14 = _tmpl$9$4();
										insert(_el$14, createComponent(For, {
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
										return _el$14;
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
var _tmpl$$5, _tmpl$2$5, _tmpl$3$4, _tmpl$4$4, _tmpl$5$4, _tmpl$6$4, _tmpl$7$4, _tmpl$8$4, _tmpl$9$4, _tmpl$0$4, _tmpl$1$4, _tmpl$10$4;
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
		_tmpl$3$4 = /*#__PURE__*/ template(`<p>`);
		_tmpl$4$4 = /*#__PURE__*/ template(`<p>Reading what was taken out.`);
		_tmpl$5$4 = /*#__PURE__*/ template(`<div class=removed-page>`);
		_tmpl$6$4 = /*#__PURE__*/ template(`<div class=removed-empty-panel role=alert><p class=removed-empty>`);
		_tmpl$7$4 = /*#__PURE__*/ template(`<p class="removed-item-said removed-item-said--done"role=status>`);
		_tmpl$8$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>Added by hand, then deleted`);
		_tmpl$9$4 = /*#__PURE__*/ template(`<ul class=removed-list>`);
		_tmpl$0$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>Ignored repositories`);
		_tmpl$1$4 = /*#__PURE__*/ template(`<div class=removed-empty-panel role=status><h3></h3><p class=removed-empty>`);
		_tmpl$10$4 = /*#__PURE__*/ template(`<h3 class=removed-heading>`);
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
// src/topology/pipeline-edge-line.ts
function buildEdgeLine(build) {
	return `Builds ${build.serviceName} (${build.tagScheme})`;
}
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
/**
* A parked trigger the add carries: its far end is a Pipeline another
* repository in this review stages, named with that repository, and what the
* job sends, which accepting it commits.
*/
function offeredTriggerLine(trigger, pipelineName, repository) {
	return [trigger.direction === "triggers" ? `Triggers ${pipelineName} in ${repository}` : `Triggered by ${pipelineName} in ${repository}`, ...sent(trigger)].join("; ");
}
/**
* What confirming a Pipeline brings in from other repositories, said in one
* line naming the repositories: their jobs are behind a link on the card
* (`inboundDetail`), since a Pipeline many repositories trigger would
* otherwise take the card over. Said on the target's own card, so the
* consequence is in view where it is decided.
*/
function inboundLine(groups) {
	const said = [
		"triggers",
		"triggered_by",
		"builds"
	].flatMap((direction) => {
		const repositories = [...new Set(groups.filter((group) => group.direction === direction).map((group) => group.repository))];
		if (repositories.length === 0) return [];
		const list = repositories.length === 1 ? repositories[0] ?? "" : `${repositories.slice(0, -1).join(", ")} and ${repositories.at(-1) ?? ""}`;
		return [`${INBOUND_LEAD[direction]} ${list}`];
	});
	return said.length === 0 ? void 0 : said.join("; ");
}
/** The rows behind `inboundLine`'s link: each repository once, with its jobs. */
function inboundDetail(groups) {
	const byRepository = /* @__PURE__ */ new Map();
	for (const group of groups) byRepository.set(group.repository, [...byRepository.get(group.repository) ?? [], ...group.jobs]);
	return [...byRepository.entries()].map(([repository, jobs]) => ({
		repository,
		jobs
	}));
}
/**
* Offered parked triggers whose own Pipeline is committed and has nothing
* else staged, so no Pipeline block draws them: one group per Pipeline, in
* the order first met, so each such Pipeline gets one block of its own.
*/
function offeredTriggersByUnplacedPipeline(drawnPipelineKeys, parkedTriggers) {
	const drawn = new Set(drawnPipelineKeys);
	const groups = /* @__PURE__ */ new Map();
	for (const entry of parkedTriggers) {
		if (entry.inReview === null || entry.inReview === void 0 || drawn.has(entry.knownPipelineKey)) continue;
		const group = groups.get(entry.knownPipelineKey) ?? {
			pipelineKey: entry.knownPipelineKey,
			pipelineName: entry.knownPipelineName,
			triggers: []
		};
		group.triggers.push(entry);
		groups.set(entry.knownPipelineKey, group);
	}
	return [...groups.values()];
}
/** A parked build the add carries, into a Service another repository in this review declares. */
function offeredBuildLine(build, repository) {
	return `${buildEdgeLine(build)} in ${repository}`;
}
function deliveryEdgeLine(delivery) {
	return `Delivers to ${delivery.name} (${delivery.provider === null ? delivery.kind : `${delivery.provider} ${delivery.kind}`})`;
}
/** A runtime authority kind in words: `gcp-service-account` is a GCP service account. */
function authorityKindName(kind) {
	const providers = {
		aws: "AWS",
		gcp: "GCP",
		azure: "Azure"
	};
	const [provider = "", ...rest] = kind.split("-");
	return `${providers[provider] ?? provider} ${rest.join(" ")}`.trim();
}
/** An account in the provider's own words: an AWS account, a GCP project, an Azure subscription. */
function accountName(provider, accountId) {
	return `${{
		aws: "AWS account",
		gcp: "GCP project",
		azure: "Azure subscription"
	}[provider] ?? `${provider} account`} ${accountId}`;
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
/** The identity a workload runs as, and the account its value carries where it carries one. */
function workloadRunsAsLine(authorityKind, identifier) {
	const provider = RUNTIME_AUTHORITY_KINDS[authorityKind]?.provider;
	const accountId = accountOfAuthority(authorityKind, identifier);
	const inAccount = accountId === null || provider === void 0 ? "" : `, in ${accountName(provider, accountId)}`;
	return `Runs as ${authorityKindName(authorityKind)} ${identifier}${inAccount}`;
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
/** A Pipeline whose own file declares no job edge, reached by a job staged on another. */
function reachedOnlyByAnotherJob(pipelineName, job) {
	return `Reached only by ${pipelineName}'s ${job} job`;
}
function pipelineHasOwnEdge(pipeline) {
	return pipeline.jobs.some((job) => job.triggers.length > 0 || job.builds.length > 0 || job.delivers.length > 0 || job.runsAs.length > 0);
}
/**
* The staged job, on another Pipeline in the same unit, that triggers this one.
* Absent when this Pipeline has an edge of its own or nothing staged points at it.
*/
function inboundTriggerJob(pipeline, pipelines) {
	if (pipelineHasOwnEdge(pipeline)) return void 0;
	for (const other of pipelines) {
		if (other.pipelineKey === pipeline.pipelineKey) continue;
		for (const job of other.jobs) if (job.triggers.some((trigger) => trigger.direction === "triggers" && trigger.farEndPipelineKey === pipeline.pipelineKey)) return {
			pipelineName: other.name,
			job: job.job
		};
	}
}
var INBOUND_LEAD;
function init_pipeline_edge_line() {
	return (init_pipeline_edge_line = __esmMin((() => {
		init_src();
		INBOUND_LEAD = {
			triggers: "Triggered by CI jobs in",
			triggered_by: "Triggers CI jobs in",
			builds: "Built by CI jobs in"
		};
	})))();
}
// src/topology/reconcile-options.ts
function splitStagedJob(name) {
	const parts = splitStagedJob$1(name);
	return parts === null ? {
		stage: null,
		job: name
	} : parts;
}
/** Rows grouped under their stage in the order each stage first appears; unstaged rows come first. */
function groupByStage(rows) {
	const unstaged = [];
	const staged = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const { stage } = splitStagedJob(row.job);
		if (stage === null) {
			unstaged.push(row);
			continue;
		}
		const held = staged.get(stage) ?? [];
		held.push(row);
		staged.set(stage, held);
	}
	return [...unstaged.length === 0 ? [] : [{
		stage: null,
		rows: unstaged
	}], ...[...staged].map(([stage, held]) => ({
		stage,
		rows: held
	}))];
}
/**
* What a hand-added job can connect, by the kind of connection: topology
* committed, and topology in this same review (the daemon checks it is
* accepted when the review is added).
*/
function suppliedJobTargets(state, kind) {
	const committed = state.projection.committed;
	const inReview = (candidateKind, field) => state.projection.units.flatMap((unit) => unit.candidates.filter((candidate) => candidate.candidate.kind === candidateKind).flatMap((candidate) => {
		const payload = effectivePayload(state, candidate.candidateId);
		const key = payload?.[field];
		const name = payload?.["name"];
		return typeof key === "string" ? [{
			key,
			name: typeof name === "string" ? name : key
		}] : [];
	}));
	const merge = (options) => {
		const byKey = /* @__PURE__ */ new Map();
		for (const option of options) if (!byKey.has(option.key)) byKey.set(option.key, option);
		return [...byKey.values()];
	};
	if (kind === "builds") return merge([...committed.services.map((service) => ({
		kind: "service",
		key: service.serviceKey,
		label: service.name
	})), ...inReview("service", "serviceKey").map((entry) => ({
		kind: "service",
		key: entry.key,
		label: `${entry.name} (in this review)`
	}))]);
	if (kind === "deploys") return merge([...committed.environments.map((environment) => ({
		kind: "environment",
		key: environment.environmentKey,
		label: `${environment.name} (${environment.applicationName})`
	})), ...inReview("environment", "environmentKey").map((entry) => ({
		kind: "environment",
		key: entry.key,
		label: `${entry.name} (in this review)`
	}))]);
	if (kind === "triggers") {
		const named = new Map(state.projection.units.flatMap((unit) => (unit.pipelines ?? []).map((pipeline) => [pipeline.pipelineKey, pipeline.name])));
		return merge([...committed.pipelineKeys.map((key) => ({
			kind: "pipeline",
			key,
			label: named.get(key) ?? key
		})), ...[...named].map(([key, name]) => ({
			kind: "pipeline",
			key,
			label: `${name} (in this review)`
		}))]);
	}
	if (kind === "delivers_to") return committed.systemRefs.map((entry) => ({
		kind: "system_ref",
		key: entry.systemRefKey,
		label: entry.name
	}));
	return committed.identities.map((entry) => ({
		kind: "identity",
		key: entry.identityKey,
		label: entry.name
	}));
}
/**
* Each new candidate of this unit that can be said to be a committed node, with
* the committed nodes of its kind in its scope it could be: any Application; a
* Service of this Repo or with none; an Environment of the same Application; an
* Instance of the same Environment; a Cloud Resource added by hand. Nothing is
* chosen for the practitioner, and a candidate already committed has no Same as.
*/
function sameAsRows(state, unitKey) {
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	if (unit === void 0) return [];
	const committed = state.projection.committed;
	const readKeys = new Set(unit.candidates.flatMap((candidate) => {
		const payload = effectivePayload(state, candidate.candidateId);
		return [
			payload?.["applicationKey"],
			payload?.["serviceKey"],
			payload?.["environmentKey"],
			payload?.["serviceInstanceKey"],
			payload?.["cloudResourceKey"]
		].flatMap((key) => text(key) === void 0 ? [] : [text(key)]);
	}));
	const servicesHere = new Set(committed.services.filter((entry) => entry.owningRepoKeys.includes(unitKey)).map((entry) => entry.serviceKey));
	const scanRepoKeys = new Set(unit.scans.map((scan) => scan.repoKey));
	const readByThisScan = (keys) => keys.some((key) => scanRepoKeys.has(key));
	const ordered = (options) => options.map((option) => ({
		key: option.key,
		name: option.name,
		noLongerRead: option.readHere && !readKeys.has(option.key),
		handAdded: option.handAdded
	})).sort((left, right) => Number(right.noLongerRead) - Number(left.noLongerRead));
	const rows = [];
	for (const candidate of unit.candidates) {
		const kind = candidate.candidate.kind;
		if (!SAME_AS_KINDS.has(kind)) continue;
		const payload = effectivePayload(state, candidate.candidateId);
		if (payload === void 0) continue;
		const name = text(payload["name"]) ?? text(payload["cloudResourceKey"]);
		if (name === void 0) continue;
		let options = [];
		if (kind === "application") {
			const own = text(payload["applicationKey"]);
			if (committed.applications.some((entry) => entry.applicationKey === own)) continue;
			options = committed.applications.map((entry) => ({
				key: entry.applicationKey,
				name: entry.name,
				readHere: entry.serviceKeys.some((key) => servicesHere.has(key)),
				handAdded: false
			}));
		} else if (kind === "service") {
			const own = text(payload["serviceKey"]);
			if (committed.services.some((entry) => entry.serviceKey === own)) continue;
			options = committed.services.filter((entry) => entry.owningRepoKeys.length === 0 || entry.owningRepoKeys.includes(unitKey)).map((entry) => ({
				key: entry.serviceKey,
				name: entry.name,
				readHere: servicesHere.has(entry.serviceKey),
				handAdded: entry.owningRepoKeys.length === 0
			}));
		} else if (kind === "environment") {
			const own = text(payload["environmentKey"]);
			if (committed.environments.some((entry) => entry.environmentKey === own)) continue;
			const application = payload["application"];
			options = committed.environments.filter((entry) => application?.kind === "name" ? entry.applicationName === application.name : entry.applicationKey === application?.key).map((entry) => ({
				key: entry.environmentKey,
				name: entry.name,
				readHere: readByThisScan(entry.readByRepoKeys),
				handAdded: entry.readByRepoKeys.length === 0
			}));
		} else if (kind === "service_instance") {
			const own = text(payload["serviceInstanceKey"]);
			if (committed.serviceInstances.some((entry) => entry.serviceInstanceKey === own)) continue;
			const scope = text(payload["environmentKey"]);
			options = committed.serviceInstances.filter((entry) => scope !== void 0 && entry.environmentKey === scope).map((entry) => ({
				key: entry.serviceInstanceKey,
				name: entry.name,
				readHere: readByThisScan(entry.readByRepoKeys),
				handAdded: entry.readByRepoKeys.length === 0
			}));
		} else {
			const own = text(payload["cloudResourceKey"]);
			if (committed.cloudResources.some((entry) => entry.cloudResourceKey === own)) continue;
			options = committed.cloudResources.filter((entry) => entry.handAdded === true).map((entry) => ({
				key: entry.cloudResourceKey,
				name: entry.name,
				readHere: false,
				handAdded: true
			}));
		}
		if (options.length === 0) continue;
		rows.push({
			candidateId: candidate.candidateId,
			kind,
			name,
			options: ordered(options)
		});
	}
	return rows;
}
/** What one option is called in the picker: its name, and where it came from where that is not obvious. */
function sameAsOptionLabel(option) {
	if (option.noLongerRead) return `${option.name} (not found in this scan)`;
	if (option.handAdded) return `${option.name} (added by hand)`;
	return option.name;
}
/**
* The question a Same as row asks. Where a committed node was read here before
* and is not read now, it says so, since that is what makes a candidate likely
* to be that node under a new name.
*/
function sameAsPrompt(row) {
	const word = KIND_WORDS[row.kind];
	const missing = row.options.filter((option) => option.noLongerRead).map((option) => option.name);
	if (missing.length === 0) return `${row.name} is new. Select one if it is the same ${word} as one already confirmed.`;
	const list = missing.length === 1 ? missing[0] : `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}`;
	return `Discovery read ${row.name} as new. ${list} ${missing.length === 1 ? "was" : "were"} read here before and not this time. Is ${row.name} the same ${word}, renamed?`;
}
/**
* The options a row shows at first: the ones not found in this scan, where
* there are any, and every option otherwise. The rest are one link away.
*/
function sameAsLeadOptions(row) {
	const likely = row.options.filter((option) => option.noLongerRead);
	if (likely.length === 0) return {
		shown: row.options,
		others: []
	};
	return {
		shown: likely,
		others: row.options.filter((option) => !option.noLongerRead)
	};
}
/** The name of the node a candidate was said to be the same as, when it was. */
function sameAsTargetName(state, unitKey, candidateId) {
	const chosen = state.data.sameAs.find((entry) => entry.candidateId === candidateId);
	if (chosen === void 0) return void 0;
	return sameAsRows(state, unitKey).find((row) => row.candidateId === candidateId)?.options.find((option) => option.key === chosen.key)?.name;
}
/** The committed nodes this unit shows that answer to other names, each with them. */
function nodesWithAlternateNames(state, unitKey, scope) {
	const committed = state.projection.committed;
	const withNames = (nodes) => nodes.filter((node) => node.aliases.length > 0);
	if (scope === "hierarchy") {
		const services = committed.services.filter((entry) => entry.owningRepoKeys.includes(unitKey));
		const serviceKeys = new Set(services.map((entry) => entry.serviceKey));
		return withNames([...committed.applications.filter((entry) => entry.serviceKeys.some((key) => serviceKeys.has(key))).map((entry) => ({
			kind: "application",
			key: entry.applicationKey,
			name: entry.name,
			aliases: entry.aliases
		})), ...services.map((entry) => ({
			kind: "service",
			key: entry.serviceKey,
			name: entry.name,
			aliases: entry.aliases,
			gainedRepository: entry.gainedRepository
		}))]);
	}
	return withNames([
		...committed.environments.filter((entry) => entry.environmentKey === unitKey).map((entry) => ({
			kind: "environment",
			key: entry.environmentKey,
			name: entry.name,
			aliases: entry.aliases
		})),
		...committed.serviceInstances.filter((entry) => entry.environmentKey === unitKey).map((entry) => ({
			kind: "service_instance",
			key: entry.serviceInstanceKey,
			name: entry.name,
			aliases: entry.aliases
		})),
		...committed.cloudResources.filter((entry) => entry.handAdded === true).map((entry) => ({
			kind: "cloud_resource",
			key: entry.cloudResourceKey,
			name: entry.name,
			aliases: entry.keyAliases ?? []
		}))
	]);
}
/** What the add summary says about correcting a committed node later on Topology View. */
function commitSummaryCallout() {
	return "You can correct a node later by editing it on Topology View";
}
/** A committed job edge no longer read, in words: what it joins, by name. */
function jobNoLongerReadWords(job) {
	return `${job.pipelineName} ${JOB_VERB[job.kind]} ${job.targetName}`;
}
function committedNodeName(state, kind, key) {
	const committed = state.projection.committed;
	return {
		application: () => committed.applications.find((entry) => entry.applicationKey === key)?.name,
		service: () => committed.services.find((entry) => entry.serviceKey === key)?.name,
		environment: () => committed.environments.find((entry) => entry.environmentKey === key)?.name,
		service_instance: () => committed.serviceInstances.find((entry) => entry.serviceInstanceKey === key)?.name,
		cloud_resource: () => committed.cloudResources.find((entry) => entry.cloudResourceKey === key)?.name
	}[kind]();
}
/**
* What a commit takes out of the topology, for the summary before it is
* added: committed jobs deleted as no longer read, and alternate names
* removed. Neither is a line the add writes, so without this the summary
* would not mention them. A job the review does not offer, or an alternate
* name whose node has no name here, is a gap rather than a shorter sentence:
* the summary says nothing and Add stays hidden until the gap is gone.
*/
function takenOut(state, request) {
	const offered = state.projection.units.flatMap((unit) => unit.jobsNoLongerRead ?? []);
	const parts = [];
	const gaps = [];
	for (const job of request.deletedJobs) {
		const found = offered.find((entry) => entry.kind === job.kind && entry.pipelineKey === job.pipelineKey && entry.job === job.job && entry.target.kind === job.target.kind && entry.target.key === job.target.key);
		if (found === void 0) gaps.push("a deleted job this review does not offer");
		else parts.push(`job ${job.job} (${jobNoLongerReadWords(found)})`);
	}
	for (const removal of request.removedAliases) {
		const name = committedNodeName(state, removal.kind, removal.key);
		if (name === void 0) gaps.push(`alternate name ${removal.alias}, whose node is not in this review`);
		else parts.push(`${removal.alias} as another name for ${name}`);
	}
	return {
		sentence: gaps.length > 0 || parts.length === 0 ? void 0 : `Takes out: ${parts.join(", ")}.`,
		gaps
	};
}
function takenOutSentence(state, request) {
	return takenOut(state, request).sentence;
}
/** Why the summary cannot say what a commit takes out. Nonempty means Add stays hidden. */
function takenOutGaps(state, request) {
	return takenOut(state, request).gaps;
}
/** The committed job edges this unit offers as no longer read. */
function jobsNoLongerReadIn(state, unitKey) {
	return state.projection.units.find((unit) => unit.unitKey === unitKey)?.jobsNoLongerRead ?? [];
}
/** The name a committed job edge has now, where confirming this staged edge renames it rather than adding a second. */
function committedJobNameFor(state, candidateId) {
	for (const unit of state.projection.units) {
		const twin = unit.renamedJobs?.find((entry) => entry.candidateId === candidateId);
		if (twin !== void 0) return twin.from;
	}
}
var SUPPLIED_JOB_KINDS, SAME_AS_KINDS, text, KIND_WORDS, JOB_VERB;
function init_reconcile_options() {
	return (init_reconcile_options = __esmMin((() => {
		init_src();
		init_review_draft();
		SUPPLIED_JOB_KINDS = [
			{
				kind: "builds",
				label: "Builds a Service"
			},
			{
				kind: "deploys",
				label: "Deploys to an Environment"
			},
			{
				kind: "triggers",
				label: "Triggers a Pipeline"
			},
			{
				kind: "delivers_to",
				label: "Delivers to a Connected System"
			},
			{
				kind: "runs_as",
				label: "Acts as an Identity"
			}
		];
		SAME_AS_KINDS = /* @__PURE__ */ new Set([
			"application",
			"service",
			"environment",
			"service_instance",
			"cloud_resource"
		]);
		text = (value) => typeof value === "string" && value !== "" ? value : void 0;
		KIND_WORDS = {
			application: "Application",
			service: "Service",
			environment: "Environment",
			service_instance: "Service Instance",
			cloud_resource: "Cloud Resource"
		};
		JOB_VERB = {
			builds: "builds",
			deploys: "deploys to",
			triggers: "triggers",
			delivers_to: "delivers to",
			runs_as: "acts as"
		};
	})))();
}
// src/topology/parked-sentence.ts
function list(values) {
	return values.length <= 1 ? values.join("") : `${values.slice(0, -1).join(", ")} and ${values[values.length - 1] ?? ""}`;
}
/**
* Names the two tool calls directly rather than saying "run discovery",
* matching the instruction the daemon already gives a model mid-session (see
* `currentNudgePiece` in `discovery-eligibility.ts`): a card and a nudge
* describing the same two calls differently would leave a practitioner
* wondering whether they are actually the same next step.
*/
function discoveryCommand(path) {
	return `Run OpsCanvas topology discovery on the repository at ${path}: call \`topology_discover_prepare\` with that path, analyze what it returns, then call \`topology_discover_submit\` with the same path and binding.`;
}
/** What a `triggers` candidate's parked entry names, for the parked sentence below. */
function pipelineListenEntryDescription(entry) {
	switch (entry.kind) {
		case "default": return "its default pipeline";
		case "named": return `the workflow named ${entry.name}`;
		case "dispatch": return `the dispatch event ${entry.event}`;
		case "workflow_call": return `the reusable workflow at ${entry.path}`;
	}
}
/**
* `repositoryParked`'s counterpart for a parked `triggers` candidate: what is
* missing is a Pipeline, not a Repo alone, so this also names the job and
* which side of the relationship this repository's own Pipeline is on
* (`direction`), then the same repo-matching prose `parkedSentence` gives.
*
* Only for a trigger whose target is not staged in this review: one whose
* target is (`inReview`) is a line of the add instead, and says so with
* `parkedRowNote`. What this says last is what happens next: the trigger is
* not filled in out of sight, it comes back to this card for a look once the
* Pipeline it names is added.
*/
function parkedTriggerSentence(entry) {
	const written = topologyRepoReferenceValue(entry.reference);
	const listens = pipelineListenEntryDescription(entry.entry);
	const relation = entry.direction === "triggers" ? `${entry.knownPipelineName}'s ${entry.job} job triggers a Pipeline in` : `${entry.knownPipelineName}'s ${entry.job} job is triggered by a Pipeline in`;
	if (entry.reference.match === "ambiguous") return {
		prose: `${relation} ${written}, but the evidence does not establish whether it is a repository key or a project, so OpsCanvas cannot bind it automatically.`,
		commands: []
	};
	if (entry.ambiguousMatches.length > 1) return {
		prose: `${relation} ${written}, which matches repositories on ${String(entry.ambiguousMatches.length)} hosts, so it is not bound to any of them.`,
		commands: []
	};
	if (entry.ambiguousPipelines.length > 1) {
		const names = list(entry.ambiguousPipelines.map((pipeline) => pipeline.displayName));
		return {
			prose: `${relation} ${written} (${listens}), but ${String(entry.ambiguousPipelines.length)} Pipelines there declare that same entry (${names}), so OpsCanvas cannot tell which one this trigger means. Rename the entry in whichever Pipeline is not the real target, then re-run discovery on ${written} to bind it.`,
			commands: entry.knownCheckouts.map(discoveryCommand)
		};
	}
	const comesBack = `It comes back here for a look once ${written} is added.`;
	if (entry.knownCheckouts.length > 0) return {
		prose: `${relation} ${written} (${listens}), checked out at ${list(entry.knownCheckouts)}. ${comesBack}`,
		commands: entry.knownCheckouts.map(discoveryCommand)
	};
	return {
		prose: `${relation} ${written} (${listens}), which is not in your estate yet. ${comesBack}`,
		commands: [`Clone ${written} locally, then run OpsCanvas topology discovery on it: call \`topology_discover_prepare\` with the path you cloned it to, analyze what it returns, then call \`topology_discover_submit\` with the same path and binding.`]
	};
}
/**
* What a card says about a Service Instance this repository parked on its
* template: where it deploys, the template, and the inputs it waits on, each by
* the variable a triggering job would send. No command: what supplies the
* values is whichever repository triggers this one, and the scan that names it
* is that repository's. What it says last is what happens next: an Instance is
* staged for the Environment's review per set of values, never committed out
* of sight.
*/
function parkedInstanceSentence(entry) {
	const waits = list(entry.inputs.map((input) => `${input.variable} (${input.expression})`));
	return {
		prose: `A deployment into ${entry.environmentName} (${entry.applicationName}) is named ${entry.template}, and this repository does not set ${waits}, so its name cannot be read here. Once a Pipeline that triggers this repository's is confirmed sending ${entry.inputs.length === 1 ? "a value for it" : "a value for each"}, an Instance is staged for each set of values, for you to look at in the ${entry.environmentName} Environment's review.`,
		commands: []
	};
}
/**
* What an offered parked row says beside its line, by where it stands
* (`parkedRowStatus`), naming the repository its target is in. Nothing while
* it is part of the add or unticked: the line and its tick say that already.
*/
function parkedRowNote(status, repository) {
	switch (status) {
		case "included":
		case "unticked": return;
		case "target-unconfirmed": return `Added together with ${repository}; confirm ${repository} to include it.`;
		case "target-left-out": return `Left out because its target in ${repository} is; include it there to add this too.`;
		case "pipeline-left-out": return "Left out with this Pipeline.";
	}
}
var PARKED_DEFINITION;
function init_parked_sentence() {
	return (init_parked_sentence = __esmMin((() => {
		init_src();
		PARKED_DEFINITION = "Parked means discovery found this and kept it with its evidence, but what it points at can't yet be tied to exactly one confirmed repository, Pipeline, Service or Execution Surface, or its name can't be read until a trigger sends the values it is built from. It is not lost and not counted as work for you until a commit makes that link clear. Then it is either decided in that same add or brought back here for you to look at, and the sentence beside it says which, and what, if anything, would help.";
	})))();
}
// src/topology/reconcile-controls.tsx
/**
* Says a new candidate is a node already in the topology: it is kept as another
* name the committed node answers to, and no second one is added. Nothing is
* chosen until the practitioner chooses it. Lists only the candidates with no
* row of their own on the card, which ask it there (`askedOnRow`).
*/
function SameAsSection(props) {
	const rows = () => sameAsRows(props.draft, props.unitKey).filter((row) => props.askedOnRow?.has(row.candidateId) !== true);
	return createComponent(Show, {
		get when() {
			return rows().length > 0;
		},
		get children() {
			var _el$ = _tmpl$$4();
			_el$.firstChild;
			insert(_el$, createComponent(For, {
				get each() {
					return rows();
				},
				children: (row) => createComponent(SameAsChoice, {
					get draft() {
						return props.draft;
					},
					get unitKey() {
						return props.unitKey;
					},
					row,
					get onChange() {
						return props.onChange;
					}
				})
			}), null);
			return _el$;
		}
	});
}
/**
* The Same as for a candidate drawn on its own row, or nothing where it has
* none to ask. Called once per card, so the rows are computed once per edit.
*/
function sameAsOnRow(draft, unitKey, onChange) {
	const byCandidate = createMemo(() => new Map(sameAsRows(draft(), unitKey()).map((row) => [row.candidateId, row])));
	return (candidateId) => {
		const row = byCandidate().get(candidateId);
		return row === void 0 ? void 0 : createComponent(SameAsChoice, {
			get draft() {
				return draft();
			},
			get unitKey() {
				return unitKey();
			},
			row,
			onChange
		});
	};
}
/** One candidate's Same as: the question in words, and the committed nodes it could be. */
function SameAsChoice(props) {
	const [showOthers, setShowOthers] = createSignal(false);
	const chosen = () => sameAsOf(props.draft, props.row.candidateId)?.key ?? "";
	const lead = () => sameAsLeadOptions(props.row);
	const others = () => showOthers() || lead().others.some((option) => option.key === chosen());
	const options = () => [...lead().shown, ...others() ? lead().others : []];
	return (() => {
		var _el$3 = _tmpl$3$3(), _el$4 = _el$3.firstChild;
		insert(_el$4, () => sameAsPrompt(props.row));
		insert(_el$3, createComponent(ReviewChoice, {
			get id() {
				return `same-as-${props.row.candidateId}`;
			},
			get label() {
				return `${props.row.name} is the same as`;
			},
			get value() {
				return chosen();
			},
			placeholder: "None of these",
			get options() {
				return [{
					value: "",
					label: "None of these"
				}, ...options().map((option) => ({
					value: option.key,
					label: sameAsOptionLabel(option)
				}))];
			},
			onChange: (key) => {
				props.onChange(key === "" ? clearSameAs(props.draft, props.row.candidateId) : setSameAs(props.draft, props.unitKey, props.row.candidateId, props.row.kind, key));
			}
		}), null);
		insert(_el$3, createComponent(Show, {
			get when() {
				return memo(() => !!!others())() && lead().others.length > 0;
			},
			get children() {
				var _el$5 = _tmpl$2$4(), _el$8 = _el$5.firstChild.nextSibling;
				_el$8.nextSibling;
				_el$5.$$click = () => {
					setShowOthers(true);
				};
				insert(_el$5, () => String(lead().others.length), _el$8);
				insert(_el$5, () => lead().others.length === 1 ? "" : "s", null);
				return _el$5;
			}
		}), null);
		createRenderEffect(() => setAttribute(_el$4, "for", `same-as-${props.row.candidateId}`));
		return _el$3;
	})();
}
/** The other names committed nodes answer to, each removable. */
function AlsoKnownAs(props) {
	const nodes = () => nodesWithAlternateNames(props.draft, props.unitKey, props.scope);
	return createComponent(Show, {
		get when() {
			return nodes().length > 0;
		},
		get children() {
			var _el$9 = _tmpl$4$3();
			_el$9.firstChild;
			insert(_el$9, createComponent(For, {
				get each() {
					return nodes();
				},
				children: (node) => (() => {
					var _el$1 = _tmpl$6$3(), _el$10 = _el$1.firstChild;
					insert(_el$10, () => node.name);
					insert(_el$1, createComponent(For, {
						get each() {
							return node.aliases;
						},
						children: (alias) => (() => {
							var _el$12 = _tmpl$7$3(), _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling;
							insert(_el$13, alias);
							_el$14.$$click = () => {
								props.onChange(isAliasRemoved(props.draft, node.kind, node.key, alias) ? restoreAlternateName(props.draft, node.kind, node.key, alias) : removeAlternateName(props.draft, props.unitKey, node.kind, node.key, alias));
							};
							insert(_el$14, () => isAliasRemoved(props.draft, node.kind, node.key, alias) ? "Keep" : "Remove");
							createRenderEffect(() => _el$12.classList.toggle("is-excluded", !!isAliasRemoved(props.draft, node.kind, node.key, alias)));
							return _el$12;
						})()
					}), null);
					insert(_el$1, createComponent(Show, {
						get when() {
							return node.gainedRepository === true;
						},
						get children() {
							return _tmpl$5$3();
						}
					}), null);
					return _el$1;
				})()
			}), null);
			return _el$9;
		}
	});
}
/**
* Committed jobs named before stages that the code now names once per stage.
* Which stage each was cannot be said, so each is Keep or Delete, Keep selected.
*/
function JobsNoLongerRead(props) {
	const jobs = () => jobsNoLongerReadIn(props.draft, props.unitKey);
	return createComponent(Show, {
		get when() {
			return jobs().length > 0;
		},
		get children() {
			var _el$15 = _tmpl$8$3();
			_el$15.firstChild;
			insert(_el$15, createComponent(For, {
				get each() {
					return jobs();
				},
				children: (job) => {
					const group = `job-no-longer-read-${job.pipelineKey}-${job.target.key}-${job.job}`;
					return (() => {
						var _el$17 = _tmpl$9$3(), _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling, _el$20 = _el$19.firstChild, _el$21 = _el$20.nextSibling, _el$24 = _el$21.firstChild.nextSibling;
						_el$24.nextSibling;
						var _el$25 = _el$19.nextSibling, _el$26 = _el$25.firstChild, _el$27 = _el$26.firstChild, _el$29 = _el$26.nextSibling.firstChild;
						insert(_el$18, () => job.job);
						insert(_el$20, () => jobNoLongerReadWords(job));
						insert(_el$21, createComponent(For, {
							get each() {
								return job.stagedAs;
							},
							children: (name, at) => [memo(() => at() > 0 ? " and " : ""), (() => {
								var _el$30 = _tmpl$0$3();
								insert(_el$30, name);
								return _el$30;
							})()]
						}), _el$24);
						_el$27.addEventListener("change", () => {
							props.onChange(keepJobNoLongerRead(props.draft, job));
						});
						setAttribute(_el$27, "name", group);
						_el$29.addEventListener("change", () => {
							props.onChange(deleteJobNoLongerRead(props.draft, props.unitKey, job));
						});
						setAttribute(_el$29, "name", group);
						createRenderEffect((_p$) => {
							var _v$ = !!isJobDeleted(props.draft, job), _v$2 = `Keep or delete job ${job.job}`;
							_v$ !== _p$.e && _el$17.classList.toggle("is-excluded", _p$.e = _v$);
							_v$2 !== _p$.t && setAttribute(_el$25, "aria-label", _p$.t = _v$2);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						createRenderEffect(() => _el$27.checked = !isJobDeleted(props.draft, job));
						createRenderEffect(() => _el$29.checked = isJobDeleted(props.draft, job));
						return _el$17;
					})();
				}
			}), null);
			return _el$15;
		}
	});
}
/**
* A short list in the add-a-job row. A native select's open list is the
* browser's, with no padding and none of this page's field chrome, and the
* Pipeline box clips overflow, so the list is a popover drawn above it.
*/
function ReviewChoice(props) {
	let trigger;
	let panel;
	const [open, setOpen] = createSignal(false);
	const selected = () => props.options.find((option) => option.value === props.value);
	const place = () => {
		if (trigger === void 0 || panel === void 0) return;
		const box = trigger.getBoundingClientRect();
		panel.style.left = `${String(box.left)}px`;
		panel.style.minWidth = `${String(box.width)}px`;
		panel.style.top = `${String(box.bottom + 4)}px`;
		const menu = panel.getBoundingClientRect();
		const roomAbove = box.top;
		const roomBelow = window.innerHeight - box.bottom;
		if (menu.bottom > window.innerHeight - 8 && roomAbove > roomBelow) panel.style.top = `${String(Math.max(8, box.top - menu.height - 4))}px`;
		const placed = panel.getBoundingClientRect();
		if (placed.right > window.innerWidth - 8) panel.style.left = `${String(Math.max(8, window.innerWidth - placed.width - 8))}px`;
	};
	const openMenu = () => {
		if (panel === void 0) return;
		place();
		panel.showPopover();
		place();
		(panel.querySelector("[aria-selected='true']") ?? panel.querySelector("button"))?.focus();
	};
	const closeMenu = (restoreFocus) => {
		panel?.hidePopover();
		if (restoreFocus) trigger?.focus();
	};
	const move = (event) => {
		const items = [...panel?.querySelectorAll("button") ?? []];
		if (items.length === 0) return;
		const index = items.indexOf(document.activeElement);
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			items[((event.key === "ArrowDown" ? index + 1 : index - 1) + items.length) % items.length]?.focus();
		} else if (event.key === "Home" || event.key === "End") {
			event.preventDefault();
			(event.key === "Home" ? items[0] : items[items.length - 1])?.focus();
		} else if (event.key === "Escape") {
			event.preventDefault();
			closeMenu(true);
		}
	};
	return (() => {
		var _el$31 = _tmpl$1$3(), _el$32 = _el$31.firstChild, _el$33 = _el$32.firstChild, _el$34 = _el$32.nextSibling;
		_el$32.$$keydown = (event) => {
			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				openMenu();
			}
		};
		_el$32.$$click = () => {
			if (panel?.matches(":popover-open") === true) closeMenu(false);
			else openMenu();
		};
		var _ref$ = trigger;
		typeof _ref$ === "function" ? use(_ref$, _el$32) : trigger = _el$32;
		insert(_el$33, () => selected()?.label ?? props.placeholder);
		insert(_el$32, createComponent(Chevron, { expanded: true }), null);
		_el$34.$$keydown = move;
		_el$34.addEventListener("toggle", (event) => {
			setOpen(event.currentTarget.matches(":popover-open"));
		});
		var _ref$2 = panel;
		typeof _ref$2 === "function" ? use(_ref$2, _el$34) : panel = _el$34;
		insert(_el$34, createComponent(For, {
			get each() {
				return props.options;
			},
			children: (option) => (() => {
				var _el$35 = _tmpl$10$3();
				_el$35.$$click = () => {
					props.onChange(option.value);
					closeMenu(true);
				};
				insert(_el$35, () => option.label);
				createRenderEffect(() => setAttribute(_el$35, "aria-selected", option.value === props.value));
				return _el$35;
			})()
		}));
		createRenderEffect((_p$) => {
			var _v$3 = props.id, _v$4 = !!(selected() === void 0), _v$5 = props.label, _v$6 = open(), _v$7 = props.label;
			_v$3 !== _p$.e && setAttribute(_el$32, "id", _p$.e = _v$3);
			_v$4 !== _p$.t && _el$32.classList.toggle("is-empty", _p$.t = _v$4);
			_v$5 !== _p$.a && setAttribute(_el$32, "aria-label", _p$.a = _v$5);
			_v$6 !== _p$.o && setAttribute(_el$32, "aria-expanded", _p$.o = _v$6);
			_v$7 !== _p$.i && setAttribute(_el$34, "aria-label", _p$.i = _v$7);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0,
			i: void 0
		});
		return _el$31;
	})();
}
/** Adds a job the scan missed to one Pipeline: its name, stage, and the one thing it connects. */
function AddJobForm(props) {
	const [open, setOpen] = createSignal(false);
	const [kind, setKind] = createSignal("deploys");
	const [job, setJob] = createSignal("");
	const [stage, setStage] = createSignal("");
	const [target, setTarget] = createSignal("");
	const [tagScheme, setTagScheme] = createSignal("");
	const targets = () => suppliedJobTargets(props.draft, kind());
	const targetOptions = createMemo(() => targets().map((entry) => ({
		value: entry.key,
		label: entry.label
	})));
	const chosen = () => targets().find((entry) => entry.key === target());
	const ready = () => job().trim() !== "" && chosen() !== void 0 && (kind() !== "builds" || tagScheme().trim() !== "");
	const mine = () => props.draft.data.suppliedJobs.map((entry, index) => ({
		entry,
		index
	})).filter(({ entry }) => entry.pipelineKey === props.pipelineKey);
	return (() => {
		var _el$36 = _tmpl$14$2(), _el$37 = _el$36.firstChild;
		insert(_el$36, createComponent(For, {
			get each() {
				return mine();
			},
			children: ({ entry, index }) => (() => {
				var _el$42 = _tmpl$15$2(), _el$43 = _el$42.firstChild, _el$44 = _el$43.nextSibling, _el$45 = _el$44.firstChild, _el$47 = _el$44.nextSibling.nextSibling;
				insert(_el$43, (() => {
					var _c$ = memo(() => entry.stage === void 0);
					return () => _c$() ? entry.job : `${entry.stage} / ${entry.job}`;
				})());
				insert(_el$44, () => entry.kind, _el$45);
				insert(_el$44, () => entry.target.key, null);
				_el$47.$$click = () => {
					props.onChange(removeSuppliedJob(props.draft, index));
				};
				return _el$42;
			})()
		}), _el$37);
		insert(_el$37, createComponent(Show, {
			get when() {
				return open();
			},
			get fallback() {
				return (() => {
					var _el$48 = _tmpl$16$2();
					_el$48.$$click = () => {
						setOpen(true);
					};
					return _el$48;
				})();
			},
			get children() {
				var _el$38 = _tmpl$13$2(), _el$39 = _el$38.firstChild;
				insert(_el$38, createComponent(ReviewChoice, {
					label: "What the job does",
					get value() {
						return kind();
					},
					placeholder: "What the job does",
					options: JOB_KIND_OPTIONS,
					onChange: (value) => {
						setKind(value);
						setTarget("");
					}
				}), _el$39);
				_el$39.$$input = (event) => {
					setJob(event.currentTarget.value);
				};
				insert(_el$38, createComponent(Show, {
					get when() {
						return props.hasStages;
					},
					get children() {
						var _el$40 = _tmpl$11$2();
						_el$40.$$input = (event) => {
							setStage(event.currentTarget.value);
						};
						createRenderEffect(() => _el$40.value = stage());
						return _el$40;
					}
				}), null);
				insert(_el$38, createComponent(ReviewChoice, {
					label: "Target",
					get value() {
						return target();
					},
					placeholder: "Choose one",
					get options() {
						return targetOptions();
					},
					onChange: setTarget
				}), null);
				insert(_el$38, createComponent(Show, {
					get when() {
						return kind() === "builds";
					},
					get children() {
						var _el$41 = _tmpl$12$2();
						_el$41.$$input = (event) => {
							setTagScheme(event.currentTarget.value);
						};
						createRenderEffect(() => _el$41.value = tagScheme());
						return _el$41;
					}
				}), null);
				insert(_el$38, createComponent(Button, {
					type: "button",
					get disabled() {
						return !ready();
					},
					onClick: () => {
						const picked = chosen();
						if (picked === void 0) return;
						props.onChange(addSuppliedJob(props.draft, {
							originUnitKey: props.unitKey,
							pipelineKey: props.pipelineKey,
							kind: kind(),
							job: job().trim(),
							...!props.hasStages || stage().trim() === "" ? {} : { stage: stage().trim() },
							target: {
								kind: picked.kind,
								key: picked.key
							},
							...kind() === "builds" ? { tagScheme: tagScheme().trim() } : {}
						}));
						setJob("");
						setStage("");
						setTarget("");
						setTagScheme("");
						setOpen(false);
					},
					children: "Add"
				}), null);
				createRenderEffect(() => _el$39.value = job());
				return _el$38;
			}
		}));
		return _el$36;
	})();
}
var _tmpl$$4, _tmpl$2$4, _tmpl$3$3, _tmpl$4$3, _tmpl$5$3, _tmpl$6$3, _tmpl$7$3, _tmpl$8$3, _tmpl$9$3, _tmpl$0$3, _tmpl$1$3, _tmpl$10$3, _tmpl$11$2, _tmpl$12$2, _tmpl$13$2, _tmpl$14$2, _tmpl$15$2, _tmpl$16$2, JOB_KIND_OPTIONS;
function init_reconcile_controls() {
	return (init_reconcile_controls = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_chevron();
		init_review_draft();
		init_reconcile_options();
		_tmpl$$4 = /*#__PURE__*/ template(`<section class=review-section><h4>Same as<span class=review-count>whether something found here is already confirmed under another name`);
		_tmpl$2$4 = /*#__PURE__*/ template(`<button type=button class=review-link>Show <!> other`);
		_tmpl$3$3 = /*#__PURE__*/ template(`<div class=review-same-as><label>`);
		_tmpl$4$3 = /*#__PURE__*/ template(`<section class=review-section><h4>Also known as`);
		_tmpl$5$3 = /*#__PURE__*/ template(`<span class=review-hint>Remove takes back the name only. A repository the Service gained through Same as, and its key, stay.`);
		_tmpl$6$3 = /*#__PURE__*/ template(`<div class=review-also-known-as><strong>`);
		_tmpl$7$3 = /*#__PURE__*/ template(`<span class=review-alias><code></code><button type=button class=review-link>`);
		_tmpl$8$3 = /*#__PURE__*/ template(`<section class=review-section><h4>Jobs no longer read<span class=review-count>committed before stages; the code now names each once per stage`);
		_tmpl$9$3 = /*#__PURE__*/ template(`<div class=review-job-no-longer-read><code class=review-job-chip></code><span class=review-job-no-longer-read-what><span></span><span class=review-muted>Now read as <!>.</span></span><span class=review-job-no-longer-read-choice role=radiogroup><label><input type=radio>Keep</label><label><input type=radio>Delete`);
		_tmpl$0$3 = /*#__PURE__*/ template(`<code>`);
		_tmpl$1$3 = /*#__PURE__*/ template(`<div class=review-choice><button type=button class=review-choice-trigger aria-haspopup=listbox><span></span></button><div popover=auto class=review-choice-menu role=listbox>`);
		_tmpl$10$3 = /*#__PURE__*/ template(`<button type=button role=option>`);
		_tmpl$11$2 = /*#__PURE__*/ template(`<input type=text aria-label=Stage placeholder="Stage (optional)">`);
		_tmpl$12$2 = /*#__PURE__*/ template(`<input type=text aria-label="Tag scheme"placeholder="Tag scheme">`);
		_tmpl$13$2 = /*#__PURE__*/ template(`<div class=review-add-job-form><input type=text aria-label="Job name"placeholder=Job>`);
		_tmpl$14$2 = /*#__PURE__*/ template(`<div class=review-add-job><div class=review-add-job-actions>`);
		_tmpl$15$2 = /*#__PURE__*/ template(`<div class="review-pipeline-edge review-pipeline-edge--added"><code class=review-job-chip></code><span class=review-pipeline-words> </span><span class=review-muted>Added by you</span><button type=button class=review-link>Remove`);
		_tmpl$16$2 = /*#__PURE__*/ template(`<button type=button class=review-link>Add a job`);
		JOB_KIND_OPTIONS = SUPPLIED_JOB_KINDS.map((entry) => ({
			value: entry.kind,
			label: entry.label
		}));
		delegateEvents([
			"click",
			"keydown",
			"input"
		]);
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
// src/topology/placement-wording.ts
function automaticPlacementHow(reading) {
	switch (reading.automaticReason) {
		case "matched_exact": return "matched by exact name";
		case "matched_alias": return `matched by alternate name ${reading.assertedName}`;
		case "retained_operator": return "kept from your placement";
		case "retained_team": return "kept from Team";
		case "retained_name_clash": return "kept because another Environment blocks the move";
		case void 0: return reading.assertedName === reading.automaticName ? "matched by exact name" : `matched by alternate name ${reading.assertedName}`;
	}
}
/**
* The daemon supplies how the target was matched or retained. A new choice
* takes precedence over that projected target and its explanation.
*/
function placement(reading) {
	if (reading.chosenName !== null && reading.chosenName !== "") return {
		kind: "resolved",
		name: reading.chosenName,
		how: "chosen by you"
	};
	if (reading.automaticName !== null && reading.automaticName !== "") return {
		kind: "resolved",
		name: reading.automaticName,
		how: automaticPlacementHow(reading)
	};
	return {
		kind: "unmatched",
		text: `No ${reading.noun} named ${reading.assertedName} yet · links once one is added`
	};
}
/**
* The key a practitioner's pick records: none where it is what automatic
* placement already projects, so the row keeps its projected explanation
* rather than saying it was chosen by them. A later resolution is not
* overridden by a choice nobody made.
*/
function chosenPlacementKey(picked, automaticKey) {
	return picked === automaticKey ? "" : picked;
}
/**
* The deploy without its job, for a row that draws the job as a chip of its
* own.
*
* `pipelineName` is null where the Pipeline was committed by an earlier
* review: environment review is given committed Pipeline keys rather than
* their names, so there is no name to say. Named indefinitely rather than
* named after its repository, which read as "infra in infra deploys".
*/
function deployPhrase(input) {
	return `${pipelineSaid(input.pipelineName)} in ${input.repository} deploys ${input.targetName}`;
}
/**
* A job that applies Core Infrastructure rather than deploying into an
* Environment, said as such: the root, not the Environment whose card it is
* reviewed on.
*/
function applyPhrase(input) {
	return `${pipelineSaid(input.pipelineName)} in ${input.repository} applies Core Infrastructure ${input.rootName}`;
}
function pipelineSaid(pipelineName) {
	return pipelineName === null || pipelineName === "" ? "A Pipeline" : pipelineName;
}
/**
* Where an Instance is deployed from, as the Deployed from column draws it:
* the repository's own name, and the host's mark where the host is one the
* surface has a mark for. Read from the canonical key's host segment only, so
* a repository merely named "github-tools" is not marked as GitHub.
*/
function deploySource(repoKey) {
	const segments = repoKey.split("/").filter((segment) => segment.length > 0);
	const hostname = (segments[0] ?? "").toLowerCase();
	return {
		host: hostname === "github.com" || hostname.startsWith("github.") ? "github" : hostname === "gitlab.com" || hostname.startsWith("gitlab.") ? "gitlab" : void 0,
		name: segments.at(-1) ?? repoKey
	};
}
function init_placement_wording() {
	return (init_placement_wording = __esmMin((() => {})))();
}
// src/topology/preview-groups.ts
function addLines(draft) {
	const lines = [
		...hierarchyLines(draft),
		...repositoryLines(draft),
		...pipelineLines(draft),
		...offeredParkedLines(draft),
		...parkedTriggerLines(draft),
		...environmentLines(draft),
		...alternateNameLines(draft)
	];
	const committing = committingUnitKeys(draft);
	const labels = new Map(draft.projection.units.map((unit) => [unit.unitKey, unitListLabel(unit)]));
	return lines.flatMap((line) => {
		if (!line.sourceUnitKeys.some((unitKey) => committing.has(unitKey))) return [];
		const others = line.sourceUnitKeys.filter((unitKey) => !committing.has(unitKey)).map((unitKey) => labels.get(unitKey) ?? unitKey);
		return others.length === 0 ? [line] : [{
			...line,
			note: alsoNamedIn(others)
		}];
	});
}
function alsoNamedIn(labels) {
	if (labels.length === 1) return `also named in ${labels[0] ?? ""}`;
	if (labels.length === 2) return `also named in ${labels[0] ?? ""} and ${labels[1] ?? ""}`;
	return `also named in ${String(labels.length)} repositories not yet confirmed`;
}
/**
* What the add deliberately leaves out, so the lines above are not read as
* everything discovery proposed. Nothing when nothing was left out.
*/
/**
* Whether the add has anything to save: lines it writes, or dismissals or
* set-asides the request carries. Leaving things out is a decision the commit
* records, so an add that only unticks, such as rejecting every placement in a
* review opened for them, or only sets a placement aside, is saved like any
* other. Read from the request, not from the review's counts, which include
* units this add does not draw from.
*/
function addHasDecisions(lines, request) {
	return lines.length > 0 || request.dismissals.length > 0 || request.setAsidePlacements.length > 0 || (request.deletedJobs?.length ?? 0) > 0 || (request.removedAliases?.length ?? 0) > 0;
}
function leftOutSentence(counts) {
	const parts = [...counts.dismissedCandidates > 0 ? [`${String(counts.dismissedCandidates)} unticked`] : [], ...counts.ignoredUnits > 0 ? [`${String(counts.ignoredUnits)} ${counts.ignoredUnits === 1 ? "repository" : "repositories"} set aside`] : []];
	return parts.length === 0 ? void 0 : `Left out: ${parts.join(", ")}.`;
}
function parkedTriggerPreviewLine(reference) {
	return `1 trigger stays parked until ${reference} is scanned`;
}
function hierarchyLines(draft) {
	return draftHierarchy(draft).flatMap((application) => {
		return [{
			id: `application:${application.applicationKey}`,
			kind: "application",
			text: `${application.name.trim().length > 0 ? application.name : "Needs a name"}${application.createdDuringReview ? " (you added this)" : ""}`,
			sourceUnitKeys: application.sourceUnitKeys
		}, ...application.services.map((service) => ({
			id: `service:${service.serviceKey ?? service.name}`,
			kind: "service",
			text: `${service.name.trim().length > 0 ? service.name : "Needs a name"}${service.serviceKey === null ? " (you added this)" : ""}`,
			sourceUnitKeys: service.sourceUnitKeys
		}))];
	});
}
/**
* Each candidate said to be a committed node, as the alternate name that node
* gains. The candidate itself is not added, so without these an add that only
* resolved Same as would list nothing. Only a candidate the commit request
* carries is listed, which is an accepted one in a unit being added.
*/
function alternateNameLines(draft) {
	const committing = new Set(committingCandidates(draft).map((candidate) => candidate.candidateId));
	return draft.data.sameAs.flatMap((entry) => {
		if (!committing.has(entry.candidateId)) return [];
		const row = sameAsRows(draft, entry.originUnitKey).find((candidate) => candidate.candidateId === entry.candidateId);
		const target = row?.options.find((option) => option.key === entry.key);
		if (row === void 0 || target === void 0) return [];
		return [{
			id: `alternate-name:${entry.candidateId}`,
			kind: "alternate-name",
			text: `${target.name} also answers to ${row.name}`,
			sourceUnitKeys: [entry.originUnitKey]
		}];
	});
}
function repositoryLines(draft) {
	return draftRepositories(draft).map((repository) => ({
		id: `repository:${repository.unitKey}`,
		kind: "repository",
		text: repository.ignored ? `${repository.name}, ignored` : `${repository.name} holds ${repository.holds}`,
		sourceUnitKeys: [repository.unitKey]
	}));
}
/**
* Environment review's content: each unit's Environment with the Service
* Instances deployed in it, the deploys into it, where each Instance runs,
* what each runs as, and the resources added with it and what connects to
* them. Hierarchy review has none of these, so this is empty there, and the
* other lines are empty here.
*
* A deploy or a placement is listed even though it was decided on the card,
* because it can be all a unit has left: an Environment committed before its
* deploying Pipeline offers only the deploy once that Pipeline is added, and
* one committed before its cluster offers only its placements once the
* cluster is, and an add with no lines has nothing to confirm.
*/
function environmentLines(draft) {
	if (draft.projection.reviewScope !== "environment") return [];
	return draft.projection.units.flatMap((unit) => {
		const environment = environmentFact(draft, unit.unitKey);
		const environmentLine = environment === null || environment.environment.dismissed ? [] : [{
			id: `environment:${environment.environment.candidate.candidateId}`,
			kind: "environment",
			text: environment.environment.value,
			sourceUnitKeys: [unit.unitKey]
		}];
		const instanceLines = serviceInstanceFacts(draft, unit.unitKey).filter((entry) => !entry.instance.dismissed).map((entry) => ({
			id: `service-instance:${entry.instance.candidate.candidateId}`,
			kind: "service-instance",
			text: entry.instance.value,
			sourceUnitKeys: [unit.unitKey]
		}));
		const deployLines = unit.candidates.filter((candidate) => candidate.candidate.kind === "deploys" && isEnvironmentRowIncludedOn(draft, unit.unitKey, candidate.candidateId)).flatMap((candidate) => {
			const on = draft.projection.units.filter((other) => other.candidates.some((entry) => entry.candidateId === candidate.candidateId) && isEnvironmentRowIncludedOn(draft, other.unitKey, candidate.candidateId)).map((other) => other.unitKey);
			if (on[0] !== unit.unitKey) return [];
			return [{
				id: `deploys:${candidate.candidateId}`,
				kind: "deploys",
				text: `${candidate.candidate.kind === "deploys" ? candidate.candidate.payload.job : ""}: ${deployWords(draft, unit, candidate)}`,
				sourceUnitKeys: on
			}];
		});
		const placementLines = placementRows(draft, unit.unitKey).filter((row) => isEnvironmentRowIncluded(draft, row.candidate.candidateId)).map((row) => ({
			id: `placement:${row.candidate.candidateId}`,
			kind: "placement",
			text: placementSentence(row),
			sourceUnitKeys: [unit.unitKey]
		}));
		const chosenLines = committingChosenSurfaces(draft).filter((entry) => entry.originUnitKey === unit.unitKey).map((entry) => {
			const surface = surfaceChoices(draft, unit.unitKey, entry.serviceInstanceKey).find((candidate) => candidate.cloudResourceKey === entry.cloudResourceKey);
			const name = instanceRows(draft, unit.unitKey).find((row) => row.serviceInstanceKey === entry.serviceInstanceKey)?.deployedName ?? entry.serviceInstanceKey;
			return {
				id: `chosen-placement:${entry.serviceInstanceKey}`,
				kind: "placement",
				text: `${name} runs on ${surfaceNamed(surface?.surfaceLabel, surface?.name ?? entry.cloudResourceKey)}, chosen by you`,
				sourceUnitKeys: [unit.unitKey]
			};
		});
		const runsAsLines = instanceRows(draft, unit.unitKey).flatMap((row) => row.runsAs.filter((candidate) => isEnvironmentRowIncluded(draft, candidate.candidateId)).map((candidate) => ({
			id: `runs-as:${candidate.candidateId}`,
			kind: "runs-as",
			text: candidate.candidate.kind === "runs_as" ? `${row.instance?.instance.value ?? row.deployedName} ${workloadRunsAsLine(candidate.candidate.payload.authorityKind, candidate.candidate.payload.authorityDisplayName).replace(/^Runs/, "runs")}` : "",
			sourceUnitKeys: [unit.unitKey]
		})));
		const declared = declaredResourceSection(draft, unit.unitKey);
		const declaredRows = [...declared.used, ...declared.groups.flatMap((group) => group.rows)];
		const resourceLines = declaredRows.filter((row) => isEnvironmentRowIncludedOn(draft, unit.unitKey, row.resource.candidateId)).map((row) => {
			const within = row.within !== null && row.withinName !== null && isEnvironmentRowIncluded(draft, row.within.candidateId) ? ` within ${row.withinName}` : "";
			const account = row.account !== null && row.accountName !== null && isEnvironmentRowIncluded(draft, row.account.candidateId) ? `, in ${row.accountName}` : "";
			return {
				id: `declared-resource:${row.resource.candidateId}`,
				kind: "declared-resource",
				text: `${row.resource.candidate.kind === "cloud_resource" ? row.resource.candidate.payload.name : ""}, ${row.label}${within}${account}`,
				sourceUnitKeys: [unit.unitKey]
			};
		});
		const connectionLines = [...declaredRows.flatMap((row) => row.connections), ...declared.toAdded].filter((candidate) => isEnvironmentRowIncludedOn(draft, unit.unitKey, candidate.candidateId)).map((candidate) => ({
			id: `connects-to:${candidate.candidateId}`,
			kind: "connects-to",
			text: relationshipSummary(draft, candidate),
			sourceUnitKeys: [unit.unitKey]
		}));
		return [
			...environmentLine,
			...instanceLines,
			...deployLines,
			...placementLines,
			...chosenLines,
			...runsAsLines,
			...resourceLines,
			...connectionLines
		];
	});
}
function pipelineLines(draft) {
	const lines = [];
	for (const unit of draft.projection.units) {
		if (isUnitIgnored(draft, unit.unitKey)) continue;
		const offered = includedOfferedEdges(draft, unit);
		const repository = unit.repo?.name ?? unit.label;
		for (const pipeline of unit.pipelines ?? []) {
			const offeredHere = offered.filter((edge) => edge.pipelineKey === pipeline.pipelineKey).map((edge) => edge.text);
			if (pipeline.candidateId === null) {
				const edges = [...writtenEdges(draft, pipeline), ...offeredHere];
				if (edges.length > 0) lines.push({
					id: `pipeline:${pipeline.pipelineKey}`,
					kind: "pipeline",
					text: `${pipeline.name} in ${repository}: ${edges.join("; ")}`,
					sourceUnitKeys: [unit.unitKey]
				});
				continue;
			}
			if (!isIncluded(draft, pipeline.candidateId)) continue;
			lines.push({
				id: `pipeline:${pipeline.pipelineKey}`,
				kind: "pipeline",
				text: `${pipeline.name} in ${repository}: ${pipelineConnects(draft, pipeline, unit.pipelines ?? [], offeredHere, inboundLine(inboundParkedRows(draft, unit.unitKey, pipeline.candidateId).filter((group) => committingUnitKeys(draft).has(group.unitKey))))}`,
				sourceUnitKeys: [unit.unitKey]
			});
		}
	}
	return lines;
}
/**
* Each parked trigger or build of this unit the add writes, because its
* target is carried by the same add and nobody unticked it. One the add
* leaves out is not listed: the commit writes nothing for it. Named with its
* job, since two jobs of one Pipeline often trigger the same target.
*/
function includedOfferedEdges(draft, unit) {
	return [...(unit.parkedTriggers ?? []).filter((entry) => entry.inReview !== null && entry.inReview !== void 0).map((entry) => ({
		candidateId: entry.candidateId,
		pipelineKey: entry.knownPipelineKey,
		pipelineName: entry.knownPipelineName,
		job: entry.job,
		line: (target) => offeredTriggerLine(entry, target.name, target.repository)
	})), ...(unit.pipelines ?? []).flatMap((pipeline) => pipeline.jobs.flatMap((job) => job.builds.filter((build) => build.inReview !== null && build.inReview !== void 0).map((build) => ({
		candidateId: build.candidateId,
		pipelineKey: pipeline.pipelineKey,
		pipelineName: pipeline.name,
		job: job.job,
		line: (target) => offeredBuildLine({
			...build,
			serviceName: target.name
		}, target.repository)
	}))))].flatMap((row) => {
		const target = parkedRowTarget(draft, row.candidateId);
		if (target === void 0 || parkedRowStatus(draft, row.candidateId) !== "included") return [];
		return [{
			candidateId: row.candidateId,
			pipelineKey: row.pipelineKey,
			pipelineName: row.pipelineName,
			text: `${row.line(target)} (${row.job})`
		}];
	});
}
/**
* An included parked row whose own Pipeline has no line of its own in the
* add, because that Pipeline was committed earlier and this review does not
* draw it: listed alone, under Pipelines with the rest.
*/
function offeredParkedLines(draft) {
	const lines = [];
	for (const unit of draft.projection.units) {
		const listed = new Set((unit.pipelines ?? []).filter((pipeline) => pipeline.candidateId === null || isIncluded(draft, pipeline.candidateId)).map((pipeline) => pipeline.pipelineKey));
		const repository = unit.repo?.name ?? unit.label;
		for (const edge of includedOfferedEdges(draft, unit)) {
			if (listed.has(edge.pipelineKey)) continue;
			lines.push({
				id: `parked-row:${edge.candidateId}`,
				kind: "pipeline",
				text: `${edge.pipelineName} in ${repository}: ${edge.text}`,
				sourceUnitKeys: [unit.unitKey]
			});
		}
	}
	return lines;
}
/** A parked trigger whose target is not in this review, which the add leaves parked. */
function parkedTriggerLines(draft) {
	const lines = [];
	for (const unit of draft.projection.units) for (const entry of unit.parkedTriggers ?? []) {
		if (entry.inReview !== null && entry.inReview !== void 0) continue;
		lines.push({
			id: `parked-trigger:${entry.candidateId}`,
			kind: "parked-trigger",
			text: parkedTriggerPreviewLine(topologyRepoReferenceValue(entry.reference)),
			sourceUnitKeys: [unit.unitKey]
		});
	}
	return lines;
}
/**
* A Pipeline's own job edges the commit writes: one unticked, or left out
* with an endpoint, is not (`isJobEdgeIncluded`, the rule the commit request
* follows). A parked build the add carries is listed apart, and only while
* included.
*/
function writtenEdges(draft, pipeline) {
	const written = (edge) => isJobEdgeIncluded(draft, pipeline.candidateId, edge.candidateId);
	return pipeline.jobs.flatMap((job) => [
		...job.builds.filter((build) => (build.inReview === null || build.inReview === void 0) && written(build)).map((build) => buildEdgeLine(build)),
		...job.triggers.filter(written).map((trigger) => triggerEdgeLine(trigger)),
		...job.delivers.filter(written).map((delivery) => deliveryEdgeLine(delivery)),
		...job.runsAs.filter(written).map((runsAs) => runsAsEdgeLine(runsAs))
	]);
}
function pipelineConnects(draft, pipeline, pipelines, offered, inboundFromOthers) {
	const edges = [...writtenEdges(draft, pipeline), ...offered];
	if (edges.length > 0) return edges.join("; ");
	const inbound = inboundTriggerJob(pipeline, pipelines);
	if (inbound !== void 0) return reachedOnlyByAnotherJob(inbound.pipelineName, inbound.job);
	return inboundFromOthers ?? "no job edges";
}
/**
* The deploy line without its job, which the row draws as a chip of its own.
* Its target is named as the draft has it, so a rename shows here too.
*/
function deployWords(draft, unit, candidate) {
	if (candidate.candidate.kind !== "deploys") return "";
	const payload = candidate.candidate.payload;
	const named = pipelineName(draft, payload.source.key);
	if (payload.target.kind === "core_infrastructure") return applyPhrase({
		pipelineName: named.name,
		repository: named.repository,
		rootName: coreInfrastructureNameByKey(draft, payload.target.key)
	});
	const targetName = payload.target.kind === "service_instance" ? instanceName(draft, unit, payload.target.key) : environmentNameFor(draft, unit, payload.target.key);
	return deployPhrase({
		pipelineName: named.name,
		repository: named.repository,
		targetName
	});
}
/**
* The Pipeline behind a deploy, where this review can see it. A Pipeline
* committed by an earlier review is known here only by its key, so the name
* is null and the repository comes from the key's own repository half.
*/
function pipelineName(draft, pipelineKey) {
	for (const unit of draft.projection.units) {
		const found = unit.pipelines?.find((pipeline) => pipeline.pipelineKey === pipelineKey);
		if (found !== void 0) return {
			name: found.name,
			repository: unit.repo?.name ?? unit.label
		};
	}
	return {
		name: null,
		repository: pipelineKey.split("::")[0]?.split("/").pop() ?? "repository"
	};
}
function instanceName(draft, unit, key) {
	const entry = serviceInstanceFacts(draft, unit.unitKey).find(({ instance }) => instance.candidate.candidate.kind === "service_instance" && instance.candidate.candidate.payload.serviceInstanceKey === key);
	if (entry !== void 0) return entry.instance.value;
	return draft.projection.committed.serviceInstances.find((instance) => instance.serviceInstanceKey === key)?.name ?? "this Instance";
}
function environmentNameFor(draft, unit, key) {
	const fact = environmentFact(draft, unit.unitKey);
	const candidate = fact?.environment.candidate.candidate;
	if (fact !== null && candidate?.kind === "environment" && candidate.payload.environmentKey === key) return fact.environment.value;
	return key === unit.unitKey ? unit.label : "this Environment";
}
function init_preview_groups() {
	return (init_preview_groups = __esmMin((() => {
		init_src();
		init_pipeline_edge_line();
		init_review_draft();
		init_reconcile_options();
		init_review_progress();
		init_where_things_run();
	})))();
}
// src/topology/pipeline-section.tsx
function offeredRows(pipeline, parkedTriggers) {
	return [...pipeline.jobs.flatMap((job) => job.builds.filter((build) => build.inReview !== null && build.inReview !== void 0).map((build) => ({
		candidateId: build.candidateId,
		job: job.job,
		mark: "service",
		text: (target) => offeredBuildLine({
			...build,
			serviceName: target.name
		}, target.repository),
		evidence: build,
		selection: {
			kind: "pipeline-edge",
			edges: [build]
		}
	}))), ...parkedTriggers.filter((entry) => entry.inReview !== null && entry.inReview !== void 0 && entry.knownPipelineKey === pipeline.pipelineKey).map((entry) => ({
		candidateId: entry.candidateId,
		job: entry.job,
		mark: "pipeline",
		text: (target) => offeredTriggerLine(entry, target.name, target.repository),
		evidence: entry,
		selection: {
			kind: "parked-trigger",
			parkedTriggers: [entry]
		}
	}))];
}
function edgeRows(pipeline) {
	return pipeline.jobs.flatMap((job) => [
		...job.builds.filter((build) => build.inReview === null || build.inReview === void 0).map((build) => ({
			edge: build,
			job: job.job,
			mark: "service",
			text: buildEdgeLine(build)
		})),
		...job.delivers.map((delivery) => ({
			edge: delivery,
			job: job.job,
			mark: "system",
			text: deliveryEdgeLine(delivery)
		})),
		...job.triggers.map((trigger) => ({
			edge: trigger,
			job: job.job,
			mark: "pipeline",
			text: triggerEdgeLine(trigger)
		})),
		...job.runsAs.map((runsAs) => ({
			edge: runsAs,
			job: job.job,
			mark: "identity",
			text: runsAsEdgeLine(runsAs)
		}))
	]);
}
/**
* One block per Pipeline, after the question of what the repository
* implements: a header, then one line per job edge. A parked trigger or build
* whose target another repository in this review stages is one of those
* lines, included with the add that carries its target. Any other parked
* trigger is a neutral row saying it comes back for a look, with the prompt
* behind a copy.
*/
function PipelineSection(props) {
	return createComponent(Show, {
		get when() {
			return props.pipelines.length > 0 || props.parkedTriggers.length > 0;
		},
		get children() {
			var _el$ = _tmpl$$3(), _el$4 = _el$.firstChild.firstChild.nextSibling, _el$5 = _el$4.firstChild;
			insert(_el$4, () => String(props.pipelines.length + offeredTriggersByUnplacedPipeline(props.pipelines.map((pipeline) => pipeline.pipelineKey), props.parkedTriggers).length), _el$5);
			insert(_el$, createComponent(For, {
				get each() {
					return props.pipelines;
				},
				children: (pipeline) => {
					const inbound = () => inboundTriggerJob(pipeline, props.pipelines);
					const candidateId = pipeline.candidateId;
					return (() => {
						var _el$6 = _tmpl$2$3(), _el$7 = _el$6.firstChild, _el$8 = _el$7.firstChild, _el$9 = _el$8.nextSibling;
						insert(_el$7, createComponent(Show, {
							when: candidateId,
							get fallback() {
								return _tmpl$3$2();
							},
							children: (id) => (() => {
								var _el$1 = _tmpl$4$2();
								_el$1.addEventListener("change", (event) => {
									props.onChange(setCandidateIncluded(props.draft, id(), event.currentTarget.checked));
								});
								createRenderEffect(() => setAttribute(_el$1, "aria-label", `Add ${pipeline.name}`));
								createRenderEffect(() => _el$1.checked = isIncluded(props.draft, id()));
								return _el$1;
							})()
						}), _el$8);
						insert(_el$7, createComponent(TypeMark, {
							kind: "pipeline",
							small: true
						}), _el$8);
						insert(_el$8, () => pipeline.name);
						insert(_el$9, () => pipeline.path);
						insert(_el$7, createComponent(Show, {
							get when() {
								return inbound();
							},
							children: (found) => (() => {
								var _el$10 = _tmpl$5$2();
								insert(_el$10, () => reachedOnlyByAnotherJob(found().pipelineName, found().job));
								return _el$10;
							})()
						}), null);
						insert(_el$7, createComponent(Show, {
							when: candidateId !== null,
							get children() {
								return createComponent(EvidenceButton, {
									quiet: true,
									get evidence() {
										return supportingEvidenceCount(props.draft, [{ evidence: pipeline.evidence ?? [] }]);
									},
									onClick: () => {
										props.onEvidence({
											kind: "pipeline",
											pipelines: [pipeline]
										});
									}
								});
							}
						}), null);
						insert(_el$6, createComponent(Show, {
							when: candidateId,
							children: (id) => createComponent(InboundRows, { get groups() {
								return inboundParkedRows(props.draft, props.unitKey, id());
							} })
						}), null);
						insert(_el$6, createComponent(For, {
							get each() {
								return groupByStage(edgeRows(pipeline));
							},
							children: (group) => [createComponent(Show, {
								get when() {
									return group.stage;
								},
								children: (stage) => (() => {
									var _el$11 = _tmpl$6$2();
									insert(_el$11, stage);
									return _el$11;
								})()
							}), createComponent(For, {
								get each() {
									return group.rows;
								},
								children: (row) => createComponent(EdgeLine, {
									get draft() {
										return props.draft;
									},
									pipelineCandidateId: candidateId,
									row,
									get onChange() {
										return props.onChange;
									},
									onEvidence: () => {
										props.onEvidence({
											kind: "pipeline-edge",
											edges: [row.edge]
										});
									}
								})
							})]
						}), null);
						insert(_el$6, createComponent(For, {
							get each() {
								return offeredRows(pipeline, props.parkedTriggers);
							},
							children: (row) => createComponent(OfferedLine, {
								get draft() {
									return props.draft;
								},
								row,
								get onChange() {
									return props.onChange;
								},
								get onEvidence() {
									return props.onEvidence;
								}
							})
						}), null);
						insert(_el$6, createComponent(AddJobForm, {
							get draft() {
								return props.draft;
							},
							get unitKey() {
								return props.unitKey;
							},
							get pipelineKey() {
								return pipeline.pipelineKey;
							},
							get hasStages() {
								return pipelineHasStages(pipeline.path);
							},
							get onChange() {
								return props.onChange;
							}
						}), null);
						createRenderEffect(() => _el$6.classList.toggle("is-excluded", !!(candidateId !== null && !isIncluded(props.draft, candidateId))));
						return _el$6;
					})();
				}
			}), null);
			insert(_el$, createComponent(For, {
				get each() {
					return offeredTriggersByUnplacedPipeline(props.pipelines.map((pipeline) => pipeline.pipelineKey), props.parkedTriggers);
				},
				children: (group) => (() => {
					var _el$12 = _tmpl$7$2(), _el$13 = _el$12.firstChild, _el$15 = _el$13.firstChild.nextSibling;
					insert(_el$13, createComponent(TypeMark, {
						kind: "pipeline",
						small: true
					}), _el$15);
					insert(_el$15, () => group.pipelineName);
					insert(_el$12, createComponent(For, {
						get each() {
							return offeredRows({
								pipelineKey: group.pipelineKey,
								jobs: []
							}, group.triggers);
						},
						children: (row) => createComponent(OfferedLine, {
							get draft() {
								return props.draft;
							},
							row,
							get onChange() {
								return props.onChange;
							},
							get onEvidence() {
								return props.onEvidence;
							}
						})
					}), null);
					return _el$12;
				})()
			}), null);
			insert(_el$, createComponent(For, {
				get each() {
					return props.parkedTriggers.filter((entry) => entry.inReview === null || entry.inReview === void 0);
				},
				children: (entry) => {
					const sentence = () => parkedTriggerSentence(entry);
					return (() => {
						var _el$16 = _tmpl$8$2(), _el$17 = _el$16.firstChild;
						_el$17.firstChild.nextSibling;
						insert(_el$16, createComponent(ParkedExplainer, {}), _el$17);
						insert(_el$17, () => sentence().prose, null);
						insert(_el$16, createComponent(For, {
							get each() {
								return sentence().commands;
							},
							children: (command) => createComponent(CopyPromptButton, { command })
						}), null);
						insert(_el$16, createComponent(EvidenceButton, {
							quiet: true,
							get evidence() {
								return entry.evidence.length;
							},
							onClick: () => {
								props.onEvidence({
									kind: "parked-trigger",
									parkedTriggers: [entry]
								});
							}
						}), null);
						return _el$16;
					})();
				}
			}), null);
			return _el$;
		}
	});
}
/** Says the prompt was copied, since nothing else on the page changes when it is. */
function CopyPromptButton(props) {
	const [copied, setCopied] = createSignal("idle");
	let reset;
	onCleanup(() => {
		clearTimeout(reset);
	});
	const copy = async () => {
		clearTimeout(reset);
		try {
			await navigator.clipboard.writeText(props.command);
			setCopied("copied");
		} catch {
			setCopied("failed");
		}
		reset = setTimeout(() => {
			setCopied("idle");
		}, COPIED_FOR_MS);
	};
	return createComponent(Button, {
		type: "button",
		variant: "subtle",
		onClick: () => {
			copy();
		},
		get children() {
			var _el$20 = _tmpl$9$2();
			insert(_el$20, (() => {
				var _c$ = memo(() => copied() === "copied");
				return () => _c$() ? "Copied" : copied() === "failed" ? "Could not copy" : "Copy prompt to scan it";
			})());
			return _el$20;
		}
	});
}
function EdgeLine(props) {
	const candidateId = () => props.row.edge.candidateId;
	const included = () => isJobEdgeIncluded(props.draft, props.pipelineCandidateId, candidateId());
	const editable = () => canEditJobEdge(props.draft, props.pipelineCandidateId, candidateId());
	return (() => {
		var _el$21 = _tmpl$0$2(), _el$22 = _el$21.firstChild, _el$23 = _el$22.nextSibling, _el$24 = _el$23.nextSibling, _el$25 = _el$24.firstChild;
		_el$22.addEventListener("change", (event) => {
			if (!editable()) return;
			props.onChange(setCandidateIncluded(props.draft, candidateId(), event.currentTarget.checked));
		});
		insert(_el$23, () => splitStagedJob(props.row.job).job);
		insert(_el$24, createComponent(Show, {
			get when() {
				return memo(() => props.row.mark !== "system")() && props.row.mark !== "identity";
			},
			get fallback() {
				return (() => {
					var _el$26 = _tmpl$1$2();
					insert(_el$26, () => OTHER_MARKS[props.row.mark]);
					return _el$26;
				})();
			},
			get children() {
				return createComponent(TypeMark, {
					get kind() {
						return props.row.mark;
					},
					small: true
				});
			}
		}), _el$25);
		insert(_el$25, createComponent(InlineCode, { get text() {
			return props.row.text;
		} }));
		insert(_el$24, createComponent(Show, {
			get when() {
				return committedJobNameFor(props.draft, candidateId());
			},
			children: (from) => (() => {
				var _el$27 = _tmpl$10$2(), _el$30 = _el$27.firstChild.nextSibling;
				_el$30.nextSibling;
				insert(_el$27, from, _el$30);
				return _el$27;
			})()
		}), null);
		insert(_el$21, createComponent(EvidenceButton, {
			quiet: true,
			get evidence() {
				return supportingEvidenceCount(props.draft, [props.row.edge]);
			},
			get onClick() {
				return props.onEvidence;
			}
		}), null);
		createRenderEffect((_p$) => {
			var _v$ = !included(), _v$2 = `Add ${props.row.job}: ${props.row.text}`, _v$3 = !editable();
			_v$ !== _p$.e && _el$21.classList.toggle("is-excluded", _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$22, "aria-label", _p$.t = _v$2);
			_v$3 !== _p$.a && (_el$22.disabled = _p$.a = _v$3);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		createRenderEffect(() => _el$22.checked = included());
		return _el$21;
	})();
}
function OfferedLine(props) {
	const status = () => parkedRowStatus(props.draft, props.row.candidateId);
	const target = () => {
		const named = parkedRowTarget(props.draft, props.row.candidateId);
		if (named === void 0) throw new TypeError(`Parked row ${props.row.candidateId} is drawn as offered but the review does not offer it.`);
		return named;
	};
	const text = () => props.row.text(target());
	const editable = () => status() === "included" || status() === "unticked";
	const ticked = () => !isDismissed(props.draft, props.row.candidateId);
	const note = () => {
		const current = status();
		if (current === void 0 || !ticked()) return void 0;
		return parkedRowNote(current, target().repository);
	};
	const waiting = () => status() === "target-unconfirmed";
	return (() => {
		var _el$31 = _tmpl$11$1(), _el$32 = _el$31.firstChild, _el$33 = _el$32.nextSibling, _el$34 = _el$33.nextSibling, _el$35 = _el$34.firstChild, _el$36 = _el$35.firstChild;
		_el$32.addEventListener("change", (event) => {
			if (!editable()) return;
			props.onChange(setParkedRowIncluded(props.draft, props.row.candidateId, event.currentTarget.checked));
		});
		insert(_el$33, () => props.row.job);
		insert(_el$35, createComponent(TypeMark, {
			get kind() {
				return props.row.mark;
			},
			small: true
		}), _el$36);
		insert(_el$36, createComponent(InlineCode, { get text() {
			return text();
		} }));
		insert(_el$34, createComponent(Show, {
			get when() {
				return note();
			},
			children: (said) => (() => {
				var _el$37 = _tmpl$5$2();
				insert(_el$37, said);
				return _el$37;
			})()
		}), null);
		insert(_el$31, createComponent(EvidenceButton, {
			quiet: true,
			get evidence() {
				return supportingEvidenceCount(props.draft, [props.row.evidence]);
			},
			onClick: () => {
				props.onEvidence(props.row.selection);
			}
		}), null);
		createRenderEffect((_p$) => {
			var _v$4 = !!(status() !== "included" && !waiting()), _v$5 = !!waiting(), _v$6 = `Add ${props.row.job}: ${text()}`, _v$7 = !editable();
			_v$4 !== _p$.e && _el$31.classList.toggle("is-excluded", _p$.e = _v$4);
			_v$5 !== _p$.t && _el$31.classList.toggle("is-waiting", _p$.t = _v$5);
			_v$6 !== _p$.a && setAttribute(_el$32, "aria-label", _p$.a = _v$6);
			_v$7 !== _p$.o && (_el$32.disabled = _p$.o = _v$7);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0
		});
		createRenderEffect(() => _el$32.checked = ticked());
		return _el$31;
	})();
}
/**
* What confirming this Pipeline brings in from other repositories: one line
* naming them, and their jobs one repository per row behind a link, so a
* Pipeline many repositories trigger does not take the card over.
*/
function InboundRows(props) {
	const [open, setOpen] = createSignal(false);
	return createComponent(Show, {
		get when() {
			return inboundLine(props.groups);
		},
		children: (said) => (() => {
			var _el$38 = _tmpl$13$1(), _el$39 = _el$38.firstChild, _el$40 = _el$39.firstChild, _el$41 = _el$40.nextSibling;
			insert(_el$39, said, _el$40);
			_el$41.$$click = () => {
				setOpen(!open());
			};
			insert(_el$41, () => open() ? "Hide jobs" : "Show jobs");
			insert(_el$38, createComponent(Show, {
				get when() {
					return open();
				},
				get children() {
					var _el$42 = _tmpl$12$1();
					insert(_el$42, createComponent(For, {
						get each() {
							return inboundDetail(props.groups);
						},
						children: (row) => [(() => {
							var _el$43 = _tmpl$14$1();
							insert(_el$43, () => row.repository);
							return _el$43;
						})(), (() => {
							var _el$44 = _tmpl$15$1();
							insert(_el$44, createComponent(For, {
								get each() {
									return row.jobs;
								},
								children: (job) => (() => {
									var _el$45 = _tmpl$16$1();
									insert(_el$45, job);
									return _el$45;
								})()
							}));
							return _el$44;
						})()]
					}));
					return _el$42;
				}
			}), null);
			createRenderEffect(() => setAttribute(_el$41, "aria-expanded", open()));
			return _el$38;
		})()
	});
}
var _tmpl$$3, _tmpl$2$3, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6$2, _tmpl$7$2, _tmpl$8$2, _tmpl$9$2, _tmpl$0$2, _tmpl$1$2, _tmpl$10$2, _tmpl$11$1, _tmpl$12$1, _tmpl$13$1, _tmpl$14$1, _tmpl$15$1, _tmpl$16$1, OTHER_MARKS, COPIED_FOR_MS;
function init_pipeline_section() {
	return (init_pipeline_section = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_parked_sentence();
		init_pipeline_edge_line();
		init_reconcile_controls();
		init_reconcile_options();
		init_review_parts();
		init_review_draft();
		_tmpl$$3 = /*#__PURE__*/ template(`<section class=review-section><h4>Pipelines<span class=review-count> in this repository · what each job connects · add/remove as needed`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<div class=review-pipeline><div class=review-pipeline-head><strong></strong><span class=review-mono>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<span class=review-tick-spacer>`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<input type=checkbox>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<span class=review-muted>`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<h5 class=review-stage-heading>`);
		_tmpl$7$2 = /*#__PURE__*/ template(`<div class=review-pipeline><div class=review-pipeline-head><span class=review-tick-spacer></span><strong>`);
		_tmpl$8$2 = /*#__PURE__*/ template(`<div class=review-parked-trigger><p><strong>Parked.</strong> `);
		_tmpl$9$2 = /*#__PURE__*/ template(`<span aria-live=polite>`);
		_tmpl$0$2 = /*#__PURE__*/ template(`<div class=review-pipeline-edge><input type=checkbox><code class=review-job-chip></code><span class=review-pipeline-what><span class=review-pipeline-words>`);
		_tmpl$1$2 = /*#__PURE__*/ template(`<span class=review-system-mark aria-hidden=true>`);
		_tmpl$10$2 = /*#__PURE__*/ template(`<span class=review-muted>Already committed as job <!>; confirming renames it to this.`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<div class=review-pipeline-edge><input type=checkbox><code class=review-job-chip></code><span class=review-pipeline-offered><span class=review-pipeline-what><span class=review-pipeline-words>`);
		_tmpl$12$1 = /*#__PURE__*/ template(`<div class=review-pipeline-inbound-rows>`);
		_tmpl$13$1 = /*#__PURE__*/ template(`<div class=review-pipeline-inbound><p class=review-muted> <button type=button class=review-link>`);
		_tmpl$14$1 = /*#__PURE__*/ template(`<span>`);
		_tmpl$15$1 = /*#__PURE__*/ template(`<span class=review-pipeline-inbound-jobs>`);
		_tmpl$16$1 = /*#__PURE__*/ template(`<code class=review-job-chip>`);
		OTHER_MARKS = {
			system: "C",
			identity: "Id"
		};
		COPIED_FOR_MS = 2e3;
		delegateEvents(["click"]);
	})))();
}
// src/topology/parked-instances-section.tsx
/**
* The deployments this repository's scan parked on their template, beside its
* Pipelines and the triggers parked there: told rather than asked, with
* nothing to tick, since each set of values a trigger sends stages an Instance
* of its own for the Environment's review.
*/
function ParkedInstancesSection(props) {
	return createComponent(Show, {
		get when() {
			return props.parkedInstances.length > 0;
		},
		get children() {
			var _el$ = _tmpl$$2(), _el$4 = _el$.firstChild.firstChild.nextSibling, _el$5 = _el$4.firstChild;
			insert(_el$4, () => String(props.parkedInstances.length), _el$5);
			insert(_el$, createComponent(For, {
				get each() {
					return props.parkedInstances;
				},
				children: (entry) => (() => {
					var _el$6 = _tmpl$2$2(), _el$7 = _el$6.firstChild;
					_el$7.firstChild.nextSibling;
					insert(_el$6, createComponent(ParkedExplainer, {}), _el$7);
					insert(_el$7, () => parkedInstanceSentence(entry).prose, null);
					insert(_el$6, createComponent(EvidenceButton, {
						quiet: true,
						get evidence() {
							return entry.evidence.length;
						},
						onClick: () => {
							props.onEvidence({
								kind: "parked-instance",
								parkedInstances: [entry]
							});
						}
					}), null);
					return _el$6;
				})()
			}), null);
			return _el$;
		}
	});
}
var _tmpl$$2, _tmpl$2$2;
function init_parked_instances_section() {
	return (init_parked_instances_section = __esmMin((() => {
		init_web();
		init_solid();
		init_parked_sentence();
		init_review_parts();
		_tmpl$$2 = /*#__PURE__*/ template(`<section class=review-section><h4>Deployments not yet named<span class=review-count> in this repository · named from values another repository sends`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<div class=review-parked-instance><p><strong>Parked.</strong> `);
	})))();
}
// src/topology/repository-review.tsx
/** Everything one Service row claims: the Service, where it goes, and what implements it. */
function serviceRowSpeaksFor(entry) {
	return [
		entry.service.candidate,
		...entry.membership === null ? [] : [entry.membership.candidate],
		...entry.implementation === null ? [] : [entry.implementation]
	];
}
function rowSpeaksFor(candidate, paired) {
	return paired === null ? [candidate] : [candidate, paired];
}
/**
* One repository: what it implements, the details of that, what else was read
* in it, and its Pipelines.
*/
function RepositoryReview(props) {
	const unitKey = () => props.unit.unitKey;
	const categories = createMemo(() => unitCategories(props.draft, unitKey()));
	const answered = createMemo(() => unitHasAnswer(props.draft, unitKey()));
	const settledRole = createMemo(() => settledRepoRole(props.draft, unitKey()));
	const implementing = createMemo(() => answeredImplementations(props.draft, unitKey()));
	const applicationRows = createMemo(() => applicationFacts(props.draft, unitKey()));
	const services = createMemo(() => serviceFacts(props.draft, unitKey()));
	const createdService = createMemo(() => createdServiceFact(props.draft, unitKey(), props.applications));
	const suggestion = createMemo(() => {
		const role = props.unit.candidates.find((candidate) => candidate.candidate.kind === "repo_role");
		if (role === void 0 || role.candidate.kind !== "repo_role") return void 0;
		return discoverySuggestion(role.candidate.payload);
	});
	const visibleLoose = createMemo(() => looseRelationships(props.draft, unitKey()).filter((candidate) => candidate.candidate.kind !== "deploys" && candidate.candidate.kind !== "accessed_as"));
	const [serviceForm, setServiceForm] = createSignal(emptyMissingServiceForm(""));
	const form = createMemo(() => {
		const scoped = missingServiceFormFor(serviceForm(), unitKey(), soleApplicationKey(props.draft, unitKey(), applicationRows()));
		return retainAvailableApplication(scoped, applicationKeysAvailableToUnit(props.draft, unitKey()));
	});
	const change = (next) => {
		props.onChange(next);
	};
	const editName = (fact) => (value) => {
		change(editCandidate(props.draft, fact.candidate.candidateId, { name: value }, true));
	};
	const mergedInto = (candidateId) => sameAsTargetName(props.draft, unitKey(), candidateId);
	const showsServiceRows = () => categories().hasService || settledRole() !== null && services().length > 0;
	const sameAsOn = sameAsOnRow(() => props.draft, unitKey, change);
	const askedOnRow = createMemo(() => /* @__PURE__ */ new Set([...applicationRows().map((entry) => entry.application.candidate.candidateId), ...showsServiceRows() ? services().map((entry) => entry.service.candidate.candidateId) : []]));
	const problemFor = (candidateId) => props.blocked.find((blocker) => blocker.candidateId === candidateId)?.message;
	const marked = (candidateId) => marksCandidate(props.forward, candidateId);
	const evidence = (candidates) => {
		props.onEvidence({
			kind: "candidate",
			candidates
		});
	};
	const includeToggle = (candidateId) => ({
		checked: isIncluded(props.draft, candidateId),
		onChange: (checked) => {
			change(setCandidateIncluded(props.draft, candidateId, checked));
		}
	});
	const detailsHeading = () => {
		if (categories().hasService) return "Service details";
		if (categories().hasApplication) return "Application details";
	};
	const implementationWithheld = () => {
		if (settledRole() !== null) return { kind: "settled" };
		if (!answered()) return { kind: "unanswered" };
		return {
			kind: "answered",
			choice: categories().hasService ? "service" : "neither",
			serviceCount: services().length
		};
	};
	const holdsNothing = () => settledRole() === null && !categories().hasApplication && !categories().hasService && applicationRows().length === 0 && services().length === 0;
	return [
		createComponent(Show, {
			get when() {
				return settledRole();
			},
			children: (role) => (() => {
				var _el$18 = _tmpl$8$1(), _el$19 = _el$18.firstChild, _el$22 = _el$19.firstChild.nextSibling;
				_el$22.nextSibling;
				var _el$23 = _el$19.nextSibling, _el$26 = _el$23.firstChild.nextSibling;
				_el$26.nextSibling;
				insert(_el$19, () => props.unit.label, _el$22);
				insert(_el$23, () => describeRepoRole(role()), _el$26);
				return _el$18;
			})()
		}),
		createComponent(Show, {
			get when() {
				return settledRole() === null;
			},
			get children() {
				var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild, _el$5 = _el$2.firstChild.nextSibling;
				_el$5.nextSibling;
				var _el$6 = _el$2.nextSibling, _el$8 = _el$6.nextSibling.firstChild;
				insert(_el$2, () => props.unit.label, _el$5);
				insert(_el$2, createComponent(Explainer, {
					label: "Why this is asked",
					children: "Discovery inferred this from the files it read, but you know the definitive answer. Application and Service are the logical components that describe the software from your organization's point of view. They define the thing that is deployed, not a running instance of it. An Environment, which you confirm later, is where they run."
				}), null);
				insert(_el$2, createComponent(Show, {
					get when() {
						return suggestion();
					},
					children: (chip) => (() => {
						var _el$27 = _tmpl$9$1();
						_el$27.firstChild;
						insert(_el$27, () => suggestionWords(chip()), null);
						return _el$27;
					})()
				}), null);
				insert(_el$6, createComponent(For, {
					each: HOLDS_CHOICES,
					children: (choice) => (() => {
						var _el$29 = _tmpl$0$1(), _el$30 = _el$29.firstChild, _el$32 = _el$30.nextSibling.firstChild, _el$33 = _el$32.nextSibling;
						_el$30.addEventListener("change", () => {
							change(setUnitCategories(props.draft, unitKey(), choice.select));
						});
						insert(_el$32, () => holdsChoiceWords(choice.choice, services().length).label);
						insert(_el$33, () => holdsChoiceWords(choice.choice, services().length).detail);
						createRenderEffect(() => _el$29.classList.toggle("is-chosen", !!(answered() && choice.matches(categories()))));
						createRenderEffect(() => _el$30.checked = answered() && choice.matches(categories()));
						return _el$29;
					})()
				}));
				_el$8.addEventListener("change", (event) => {
					change(setUnitCategories(props.draft, unitKey(), { hasIac: event.currentTarget.checked }));
				});
				createRenderEffect((_p$) => {
					var _v$ = !!marksResolution(props.forward, "role"), _v$2 = `What ${props.unit.label} implements`;
					_v$ !== _p$.e && _el$.classList.toggle("is-marked", _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$6, "aria-label", _p$.t = _v$2);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				createRenderEffect(() => _el$8.checked = categories().hasIac);
				return _el$;
			}
		}),
		(() => {
			var _el$9 = _tmpl$6$1();
			insert(_el$9, createComponent(Show, {
				get when() {
					return detailsHeading();
				},
				children: (heading) => (() => {
					var _el$34 = _tmpl$1$1();
					insert(_el$34, heading);
					return _el$34;
				})()
			}), null);
			insert(_el$9, createComponent(Show, {
				get when() {
					return categories().hasApplication;
				},
				get children() {
					return [createComponent(Index, {
						get each() {
							return applicationRows();
						},
						children: (entry) => createComponent(FactRow, {
							get state() {
								return props.draft;
							},
							label: "Application name",
							get fact() {
								return entry().application;
							},
							get speaksFor() {
								return rowSpeaksFor(entry().application.candidate, entry().implementation);
							},
							get onEdit() {
								return editName(entry().application);
							},
							onEvidence: () => {
								evidence(rowSpeaksFor(entry().application.candidate, entry().implementation));
							},
							get included() {
								return includeToggle(entry().application.candidate.candidateId);
							},
							get problem() {
								return problemFor(entry().application.candidate.candidateId);
							},
							get mergedInto() {
								return mergedInto(entry().application.candidate.candidateId);
							},
							get sameAs() {
								return sameAsOn(entry().application.candidate.candidateId);
							},
							get marked() {
								return marked(entry().application.candidate.candidateId);
							}
						})
					}), createComponent(Show, {
						get when() {
							return applicationRows().length === 0;
						},
						get children() {
							return createComponent(Show, {
								get when() {
									return implementing().length > 0;
								},
								get fallback() {
									return _tmpl$10$1();
								},
								get children() {
									var _el$0 = _tmpl$2$1(), _el$12 = _el$0.firstChild.nextSibling;
									_el$12.nextSibling;
									insert(_el$0, () => implementing().map((key) => applicationNameFor(props.draft, key, key, unitKey())).join(", "), _el$12);
									return _el$0;
								}
							});
						}
					})];
				}
			}), null);
			insert(_el$9, createComponent(Show, {
				get when() {
					return memo(() => !!!categories().hasApplication)() && applicationRows().length > 0;
				},
				get children() {
					return [
						(() => {
							var _el$13 = _tmpl$3$1();
							insert(_el$13, () => namedApplicationsHeading(applicationRows().length));
							return _el$13;
						})(),
						(() => {
							var _el$14 = _tmpl$4$1();
							insert(_el$14, () => namedApplicationsHint(props.unit.label, applicationRows().length, implementationWithheld()));
							return _el$14;
						})(),
						createComponent(Index, {
							get each() {
								return applicationRows();
							},
							children: (entry) => createComponent(FactRow, {
								get state() {
									return props.draft;
								},
								label: "Application name",
								get fact() {
									return entry().application;
								},
								get speaksFor() {
									return [entry().application.candidate];
								},
								get onEdit() {
									return editName(entry().application);
								},
								onEvidence: () => {
									evidence([entry().application.candidate]);
								},
								get included() {
									return includeToggle(entry().application.candidate.candidateId);
								},
								get problem() {
									return problemFor(entry().application.candidate.candidateId);
								},
								get mergedInto() {
									return mergedInto(entry().application.candidate.candidateId);
								},
								get sameAs() {
									return sameAsOn(entry().application.candidate.candidateId);
								},
								get marked() {
									return marked(entry().application.candidate.candidateId);
								}
							})
						})
					];
				}
			}), null);
			insert(_el$9, createComponent(Show, {
				get when() {
					return showsServiceRows();
				},
				get children() {
					return [
						createComponent(Index, {
							get each() {
								return services();
							},
							children: (entry) => createComponent(FactRow, {
								get state() {
									return props.draft;
								},
								label: "Service name",
								get fact() {
									return entry().service;
								},
								get speaksFor() {
									return serviceRowSpeaksFor(entry());
								},
								get onEdit() {
									return editName(entry().service);
								},
								onEvidence: () => {
									evidence(serviceRowSpeaksFor(entry()));
								},
								get included() {
									return memo(() => !!canExclude(props.draft, entry().service.candidate.candidateId))() ? includeToggle(entry().service.candidate.candidateId) : void 0;
								},
								get problem() {
									return problemFor(entry().service.candidate.candidateId);
								},
								get mergedInto() {
									return mergedInto(entry().service.candidate.candidateId);
								},
								get sameAs() {
									return sameAsOn(entry().service.candidate.candidateId);
								},
								get children() {
									return createComponent(ServicePlacement, {
										get draft() {
											return props.draft;
										},
										get unitKey() {
											return unitKey();
										},
										get entry() {
											return entry();
										},
										get applications() {
											return props.applications;
										},
										get marked() {
											return marked(entry().service.candidate.candidateId);
										},
										onChange: change
									});
								}
							})
						}),
						createComponent(Show, {
							get when() {
								return createdService();
							},
							children: (service) => createComponent(CreatedServiceRow, {
								get service() {
									return service();
								},
								onRemove: () => {
									change(removeCreatedService(props.draft, unitKey()));
								}
							})
						}),
						createComponent(Show, {
							get when() {
								return memo(() => !!(services().length === 0 && createdService() === null))() && props.unit.repo;
							},
							children: (repo) => {
								const request = () => ({
									unitKey: unitKey(),
									repoKey: repo().repoKey,
									applicationKey: form().applicationKey,
									name: form().name
								});
								return [
									(() => {
										var _el$36 = _tmpl$12();
										insert(_el$36, createComponent(Field, {
											label: "Service name",
											"for": "create-service",
											get children() {
												var _el$37 = _tmpl$11();
												_el$37.$$input = (event) => {
													setServiceForm({
														...form(),
														name: event.currentTarget.value
													});
												};
												createRenderEffect(() => _el$37.value = form().name);
												return _el$37;
											}
										}), null);
										insert(_el$36, createComponent(ApplicationPicker, {
											get id() {
												return `create-service-application-${unitKey()}`;
											},
											label: "Belongs to Application",
											get value() {
												return form().applicationKey;
											},
											get options() {
												return props.applications;
											},
											get marked() {
												return marksResolution(props.forward, "service");
											},
											onSelect: (applicationKey) => {
												change(selectApplication(props.draft, unitKey(), applicationKey, props.applications));
												setServiceForm({
													...form(),
													applicationKey
												});
											},
											onCreate: (name) => {
												change(createApplication(props.draft, unitKey(), name));
												const applicationKey = applicationKeyV1(name);
												if (applicationKey !== null) setServiceForm({
													...form(),
													applicationKey
												});
											},
											validateCreate: (name) => applicationCreationError(props.draft, name)
										}), null);
										insert(_el$36, createComponent(Button, {
											type: "button",
											get disabled() {
												return serviceCreationError(props.draft, request()) !== null;
											},
											onClick: () => {
												change(createService(props.draft, request()));
												setServiceForm(emptyMissingServiceForm(unitKey()));
											},
											children: "Add"
										}), null);
										return _el$36;
									})(),
									_tmpl$13(),
									createComponent(Show, {
										get when() {
											return memo(() => form().name !== "")() && serviceCreationError(props.draft, request());
										},
										children: (problem) => (() => {
											var _el$39 = _tmpl$14();
											insert(_el$39, problem);
											return _el$39;
										})()
									})
								];
							}
						})
					];
				}
			}), null);
			insert(_el$9, createComponent(Show, {
				get when() {
					return holdsNothing();
				},
				get children() {
					var _el$15 = _tmpl$5$1();
					insert(_el$15, createComponent(Show, {
						get when() {
							return categories().hasIac;
						},
						fallback: "Nothing this model records. This repository will be set aside, and nothing will be added for it.",
						children: "Nothing logical: this repository carries infrastructure only."
					}));
					return _el$15;
				}
			}), null);
			return _el$9;
		})(),
		createComponent(Show, {
			get when() {
				return visibleLoose().length > 0;
			},
			get children() {
				var _el$16 = _tmpl$7$1();
				_el$16.firstChild;
				insert(_el$16, createComponent(For, {
					get each() {
						return visibleLoose();
					},
					children: (candidate) => (() => {
						var _el$40 = _tmpl$15(), _el$42 = _el$40.firstChild.firstChild, _el$43 = _el$42.nextSibling;
						_el$42.addEventListener("change", (event) => {
							change(setCandidateIncluded(props.draft, candidate.candidateId, event.currentTarget.checked));
						});
						insert(_el$43, () => relationshipSummary(props.draft, candidate), null);
						insert(_el$43, createComponent(For, {
							get each() {
								return relationshipNotes(props.draft, unitKey(), candidate);
							},
							children: (note) => (() => {
								var _el$44 = _tmpl$16();
								insert(_el$44, note);
								return _el$44;
							})()
						}), null);
						insert(_el$40, createComponent(EvidenceButton, {
							quiet: true,
							get evidence() {
								return supportingEvidenceCount(props.draft, [candidate]);
							},
							onClick: () => {
								evidence([candidate]);
							}
						}), null);
						createRenderEffect((_p$) => {
							var _v$3 = !isIncluded(props.draft, candidate.candidateId), _v$4 = !!marked(candidate.candidateId);
							_v$3 !== _p$.e && _el$40.classList.toggle("is-excluded", _p$.e = _v$3);
							_v$4 !== _p$.t && _el$40.classList.toggle("is-marked", _p$.t = _v$4);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						createRenderEffect(() => _el$42.checked = isIncluded(props.draft, candidate.candidateId));
						return _el$40;
					})()
				}), null);
				return _el$16;
			}
		}),
		createComponent(SameAsSection, {
			get draft() {
				return props.draft;
			},
			get unitKey() {
				return unitKey();
			},
			get askedOnRow() {
				return askedOnRow();
			},
			onChange: change
		}),
		createComponent(AlsoKnownAs, {
			get draft() {
				return props.draft;
			},
			get unitKey() {
				return unitKey();
			},
			scope: "hierarchy",
			onChange: change
		}),
		createComponent(JobsNoLongerRead, {
			get draft() {
				return props.draft;
			},
			get unitKey() {
				return unitKey();
			},
			onChange: change
		}),
		createComponent(PipelineSection, {
			get draft() {
				return props.draft;
			},
			get unitKey() {
				return props.unit.unitKey;
			},
			get pipelines() {
				return props.unit.pipelines ?? [];
			},
			get parkedTriggers() {
				return props.unit.parkedTriggers ?? [];
			},
			onChange: change,
			get onEvidence() {
				return props.onEvidence;
			}
		}),
		createComponent(ParkedInstancesSection, {
			get parkedInstances() {
				return props.unit.parkedInstances ?? [];
			},
			get onEvidence() {
				return props.onEvidence;
			}
		}),
		createComponent(ClustersSection, {
			get draft() {
				return props.draft;
			},
			get unitKey() {
				return unitKey();
			},
			onChange: change,
			get onEvidence() {
				return props.onEvidence;
			}
		})
	];
}
/**
* Where one Service goes, beside its name. Discovery either proposed a
* membership to correct, or proposed none and this supplies one.
*/
function ServicePlacement(props) {
	const serviceId = () => props.entry.service.candidate.candidateId;
	const validateCreate = (name) => applicationCreationError(props.draft, name);
	return createComponent(Show, {
		get when() {
			return props.entry.membership;
		},
		get fallback() {
			return createComponent(ApplicationPicker, {
				get id() {
					return `placement-${serviceId()}`;
				},
				label: "Belongs to Application",
				get value() {
					return props.entry.placement;
				},
				get options() {
					return props.applications;
				},
				get marked() {
					return props.marked;
				},
				onSelect: (applicationKey) => {
					props.onChange(composeChanges(props.draft, (state) => selectApplication(state, props.unitKey, applicationKey, props.applications), (state) => placeService(state, props.unitKey, serviceId(), applicationKey)));
				},
				onCreate: (name) => {
					const applicationKey = applicationKeyV1(name);
					props.onChange(composeChanges(props.draft, (state) => createApplication(state, props.unitKey, name), (state) => applicationKey === null ? state : placeService(state, props.unitKey, serviceId(), applicationKey)));
				},
				validateCreate
			});
		},
		children: (membership) => createComponent(ApplicationPicker, {
			get id() {
				return `membership-${membership().candidate.candidateId}`;
			},
			label: "Belongs to Application",
			get value() {
				return membership().value;
			},
			get options() {
				return props.applications;
			},
			get marked() {
				return props.marked;
			},
			onSelect: (applicationKey) => {
				props.onChange(composeChanges(props.draft, (state) => selectApplication(state, props.unitKey, applicationKey, props.applications), (state) => editCandidate(state, membership().candidate.candidateId, { applicationKey }, false)));
			},
			onCreate: (name) => {
				props.onChange(placeUnderNewApplication(props.draft, props.unitKey, membership().candidate.candidateId, name));
			},
			validateCreate
		})
	});
}
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, HOLDS_CHOICES;
function init_repository_review() {
	return (init_repository_review = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components();
		init_reconcile_controls();
		init_reconcile_options();
		init_pipeline_section();
		init_parked_instances_section();
		init_clusters_section();
		init_review_parts();
		init_review_progress();
		init_review_draft();
		_tmpl$$1 = /*#__PURE__*/ template(`<section class=review-section><h4>What does <!> implement?</h4><div class=review-choices role=radiogroup></div><label class=review-iac><input type=checkbox>This repository also contains infrastructure as code`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<p class=review-hint>Recorded as implementing <!>, the Application its Service belonged to.`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<h5 class=review-subhead>`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<p class=review-hint>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p class=review-empty>`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<section class=review-section>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<section class=review-section><h4>Other relationships found here<span class=review-count>about Applications and Services that may live in other repositories`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<section class=review-section><h4>What does <!> implement?</h4><p class=review-hint>Recorded as <!> when this repository was confirmed. Reviewing it again does not change that.`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<span class="review-chip review-chip--suggest">Discovery suggests: `);
		_tmpl$0$1 = /*#__PURE__*/ template(`<label><input type=radio name=holds><span><strong></strong><small>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<h4>`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<p class=review-empty>Discovery named no Application in this repository, so this answer records none. To record one, answer "A Service" and choose or type the Application it belongs to.`);
		_tmpl$11 = /*#__PURE__*/ template(`<input id=create-service>`);
		_tmpl$12 = /*#__PURE__*/ template(`<div class=review-add-form>`);
		_tmpl$13 = /*#__PURE__*/ template(`<p class=review-hint>A name only. Its key is derived from this repository's identity, so a later rescan can still match it.`);
		_tmpl$14 = /*#__PURE__*/ template(`<p class=review-problem>`);
		_tmpl$15 = /*#__PURE__*/ template(`<div class=review-relationship><label><input type=checkbox><span>`);
		_tmpl$16 = /*#__PURE__*/ template(`<small class=review-relationship-note>`);
		HOLDS_CHOICES = [
			{
				choice: "application",
				matches: (categories) => categories.hasApplication,
				select: {
					hasApplication: true,
					hasService: false
				}
			},
			{
				choice: "service",
				matches: (categories) => categories.hasService,
				select: {
					hasApplication: false,
					hasService: true
				}
			},
			{
				choice: "neither",
				matches: (categories) => !categories.hasApplication && !categories.hasService,
				select: {
					hasApplication: false,
					hasService: false
				}
			}
		];
		delegateEvents(["input"]);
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
export { workloadRunsAsLine as $, providerDisplayLabel as A, committedJobNameFor as B, deploySource as C, init_provider_icons as D, KIND_GLYPHS as E, init_reconcile_controls as F, takenOutGaps as G, init_reconcile_options as H, sameAsOnRow as I, accountName as J, takenOutSentence as K, PARKED_DEFINITION as L, AlsoKnownAs as M, JobsNoLongerRead as N, nodeIdentityGlyph as O, SameAsSection as P, runsAsEdgeLine as Q, init_parked_sentence as R, chosenPlacementKey as S, placement as T, sameAsTargetName as U, groupByStage as V, splitStagedJob as W, authorityKindName as X, accountOfAuthority as Y, init_pipeline_edge_line as Z, addHasDecisions as _, init_rendering_decisions as a, undoNote as at, init_preview_groups as b, relationshipLabelPlacement as c, placementsNotMovedText as ct, shouldForceNodeLabel as d, RemovedPage as et, PendingReviewProvider as f, init_repository_review as g, RepositoryReview as h, projectRendererGraph as i, readdSentence as it, providerIconUrl as j, providerDetailLabel as k, requiredRendererNodeColor as l, withPlacementsNotMoved as lt, usePendingReview as m, init_resource_cost as n, init_removed_page$1 as nt, isDenseGraph as o, whenLabel as ot, init_pending_review_context as p, accessedAsEdgeLine as q, init_projection as r, init_removed_wording as rt, nodeProgramType as s, init_placements_not_moved as st, ResourceCost as t, RemovedStrip as tt, retainVisibleNodeKey as u, addLines as v, init_placement_wording as w, leftOutSentence as x, deployWords as y, commitSummaryCallout as z };
