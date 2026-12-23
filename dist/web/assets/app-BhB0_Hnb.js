import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { E as createRenderEffect, F as onMount, N as on, O as createSignal, P as onCleanup, S as createComponent, T as createMemo, _ as Match, a as delegateEvents, c as memo, f as template, h as For, i as className, j as init_solid, o as init_web, p as use, r as addEventListener, s as insert, u as setAttribute, v as Show, w as createEffect, y as Switch } from "./vendor-DMJt4-BD.js";
import { D as useLocation, E as init_routing, O as useNavigate } from "./vendor-BR4Gy9G1.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { At as topologyAnalyzeSubjectRevisionPath, D as TOPOLOGY_TAKEN_OUT_PATH, O as TOPOLOGY_UNDO_PATH, T as TOPOLOGY_PATH, at as analyzeSubjectSummaryResponseSchema, it as analyzeSubjectRevisionResponseSchema, kt as topologyAnalyzeSubjectPath } from "./app-DRtD4REF.js";
import { M as canonicalKeySegmentV1, g as topologyUndoResponseSchema, h as takenOutResponseSchema } from "./app-73oIsIiR.js";
import { a as accountName, o as authorityKindName } from "./app-aT91OYUh.js";
import { n as topologyResponseSchema } from "./app-DRJYgDmX.js";
import { Et as init_components, Ft as PlusIcon, Lt as init_icons, Pt as PencilIcon, Q as DeleteAction, X as init_topology_preview, Z as topology_preview_default, et as HandAddedActions, ft as useShellSubtitle, tt as init_dialog, ut as init_shell_chrome, vt as Button } from "./app-CT4l7Q1l.js";
import { _ as hasReviewableTopology, f as TEAMS_ROUTE, m as TOPOLOGY_NO_READY_COMING_SOON, p as TOPOLOGY_CONFIRM_ROUTE, y as init_navigation_destinations } from "./app-DE5fmGR4.js";
import { i as init_cost_amount, r as formatAttributedCostAmount } from "./app-CVcE-L4i.js";
import { c as init_workspace_context, l as useWorkspace } from "./app-BTW4YxZ7.js";
import { C as init_node_edit_panel, E as usePendingReview, F as init_pipeline_edge_line, I as runsAsEdgeLine, L as triggerEdgeLine, N as accessedAsEdgeLine, P as deliveryEdgeLine, S as NodeEditPanel, T as init_pending_review_context, _ as classifyTopologyPage, _t as undoNote, a as init_rendering_decisions, b as NodeHistory, bt as withPlacementsNotMoved, d as shouldForceNodeLabel, g as providerDisplayLabel, gt as readdSentence, h as providerDetailLabel, ht as init_removed_wording, i as projectRendererGraph, mt as init_removed_page, n as init_resource_cost, o as isDenseGraph, p as init_provider_icons, pt as RemovedStrip, r as init_projection, s as nodeProgramType, t as ResourceCost, u as retainVisibleNodeKey, v as init_page_state, vt as init_placements_not_moved, x as init_node_history, y as topologyViewSubtitle, yt as placementsNotMovedText } from "./app-CVEK5tGo.js";
import { B as listedNames, C as importanceOf, E as scopeTopologyGraph, G as committedNoteFromState, J as publishOfferFromState, K as init_landing, S as countDegrees, T as init_focus, U as PUBLISH_REVIEW_STATE, V as createLatestRequestController, X as scheduleCommittedNoteRelease, _ as init_graph_layout, a as EdgeCurvedArrowMidpointLabelProgram, b as GRAPH_NODE_KINDS, c as drawMidpointEdgeLabel, d as drawNodeLabelBelow, f as init_graph_rendering, g as forgetPositionsOutside, h as collectConnectedPath, i as init_kind_mark, l as drawNodeHoverBelow, m as applyForceLayout, n as init_key_refresh_modal, o as NodeGlyphProgram, p as setCanvasGraphPalette, r as TopologyKindMark, s as NodeIconProgram, t as KeyRefreshModal, u as drawNodeIdentity, v as layoutGraphWithCarryOver, w as init_importance, x as init_graph_model, y as rememberGraphPositions } from "./app-CsUdoKWG.js";
import { D as init_committed_signal, O as markTopologyCommitted, a as init_analyze_client, c as draftChanges, d as sourceLabel, h as init_add_to_topology_dialog, l as init_analyze_state, m as AddToTopologyDialog, n as init_attribution_failure, o as pollAnalyzeOperation, r as analyzeProgressLabel, s as submitAnalyze, t as attributionFailureDetails, u as preflightDraftFiles } from "./app-CsxQaoQG.js";
import { a as init_delete_dialog, i as DeleteDialog, n as init_deletable, o as focusReturn, r as undoBarAfterReadd, s as init_dialog_focus, t as deletableKind } from "./app-DPjDiKQI.js";
import { $ as linkedPlacement, A as deployingJobs, At as sameAsChosen, B as environmentDroppedElsewhere, C as chooseRow, Ct as rowHandleOf, Dt as runsOnPickChoices, Et as rowsOf, Ft as shownInstance, Gt as toggleNameRemoved, Ht as surfaceDropped, It as showsRunsOn, K as init_entry_draft, L as entryOf, Q as jobRowId, St as rowEffective, Tt as rowOf, ct as namesRemoved, et as listedOn, j as edgeChoice, jt as sameAsPair, k as declaredRowId, kt as sameAsChoices, pt as pipelineEdgesOf, ut as otherNamesOf, w as chooseSameAs, wt as rowLock, xt as rowChoice, z as entryTitle } from "./app-BwtTFRH3.js";
import { n as init_fact_context, t as TopologyFactContext } from "./app-CYqyHzVc.js";
import { t as filterTopologyGraph } from "./app-RwHW0LfR.js";
import { i as init_graphology, r as Graph } from "./vendor-DaRHXrBY.js";
import { n as init_sigma_esm, t as Sigma } from "./vendor-Dp5K0G4O.js";
// src/topology/withdrawal-wording.ts
function listed(names) {
	if (names.length <= 1) return names[0] ?? "";
	return `${names.slice(0, -1).join(", ")} and ${names.at(-1) ?? ""}`;
}
function counted$1(count, one, many) {
	return `${String(count)} ${count === 1 ? one : many}`;
}
function possessive(name) {
	return name.endsWith("s") ? `${name}'` : `${name}'s`;
}
/** Code: what is deleted by name, and the Services or Applications that stay, losing their link to this Repo. */
function codeSentence(removals, repoLabel, tense) {
	const deleted = removals.flatMap((removal) => removal.kind === "implemented_in" ? [] : [removal.name]);
	const unlinked = removals.flatMap((removal) => removal.kind === "implemented_in" ? [removal.source.name] : []);
	const links = unlinked.length === 1 ? `${possessive(unlinked[0] ?? "")} link to ${repoLabel}` : `the links of ${listed(unlinked)} to ${repoLabel}`;
	if (deleted.length === 0) return `${tense.removes} ${links}.`;
	return `${tense.deletes} ${listed(deleted)}${unlinked.length === 0 ? "" : `, ${tense.andRemoves} ${links}`}.`;
}
function pipelinesSentence(removals, tense) {
	const [only] = removals;
	return removals.length === 1 && only !== void 0 && only.kind !== "implemented_in" ? `${tense.deletes} Pipeline ${only.name} and its job edges.` : `${tense.deletes} ${String(removals.length)} Pipelines and their job edges.`;
}
/** Infrastructure as code: each root with the Instances it installs, then the Cloud Resources. */
function iacSentence(removals, tense) {
	const roots = removals.filter((removal) => removal.kind === "core_infrastructure");
	const resources = removals.filter((removal) => removal.kind === "cloud_resource");
	const instances = roots.reduce((total, root) => total + (root.kind === "implemented_in" ? 0 : root.instances), 0);
	const [onlyRoot] = roots;
	const [onlyResource] = resources;
	const parts = [
		...roots.length === 0 ? [] : [roots.length === 1 && onlyRoot !== void 0 && onlyRoot.kind !== "implemented_in" ? `Core Infrastructure ${onlyRoot.name}` : counted$1(roots.length, "Core Infrastructure", "Core Infrastructure roots")],
		...instances === 0 ? [] : [`${counted$1(instances, "Instance", "Instances")} ${roots.length === 1 ? "it installs" : "they install"}`],
		...resources.length === 0 ? [] : [resources.length === 1 && onlyResource !== void 0 && onlyResource.kind !== "implemented_in" ? `Cloud Resource ${onlyResource.name}` : counted$1(resources.length, "Cloud Resource", "Cloud Resources")]
	];
	return `${tense.deletes} ${listed(parts)}.`;
}
function sentence(answer, removals, repoLabel, tense) {
	if (removals.length === 0) return void 0;
	if (answer === "code") return codeSentence(removals, repoLabel, tense);
	return answer === "pipelines" ? pipelinesSentence(removals, tense) : iacSentence(removals, tense);
}
/**
* What a commit's withdrawn answers removed, said after it the way each card
* said it before: one sentence per Repo and answer, and where to undo it.
* Undefined where nothing was removed.
*/
function removedByAnswersText(removed) {
	const groups = /* @__PURE__ */ new Map();
	for (const entry of removed) {
		const id = `${entry.repoKey}\u0000${entry.answer}`;
		groups.set(id, [...groups.get(id) ?? [], entry]);
	}
	const sentences = [...groups.values()].flatMap((entries) => {
		const [first] = entries;
		if (first === void 0) return [];
		const said = sentence(first.answer, entries.map((entry) => entry.removal), first.repoLabel, AFTER);
		return said === void 0 ? [] : [`${said.slice(0, -1)}, as ${first.repoLabel} holds no ${HOLDS_NO[first.answer]}.`];
	});
	return sentences.length === 0 ? void 0 : `${sentences.join(" ")} Each can be undone from Removed.`;
}
var AFTER, HOLDS_NO;
function init_withdrawal_wording() {
	return (init_withdrawal_wording = __esmMin((() => {
		AFTER = {
			deletes: "Deleted",
			removes: "Removed",
			andRemoves: "and removed"
		};
		HOLDS_NO = {
			code: "code",
			iac: "infrastructure as code",
			pipelines: "Pipelines"
		};
	})))();
}
// src/topology/taken-out-client.ts
async function readTakenOut(send) {
	const answer = await send({
		method: "GET",
		path: TOPOLOGY_TAKEN_OUT_PATH,
		schema: takenOutResponseSchema,
		attempted: "read what was taken out of the topology"
	});
	return answer.ok ? {
		ok: true,
		value: answer.value.value
	} : answer;
}
async function undoTakenOut(send, body) {
	const answer = await send({
		method: "POST",
		path: TOPOLOGY_UNDO_PATH,
		schema: topologyUndoResponseSchema,
		attempted: "undo what was taken out of the topology",
		body
	});
	return answer.ok ? {
		ok: true,
		value: answer.value.value
	} : answer;
}
function init_taken_out_client() {
	return (init_taken_out_client = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/surface-taken.ts
/**
* Whether a committed surface that hosts one Instance is taken for this one:
* another committed Instance runs on it, or this review places another
* Instance it keeps there (`placedByOther`, asked only when needed). What the
* Instance already runs on, or chose (`chosenHere`), stays its own to see and
* keep. Read as free where the daemon sends no `instanceKeys`, since leaving a
* surface out without knowing would hide a correct answer.
*/
function surfaceTakenFor(surface, serviceInstanceKey, chosenHere, placedByOther) {
	if (surface.hostsOne !== true) return false;
	const running = surface.instanceKeys ?? [];
	if (running.includes(serviceInstanceKey) || chosenHere) return false;
	return running.length > 0 || placedByOther();
}
function init_surface_taken() {
	return (init_surface_taken = __esmMin((() => {})))();
}
// src/topology/step-lines.ts
/**
* One row as a line: where it stands as the add would write it, and why it
* cannot be changed, where it cannot. `labels` names the rows already drawn, which a row going with
* one of them names.
*/
function factLine(draft, entryKey, rowId, words, labels) {
	const row = rowOf(draft, entryKey, rowId);
	const lock = rowLock(draft, row);
	const pair = sameAsPair(draft, row);
	const choices = sameAsChoices(draft, row);
	return {
		kind: "fact",
		key: rowId,
		...words,
		value: row.kept,
		choice: pair === null || lock !== null ? rowEffective(draft, row) : rowChoice(draft, row),
		locked: lock === null ? void 0 : lockNote(draft, row, lock, labels),
		sameAs: pair !== null || choices.length === 0 ? void 0 : {
			question: sameAsQuestion(row),
			choices: choices.map((choice) => ({
				key: choice.key,
				label: choice.dropped ? `${choice.label} (dropped in this review)` : choice.label,
				detail: choice.detail,
				disabled: choice.dropped
			})),
			chosen: sameAsChosen(draft, row),
			says: (key) => sameAsSays(draft, row, key)
		},
		sameAsNote: pair === null ? void 0 : pairNote(pair),
		discoveredAs: otherNamesOf(draft, row).length === 0 ? void 0 : {
			names: otherNamesOf(draft, row),
			removed: namesRemoved(draft, row)
		}
	};
}
function sameAsQuestion(row) {
	const kind = KIND_WORDS[row.named?.kind ?? "application"];
	return row.committed ? `Is ${named(row)} now one of these, under a new name?` : `Is ${named(row)} ${kind === "Application" || kind === "Environment" || kind === "Instance" ? `an ${kind}` : `a ${kind}`} you already have?`;
}
/** The Environment names an Application entry shows, which an Application folding into it meets. */
function environmentNames(draft, entryKey) {
	return rowsOf(draft, entryKey).filter((row) => row.node?.kind === "environment").map(named);
}
/** What moves with an Application folding into another: each Environment the other has already is that one; the rest move under it. */
function movesSaid(draft, from, into, intoEntryKey) {
	if (from.named?.kind !== "application") return "";
	const theirs = new Set((intoEntryKey === null ? [] : environmentNames(draft, intoEntryKey)).map(canonicalKeySegmentV1));
	const mine = environmentNames(draft, from.entryKey);
	const same = mine.filter((name) => theirs.has(canonicalKeySegmentV1(name)));
	const moved = mine.filter((name) => !theirs.has(canonicalKeySegmentV1(name)));
	const parts = [...same.length > 0 ? [`${named(from)}'s ${listedNames(same)} ${same.length > 1 ? "are" : "is"} ${into}'s`] : [], ...moved.length > 0 ? [`${same.length > 0 ? "its" : `${named(from)}'s`} ${listedNames(moved)} ${moved.length > 1 ? "move" : "moves"} under ${into}`] : []];
	return parts.length === 0 ? "" : ` ${parts.join(", and ")}.`;
}
/** What choosing `key` on a row's Same as does, said before it is confirmed. */
function sameAsSays(draft, row, key) {
	if (!row.committed) {
		const node = sameAsChoices(draft, row).find((offered) => offered.key === key)?.label ?? key;
		const nodeRow = sameAsPairPreview(draft, row, key);
		return `${named(row)} won't be added. ${node} keeps its name and is also named ${named(row)}.${movesSaid(draft, row, node, nodeRow?.entryKey ?? null)}`;
	}
	const handle = rowHandleOf(key);
	const candidate = rowOf(draft, handle.entryKey, handle.rowId);
	return `${named(row)} is renamed ${named(candidate)}, keeping everything it has, and no second ${named(candidate)} is added.${movesSaid(draft, candidate, named(candidate), row.entryKey)}`;
}
/** The committed row a new row's Same as choice names, where the review draws one. */
function sameAsPairPreview(draft, row, key) {
	const kind = row.named?.kind;
	if (kind === void 0) return null;
	return draft.entries.flatMap((entry) => rowsOf(draft, entry.entryKey)).find((found) => found.committed && found.named?.kind === kind && found.named.key === key) ?? null;
}
/** Said on the row a Same as pair is shown as. */
function pairNote(pair) {
	const node = pair.committed === null ? pair.key : named(pair.committed);
	if (pair.chosenOn === "committed") return `Same as ${node}, which is renamed ${named(pair.candidate)}`;
	return pair.committed === null ? `Same as ${node}, which is in your topology` : `Same as ${named(pair.candidate)}`;
}
/**
* Why a row cannot be changed, said on it. A row drawn in one that follows a
* dropped node says that node, which is why both are dropped; a node dropped
* on the same entry is said as the row's own ("Dropped with its Core
* Infrastructure terraform/clusters with prod.tfvars."), one dropped on
* another entry with where to bring it back.
*/
function lockNote(draft, row, lock, labels) {
	switch (lock.kind) {
		case "with_parent": {
			const above = rowLock(draft, lock.parent);
			if (above?.kind === "follows_node") return lockNote(draft, lock.parent, above, labels);
			return `Dropped with ${labels.get(lock.parent.rowId) ?? (lock.parent.aggregate === "job" ? `the job ${named(lock.parent)}` : "the row it is drawn under")}.`;
		}
		case "follows_node": {
			const name = lock.node.nodeName ?? lock.node.rowId;
			const droppedOn = listedOn(draft, lock.node.entryKey);
			if (droppedOn === listedOn(draft, row.entryKey)) return `Dropped with its ${lock.node.node === null ? "node" : NODE_WORDS[lock.node.node.kind]} ${name}.`;
			const held = rowLock(draft, lock.node);
			const keep = held?.kind === "with_parent" && held.parent.node?.kind === "application" ? entryTitle(draft, entryOf(draft, listedOn(draft, held.parent.entryKey))) : lock.node.nodeName ?? "it";
			return `Left out with ${name}, which is dropped on ${entryTitle(draft, entryOf(draft, droppedOn))}. Keep ${keep} there to bring this back.`;
		}
	}
}
/**
* What a fact table's rows tell the draft, each through its one writer:
* Keep or Drop, Same as, and a name taken off under Discovered as. A row
* listed on an entry it was folded into is written on its own entry.
*/
function factActs(draft, entryKey, onChange, entryOfRow = () => entryKey()) {
	return {
		onChoose: (rowId, choice) => {
			onChange(chooseRow(draft(), entryOfRow(rowId), rowId, choice));
		},
		onSameAs: (rowId, choice) => {
			onChange(chooseSameAs(draft(), entryOfRow(rowId), rowId, choice));
		},
		onRemoveName: (rowId, name) => {
			onChange(toggleNameRemoved(draft(), entryOfRow(rowId), rowId, name));
		}
	};
}
/** What a job's fact says. */
function jobFactWords(fact) {
	switch (fact.kind) {
		case "triggers": return {
			label: triggerEdgeLine({
				direction: fact.direction,
				farEndPipelineName: fact.farEnd.name,
				targetRef: fact.targetRef,
				variables: [],
				excludedVariables: []
			}),
			sub: fact.waitsOn === void 0 ? void 0 : `This job triggers a Pipeline in ${fact.waitsOn.name}. Keep saves the trigger; confirm the Pipeline on ${fact.waitsOn.name}'s entry.`
		};
		case "delivers_to": return { label: deliveryEdgeLine({
			name: fact.system.name,
			provider: fact.system.provider,
			kind: fact.system.kind
		}) };
		case "deploys": return {
			label: `Deploys into ${fact.target.name}`,
			sub: fact.target.kind === "environment" ? "An Environment, confirmed on its Application" : "An Instance, confirmed where it is declared"
		};
		case "runs_as": return { label: runsAsEdgeLine(fact.identity) };
	}
}
/**
* A Repository's Pipelines step: a box per job, headed by the job and the
* Pipeline it is in, with Keep and Drop for the job, and each fact it carries
* as a row. A Pipeline is decided by every edge touching it; where one is
* decided on another entry, or on the Infrastructure step, or is committed and
* decided by a repository not in review, the Pipeline also has a box of its
* own, headed by the Pipeline, drawing each such edge read-only. A Pipeline no
* edge touches is a box headed by the Pipeline, kept or dropped itself.
*/
function pipelinesStepLines(draft, entry) {
	const entryKey = entry.entryKey;
	const labels = /* @__PURE__ */ new Map();
	return (entry.steps.pipelines?.pipelines ?? []).flatMap((pipeline) => {
		labels.set(pipeline.rowId, `the Pipeline ${pipeline.path}`);
		const jobs = pipeline.jobs.map((job) => {
			const rowId = jobRowId(pipeline.rowId, job.job);
			labels.set(rowId, `the job ${job.job}`);
			const lines = job.facts.map((fact) => factLine(draft, entryKey, fact.rowId, {
				...jobFactWords(fact),
				depth: 0
			}, labels));
			for (const parked of job.parkedDeploys) lines.push({
				kind: "heading",
				key: parked.candidateId,
				label: `Deploys into ${parked.targetName}`,
				sub: "Parked: what it deploys into is in neither your topology nor this review, so it is not asked",
				depth: 0
			});
			return {
				key: rowId,
				head: {
					kind: "Job",
					name: job.job,
					pipelinePath: pipeline.path
				},
				decides: factLine(draft, entryKey, rowId, {
					label: job.job,
					depth: 0,
					mono: true
				}, labels),
				decidedOn: null,
				bands: [band(rowId, lines)]
			};
		});
		const row = rowOf(draft, entryKey, pipeline.rowId);
		const edges = pipelineEdgesOf(draft, row);
		const head = {
			kind: "Pipeline",
			name: pipeline.path
		};
		const heldLines = pipeline.heldElsewhere.map((held, index) => ({
			kind: "heading",
			key: `${pipeline.rowId}/held:${String(index)}`,
			label: heldWords(held),
			sub: held.linking && rowChoice(draft, row) === "drop" ? "Not linked: this Pipeline is dropped" : `Kept on ${held.repo.name}`,
			depth: 0
		}));
		if (edges === null) return [{
			key: pipeline.rowId,
			head,
			decides: factLine(draft, entryKey, pipeline.rowId, {
				label: pipeline.path,
				depth: 0,
				mono: true
			}, labels),
			decidedOn: null,
			bands: heldLines.length === 0 ? [] : [band(pipeline.rowId, heldLines)]
		}, ...jobs];
		const own = new Set(pipeline.jobs.flatMap((job) => job.facts.map((fact) => fact.rowId)));
		const lines = [...edges.edges.filter((edge) => edge.entryKey !== entryKey || !own.has(edge.rowId)).map((edge) => edgeElsewhereLine(draft, entryKey, pipeline.pipelineKey, edge)), ...heldLines];
		if (lines.length === 0) return jobs;
		return [{
			key: pipeline.rowId,
			head,
			decides: null,
			decidedOn: pipelineDecidedOn(draft, row, entryKey, own),
			bands: [band(pipeline.rowId, lines)]
		}, ...jobs];
	});
}
/** What an edge no entry in review draws says, from the Pipeline's side: committed, or a parked trigger linking up. */
function heldWords(held) {
	switch (held.kind) {
		case "triggers": return `Triggers ${held.repo.name} · ${held.job}`;
		case "triggered_by": return `Triggered by ${held.repo.name} · ${held.job}`;
		case "deploys": return `Deploys ${held.farEndName} · ${held.job}`;
	}
}
/**
* An edge touching a Pipeline that its own entry's job boxes do not decide,
* drawn read-only from the Pipeline's side: a trigger declared in the other
* end's file ("Triggered by orders-api · trigger-deploy"), or a deploy of a
* Core Infrastructure, with where it stands and where it is decided.
*/
function edgeElsewhereLine(draft, entryKey, pipelineKey, edge) {
	const decidedOn = entryOf(draft, edge.entryKey);
	const where = edge.entryKey === entryKey ? "the Infrastructure step" : entryTitle(draft, decidedOn);
	const stands = edgeChoice(draft, edge) === "drop" ? "Dropped" : "Kept";
	return {
		kind: "heading",
		key: `${edge.entryKey}\u0000${edge.rowId}`,
		label: edgeWords(decidedOn, pipelineKey, edge.rowId),
		sub: `${stands} on ${where}`,
		depth: 0
	};
}
/** What an edge another entry decides says, from the side of the Pipeline it touches. */
function edgeWords(entry, pipelineKey, rowId) {
	if (entry.kind !== "repository") return rowId;
	const name = entry.repo.name;
	for (const pipeline of entry.steps.pipelines?.pipelines ?? []) for (const job of pipeline.jobs) {
		const fact = job.facts.find((found) => found.rowId === rowId);
		if (fact?.kind !== "triggers") continue;
		return fact.farEnd.pipelineKey === pipelineKey && fact.direction === "triggers" ? `Triggered by ${name} · ${job.job}` : `Triggers ${name} · ${job.job}`;
	}
	for (const group of entry.steps.infrastructure?.groups ?? []) {
		const job = group.deployingJobs.find((found) => found.rowId === rowId);
		if (job !== void 0) return `Deploys ${group.coreInfrastructure?.name ?? rootTitle(group.root)} · ${job.job}`;
	}
	return rowId;
}
/**
* What a Pipeline's own box says of it, where an edge decided elsewhere
* touches it: dropped once every edge is; kept by one of the edges below where
* every edge its own jobs decide is dropped; otherwise kept while any is.
*/
function pipelineDecidedOn(draft, row, entryKey, own) {
	if (rowChoice(draft, row) === "drop") return "Dropped, as every edge of it is";
	return own.size > 0 && [...own].every((rowId) => edgeChoice(draft, {
		entryKey,
		rowId
	}) === "drop") ? "Kept: an edge below is still kept" : "Kept while any edge of it is kept";
}
/** A root and its configuration, as a Core Infrastructure is named: "terraform/clusters with prod.tfvars". */
function rootTitle(root) {
	return root.appliedWith === null ? root.path : `${root.path} with ${root.appliedWith}`;
}
/** A kind of resource counted: "S3 bucket" once, "S3 buckets" for more, "RDS instances", "Route 53 policies". */
function counted(kind, count) {
	if (count === 1) return `1 ${kind}`;
	return `${String(count)} ${/[^aeiou]y$/.test(kind) ? `${kind.slice(0, -1)}ies` : `${kind}s`}`;
}
/** A resource's account, in its subtitle: "within AWS account 111122223333", or every one where a rescan reads two. */
function withinWords(accounts) {
	return accounts.length === 0 ? null : `within ${accounts.map(({ account }) => accountName(account.provider, account.accountId)).join(" and ")}`;
}
/**
* A root's one Declared resources row: its count by kind under it, a tag for
* each status that holds any, and Keep and Drop for all of them, drawn with
* neither pressed where a resource was chosen otherwise than the rest; it
* opens to a row per resource, with its own Keep and Drop.
*/
function declaredLines(draft, entryKey, group, labels) {
	const declared = group.declared ?? [];
	const all = declared.flatMap((line) => line.resources);
	if (all.length === 0) return null;
	const rowId = declaredRowId(group);
	labels.set(rowId, "Declared resources");
	for (const line of declared) labels.set(line.lineId, "Declared resources");
	const kinds = /* @__PURE__ */ new Map();
	for (const resource of all) kinds.set(resource.typeName, (kinds.get(resource.typeName) ?? 0) + 1);
	const tags = TAGGED.flatMap((agreement) => {
		const count = declared.filter((line) => line.agreement === agreement).reduce((total, line) => total + line.resources.length, 0);
		return count === 0 ? [] : [`${String(count)} ${AGREEMENT_WORDS[agreement]}`];
	});
	const choices = new Set(all.map((resource) => rowEffective(draft, rowOf(draft, entryKey, resource.rowId)) === "drop" ? "drop" : "keep"));
	const own = factLine(draft, entryKey, rowId, {
		label: "Declared resources",
		sub: [...kinds].map(([kind, count]) => counted(kind, count)).join(", "),
		depth: 0
	}, labels);
	return {
		line: {
			...own,
			value: {
				startsAt: "none",
				start: own.value.start
			},
			choice: choices.has("keep") ? "keep" : "drop",
			mixed: choices.size > 1,
			tags
		},
		resources: all.map((resource) => {
			labels.set(resource.rowId, resource.name);
			const within = withinWords(resource.accounts);
			const said = factLine(draft, entryKey, resource.rowId, {
				label: resource.name,
				sub: [
					resource.typeName,
					within,
					resource.stated === void 0 ? null : `states ${resource.stated}`
				].filter((part) => part !== null).join(" · "),
				depth: 1,
				mono: true
			}, labels);
			const lock = rowLock(draft, rowOf(draft, entryKey, resource.rowId));
			return lock?.kind === "with_parent" && lock.parent.line !== null && rowLock(draft, lock.parent) === null ? {
				...said,
				locked: void 0
			} : said;
		})
	};
}
/**
* A Repository's Infrastructure step: a box per root and configuration. A
* Core Infrastructure heads its box, with Keep and Drop; under it, the CI
* jobs deploying it, each Execution Surface with its account under it, then
* its Declared resources row. A root no job applies has no Core
* Infrastructure: its box is headed "Root" and its path, with nothing to
* decide on its header, and its first row says no pipeline deploys it.
*/
function infrastructureStepLines(draft, entry) {
	const entryKey = entry.entryKey;
	const labels = /* @__PURE__ */ new Map();
	return (entry.steps.infrastructure?.groups ?? []).map((group) => {
		const title = rootTitle(group.root);
		const lines = [];
		const opens = /* @__PURE__ */ new Map();
		const core = group.coreInfrastructure;
		if (core !== null) labels.set(core.rowId, `its Core Infrastructure ${title}`);
		if (core === null) lines.push({
			kind: "heading",
			key: `${declaredRowId(group)}/deployed-by`,
			label: "Deployed by",
			sub: "No pipeline found",
			depth: 0
		});
		for (const job of group.deployingJobs) lines.push(factLine(draft, entryKey, job.rowId, {
			label: `Deployed by ${job.job}`,
			sub: `Read from ${job.pipelinePath}`,
			depth: 0
		}, labels));
		for (const surface of group.surfaces) {
			labels.set(surface.rowId, surface.name);
			lines.push(factLine(draft, entryKey, surface.rowId, {
				label: surface.name,
				sub: surface.typeName,
				depth: 0,
				mono: true
			}, labels));
			for (const account of surface.accounts) lines.push(factLine(draft, entryKey, account.rowId, {
				label: `Within ${accountName(account.account.provider, account.account.accountId)}`,
				depth: 1
			}, labels));
		}
		const declared = declaredLines(draft, entryKey, group, labels);
		if (declared !== null) {
			lines.push(declared.line);
			opens.set(declared.line.key, declared.resources);
		}
		return {
			key: core?.rowId ?? `root:${title}`,
			head: {
				kind: core === null ? "Root" : "Core Infrastructure",
				name: group.root.path,
				appliedWith: group.root.appliedWith
			},
			decides: core === null ? null : factLine(draft, entryKey, core.rowId, {
				label: title,
				depth: 0,
				mono: true
			}, labels),
			decidedOn: null,
			bands: [band(core?.rowId ?? `root:${title}`, lines, { opens })]
		};
	});
}
/** The short name an Identity is known by: a role's name without its path, an email's local part, else its value's last segment. */
function identityShortName(identity) {
	const value = identity.identifier;
	const role = /:role\/(?:.*\/)?([^/]+)$/.exec(value)?.[1];
	if (role !== void 0) return role;
	const at = value.indexOf("@");
	if (at > 0) return value.slice(0, at);
	return value.split(/[/:]/).filter((segment) => segment.length > 0).at(-1) ?? value;
}
/** A repository as a row on an entry names it: "this repository" where it is the entry's own, its name otherwise. */
function repositoryWords(entryKey, repo) {
	return repo.repoKey === entryKey ? "this repository" : repo.name;
}
/** What an Environment's own fact says, leading its group. */
function environmentFactWords(entryKey, fact) {
	switch (fact.kind) {
		case "deployed_from": return {
			label: `Deployed from ${repositoryWords(entryKey, fact.repo)}`,
			mark: fact.repo.host ?? void 0
		};
		case "accessed_as": return { label: accessedAsEdgeLine({
			provider: fact.identity?.provider ?? fact.account?.provider ?? "",
			identityKind: fact.identity?.authorityKind ?? null,
			identifier: fact.identity?.identifier ?? null,
			credentialName: fact.credentialName,
			credentialKind: fact.credentialKind,
			account: fact.account
		}) };
	}
}
/**
* The one line said under an Instance's name: what discovery could not find,
* by where it is deployed from (found where it has a deployed-from row) and
* where it runs. A placement on a surface committed, staged or named here
* ("linked") says nothing of where it runs, nor does one that needs a name,
* since its Runs on cell says so and opens its dialog. A placement
* waiting on another entry's surface says so only while the draft keeps that
* surface: dropped there, the add leaves the placement parked, or unplaced;
* and only until that entry is confirmed with it, when it is linked
* (`linkedPlacement`).
* A name several clusters carry says where to choose: in Runs on, for each
* the pick offers, and by adding the repository that stages each it does not.
* Where another repository read its placement and this one read none, where
* it runs is that repository's to say, on its entry, and only a missing
* pipeline is said here. Nothing to say is no line.
*/
function instanceLine(draft, entryKey, instance) {
	const found = instance.deployedFrom.length > 0;
	const { runsOn } = instance;
	if (!showsRunsOn(runsOn)) return found ? void 0 : NO_PIPELINE;
	if (runsOn.needsName !== void 0) return found ? void 0 : NO_PIPELINE;
	if (linkedPlacement(draft, entryKey, instance.rowId) !== null) return found ? void 0 : NO_PIPELINE;
	const waitedOn = runsOn.waitsOn;
	if (waitedOn !== void 0 && !surfaceDropped(draft, waitedOn.cloudResourceKey)) {
		const { surfaceName, name } = waitedOn;
		const waits = `runs on ${surfaceName}, which ${name} declares. Add ${name} to your topology to confirm.`;
		return found ? `This Instance ${waits}` : `${NO_PIPELINE} It ${waits}`;
	}
	if (runsOn.parked !== void 0) {
		const { clusterName, ambiguousMatches } = runsOn.parked;
		const running = ambiguousMatches.length > 1 ? `this Instance running on a cluster named ${clusterName}, but infrastructure code declares more than one cluster by that name. ${chooseWhich(draft, entryKey, instance.rowId, ambiguousMatches)}` : `this Instance running on a cluster named ${clusterName}, but no infrastructure code declares a cluster by that name.`;
		return found ? `Discovery found ${running}` : `${NO_PIPELINE} It found ${running}`;
	}
	if ([
		...runsOn.team ?? [],
		...runsOn.local ?? [],
		...runsOn.discovered ?? []
	].some((key) => key !== waitedOn?.cloudResourceKey)) return found ? void 0 : NO_PIPELINE;
	return found ? "Discovery could not identify where this Instance runs." : "Discovery could not identify a pipeline that deploys this Instance, nor where it runs.";
}
/**
* Where to choose among the clusters a parked name could be: in Runs on, where
* its pick offers one, and by adding each repository staging one it does not.
* A repository is named as the rail names it, or as it is committed, and by
* its key only where neither knows it.
*/
function chooseWhich(draft, entryKey, rowId, matches) {
	const offered = new Set(runsOnPickChoices(draft, entryKey, rowId).map((choice) => choice.key));
	const missing = matches.filter((match) => !offered.has(match.cloudResourceKey));
	const inRunsOn = missing.length < matches.length;
	if (missing.length === 0) return "Choose which in Runs on.";
	const repos = [...new Set(missing.map((match) => match.repoKey))].map((repoKey) => railName(draft, repoKey));
	const listed = listedNames(repos);
	const add = `to your topology to choose ${repos.length > 1 ? "the ones they declare" : missing.length > 1 ? "the ones it declares" : "the one it declares"}.`;
	return inRunsOn ? `Choose which in Runs on, or add ${listed} ${add}` : `Add ${listed} ${add}`;
}
/** A repository as the rail names it, or as it is committed, and by its key (or the name it came with) only where neither knows it. */
function railName(draft, repoKey, fallback = repoKey) {
	const entry = draft.entries.find((other) => other.entryKey === repoKey);
	if (entry !== void 0) return entryTitle(draft, entry);
	return draft.repos.find((repo) => repo.repoKey === repoKey)?.name ?? fallback;
}
/** An Instance's row, with its one line under its name, then its runs-as and deployed-from rows under it, each kept or dropped on its own. */
function instanceLines(draft, entryKey, instance, labels, notes) {
	labels.set(instance.rowId, `the Instance ${instance.deployedName}`);
	const lines = [factLine(draft, entryKey, instance.rowId, {
		label: instance.deployedName,
		sub: instanceLine(draft, entryKey, instance),
		depth: 0,
		mono: true
	}, labels)];
	for (const runsAs of instance.runsAs) {
		const { authorityKind, provider, accountId } = runsAs.identity;
		const label = `Runs as ${authorityKindName(authorityKind)} ${identityShortName(runsAs.identity)}`;
		const sub = withinWords(accountId === null ? [] : [{ account: {
			provider,
			accountId
		} }]) ?? void 0;
		lines.push(factLine(draft, entryKey, runsAs.rowId, {
			label,
			sub,
			depth: 1
		}, labels));
	}
	for (const from of instance.deployedFrom) {
		if (deployingJobs(draft, entryKey, from.rowId) !== null) continue;
		lines.push(factLine(draft, entryKey, from.rowId, {
			label: `Deployed from ${repositoryWords(entryKey, from.repo)}`,
			mark: from.repo.host ?? void 0,
			depth: 1
		}, labels));
	}
	for (const connection of instance.connectsTo ?? []) {
		const callee = connection.target.environmentName === null ? connection.target.name : `${connection.target.name} (${connection.target.environmentName})`;
		const read = connection.addresses.length === 0 ? `from ${connection.reference}` : `from ${connection.reference} = ${connection.addresses.join(", ")}`;
		const through = connection.through.length === 0 ? "" : `. ${connection.target.name} gets its address from ${listedNames(connection.through.map((resource) => `${resource.label} ${resource.name}`))}`;
		const waits = connection.through.length > 0 && connection.through.every((resource) => !resource.committed) && !connection.committed ? `, and the connection is added only with such a link, confirmed under ${connection.target.name}` : "";
		lines.push(factLine(draft, entryKey, connection.rowId, {
			label: `Connects to ${callee}`,
			sub: `${read}${through}${waits}`,
			depth: 1
		}, labels));
	}
	for (const tie of instance.reachedThrough ?? []) lines.push(factLine(draft, entryKey, tie.rowId, {
		label: `Reached through ${tie.resource.label} ${tie.resource.name}`,
		sub: `Its selector or backends name ${instance.deployedName}, so an address it answers to leads here. Workloads other repositories declare in its namespace were not compared`,
		depth: 1
	}, labels));
	if (instance.alsoDeclaredBy.length > 0) {
		const others = [...new Set(instance.alsoDeclaredBy.map((other) => railName(draft, other.repoKey, other.name)))];
		const deploy = others.length > 1 ? "deploy" : "deploys";
		notes.set(instance.rowId, [`${listedNames(others)} also ${deploy} ${instance.deployedName}. Dropping it here only says this repository no longer does.`]);
	}
	return lines;
}
/**
* A Repository's Instances step: a box per Application, headed "Instances
* in" the Application, saying its name and Environments are confirmed on it,
* holding a band per Environment of it, with the Environment's own facts,
* then its Instances, each with its runs-as and deployed-from rows, then the
* Instances parked on a template, with no act; and a box per Core
* Infrastructure whose root installs Instances, headed "Instances in" its
* root, saying it is confirmed on the Infrastructure step. A Same as pair of
* two Instances is drawn once, as the row shown for both, with the pair's one
* Runs on (`shownInstance`). An Environment dropped on its Application's
* entry has no band: everything in it is left out with it.
*/
function instancesStepLines(draft, entry) {
	const entryKey = entry.entryKey;
	const labels = /* @__PURE__ */ new Map();
	const boxes = [];
	for (const group of entry.steps.instances?.groups ?? []) {
		const notes = /* @__PURE__ */ new Map();
		const instances = group.instances.flatMap((listed) => shownInstance(draft, entryKey, listed) ?? []);
		const runsOn = new Set(instances.filter((instance) => showsRunsOn(instance.runsOn)).map((instance) => instance.rowId));
		if (group.scope === "core_infrastructure") {
			boxes.push({
				key: group.coreInfrastructureKey,
				head: {
					kind: "Core Infrastructure",
					prefix: "Instances in",
					name: group.root.path,
					appliedWith: group.root.appliedWith
				},
				decidedOn: "Confirmed on the Infrastructure step",
				bands: [band(group.coreInfrastructureKey, instances.flatMap((instance) => instanceLines(draft, entryKey, instance, labels, notes)), {
					notes,
					runsOn
				})]
			});
			continue;
		}
		const { environment } = group;
		if (environmentDroppedElsewhere(draft, entryKey, environment.key)) continue;
		const lines = group.facts.filter((fact) => deployingJobs(draft, entryKey, fact.rowId) === null).map((fact) => factLine(draft, entryKey, fact.rowId, {
			...environmentFactWords(entryKey, fact),
			depth: 0
		}, labels));
		lines.push(...instances.flatMap((instance) => instanceLines(draft, entryKey, instance, labels, notes)));
		for (const parked of group.parked) lines.push({
			kind: "heading",
			key: parked.candidateId,
			label: parked.template,
			sub: `Parked: its name is built from ${parked.inputs.map((input) => input.expression).join(", ")}, which this repository does not set`,
			depth: 0
		});
		if (lines.length === 0) continue;
		const environmentBand = band(environment.key, lines, {
			title: environment.name,
			sub: environment.account === null ? void 0 : `Connected to ${accountName(environment.account.provider, environment.account.accountId)}`,
			notes,
			runsOn
		});
		const box = boxes.find((found) => found.head.kind === "Application" && found.key === environment.applicationKey);
		if (box === void 0) boxes.push({
			key: environment.applicationKey,
			head: {
				kind: "Application",
				prefix: "Instances in",
				name: environment.applicationName
			},
			decidedOn: "Name and Environments are confirmed on the Application",
			bands: [environmentBand]
		});
		else box.bands.push(environmentBand);
	}
	return boxes.map((box) => ({
		...box,
		decides: null
	}));
}
var named, KIND_WORDS, NODE_WORDS, CORE_INFRASTRUCTURE_DEFINITION, band, AGREEMENT_WORDS, TAGGED, NO_PIPELINE;
function init_step_lines() {
	return (init_step_lines = __esmMin((() => {
		init_src();
		init_entry_draft();
		init_pipeline_edge_line();
		named = (row) => row.label ?? row.nodeName ?? row.rowId;
		KIND_WORDS = {
			application: "Application",
			environment: "Environment",
			service_instance: "Instance",
			service: "Service",
			cloud_resource: "Cloud Resource"
		};
		NODE_WORDS = {
			application: "Application",
			environment: "Environment",
			execution_surface: "Execution Surface",
			core_infrastructure: "Core Infrastructure"
		};
		CORE_INFRASTRUCTURE_DEFINITION = "Shared infrastructure that no single Application, Environment or Service owns, like the clusters, networking and ingress a platform team runs for everyone. What makes it Core Infrastructure is where it is declared, in a shared repository or stack, even if only one Environment uses it today. Instances it installs, like ingress-nginx, belong to it rather than to an Application.";
		band = (key, lines, more = {}) => ({
			key,
			lines,
			opens: /* @__PURE__ */ new Map(),
			notes: /* @__PURE__ */ new Map(),
			runsOn: /* @__PURE__ */ new Set(),
			...more
		});
		AGREEMENT_WORDS = {
			new: "new",
			no_longer_read: "no longer read",
			removed_by_teammate: "removed by a teammate"
		};
		TAGGED = [
			"new",
			"no_longer_read",
			"removed_by_teammate"
		];
		NO_PIPELINE = "Discovery could not identify a pipeline that deploys this Instance.";
	})))();
}
// src/topology/topology-adapter.ts
/** How a graph node kind reads as a hand-added kind: an Execution Surface is a stored Cloud Resource. */
function handAddedId(kind, key) {
	return `${kind === "execution_surface" ? "cloud_resource" : kind}\0${key}`;
}
function relationshipDisplayLabel(kind) {
	if (kind in PLACEMENT_EDGE_LABELS) return PLACEMENT_EDGE_LABELS[kind];
	if (kind in EDGE_LABELS) return EDGE_LABELS[kind];
	return kind.split("_").map((word) => `${word.slice(0, 1).toLocaleUpperCase()}${word.slice(1)}`).join(" ");
}
function adaptNode(node) {
	const base = {
		key: node.id,
		entityKey: node.key,
		label: node.label,
		kind: node.kind,
		providers: node.providers,
		...node.factLabel === void 0 ? {} : { factLabel: node.factLabel }
	};
	switch (node.kind) {
		case "application":
		case "identity":
		case "system_ref":
		case "repo": return {
			...base,
			applicationKey: null,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: []
		};
		case "environment": return {
			...base,
			applicationKey: node.applicationKey,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: []
		};
		case "service": return {
			...base,
			applicationKey: null,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: node.applicationKeys,
			...node.applicationMemberships === void 0 ? {} : { applicationMemberships: node.applicationMemberships }
		};
		case "service_instance": return {
			...base,
			applicationKey: null,
			environmentKey: node.environmentKey,
			serviceKey: node.serviceKey,
			applicationKeys: []
		};
		case "execution_surface": return {
			...base,
			applicationKey: null,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: [],
			surfaceLabel: node.surfaceLabel
		};
		case "declared_resource": return {
			...base,
			applicationKey: null,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: [],
			declaredResource: {
				resourceType: node.resourceType,
				declaredResourceKind: node.declaredResourceKind,
				declaredResourceLabel: node.declaredResourceLabel,
				networkRole: node.networkRole ?? null
			}
		};
		case "deployed_resource": return {
			...base,
			applicationKey: null,
			environmentKey: null,
			serviceKey: null,
			applicationKeys: [],
			resource: {
				bindingId: node.bindingId,
				sourceAddress: node.sourceAddress,
				discriminator: node.discriminator,
				sourceLabel: node.sourceLabel,
				resourceType: node.resourceType,
				resourceKey: node.resourceKey,
				resourceKeyVersion: node.resourceKeyVersion
			}
		};
	}
}
function nodeKeyIndex(nodes) {
	const index = /* @__PURE__ */ new Map();
	for (const node of nodes) {
		let keys = index.get(node.kind);
		if (keys === void 0) {
			keys = /* @__PURE__ */ new Map();
			index.set(node.kind, keys);
		}
		if (!keys.has(node.entityKey)) keys.set(node.entityKey, node.key);
	}
	return index;
}
function nodeKey(index, kind, entityKey) {
	return index.get(kind)?.get(entityKey);
}
function placementEdge(kind, source, target, factLabel) {
	return {
		key: `${kind}::${source}-->${target}`,
		source,
		target,
		kind,
		label: PLACEMENT_EDGE_LABELS[kind],
		...factLabel === void 0 ? {} : { factLabel }
	};
}
/**
* Draw Service membership and structural Instance containment from the node
* fields that own them.
*
* `placed_under` and `instantiated_from` are committed API edges and are not
* synthesized here. An unconnected Environment or Instance therefore remains
* visible without an invented placement.
*/
function placementEdges(nodes) {
	const edges = [];
	const keys = nodeKeyIndex(nodes);
	for (const node of nodes) {
		if (node.kind === "service") {
			const membershipLabels = new Map(node.applicationMemberships?.map((membership) => [membership.applicationKey, membership.factLabel]));
			for (const applicationKey of node.applicationKeys) {
				const application = nodeKey(keys, "application", applicationKey);
				if (application !== void 0) edges.push(placementEdge("member_service", application, node.key, membershipLabels.get(applicationKey)));
			}
		}
		if (node.kind === "service_instance") {
			if (node.environmentKey !== null) {
				const environment = nodeKey(keys, "environment", node.environmentKey);
				if (environment !== void 0) edges.push(placementEdge("runs_instance", environment, node.key, node.factLabel));
			}
		}
	}
	return edges;
}
function edgeIdentity(edge) {
	return `${edge.kind}\0${edge.source}\0${edge.target}`;
}
function adaptTopologyValue(value) {
	const nodes = value.nodes.map(adaptNode);
	const storedEdges = value.edges.map((edge) => ({
		key: edge.id,
		source: edge.source,
		target: edge.target,
		kind: edge.kind,
		label: EDGE_LABELS[edge.kind],
		...edge.factLabel === void 0 ? {} : { factLabel: edge.factLabel }
	}));
	const storedIdentities = new Set(storedEdges.map(edgeIdentity));
	const derivedEdges = placementEdges(nodes).filter((edge) => !storedIdentities.has(edgeIdentity(edge)));
	return {
		graph: {
			nodes,
			edges: [...storedEdges, ...derivedEdges],
			totals: value.totals
		},
		facets: {
			providers: value.facets.providers,
			kinds: value.facets.kinds,
			applications: value.facets.applications
		},
		handAdded: new Map(value.handAdded.map((added) => [handAddedId(added.kind, added.key), added])),
		nodeEdits: new Map(value.edits.map((edit) => [handAddedId(edit.kind, edit.key), edit]))
	};
}
var EDGE_LABELS, PLACEMENT_EDGE_LABELS;
function init_topology_adapter() {
	return (init_topology_adapter = __esmMin((() => {
		init_src();
		EDGE_LABELS = {
			placed_under: "Placed under",
			instantiated_from: "Instantiated from",
			accessed_as: "Accessed as",
			observed_by: "Observed by",
			implemented_in: "Implemented in",
			deployed_from: "Deployed from",
			provided_as: "Provided as",
			has_resource: "Has resource",
			triggers: "Triggers",
			deploys: "Deploys",
			delivers_to: "Delivers to",
			builds: "Builds",
			runs_as: "Runs as",
			within: "Within",
			provisioned_for: "Provisioned for",
			runs_on: "Runs on",
			connects_to: "Connects to"
		};
		PLACEMENT_EDGE_LABELS = {
			member_service: "Includes service",
			runs_instance: "Runs instance"
		};
	})))();
}
// src/topology/topology-scope.ts
function isWholeEstateScope(scope) {
	return scope.applications.kind === "all" && scope.environments.kind === "all";
}
function scopeBreadth(scope) {
	return isWholeEstateScope(scope) ? "whole" : "narrowed";
}
function applicationNodes(graph) {
	return graph.nodes.filter((node) => node.kind === "application");
}
function environmentNodes(graph) {
	return graph.nodes.filter((node) => node.kind === "environment");
}
function selectedApplicationKeys(graph, selection) {
	if (selection.kind === "all") return new Set(applicationNodes(graph).map((node) => node.entityKey));
	return selection.keys;
}
/**
* Environments offered for the current Application selection, grouped by the
* Application they are placed under. Environments under no Application are
* offered only while every Application is selected.
*/
function environmentGroups(graph, applications) {
	const appKeys = selectedApplicationKeys(graph, applications);
	const groups = [];
	for (const application of applicationOptions$1(graph)) {
		if (!appKeys.has(application.entityKey)) continue;
		const environments = environmentNodes(graph).filter((node) => node.applicationKey === application.entityKey).map((node) => ({
			entityKey: node.entityKey,
			label: node.label
		})).sort(compareEnvironments);
		if (environments.length === 0) continue;
		groups.push({
			applicationKey: application.entityKey,
			label: application.label,
			environments
		});
	}
	if (applications.kind === "all") {
		const unplaced = environmentNodes(graph).filter((node) => node.applicationKey === null).map((node) => ({
			entityKey: node.entityKey,
			label: node.label
		})).sort(compareEnvironments);
		if (unplaced.length > 0) groups.push({
			applicationKey: null,
			label: "No application",
			environments: unplaced
		});
	}
	return groups;
}
function compareEnvironments(left, right) {
	return left.label.localeCompare(right.label) || left.entityKey.localeCompare(right.entityKey);
}
function offeredEnvironmentKeys(graph, applications) {
	return new Set(environmentGroups(graph, applications).flatMap((group) => group.environments.map((entry) => entry.entityKey)));
}
/** Environment entity keys the scope selects, among those it offers. */
function environmentEntityKeysForScope(graph, scope) {
	const offered = offeredEnvironmentKeys(graph, scope.applications);
	if (scope.environments.kind === "all") return offered;
	const selected = scope.environments.keys;
	return new Set([...offered].filter((key) => selected.has(key)));
}
function reconcileEnvironmentSelection(graph, applications, environments) {
	if (environments.kind === "all" || environments.keys.size === 0) return environments;
	const offered = offeredEnvironmentKeys(graph, applications);
	const keys = new Set([...environments.keys].filter((key) => offered.has(key)));
	if (keys.size === 0) return { kind: "all" };
	return {
		kind: "some",
		keys
	};
}
function applicationOptions$1(graph) {
	return [...applicationNodes(graph)].sort((left, right) => left.label.localeCompare(right.label));
}
function toggleApplication(graph, scope, applicationKey) {
	const keys = new Set(selectedApplicationKeys(graph, scope.applications));
	if (keys.has(applicationKey)) keys.delete(applicationKey);
	else keys.add(applicationKey);
	const applications = {
		kind: "some",
		keys
	};
	return {
		applications,
		environments: reconcileEnvironmentSelection(graph, applications, scope.environments)
	};
}
function selectAllApplications(scope) {
	return {
		applications: { kind: "all" },
		environments: scope.environments
	};
}
function selectNoApplications(graph, scope) {
	const applications = {
		kind: "some",
		keys: /* @__PURE__ */ new Set()
	};
	return {
		applications,
		environments: reconcileEnvironmentSelection(graph, applications, scope.environments)
	};
}
function selectAllEnvironments(scope) {
	return {
		...scope,
		environments: { kind: "all" }
	};
}
function selectNoEnvironments(scope) {
	return {
		...scope,
		environments: {
			kind: "some",
			keys: /* @__PURE__ */ new Set()
		}
	};
}
function toggleEnvironment(graph, scope, environmentKey) {
	const keys = new Set(environmentEntityKeysForScope(graph, scope));
	if (keys.has(environmentKey)) keys.delete(environmentKey);
	else keys.add(environmentKey);
	return {
		...scope,
		environments: {
			kind: "some",
			keys
		}
	};
}
/** Select or clear every Environment in one Application's group. */
function toggleEnvironmentGroup(graph, scope, applicationKey) {
	const group = environmentGroups(graph, scope.applications).find((entry) => entry.applicationKey === applicationKey);
	if (group === void 0) return scope;
	const keys = new Set(environmentEntityKeysForScope(graph, scope));
	const complete = group.environments.every((entry) => keys.has(entry.entityKey));
	for (const entry of group.environments) if (complete) keys.delete(entry.entityKey);
	else keys.add(entry.entityKey);
	return {
		...scope,
		environments: {
			kind: "some",
			keys
		}
	};
}
function environmentChecked(graph, scope, environmentKey) {
	return environmentEntityKeysForScope(graph, scope).has(environmentKey);
}
function checkedState(checked, total) {
	if (total > 0 && checked === total) return true;
	if (checked === 0) return false;
	return "mixed";
}
function environmentGroupChecked(graph, scope, group) {
	const selected = environmentEntityKeysForScope(graph, scope);
	return checkedState(group.environments.filter((entry) => selected.has(entry.entityKey)).length, group.environments.length);
}
function allEnvironmentsChecked(graph, scope) {
	return checkedState(environmentEntityKeysForScope(graph, scope).size, offeredEnvironmentKeys(graph, scope.applications).size);
}
function applicationTriggerSummary(graph, scope) {
	if (scope.applications.kind === "all") return "All applications";
	const options = applicationOptions$1(graph);
	const selected = [...scope.applications.keys].map((key) => options.find((node) => node.entityKey === key)?.label ?? key).sort((left, right) => left.localeCompare(right));
	if (selected.length === 0) return "No applications";
	if (selected.length === 1) return selected[0] ?? "Application";
	if (selected.length === 2) return `${selected[0] ?? ""}, ${selected[1] ?? ""}`;
	return `${selected[0] ?? ""}, ${selected[1] ?? ""} +${String(selected.length - 2)}`;
}
function environmentTriggerSummary(graph, scope) {
	if (scope.environments.kind === "all") return "All environments";
	const count = environmentEntityKeysForScope(graph, scope).size;
	if (count === 0) return "No environments";
	return count === 1 ? "1 environment" : `${String(count)} environments`;
}
function hiddenNodeCount(graph, scoped) {
	return graph.nodes.length - scoped.nodes.length;
}
var WHOLE_ESTATE_SCOPE;
function init_topology_scope() {
	return (init_topology_scope = __esmMin((() => {
		WHOLE_ESTATE_SCOPE = {
			applications: { kind: "all" },
			environments: { kind: "all" }
		};
	})))();
}
// src/topology/topology-kind-filters.ts
/** Node kinds present anywhere in the estate. */
function estateNodeKinds(graph) {
	return [...new Set(graph.nodes.map((node) => node.kind))].sort();
}
function hasApplicationOrEnvironment(graph) {
	return graph.nodes.some((node) => node.kind === "application" || node.kind === "environment");
}
/**
* Default checked node kinds for a scope breadth.
*
* Resources read from state files stay unchecked whenever the estate has an
* Application or Environment, including after the scope narrows. Execution
* Surfaces and Supporting resources are unchecked on the whole estate, where
* they would bury the Applications, and checked once the scope narrows, where
* what an Instance runs on and connects to is the point. Every kind stays in
* the graph so its row can show how many exist.
*/
function defaultIncludedNodeKinds(graph, scope) {
	const included = new Set(scopeBreadth(scope) === "narrowed" || !hasApplicationOrEnvironment(graph) ? estateNodeKinds(graph) : ["application", "environment"]);
	if (hasApplicationOrEnvironment(graph)) {
		included.delete("deployed_resource");
		if (scopeBreadth(scope) !== "narrowed") {
			included.delete("execution_surface");
			included.delete("declared_resource");
		}
	}
	return included;
}
function defaultExcludedNodeKinds(graph, scope) {
	const included = defaultIncludedNodeKinds(graph, scope);
	const excluded = /* @__PURE__ */ new Set();
	for (const kind of estateNodeKinds(graph)) if (!included.has(kind)) excluded.add(kind);
	return excluded;
}
/**
* The node-kind set to pass to filtering.
*
* An empty set means the filter is not restricting. When every offered kind
* is excluded, the set matches nothing, so an empty "show every kind" filter
* cannot bring those nodes back.
*/
function kindsRestricting(relevant, excluded) {
	const allowed = relevant.filter((item) => !excluded.has(item));
	if (allowed.length === relevant.length) return /* @__PURE__ */ new Set();
	if (allowed.length === 0) return /* @__PURE__ */ new Set(["\0"]);
	return new Set(allowed);
}
function kindVisibleCount(scopedGraph, visibleGraph, kind) {
	const scopedKeys = new Set(scopedGraph.nodes.filter((node) => node.kind === kind).map((node) => node.key));
	return visibleGraph.nodes.filter((node) => node.kind === kind && scopedKeys.has(node.key)).length;
}
function init_topology_kind_filters() {
	return (init_topology_kind_filters = __esmMin((() => {
		init_topology_scope();
	})))();
}
// src/topology/topology-scope-picker.tsx
function useDismissOnEscape(open, close) {
	createEffect(() => {
		if (!open()) return;
		const onKeyDown = (event) => {
			if (event.key === "Escape") close();
		};
		window.addEventListener("keydown", onKeyDown);
		onCleanup(() => {
			window.removeEventListener("keydown", onKeyDown);
		});
	});
}
function MixedCheckbox(props) {
	let element;
	createEffect(() => {
		element.indeterminate = props.indeterminate;
	});
	return (() => {
		var _el$ = _tmpl$$3();
		_el$.addEventListener("change", () => {
			props.onChange();
		});
		var _ref$ = element;
		typeof _ref$ === "function" ? use(_ref$, _el$) : element = _el$;
		createRenderEffect(() => _el$.checked = props.checked);
		return _el$;
	})();
}
function ScopePopover(props) {
	let panel;
	createEffect(() => {
		if (!props.open) return;
		const onPointerDown = (event) => {
			const target = event.target;
			if (!(target instanceof Node)) return;
			if (panel.contains(target)) return;
			if (document.getElementById(props.triggerId)?.contains(target)) return;
			props.onClose();
		};
		window.addEventListener("pointerdown", onPointerDown);
		onCleanup(() => {
			window.removeEventListener("pointerdown", onPointerDown);
		});
	});
	return createComponent(Show, {
		get when() {
			return props.open;
		},
		get children() {
			var _el$2 = _tmpl$2$3();
			var _ref$2 = panel;
			typeof _ref$2 === "function" ? use(_ref$2, _el$2) : panel = _el$2;
			insert(_el$2, () => props.children);
			return _el$2;
		}
	});
}
function ApplicationScopePicker(props) {
	const [open, setOpen] = createSignal(false);
	const [query, setQuery] = createSignal("");
	const triggerId = "topology-application-scope";
	const options = createMemo(() => applicationOptions$1(props.graph));
	const filtered = createMemo(() => {
		const normalized = query().trim().toLowerCase();
		if (normalized.length === 0) return options();
		return options().filter((node) => node.label.toLowerCase().includes(normalized) || node.entityKey.toLowerCase().includes(normalized));
	});
	useDismissOnEscape(open, () => {
		setOpen(false);
	});
	return (() => {
		var _el$3 = _tmpl$5$2(), _el$5 = _el$3.firstChild.nextSibling, _el$6 = _el$5.firstChild;
		_el$5.$$click = () => {
			setOpen((value) => !value);
		};
		insert(_el$6, () => applicationTriggerSummary(props.graph, props.scope));
		insert(_el$3, createComponent(ScopePopover, {
			get open() {
				return open();
			},
			onClose: () => {
				setOpen(false);
			},
			triggerId,
			get children() {
				return [
					createComponent(Show, {
						get when() {
							return options().length >= 8;
						},
						get children() {
							var _el$7 = _tmpl$3$2(), _el$9 = _el$7.firstChild.nextSibling;
							_el$9.$$input = (event) => {
								setQuery(event.currentTarget.value);
							};
							createRenderEffect(() => _el$9.value = query());
							return _el$7;
						}
					}),
					(() => {
						var _el$0 = _tmpl$4$2(), _el$10 = _el$0.firstChild.firstChild;
						_el$10.addEventListener("change", () => {
							props.onChange(props.scope.applications.kind === "all" ? selectNoApplications(props.graph, props.scope) : selectAllApplications(props.scope));
						});
						createRenderEffect(() => _el$10.checked = props.scope.applications.kind === "all");
						return _el$0;
					})(),
					createComponent(For, {
						get each() {
							return filtered();
						},
						children: (application) => {
							const checked = () => props.scope.applications.kind === "all" || props.scope.applications.keys.has(application.entityKey);
							return (() => {
								var _el$11 = _tmpl$6$2(), _el$13 = _el$11.firstChild.firstChild, _el$14 = _el$13.nextSibling;
								_el$13.addEventListener("change", () => {
									props.onChange(toggleApplication(props.graph, props.scope, application.entityKey));
								});
								insert(_el$14, () => application.label);
								createRenderEffect(() => setAttribute(_el$14, "title", application.label));
								createRenderEffect(() => _el$13.checked = checked());
								return _el$11;
							})();
						}
					})
				];
			}
		}), null);
		createRenderEffect(() => setAttribute(_el$5, "aria-expanded", open()));
		return _el$3;
	})();
}
function EnvironmentScopePicker(props) {
	const [open, setOpen] = createSignal(false);
	const [query, setQuery] = createSignal("");
	const triggerId = "topology-environment-scope";
	const groups = createMemo(() => environmentGroups(props.graph, props.scope.applications));
	const total = createMemo(() => groups().reduce((sum, group) => sum + group.environments.length, 0));
	const filtered = createMemo(() => {
		const normalized = query().trim().toLowerCase();
		if (normalized.length === 0) return groups();
		return groups().map((group) => group.label.toLowerCase().includes(normalized) ? group : {
			...group,
			environments: group.environments.filter((entry) => entry.label.toLowerCase().includes(normalized))
		}).filter((group) => group.environments.length > 0);
	});
	useDismissOnEscape(open, () => {
		setOpen(false);
	});
	return (() => {
		var _el$15 = _tmpl$9$2(), _el$17 = _el$15.firstChild.nextSibling, _el$18 = _el$17.firstChild;
		_el$17.$$click = () => {
			setOpen((value) => !value);
		};
		insert(_el$18, () => environmentTriggerSummary(props.graph, props.scope));
		insert(_el$15, createComponent(ScopePopover, {
			get open() {
				return open();
			},
			onClose: () => {
				setOpen(false);
			},
			triggerId,
			get children() {
				return [
					createComponent(Show, {
						get when() {
							return total() >= 8;
						},
						get children() {
							var _el$19 = _tmpl$7$2(), _el$21 = _el$19.firstChild.nextSibling;
							_el$21.$$input = (event) => {
								setQuery(event.currentTarget.value);
							};
							createRenderEffect(() => _el$21.value = query());
							return _el$19;
						}
					}),
					(() => {
						var _el$22 = _tmpl$8$2(), _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild;
						insert(_el$23, createComponent(MixedCheckbox, {
							get checked() {
								return allEnvironmentsChecked(props.graph, props.scope) === true;
							},
							get indeterminate() {
								return allEnvironmentsChecked(props.graph, props.scope) === "mixed";
							},
							onChange: () => {
								props.onChange(allEnvironmentsChecked(props.graph, props.scope) === true ? selectNoEnvironments(props.scope) : selectAllEnvironments(props.scope));
							}
						}), _el$24);
						return _el$22;
					})(),
					createComponent(For, {
						get each() {
							return filtered();
						},
						children: (group) => {
							const state = () => environmentGroupChecked(props.graph, props.scope, group);
							const selectedCount = () => group.environments.filter((entry) => environmentChecked(props.graph, props.scope, entry.entityKey)).length;
							return [(() => {
								var _el$25 = _tmpl$0$2(), _el$26 = _el$25.firstChild, _el$27 = _el$26.firstChild, _el$28 = _el$26.nextSibling;
								insert(_el$26, createComponent(MixedCheckbox, {
									get checked() {
										return state() === true;
									},
									get indeterminate() {
										return state() === "mixed";
									},
									onChange: () => {
										props.onChange(toggleEnvironmentGroup(props.graph, props.scope, group.applicationKey));
									}
								}), _el$27);
								insert(_el$27, () => group.label);
								insert(_el$28, () => `${String(selectedCount())} of ${String(group.environments.length)}`);
								createRenderEffect((_p$) => {
									var _v$ = !!(group.applicationKey === null), _v$2 = group.label;
									_v$ !== _p$.e && _el$27.classList.toggle("topology-scope-name--none", _p$.e = _v$);
									_v$2 !== _p$.t && setAttribute(_el$27, "title", _p$.t = _v$2);
									return _p$;
								}, {
									e: void 0,
									t: void 0
								});
								return _el$25;
							})(), createComponent(For, {
								get each() {
									return group.environments;
								},
								children: (entry) => (() => {
									var _el$29 = _tmpl$1$2(), _el$31 = _el$29.firstChild.firstChild, _el$32 = _el$31.nextSibling;
									_el$31.addEventListener("change", () => {
										props.onChange(toggleEnvironment(props.graph, props.scope, entry.entityKey));
									});
									insert(_el$32, () => entry.label);
									createRenderEffect(() => setAttribute(_el$32, "title", entry.label));
									createRenderEffect(() => _el$31.checked = environmentChecked(props.graph, props.scope, entry.entityKey));
									return _el$29;
								})()
							})];
						}
					})
				];
			}
		}), null);
		createRenderEffect(() => setAttribute(_el$17, "aria-expanded", open()));
		return _el$15;
	})();
}
var _tmpl$$3, _tmpl$2$3, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6$2, _tmpl$7$2, _tmpl$8$2, _tmpl$9$2, _tmpl$0$2, _tmpl$1$2;
function init_topology_scope_picker() {
	return (init_topology_scope_picker = __esmMin((() => {
		init_web();
		init_solid();
		init_topology_scope();
		_tmpl$$3 = /*#__PURE__*/ template(`<input type=checkbox>`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<div class=topology-scope-popover role=dialog aria-modal=false>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<label class=topology-scope-filter><span class=visually-hidden>Filter applications</span><input type=search>`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--all"><label><input type=checkbox><span>All`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<div class=topology-scope-picker><span class=field-label id=topology-application-scope-label>Applications</span><button id=topology-application-scope type=button class=topology-scope-trigger aria-haspopup=dialog aria-labelledby=topology-application-scope-label><span></span><span aria-hidden=true>▾`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<div class=topology-scope-row><label><input type=checkbox><span class=topology-scope-name>`);
		_tmpl$7$2 = /*#__PURE__*/ template(`<label class=topology-scope-filter><span class=visually-hidden>Filter environments</span><input type=search>`);
		_tmpl$8$2 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--all"><label><span>All`);
		_tmpl$9$2 = /*#__PURE__*/ template(`<div class=topology-scope-picker><span class=field-label id=topology-environment-scope-label>Environments</span><button id=topology-environment-scope type=button class=topology-scope-trigger aria-haspopup=dialog aria-labelledby=topology-environment-scope-label><span></span><span aria-hidden=true>▾`);
		_tmpl$0$2 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--group"><label><span class=topology-scope-name></span></label><span class=topology-scope-meta>`);
		_tmpl$1$2 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--child"><label><input type=checkbox><span class=topology-scope-name>`);
		delegateEvents(["click", "input"]);
	})))();
}
// src/topology/topology-client.ts
async function readTopologyPageData(sender) {
	const response = await sender({
		method: "GET",
		path: TOPOLOGY_PATH,
		schema: topologyResponseSchema,
		attempted: "read committed topology"
	});
	if (!response.ok) return response;
	return {
		ok: true,
		value: adaptTopologyValue(response.value.value)
	};
}
function init_topology_client() {
	return (init_topology_client = __esmMin((() => {
		init_src();
		init_topology_adapter();
	})))();
}
// src/topology/topology-graph.tsx
function requiredRole(styles, name) {
	const value = styles.getPropertyValue(name).trim();
	if (value.length === 0) throw new TypeError(`Topology design role "${name}" is unavailable.`);
	return value;
}
function graphPalette() {
	const root = document.documentElement;
	const styles = getComputedStyle(root);
	const mode = root.getAttribute("data-color-mode");
	if (mode !== "light" && mode !== "dark") throw new TypeError("Topology graph requires a resolved light or dark color mode.");
	const nodeColors = Object.fromEntries(Object.entries(NODE_COLOR_ROLES).map(([kind, role]) => [kind, requiredRole(styles, role)]));
	const caption = requiredRole(styles, "--topology-caption");
	const edge = requiredRole(styles, "--topology-edge");
	setCanvasGraphPalette({
		caption,
		captionHalo: requiredRole(styles, "--topology-caption-halo"),
		glyphColors: Object.fromEntries(Object.entries(NODE_GLYPH_COLOR_ROLES).map(([kind, role]) => [kind, requiredRole(styles, role)])),
		iconBorder: requiredRole(styles, "--topology-icon-border"),
		hoverRing: requiredRole(styles, "--topology-hover-ring"),
		edgeLabel: caption
	});
	return {
		presentation: {
			theme: mode,
			nodeColors,
			unlinkedColor: requiredRole(styles, "--status-unlinked"),
			nodeBorderColor: requiredRole(styles, "--topology-icon-border"),
			edgeColor: edge,
			edgeSize: 1.15
		},
		activeEdge: requiredRole(styles, "--topology-edge-active"),
		dimEdge: requiredRole(styles, "--topology-edge-dim"),
		dimNode: requiredRole(styles, "--topology-node-dim")
	};
}
function graphSignature(graph) {
	return [
		...graph.nodes.map((node) => node.key),
		"|",
		...graph.edges.map((edge) => edge.key)
	].join("\0");
}
function renderedKind(data) {
	if (typeof data !== "object" || data === null || !("kind" in data)) throw new TypeError("Topology renderer node has no kind.");
	const kind = data["kind"];
	if (typeof kind !== "string") throw new TypeError("Topology renderer node has no kind.");
	if (!GRAPH_NODE_KINDS.includes(kind)) throw new TypeError(`Topology renderer node has unknown kind "${kind}".`);
	return kind;
}
function renderedSize(data) {
	if (typeof data !== "object" || data === null || !("size" in data) || typeof data.size !== "number" || !Number.isFinite(data.size)) throw new TypeError("Topology renderer item has no finite size.");
	return data.size;
}
function TopologyCanvas(props) {
	let container;
	const [hoveredNode, setHoveredNode] = createSignal(null);
	const [manualCount, setManualCount] = createSignal(0);
	const [carriedCount, setCarriedCount] = createSignal(0);
	const [colorRevision, setColorRevision] = createSignal(0);
	const manualPositions = /* @__PURE__ */ new Map();
	const rememberedPositions = /* @__PURE__ */ new Map();
	let resetLayout;
	onMount(() => {
		const graph = new Graph({
			type: "directed",
			multi: true
		});
		const initialPalette = graphPalette();
		const renderer = new Sigma(graph, container, {
			defaultDrawEdgeLabel: drawMidpointEdgeLabel,
			defaultDrawNodeHover: drawNodeHoverBelow,
			defaultDrawNodeLabel: drawNodeLabelBelow,
			defaultEdgeColor: initialPalette.presentation.edgeColor,
			defaultEdgeType: "curvedArrow",
			defaultNodeType: "glyph",
			edgeProgramClasses: { curvedArrow: EdgeCurvedArrowMidpointLabelProgram },
			nodeProgramClasses: {
				glyph: NodeGlyphProgram,
				icon: NodeIconProgram
			},
			edgeLabelColor: { color: initialPalette.presentation.edgeColor },
			edgeLabelSize: 10,
			edgeLabelWeight: "500",
			enableEdgeEvents: true,
			itemSizesReference: "screen",
			labelColor: { color: requiredRole(getComputedStyle(document.documentElement), "--topology-caption") },
			labelDensity: 1,
			labelFont: "Poppins, sans-serif",
			labelRenderedSizeThreshold: 0,
			labelSize: 12,
			labelWeight: "600",
			maxCameraRatio: 3,
			minCameraRatio: .2,
			renderEdgeLabels: true,
			stagePadding: 90,
			zIndex: false
		});
		const identityContext = renderer.getCanvases()["labels"]?.getContext("2d");
		if (identityContext === null || identityContext === void 0) throw new TypeError("Topology renderer label canvas is unavailable.");
		renderer.on("afterRender", () => {
			const settings = renderer.getSettings();
			graph.forEachNode((key, attributes) => {
				const display = renderer.getNodeDisplayData(key);
				if (display === void 0 || display.hidden) return;
				const viewport = renderer.framedGraphToViewport(display);
				drawNodeIdentity(identityContext, {
					...attributes,
					...display,
					...viewport,
					key,
					size: renderer.scaleSize(display.size)
				}, settings);
			});
		});
		const observer = new MutationObserver((records) => {
			if (records.some((record) => record.attributeName === "data-color-mode")) setColorRevision((value) => value + 1);
		});
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-color-mode"]
		});
		let renderedSignature = "";
		resetLayout = () => {
			manualPositions.clear();
			rememberedPositions.clear();
			setManualCount(0);
			setCarriedCount(0);
			applyForceLayout(graph);
			rememberGraphPositions(graph, rememberedPositions);
			renderer.setCustomBBox(null);
			renderer.refresh();
			renderer.getCamera().animatedReset({ duration: 280 });
		};
		createEffect(() => {
			colorRevision();
			const visible = props.graph;
			const projected = projectRendererGraph(visible, props.wholeEstate, graphPalette().presentation);
			const nextSignature = graphSignature(visible);
			if (nextSignature !== renderedSignature) {
				rememberGraphPositions(graph, rememberedPositions);
				graph.clear();
				for (const node of projected.nodes) {
					graph.addNode(node.key, node);
					graph.setNodeAttribute(node.key, "type", nodeProgramType(node));
				}
				for (const edge of projected.edges) graph.addDirectedEdgeWithKey(edge.key, edge.source, edge.target, {
					...edge,
					curvature: .14,
					type: "curvedArrow"
				});
				const visibleKeys = new Set(projected.nodes.map((node) => node.key));
				forgetPositionsOutside(manualPositions, visibleKeys);
				forgetPositionsOutside(rememberedPositions, visibleKeys);
				setHoveredNode((key) => retainVisibleNodeKey(key, visibleKeys));
				setManualCount(manualPositions.size);
				const carried = layoutGraphWithCarryOver(graph, rememberedPositions, manualPositions, projected.edges.map((edge) => ({
					source: edge.source,
					target: edge.target
				})));
				setCarriedCount(carried ? rememberedPositions.size : 0);
				rememberGraphPositions(graph, rememberedPositions);
				if (carried) renderer.setCustomBBox(null);
				else renderer.getCamera().animatedReset({ duration: 280 });
				renderedSignature = nextSignature;
			} else {
				for (const node of projected.nodes) {
					const { x, y } = graph.getNodeAttributes(node.key);
					graph.replaceNodeAttributes(node.key, {
						...node,
						x,
						y
					});
					graph.setNodeAttribute(node.key, "type", nodeProgramType(node));
				}
				for (const edge of projected.edges) graph.replaceEdgeAttributes(edge.key, {
					...edge,
					curvature: .14,
					type: "curvedArrow"
				});
			}
			renderer.refresh();
		});
		createEffect(() => {
			colorRevision();
			const visible = props.graph;
			const palette = graphPalette();
			const selected = props.selectedKey;
			const active = hoveredNode() ?? selected;
			const dense = isDenseGraph(visible.nodes.length);
			const path = active !== null && visible.nodes.some((node) => node.key === active) ? collectConnectedPath(active, visible.nodes, visible.edges) : {
				nodes: /* @__PURE__ */ new Set(),
				edges: /* @__PURE__ */ new Set()
			};
			renderer.setSettings({
				defaultEdgeColor: palette.presentation.edgeColor,
				edgeLabelColor: { color: palette.presentation.edgeColor },
				labelColor: { color: requiredRole(getComputedStyle(document.documentElement), "--topology-caption") },
				nodeReducer: (node, data) => {
					const type = nodeProgramType(data);
					const kind = renderedKind(data);
					const forceLabel = shouldForceNodeLabel({
						kind,
						dense,
						hovered: hoveredNode() === node,
						selected: selected === node
					});
					const displayed = kind === "deployed_resource" && !forceLabel ? {
						...data,
						label: ""
					} : data;
					if (active === null) return {
						...displayed,
						forceLabel,
						type
					};
					if (node === active) return {
						...displayed,
						forceLabel,
						highlighted: true,
						size: renderedSize(data) * 1.2,
						type
					};
					if (path.nodes.has(node)) return {
						...displayed,
						forceLabel,
						size: renderedSize(data) * 1.06,
						type
					};
					return {
						...displayed,
						color: palette.dimNode,
						forceLabel: false,
						size: renderedSize(data) * .92,
						type
					};
				},
				edgeReducer: (edge, data) => {
					if (active === null) return {
						...data,
						color: palette.presentation.edgeColor,
						forceLabel: false,
						label: null,
						size: palette.presentation.edgeSize,
						type: "curvedArrow"
					};
					if (path.edges.has(edge)) return {
						...data,
						color: palette.activeEdge,
						forceLabel: !dense,
						size: Math.max(renderedSize(data), 1.4) * 1.2,
						type: "curvedArrow"
					};
					return {
						...data,
						color: palette.dimEdge,
						forceLabel: false,
						label: null,
						size: 1,
						type: "curvedArrow"
					};
				}
			});
			renderer.refresh();
		});
		const DRAG_THRESHOLD = 4;
		let candidateNode = null;
		let candidateStart = null;
		let draggingNode = null;
		let suppressNextClick = false;
		const endDrag = () => {
			if (candidateNode !== null) renderer.getCamera().enable();
			if (draggingNode !== null) {
				rememberGraphPositions(graph, rememberedPositions);
				suppressNextClick = true;
				renderer.refresh();
			}
			candidateNode = null;
			candidateStart = null;
			draggingNode = null;
		};
		renderer.on("downNode", ({ node, event }) => {
			suppressNextClick = false;
			candidateNode = node;
			candidateStart = {
				x: event.x,
				y: event.y
			};
			renderer.getCamera().disable();
		});
		renderer.on("upNode", endDrag);
		renderer.on("upStage", endDrag);
		renderer.on("enterNode", ({ node }) => {
			if (draggingNode !== null) return;
			setHoveredNode(node);
		});
		renderer.on("leaveNode", () => {
			if (draggingNode !== null) return;
			setHoveredNode(null);
		});
		renderer.on("moveBody", ({ event }) => {
			if (draggingNode === null && candidateNode !== null && candidateStart !== null && Math.hypot(event.x - candidateStart.x, event.y - candidateStart.y) >= DRAG_THRESHOLD) {
				draggingNode = candidateNode;
				renderer.setCustomBBox(renderer.getBBox());
			}
			if (draggingNode === null) return;
			const position = renderer.viewportToGraph({
				x: event.x,
				y: event.y
			});
			graph.setNodeAttribute(draggingNode, "x", position.x);
			graph.setNodeAttribute(draggingNode, "y", position.y);
			const alreadyPinned = manualPositions.has(draggingNode);
			manualPositions.set(draggingNode, position);
			if (!alreadyPinned) setManualCount(manualPositions.size);
			event.preventSigmaDefault();
			event.original.preventDefault();
			event.original.stopPropagation();
			renderer.refresh();
		});
		renderer.on("clickNode", ({ node }) => {
			if (suppressNextClick) {
				suppressNextClick = false;
				return;
			}
			props.onSelect(props.selectedKey === node ? null : node);
		});
		renderer.on("clickStage", () => {
			props.onSelect(null);
		});
		const release = () => {
			endDrag();
		};
		window.addEventListener("mouseup", release);
		window.addEventListener("touchend", release);
		window.addEventListener("touchcancel", release);
		onCleanup(() => {
			window.removeEventListener("mouseup", release);
			window.removeEventListener("touchend", release);
			window.removeEventListener("touchcancel", release);
			observer.disconnect();
			renderer.kill();
		});
	});
	return (() => {
		var _el$ = _tmpl$$2(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$2.nextSibling;
		_el$3.$$click = () => {
			resetLayout?.();
		};
		insert(_el$2, createComponent(Show, {
			get when() {
				return props.onAdd;
			},
			children: (onAdd) => (() => {
				var _el$5 = _tmpl$2$2();
				_el$5.$$click = () => {
					onAdd()();
				};
				insert(_el$5, createComponent(PlusIcon, {}));
				return _el$5;
			})()
		}), null);
		var _ref$ = container;
		typeof _ref$ === "function" ? use(_ref$, _el$4) : container = _el$4;
		createRenderEffect((_p$) => {
			var _v$ = `Context graph, ${String(props.graph.nodes.length)} nodes and ${String(props.graph.edges.length)} relationships`, _v$2 = manualCount() === 0 && carriedCount() === 0;
			_v$ !== _p$.e && setAttribute(_el$, "aria-label", _p$.e = _v$);
			_v$2 !== _p$.t && (_el$3.disabled = _p$.t = _v$2);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$;
	})();
}
var _tmpl$$2, _tmpl$2$2, NODE_COLOR_ROLES, NODE_GLYPH_COLOR_ROLES;
function init_topology_graph() {
	return (init_topology_graph = __esmMin((() => {
		init_web();
		init_graphology();
		init_sigma_esm();
		init_solid();
		init_icons();
		init_graph_model();
		init_graph_layout();
		init_graph_rendering();
		init_projection();
		init_rendering_decisions();
		_tmpl$$2 = /*#__PURE__*/ template(`<section class=topology-canvas-region role=region><div class=topology-canvas-actions><button class="button button--subtle topology-reset-layout"type=button>Reset layout</button></div><div class=topology-canvas>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<button class=topology-add-button type=button title="Add to topology"aria-label="Add to topology">`);
		NODE_COLOR_ROLES = {
			application: "--topology-application",
			environment: "--topology-environment",
			service: "--topology-service",
			service_instance: "--topology-service-instance",
			identity: "--topology-identity",
			system_ref: "--topology-system",
			repo: "--topology-repo",
			deployed_resource: "--topology-resource",
			execution_surface: "--topology-surface",
			declared_resource: "--topology-declared"
		};
		NODE_GLYPH_COLOR_ROLES = {
			application: "--topology-application-glyph",
			environment: "--topology-environment-glyph",
			service: "--topology-service-glyph",
			service_instance: "--topology-service-instance-glyph",
			identity: "--topology-identity-glyph",
			system_ref: "--topology-system-glyph",
			repo: "--topology-repo-glyph",
			deployed_resource: "--topology-resource-glyph",
			execution_surface: "--topology-surface-glyph",
			declared_resource: "--topology-declared-glyph"
		};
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
		var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild;
		className(_el$, className$1);
		insert(_el$, replacement === void 0 ? label : _tmpl$2$1(), _el$2);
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
		var _el$4 = _tmpl$14$1(), _el$5 = _el$4.firstChild;
		_el$5.firstChild;
		var _el$21 = _el$5.nextSibling, _el$22 = _el$21.firstChild;
		insert(_el$5, createComponent(Show, {
			get when() {
				return memo(() => !!!keyRefresh()?.required)() && canRefreshSubjectCost(value(), hasSavedSources(), operationPending());
			},
			get children() {
				var _el$7 = _tmpl$3$1();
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
						return _tmpl$4$1();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "error";
					},
					get children() {
						return _tmpl$5$1();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "updating";
					},
					get children() {
						return _tmpl$6$1();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "stale";
					},
					get children() {
						return [
							(() => {
								var _el$1 = _tmpl$7$1();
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
									var _el$10 = _tmpl$8$1();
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
									var _el$11 = _tmpl$9$1(), _el$14 = _el$11.firstChild.nextSibling;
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
						var _el$15 = _tmpl$0$1(), _el$17 = _el$15.firstChild.nextSibling;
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
						return _tmpl$1$1();
					}
				}),
				createComponent(Match, {
					get when() {
						return state() === "unmatched";
					},
					get children() {
						return _tmpl$10$1();
					}
				})
			];
		} }), _el$21);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => !!showFailureDetails())() && savedFailure() !== void 0;
			},
			get children() {
				var _el$20 = _tmpl$11$1();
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
					var _el$25 = _tmpl$16$1();
					insert(_el$25, createComponent(For, {
						get each() {
							return period.amounts;
						},
						children: (amount) => (() => {
							var _el$27 = _tmpl$17$1(), _el$28 = _el$27.firstChild;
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
							var _el$26 = _tmpl$15$1();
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
				var _el$30 = _tmpl$18$1(), _el$31 = _el$30.firstChild, _el$32 = _el$31.nextSibling;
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
				var _el$23 = _tmpl$12$1();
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
				var _el$33 = _tmpl$11$1();
				insert(_el$33, message);
				return _el$33;
			})()
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => !!operationPending())() && progress() === void 0;
			},
			get children() {
				return _tmpl$13$1();
			}
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return progress();
			},
			children: (current) => (() => {
				var _el$34 = _tmpl$19$1();
				insert(_el$34, () => analyzeProgressLabel(current()));
				return _el$34;
			})()
		}), null);
		insert(_el$4, createComponent(Show, {
			get when() {
				return memo(() => summary()?.status === "failed")() ? void 0 : operationFailure();
			},
			children: (failure) => [(() => {
				var _el$35 = _tmpl$20$1();
				_el$35.$$click = () => setShowFailureDetails(!showFailureDetails());
				createRenderEffect(() => setAttribute(_el$35, "aria-expanded", showFailureDetails()));
				return _el$35;
			})(), createComponent(Show, {
				get when() {
					return showFailureDetails();
				},
				get children() {
					var _el$36 = _tmpl$11$1();
					insert(_el$36, () => attributionFailureDetails(failure()));
					return _el$36;
				}
			})]
		}), null);
		return _el$4;
	})();
}
var _tmpl$$1, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11$1, _tmpl$12$1, _tmpl$13$1, _tmpl$14$1, _tmpl$15$1, _tmpl$16$1, _tmpl$17$1, _tmpl$18$1, _tmpl$19$1, _tmpl$20$1;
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
		_tmpl$$1 = /*#__PURE__*/ template(`<label><input type=file accept=.tfstate,.json,application/json>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z">`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Refresh cost attribution from saved state"title="Refresh cost attribution from saved state"><svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7">`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<p role=status>Loading attributed cost.`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p role=alert>Attributed cost could not be loaded. The rest of the details remain available.`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<p role=status>Updating cost attribution.`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<p>`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Show cost attribution error">Error details`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<p>Cost downloads are missing for <!>. Download these periods again before attribution can complete.`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<div class=topology-cost-period><span>Cost attribution failed.</span><button type=button class=topology-cost-icon-button aria-label="Show cost attribution error">Error details`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<p>No published cost periods are available.`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<p>No costs matched this subject in the covered periods.`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$12$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Add state`);
		_tmpl$13$1 = /*#__PURE__*/ template(`<p role=status>Starting analysis.`);
		_tmpl$14$1 = /*#__PURE__*/ template(`<section class=topology-attributed-cost aria-label=Cost><div class=topology-details-section><span>Cost</span></div><div class=topology-cost-source-stack><div class=topology-cost-add-row>`);
		_tmpl$15$1 = /*#__PURE__*/ template(`<span>`);
		_tmpl$16$1 = /*#__PURE__*/ template(`<div class=topology-cost-period>`);
		_tmpl$17$1 = /*#__PURE__*/ template(`<span><strong></strong> for `);
		_tmpl$18$1 = /*#__PURE__*/ template(`<div class=topology-cost-source-row><span></span><button type=button class=topology-cost-icon-button><svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v7m4-7v7">`);
		_tmpl$19$1 = /*#__PURE__*/ template(`<p role=status>`);
		_tmpl$20$1 = /*#__PURE__*/ template(`<button type=button class=topology-cost-icon-button aria-label="Show analysis error">Error details`);
		delegateEvents(["click"]);
	})))();
}
// src/topology/view-decisions.ts
function retainVisibleSelection(selectedKey, graph) {
	return selectedKey !== null && graph.nodes.some((node) => node.key === selectedKey) ? selectedKey : null;
}
/**
* What a successful Add changes in the view so the node is on screen: its kind
* is no longer filtered out, and the scope widens to the whole estate when the
* node sits outside the narrowed one. Undefined while the refreshed graph does
* not hold the node yet.
*/
function revealAdded(graph, scope, excludedKinds, added) {
	const wanted = handAddedId(added.kind, added.key);
	const node = graph.nodes.find((entry) => handAddedId(entry.kind, entry.entityKey) === wanted);
	if (node === void 0) return void 0;
	return {
		scope: scopeTopologyGraph(graph, scope).nodes.some((entry) => entry.key === node.key) ? scope : WHOLE_ESTATE_SCOPE,
		excludedKinds: new Set([...excludedKinds].filter((kind) => kind !== node.kind)),
		nodeKey: node.key
	};
}
function init_view_decisions() {
	return (init_view_decisions = __esmMin((() => {
		init_focus();
		init_topology_adapter();
		init_topology_scope();
	})))();
}
// src/topology/topology-page.tsx
function graphResultForState(result) {
	if (result === void 0 || !result.ok) return result;
	return {
		ok: true,
		value: result.value.graph
	};
}
function toggleValue(current, value) {
	const next = new Set(current);
	if (next.has(value)) next.delete(value);
	else next.add(value);
	return next;
}
function applicationOptions(graph) {
	return graph.nodes.filter((node) => node.kind === "application").sort((left, right) => left.label.localeCompare(right.label));
}
function environmentOptions(graph, applicationKey) {
	return graph.nodes.filter((node) => node.kind === "environment" && (applicationKey === void 0 || node.applicationKey === applicationKey)).sort((left, right) => left.label.localeCompare(right.label));
}
function TopologyGraphView(props) {
	const setSubtitle = useShellSubtitle();
	const [justSavedChanges, setJustSavedChanges] = createSignal(/* @__PURE__ */ new Map());
	createEffect(on(() => props.data, () => {
		setJustSavedChanges(/* @__PURE__ */ new Map());
	}, { defer: true }));
	const [scope, setScope] = createSignal(WHOLE_ESTATE_SCOPE);
	const [query, setQuery] = createSignal("");
	const [excludedKinds, setExcludedKinds] = createSignal(defaultExcludedNodeKinds(props.data.graph, WHOLE_ESTATE_SCOPE));
	const [excludedRelationships, setExcludedRelationships] = createSignal(/* @__PURE__ */ new Set());
	const [providers, setProviders] = createSignal(/* @__PURE__ */ new Set());
	const [selectedKey, setSelectedKey] = createSignal(null);
	const [deleting, setDeleting] = createSignal(false);
	const [editing, setEditing] = createSignal(false);
	createEffect(on(selectedKey, () => {
		setEditing(false);
	}, { defer: true }));
	const deleteFocus = focusReturn();
	const scoped = createMemo(() => scopeTopologyGraph(props.data.graph, scope()));
	const importanceEstate = createMemo(() => excludedKinds().has("deployed_resource") ? {
		...props.data.graph,
		edges: props.data.graph.edges.filter((edge) => edge.kind !== "has_resource")
	} : props.data.graph);
	const relevantKinds = createMemo(() => [...new Set(scoped().nodes.map((node) => node.kind))].sort((left, right) => FILTER_KIND_LABELS[left].localeCompare(FILTER_KIND_LABELS[right])));
	const relevantRelationships = createMemo(() => [...new Set(scoped().edges.map((edge) => edge.kind))].sort((left, right) => left.localeCompare(right)));
	const relevantProviders = createMemo(() => [...new Set(scoped().nodes.flatMap((node) => node.providers))].sort((left, right) => left.localeCompare(right)));
	const visible = createMemo(() => {
		return filterTopologyGraph(scoped(), {
			query: query(),
			nodeKinds: kindsRestricting(relevantKinds(), excludedKinds()),
			relationshipKinds: kindsRestricting(relevantRelationships(), excludedRelationships()),
			providers: providers()
		});
	});
	const defaultExcluded = createMemo(() => defaultExcludedNodeKinds(props.data.graph, scope()));
	const filtersActive = createMemo(() => {
		if (query().trim().length > 0 || excludedRelationships().size > 0 || providers().size > 0) return true;
		const current = excludedKinds();
		const defaults = defaultExcluded();
		if (current.size !== defaults.size) return true;
		for (const kind of defaults) if (!current.has(kind)) return true;
		return false;
	});
	const selectedNode = createMemo(() => {
		const key = selectedKey();
		if (key === null) return void 0;
		return visible().nodes.find((node) => node.key === key);
	});
	/** An editable node's Application, Service, Runs on and Environment are the summary's rows, so the facts list leaves them out. */
	const editableNode = () => {
		const node = selectedNode();
		return node !== void 0 && props.data.nodeEdits.has(handAddedId(node.kind, node.entityKey));
	};
	const selectedRelationships = createMemo(() => {
		const node = selectedNode();
		if (node === void 0) return [];
		const nodes = new Map(visible().nodes.map((entry) => [entry.key, entry]));
		return visible().edges.filter((edge) => edge.source === node.key || edge.target === node.key).map((edge) => {
			const outbound = edge.source === node.key;
			const otherKey = outbound ? edge.target : edge.source;
			return {
				edge,
				outbound,
				other: nodes.get(otherKey)
			};
		});
	});
	const selectedImportance = createMemo(() => {
		const node = selectedNode();
		if (node === void 0) return void 0;
		return importanceOf(node.kind, countDegrees(importanceEstate().edges).get(node.key));
	});
	createEffect(() => {
		const retained = retainVisibleSelection(selectedKey(), visible());
		if (retained !== selectedKey()) setSelectedKey(retained);
	});
	createEffect(() => {
		setSubtitle(topologyViewSubtitle(scopeStatus(), visible().nodes.length, visible().edges.length));
	});
	function resetFiltersForScope(next) {
		setQuery("");
		setExcludedRelationships(/* @__PURE__ */ new Set());
		setProviders(/* @__PURE__ */ new Set());
		setExcludedKinds(defaultExcludedNodeKinds(props.data.graph, next));
	}
	createEffect(() => {
		const added = props.reveal;
		if (added === void 0) return;
		const shown = revealAdded(props.data.graph, scope(), excludedKinds(), added);
		if (shown === void 0) return;
		setScope(shown.scope);
		setExcludedKinds(shown.excludedKinds);
		setQuery("");
		setExcludedRelationships(/* @__PURE__ */ new Set());
		setProviders(/* @__PURE__ */ new Set());
		setSelectedKey(shown.nodeKey);
		props.onRevealed();
	});
	function resetFilters() {
		resetFiltersForScope(scope());
	}
	function applyScope(next) {
		if (scopeBreadth(next) !== scopeBreadth(scope())) setExcludedKinds(defaultExcludedNodeKinds(props.data.graph, next));
		setScope(next);
		setSelectedKey(null);
	}
	const applicationLabel = (key) => applicationOptions(props.data.graph).find((node) => node.entityKey === key)?.label ?? key;
	const environmentLabel = (key) => environmentOptions(props.data.graph).find((node) => node.entityKey === key)?.label ?? key;
	const scopeStatus = () => {
		const current = scope();
		if (current.applications.kind === "some" && current.applications.keys.size === 0) return "Showing no applications";
		if (current.environments.kind === "some" && current.environments.keys.size === 0) return "Showing no environments";
		if (isWholeEstateScope(current)) return "Showing all confirmed topology";
		return "Showing a narrowed scope";
	};
	const hiddenByScope = createMemo(() => hiddenNodeCount(props.data.graph, scoped()));
	const wholeEstateKindHint = createMemo(() => isWholeEstateScope(scope()) && excludedKinds().size > 0);
	const nodeApplications = (node) => {
		if (node.kind === "application") return [node.entityKey];
		if (node.kind === "environment") return node.applicationKey === null ? [] : [node.applicationKey];
		if (node.kind === "service") return node.applicationKeys;
		if (node.kind === "service_instance" && node.environmentKey !== null) {
			const environment = environmentOptions(props.data.graph).find((entry) => entry.entityKey === node.environmentKey);
			return environment?.applicationKey === null || environment?.applicationKey === void 0 ? [] : [environment.applicationKey];
		}
		return [];
	};
	return (() => {
		var _el$ = _tmpl$4(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild;
		_el$3.firstChild.nextSibling;
		var _el$9 = _el$3.nextSibling.firstChild, _el$1 = _el$9.firstChild.nextSibling, _el$10 = _el$9.nextSibling, _el$12 = _el$10.firstChild.nextSibling, _el$13 = _el$10.nextSibling, _el$15 = _el$13.firstChild.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$13.nextSibling, _el$19 = _el$17.firstChild.nextSibling, _el$22 = _el$17.nextSibling.firstChild.nextSibling, _el$23 = _el$2.nextSibling, _el$25 = _el$23.firstChild.firstChild;
		insert(_el$3, createComponent(ApplicationScopePicker, {
			get graph() {
				return props.data.graph;
			},
			get scope() {
				return scope();
			},
			onChange: applyScope
		}), null);
		insert(_el$3, createComponent(EnvironmentScopePicker, {
			get graph() {
				return props.data.graph;
			},
			get scope() {
				return scope();
			},
			onChange: applyScope
		}), null);
		insert(_el$3, createComponent(Show, {
			get when() {
				return memo(() => !!!isWholeEstateScope(scope()))() && hiddenByScope() > 0;
			},
			get children() {
				var _el$6 = _tmpl$(), _el$7 = _el$6.firstChild;
				insert(_el$6, () => hiddenByScope().toLocaleString(), _el$7);
				return _el$6;
			}
		}), null);
		_el$1.$$click = resetFilters;
		_el$12.$$input = (event) => {
			setQuery(event.currentTarget.value);
		};
		_el$16.$$click = () => {
			setExcludedKinds(/* @__PURE__ */ new Set());
		};
		insert(_el$15, createComponent(For, {
			get each() {
				return relevantKinds();
			},
			children: (kind) => {
				return (() => {
					var _el$30 = _tmpl$5(), _el$31 = _el$30.firstChild, _el$32 = _el$31.firstChild, _el$33 = _el$32.nextSibling, _el$34 = _el$31.nextSibling;
					_el$32.addEventListener("change", () => {
						setExcludedKinds((current) => toggleValue(current, kind));
					});
					insert(_el$31, createComponent(TopologyKindMark, { kind }), _el$33);
					insert(_el$33, () => FILTER_KIND_LABELS[kind]);
					insert(_el$34, (() => {
						var _c$ = memo(() => !!excludedKinds().has(kind));
						return () => _c$() ? `0 of ${String(kindVisibleCount(scoped(), scoped(), kind))}` : String(kindVisibleCount(scoped(), visible(), kind));
					})());
					createRenderEffect(() => _el$32.checked = !excludedKinds().has(kind));
					return _el$30;
				})();
			}
		}), null);
		insert(_el$19, createComponent(For, {
			get each() {
				return relevantRelationships();
			},
			children: (kind) => {
				return (() => {
					var _el$35 = _tmpl$6(), _el$36 = _el$35.firstChild, _el$37 = _el$36.nextSibling;
					_el$36.addEventListener("change", () => {
						setExcludedRelationships((current) => toggleValue(current, kind));
					});
					insert(_el$37, () => relationshipDisplayLabel(kind));
					createRenderEffect(() => _el$36.checked = !excludedRelationships().has(kind));
					return _el$35;
				})();
			}
		}));
		insert(_el$22, createComponent(For, {
			get each() {
				return relevantProviders();
			},
			children: (provider) => (() => {
				var _el$38 = _tmpl$7();
				_el$38.$$click = () => {
					setProviders((current) => toggleValue(current, provider));
				};
				insert(_el$38, () => providerDisplayLabel(provider));
				createRenderEffect(() => setAttribute(_el$38, "aria-pressed", providers().has(provider)));
				return _el$38;
			})()
		}));
		insert(_el$25, createComponent(Show, {
			get when() {
				return memo(() => visible().nodes.length === 0)() && filtersActive();
			},
			get children() {
				var _el$26 = _tmpl$2(), _el$28 = _el$26.firstChild.nextSibling;
				_el$28.$$click = resetFilters;
				return _el$26;
			}
		}), null);
		insert(_el$25, createComponent(Show, {
			get when() {
				return wholeEstateKindHint();
			},
			get children() {
				return _tmpl$3();
			}
		}), null);
		insert(_el$25, createComponent(TopologyCanvas, {
			get graph() {
				return visible();
			},
			get wholeEstate() {
				return importanceEstate();
			},
			get selectedKey() {
				return selectedKey();
			},
			onSelect: setSelectedKey,
			get onAdd() {
				return props.onAdd;
			}
		}), null);
		insert(_el$23, createComponent(Show, {
			get when() {
				return selectedNode();
			},
			children: (node) => (() => {
				var _el$39 = _tmpl$1(), _el$40 = _el$39.firstChild, _el$41 = _el$40.firstChild, _el$42 = _el$41.firstChild, _el$43 = _el$42.firstChild, _el$44 = _el$43.nextSibling, _el$45 = _el$42.nextSibling, _el$47 = _el$45.firstChild, _el$48 = _el$41.nextSibling, _el$55 = _el$48.firstChild, _el$56 = _el$55.firstChild, _el$57 = _el$56.nextSibling, _el$58 = _el$48.nextSibling, _el$60 = _el$58.firstChild.nextSibling, _el$61 = _el$58.nextSibling;
				insert(_el$43, () => KIND_LABELS[node().kind]);
				insert(_el$44, () => node().label);
				insert(_el$45, createComponent(Show, {
					get when() {
						return memo(() => !!props.data.nodeEdits.has(handAddedId(node().kind, node().entityKey)))() && !editing();
					},
					get children() {
						var _el$46 = _tmpl$8();
						_el$46.$$click = () => {
							setEditing(true);
						};
						insert(_el$46, createComponent(PencilIcon, {}));
						return _el$46;
					}
				}), _el$47);
				_el$47.$$click = () => {
					setSelectedKey(null);
				};
				insert(_el$40, createComponent(TopologyFactContext, { get label() {
					return node().factLabel;
				} }), _el$48);
				insert(_el$40, createComponent(Show, {
					get when() {
						return props.data.nodeEdits.get(handAddedId(node().kind, node().entityKey));
					},
					children: (nodeEdit) => createComponent(NodeEditPanel, {
						get send() {
							return props.send;
						},
						get graph() {
							return props.data.graph;
						},
						get node() {
							return node();
						},
						get handAdded() {
							return props.data.handAdded;
						},
						get nodeEdit() {
							return nodeEdit();
						},
						get editing() {
							return editing();
						},
						onEditingChange: setEditing,
						onSaved: (saved) => {
							const id = saved.rekeyed ? `${node().kind}::${saved.key}` : node().key;
							setJustSavedChanges((current) => new Map(current).set(id, saved.changes));
							props.onEdited(saved);
						},
						get onReload() {
							return props.onReload;
						}
					})
				}), _el$48);
				insert(_el$48, createComponent(Show, {
					get when() {
						return memo(() => nodeApplications(node()).length > 0)() && !editableNode();
					},
					get children() {
						var _el$49 = _tmpl$9(), _el$51 = _el$49.firstChild.nextSibling;
						insert(_el$51, () => nodeApplications(node()).map(applicationLabel).join(", "));
						return _el$49;
					}
				}), _el$55);
				insert(_el$48, createComponent(Show, {
					get when() {
						return memo(() => !!editableNode())() ? void 0 : node().environmentKey;
					},
					children: (key) => (() => {
						var _el$62 = _tmpl$10(), _el$64 = _el$62.firstChild.nextSibling;
						insert(_el$64, () => environmentLabel(key()));
						return _el$62;
					})()
				}), _el$55);
				insert(_el$48, createComponent(Show, {
					get when() {
						return node().providers.length > 0;
					},
					get children() {
						var _el$52 = _tmpl$0(), _el$53 = _el$52.firstChild, _el$54 = _el$53.nextSibling;
						insert(_el$53, () => providerDetailLabel(node().kind));
						insert(_el$54, () => node().providers.map(providerDisplayLabel).join(", "));
						return _el$52;
					}
				}), _el$55);
				insert(_el$48, createComponent(Show, {
					get when() {
						return selectedImportance();
					},
					children: (importance) => (() => {
						var _el$65 = _tmpl$11(), _el$67 = _el$65.firstChild.nextSibling, _el$68 = _el$67.firstChild, _el$72 = _el$68.nextSibling;
						_el$72.nextSibling;
						insert(_el$67, () => importance().dependents, _el$68);
						insert(_el$67, () => importance().dependencies, _el$72);
						insert(_el$67, () => importance().score.toFixed(2), null);
						return _el$65;
					})()
				}), _el$55);
				insert(_el$56, () => node().resource === void 0 ? "Key" : "Resource ID");
				insert(_el$57, () => node().resource?.resourceKey ?? node().entityKey);
				insert(_el$48, createComponent(Show, {
					get when() {
						return node().resource;
					},
					children: (resource) => [
						(() => {
							var _el$73 = _tmpl$12(), _el$75 = _el$73.firstChild.nextSibling;
							insert(_el$75, () => resource().resourceType);
							return _el$73;
						})(),
						(() => {
							var _el$76 = _tmpl$13(), _el$78 = _el$76.firstChild.nextSibling;
							insert(_el$78, () => resource().sourceLabel);
							return _el$76;
						})(),
						(() => {
							var _el$79 = _tmpl$14(), _el$81 = _el$79.firstChild.nextSibling;
							insert(_el$81, () => resource().sourceAddress);
							return _el$79;
						})(),
						createComponent(Show, {
							get when() {
								return resource().discriminator !== "current";
							},
							get children() {
								var _el$82 = _tmpl$15(), _el$84 = _el$82.firstChild.nextSibling;
								insert(_el$84, () => resource().discriminator);
								return _el$82;
							}
						})
					]
				}), null);
				insert(_el$40, createComponent(Show, {
					get when() {
						return node().kind === "environment" || node().kind === "service_instance";
					},
					get children() {
						return createComponent(SubjectCost, {
							get sender() {
								return props.send;
							},
							get subject() {
								return {
									kind: node().kind,
									key: node().entityKey
								};
							},
							get onResourcesChanged() {
								return props.onResourcesChanged;
							}
						});
					}
				}), _el$58);
				insert(_el$40, createComponent(Show, {
					get when() {
						return node().resource;
					},
					children: (resource) => createComponent(ResourceCost, {
						get sender() {
							return props.send;
						},
						get resource() {
							return resource();
						}
					})
				}), _el$58);
				insert(_el$60, () => selectedRelationships().length);
				insert(_el$61, createComponent(For, {
					get each() {
						return selectedRelationships();
					},
					children: (relationship) => (() => {
						var _el$85 = _tmpl$16(), _el$86 = _el$85.firstChild, _el$87 = _el$86.firstChild, _el$89 = _el$87.nextSibling.firstChild, _el$90 = _el$89.nextSibling;
						_el$86.$$click = () => {
							if (relationship.other !== void 0) setSelectedKey(relationship.other.key);
						};
						insert(_el$87, () => relationship.outbound ? "→" : "←");
						insert(_el$89, () => relationship.other?.label ?? "Outside current view");
						insert(_el$90, () => relationship.edge.label);
						insert(_el$85, createComponent(TopologyFactContext, { get label() {
							return relationship.edge.factLabel;
						} }), null);
						createRenderEffect(() => _el$86.disabled = relationship.other === void 0);
						return _el$85;
					})()
				}));
				insert(_el$40, createComponent(Show, {
					get when() {
						return props.data.nodeEdits.get(handAddedId(node().kind, node().entityKey));
					},
					children: (nodeEdit) => createComponent(NodeHistory, {
						get send() {
							return props.send;
						},
						get nodeKey() {
							return node().key;
						},
						get changes() {
							return justSavedChanges().get(node().key) ?? nodeEdit().changes;
						},
						get onUndone() {
							return props.onEditUndone;
						}
					})
				}), null);
				insert(_el$39, createComponent(Show, {
					get when() {
						return deletableKind(node().kind, node().entityKey, props.data.handAdded);
					},
					children: (target) => (() => {
						var _el$91 = _tmpl$17();
						insert(_el$91, createComponent(Show, {
							get when() {
								return target().handAdded;
							},
							get fallback() {
								return createComponent(DeleteAction, { onDelete: () => {
									deleteFocus.remember();
									setDeleting(true);
								} });
							},
							get children() {
								return createComponent(HandAddedActions, { onDelete: () => {
									deleteFocus.remember();
									setDeleting(true);
								} });
							}
						}), null);
						insert(_el$91, createComponent(Show, {
							get when() {
								return deleting();
							},
							get children() {
								return createComponent(DeleteDialog, {
									get send() {
										return props.send;
									},
									get kind() {
										return target().kind;
									},
									get entityKey() {
										return node().entityKey;
									},
									get label() {
										return node().label;
									},
									onClose: () => {
										setDeleting(false);
										deleteFocus.restore();
									},
									onDeleted: ({ entryId, label, placementsNotMoved }) => {
										setDeleting(false);
										setSelectedKey(null);
										if (entryId !== void 0) props.onDeleteCommitted({
											entryId,
											label
										}, placementsNotMoved);
										document.querySelector(".topology-add-button")?.focus();
										props.onResourcesChanged();
									}
								});
							}
						}), null);
						return _el$91;
					})()
				}), null);
				return _el$39;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$ = !filtersActive(), _v$2 = relevantKinds().every((kind) => !excludedKinds().has(kind));
			_v$ !== _p$.e && (_el$1.disabled = _p$.e = _v$);
			_v$2 !== _p$.t && (_el$16.disabled = _p$.t = _v$2);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		createRenderEffect(() => _el$12.value = query());
		return _el$;
	})();
}
/** What follows a commit the practitioner can take back at once. */
function UndoBar(props) {
	return (() => {
		var _el$92 = _tmpl$18(), _el$93 = _el$92.firstChild, _el$95 = _el$93.nextSibling.firstChild, _el$96 = _el$95.nextSibling;
		insert(_el$93, () => props.text);
		addEventListener(_el$95, "click", props.onUndo, true);
		addEventListener(_el$96, "click", props.onDismiss, true);
		createRenderEffect(() => _el$95.disabled = props.busy);
		return _el$92;
	})();
}
function PreviewState(props) {
	return (() => {
		var _el$97 = _tmpl$19(), _el$98 = _el$97.firstChild, _el$99 = _el$98.nextSibling, _el$100 = _el$99.firstChild;
		setAttribute(_el$98, "src", topology_preview_default);
		insert(_el$100, () => props.title);
		insert(_el$99, () => props.children, null);
		return _el$97;
	})();
}
function TopologyPage() {
	const workspace = useWorkspace();
	const location = useLocation();
	const committedNote = committedNoteFromState(location.state);
	const offerPublish = publishOfferFromState(location.state);
	const navigate = useNavigate();
	onMount(() => {
		scheduleCommittedNoteRelease(window.history);
	});
	const [topology, setTopology] = createSignal();
	let graphRead = 0;
	const [removedRevision, setRemovedRevision] = createSignal(0);
	const refreshTopology = async () => {
		const read = ++graphRead;
		const result = await readTopologyPageData(workspace.send);
		if (read !== graphRead) return;
		setRemovedRevision((revision) => revision + 1);
		setTopology(() => result);
	};
	onMount(() => {
		refreshTopology();
	});
	const pendingReview = usePendingReview();
	const setSubtitle = useShellSubtitle();
	const state = createMemo(() => classifyTopologyPage(graphResultForState(topology()), pendingReview(), true));
	const graphFailure = createMemo(() => {
		const current = state();
		return current.kind === "graph_failure" ? current : void 0;
	});
	const indeterminate = createMemo(() => {
		const current = state();
		return current.kind === "indeterminate" ? current : void 0;
	});
	const reviewable = createMemo(() => {
		const current = state();
		return current.kind === "reviewable" ? current : void 0;
	});
	const graphData = createMemo(() => {
		const current = topology();
		return current?.ok === true ? current.value : void 0;
	});
	const [adding, setAdding] = createSignal(false);
	const [revealed, setRevealed] = createSignal();
	const [justDeleted, setJustDeleted] = createSignal();
	const [justSaved, setJustSaved] = createSignal();
	const [undoNote$1, setUndoNote] = createSignal();
	const [undoing, setUndoing] = createSignal(false);
	const addFocus = focusReturn();
	const undoEntry = async (kind, entryId) => {
		if (undoing()) return;
		setUndoing(true);
		const answer = await undoTakenOut(workspace.send, {
			kind,
			entryId
		});
		setUndoing(false);
		if (!workspace.current()) return;
		const note = undoNote(answer);
		setUndoNote(note);
		if (note.tone === "done") {
			if (kind === "delete") setJustDeleted(void 0);
			else setJustSaved(void 0);
			markTopologyCommitted();
			refreshTopology();
		}
	};
	const parentChoices = (kind) => {
		const nodes = graphData()?.graph.nodes ?? [];
		const find = (of, key) => nodes.find((node) => node.kind === of && node.entityKey === key);
		const qualified = (node) => {
			if (node.kind === "environment") {
				const parent = find("application", node.applicationKey);
				return parent === void 0 ? node.label : `${parent.label} / ${node.label}`;
			}
			if (node.kind === "service_instance") {
				const parent = find("environment", node.environmentKey);
				return parent === void 0 ? node.label : `${qualified(parent)} / ${node.label}`;
			}
			if (node.kind === "repo") return node.entityKey;
			return node.label;
		};
		return nodes.filter((node) => node.kind === kind).map((node) => ({
			key: node.entityKey,
			label: qualified(node)
		})).sort((left, right) => left.label.localeCompare(right.label));
	};
	createEffect(() => {
		const current = state();
		if (current.kind === "graph") return;
		if (current.kind === "loading") {
			setSubtitle("Reading the context graph");
			return;
		}
		if (current.kind === "graph_failure" || current.kind === "indeterminate") {
			setSubtitle("The context graph could not be loaded");
			return;
		}
		if (current.kind === "reviewable") {
			setSubtitle("Work is waiting for review");
			return;
		}
		setSubtitle("Nothing is in the context graph yet");
	});
	onCleanup(() => {
		setSubtitle(void 0);
	});
	const openAdd = () => {
		addFocus.remember();
		setAdding(true);
	};
	return (() => {
		var _el$101 = _tmpl$28();
		insert(_el$101, createComponent(Show, {
			when: committedNote,
			children: (note) => (() => {
				var _el$117 = _tmpl$29();
				insert(_el$117, note, null);
				insert(_el$117, createComponent(Show, {
					when: offerPublish,
					get children() {
						return [" ", createComponent(Button, {
							type: "button",
							variant: "subtle",
							onClick: () => {
								navigate(workspace.href(TEAMS_ROUTE), { state: PUBLISH_REVIEW_STATE });
							},
							children: "Publish now"
						})];
					}
				}), null);
				return _el$117;
			})()
		}), null);
		insert(_el$101, createComponent(Show, {
			get when() {
				return justDeleted() || justSaved() || undoNote$1();
			},
			get children() {
				var _el$102 = _tmpl$20();
				insert(_el$102, createComponent(Show, {
					get when() {
						return justSaved();
					},
					children: (saved) => createComponent(UndoBar, {
						get text() {
							return `Saved ${saved().label}.`;
						},
						get busy() {
							return undoing();
						},
						onUndo: () => {
							undoEntry("edit", saved().entryId);
						},
						onDismiss: () => {
							setJustSaved(void 0);
							setUndoNote(void 0);
						}
					})
				}), null);
				insert(_el$102, createComponent(Show, {
					get when() {
						return justDeleted();
					},
					children: (deleted) => createComponent(UndoBar, {
						get text() {
							return `Deleted ${deleted().label}.`;
						},
						get busy() {
							return undoing();
						},
						onUndo: () => {
							undoEntry("delete", deleted().entryId);
						},
						onDismiss: () => {
							setJustDeleted(void 0);
							setUndoNote(void 0);
						}
					})
				}), null);
				insert(_el$102, createComponent(Show, {
					get when() {
						return undoNote$1();
					},
					children: (note) => (() => {
						var _el$118 = _tmpl$30();
						insert(_el$118, () => note().text);
						createRenderEffect((_p$) => {
							var _v$3 = `topology-undo-note topology-undo-note--${note().tone}`, _v$4 = note().tone === "refused" ? "alert" : "status";
							_v$3 !== _p$.e && className(_el$118, _p$.e = _v$3);
							_v$4 !== _p$.t && setAttribute(_el$118, "role", _p$.t = _v$4);
							return _p$;
						}, {
							e: void 0,
							t: void 0
						});
						return _el$118;
					})()
				}), null);
				return _el$102;
			}
		}), null);
		insert(_el$101, createComponent(Show, {
			get when() {
				return state().kind === "empty" || state().kind === "reviewable";
			},
			get children() {
				var _el$103 = _tmpl$21(), _el$104 = _el$103.firstChild;
				_el$104.$$click = openAdd;
				insert(_el$104, createComponent(PlusIcon, {}));
				return _el$103;
			}
		}), null);
		insert(_el$101, createComponent(Show, {
			get when() {
				return state().kind === "graph" || state().kind === "reviewable" || state().kind === "empty";
			},
			get children() {
				return createComponent(RemovedStrip, {
					alignEnd: true,
					revision: removedRevision
				});
			}
		}), null);
		insert(_el$101, createComponent(Show, {
			get when() {
				return adding();
			},
			get children() {
				return createComponent(AddToTopologyDialog, {
					get send() {
						return workspace.send;
					},
					get applications() {
						return parentChoices("application");
					},
					get repositories() {
						return parentChoices("repo");
					},
					get environments() {
						return parentChoices("environment");
					},
					get services() {
						return parentChoices("service");
					},
					get instances() {
						return parentChoices("service_instance");
					},
					onClose: () => {
						setAdding(false);
						addFocus.restore();
					},
					onAdded: (added) => {
						setRevealed({
							kind: added.kind,
							key: added.key
						});
						const replaced = added.replacesDelete;
						const notMoved = placementsNotMovedText(added.placementsNotMoved);
						if (replaced === void 0 && notMoved !== "") setUndoNote({
							tone: "done",
							text: notMoved
						});
						if (replaced !== void 0) {
							setJustDeleted(undoBarAfterReadd(justDeleted(), replaced));
							setUndoNote({
								tone: "done",
								text: withPlacementsNotMoved(readdSentence(replaced), added.placementsNotMoved)
							});
							if (replaced.offeredAtNextScan) markTopologyCommitted();
						}
						setAdding(false);
						addFocus.restore();
						refreshTopology();
					}
				});
			}
		}), null);
		insert(_el$101, createComponent(Switch, { get children() {
			return [
				createComponent(Match, {
					get when() {
						return state().kind === "loading";
					},
					get children() {
						return _tmpl$22();
					}
				}),
				createComponent(Match, {
					get when() {
						return graphFailure();
					},
					get children() {
						var _el$106 = _tmpl$23(), _el$108 = _el$106.firstChild.nextSibling;
						insert(_el$108, () => graphFailure()?.error.message);
						return _el$106;
					}
				}),
				createComponent(Match, {
					get when() {
						return indeterminate();
					},
					get children() {
						var _el$109 = _tmpl$24(), _el$111 = _el$109.firstChild.nextSibling;
						insert(_el$111, () => indeterminate()?.error.message);
						return _el$109;
					}
				}),
				createComponent(Match, {
					get when() {
						return reviewable();
					},
					get children() {
						return createComponent(PreviewState, {
							title: "The context graph is ready for review",
							get children() {
								return [_tmpl$25(), createComponent(Show, {
									get when() {
										return memo(() => reviewable()?.confirmAvailable === true)() && hasReviewableTopology(pendingReview());
									},
									get children() {
										var _el$113 = _tmpl$26();
										createRenderEffect(() => setAttribute(_el$113, "href", workspace.href(TOPOLOGY_CONFIRM_ROUTE)));
										return _el$113;
									}
								})];
							}
						});
					}
				}),
				createComponent(Match, {
					get when() {
						return state().kind === "empty";
					},
					get children() {
						return createComponent(PreviewState, {
							title: "Nothing is ready",
							get children() {
								var _el$114 = _tmpl$27();
								_el$114.firstChild;
								insert(_el$114, TOPOLOGY_NO_READY_COMING_SOON, null);
								return _el$114;
							}
						});
					}
				}),
				createComponent(Match, {
					get when() {
						return state().kind === "graph";
					},
					get children() {
						return createComponent(Show, {
							get when() {
								return graphData();
							},
							children: (data) => createComponent(TopologyGraphView, {
								get send() {
									return workspace.send;
								},
								get data() {
									return data();
								},
								onEdited: (saved) => {
									setJustSaved({
										entryId: saved.entryId,
										label: saved.label
									});
									setUndoNote(void 0);
									if (saved.rekeyed) setRevealed({
										kind: saved.kind,
										key: saved.key
									});
									markTopologyCommitted();
									refreshTopology();
								},
								onEditUndone: () => {
									setJustSaved(void 0);
									markTopologyCommitted();
									refreshTopology();
								},
								onReload: () => {
									refreshTopology();
								},
								onResourcesChanged: () => {
									refreshTopology();
								},
								onAdd: openAdd,
								onDeleteCommitted: (deleted, placementsNotMoved) => {
									setJustDeleted(deleted);
									const said = placementsNotMovedText(placementsNotMoved);
									setUndoNote(said === "" ? void 0 : {
										tone: "done",
										text: said
									});
								},
								get reveal() {
									return revealed();
								},
								onRevealed: () => {
									setRevealed(void 0);
								}
							})
						});
					}
				})
			];
		} }), null);
		return _el$101;
	})();
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, KIND_LABELS, FILTER_KIND_LABELS;
function init_topology_page$1() {
	return (init_topology_page$1 = __esmMin((() => {
		init_web();
		init_workspace_context();
		init_dialog();
		init_icons();
		init_fact_context();
		init_add_to_topology_dialog();
		init_delete_dialog();
		init_removed_page();
		init_taken_out_client();
		init_placements_not_moved();
		init_removed_wording();
		init_node_edit_panel();
		init_node_history();
		init_committed_signal();
		init_deletable();
		init_solid();
		init_focus();
		init_dialog_focus();
		init_importance();
		init_topology_kind_filters();
		init_topology_scope();
		init_topology_scope_picker();
		init_navigation_destinations();
		init_routing();
		init_components();
		init_landing();
		init_shell_chrome();
		init_topology_preview();
		init_page_state();
		init_pending_review_context();
		init_provider_icons();
		init_topology_client();
		init_topology_adapter();
		init_topology_graph();
		init_kind_mark();
		init_subject_cost();
		init_resource_cost();
		init_view_decisions();
		_tmpl$ = /*#__PURE__*/ template(`<p class=topology-scope-hidden role=status> nodes hidden by scope`);
		_tmpl$2 = /*#__PURE__*/ template(`<div class=topology-filter-empty role=status><p>No topology matches these filters.</p><button type=button class="button button--subtle">Reset filters`);
		_tmpl$3 = /*#__PURE__*/ template(`<p class=topology-kind-hint role=status>More node kinds are available in the filters.`);
		_tmpl$4 = /*#__PURE__*/ template(`<div class=topology-workspace><aside class=topology-controls aria-label="Context graph controls"><section class=topology-control-section><div class=topology-control-heading><h3>Scope</h3></div><p class=topology-focus-hint>Use Applications and Environments to narrow scope. Click a node for details.</p></section><section class=topology-control-section><div class=topology-control-heading><h3>Filters</h3><button type=button class=topology-text-button>Reset</button></div><label class=field><span class=field-label>Search</span><input type=search aria-label="Search topology"placeholder="Search this topology"></label><details class=topology-filter-group open><summary>Node kinds</summary><div class=topology-filter-list><button type=button class="topology-text-button topology-kind-show-all">Show all</button></div></details><details class=topology-filter-group><summary>Relationship kinds</summary><div class=topology-filter-list></div></details><details class=topology-filter-group><summary>Providers</summary><div class=topology-provider-list></div></details></section></aside><div class=topology-graph-column><div class=topology-graph-main><div class=topology-graph-stage>`);
		_tmpl$5 = /*#__PURE__*/ template(`<div class=topology-kind-row><label><input type=checkbox><span></span></label><span class=topology-kind-count>`);
		_tmpl$6 = /*#__PURE__*/ template(`<label><input type=checkbox><span>`);
		_tmpl$7 = /*#__PURE__*/ template(`<button type=button>`);
		_tmpl$8 = /*#__PURE__*/ template(`<button type=button id=edit-node-button aria-label=Edit title=Edit>`);
		_tmpl$9 = /*#__PURE__*/ template(`<div><dt>Application</dt><dd>`);
		_tmpl$0 = /*#__PURE__*/ template(`<div><dt></dt><dd>`);
		_tmpl$1 = /*#__PURE__*/ template(`<aside class=topology-details aria-label="Selected topology entity"><div class=topology-details-body><div class=topology-details-heading><div><p></p><h3></h3></div><div class=topology-details-heading-actions><button type=button aria-label="Clear selection"title="Clear selection">×</button></div></div><dl class=topology-details-facts><div><dt></dt><dd class=topology-details-key></dd></div></dl><div class=topology-details-section><span>Relationships</span><strong></strong></div><div class=topology-relationships role=group aria-label=Relationships>`);
		_tmpl$10 = /*#__PURE__*/ template(`<div><dt>Environment</dt><dd>`);
		_tmpl$11 = /*#__PURE__*/ template(`<div><dt>Importance</dt><dd> dependents,  <!> dependencies, score  `);
		_tmpl$12 = /*#__PURE__*/ template(`<div><dt>Type</dt><dd>`);
		_tmpl$13 = /*#__PURE__*/ template(`<div><dt>State file</dt><dd>`);
		_tmpl$14 = /*#__PURE__*/ template(`<div><dt>Address</dt><dd class=topology-details-key>`);
		_tmpl$15 = /*#__PURE__*/ template(`<div><dt>Instance</dt><dd>`);
		_tmpl$16 = /*#__PURE__*/ template(`<div class=topology-relationship><button type=button><span aria-hidden=true></span><span><strong></strong><small>`);
		_tmpl$17 = /*#__PURE__*/ template(`<footer class=topology-details-footer>`);
		_tmpl$18 = /*#__PURE__*/ template(`<div class=topology-undo-bar role=status><span></span><div class=topology-undo-bar-actions><button type=button class="button button--subtle">Undo</button><button type=button class="button button--subtle">Dismiss`);
		_tmpl$19 = /*#__PURE__*/ template(`<section class=topology-preview-state><img alt="Example topology graph showing applications, environments, services, repositories, and connected systems"><div><h2>`);
		_tmpl$20 = /*#__PURE__*/ template(`<div class=topology-delete-feedback aria-live=polite>`);
		_tmpl$21 = /*#__PURE__*/ template(`<div class=topology-add-bar><button type=button class=topology-add-button title="Add to topology"aria-label="Add to topology">`);
		_tmpl$22 = /*#__PURE__*/ template(`<div class=topology-message role=status><h3>Loading the context graph</h3><p>Reading the context graph.`);
		_tmpl$23 = /*#__PURE__*/ template(`<div class="topology-message topology-message-error"role=alert><h3>The context graph could not be loaded</h3><p>`);
		_tmpl$24 = /*#__PURE__*/ template(`<div class="topology-message topology-message-error"role=alert><h3>The context graph could not be determined</h3><p>`);
		_tmpl$25 = /*#__PURE__*/ template(`<p>Work is waiting for review.`);
		_tmpl$26 = /*#__PURE__*/ template(`<a class="button button--primary">Open Confirm`);
		_tmpl$27 = /*#__PURE__*/ template(`<p class=topology-empty-message>Nothing confirmed or currently reviewable is available. `);
		_tmpl$28 = /*#__PURE__*/ template(`<section class=topology-page>`);
		_tmpl$29 = /*#__PURE__*/ template(`<p class=topology-committed-note role=status>`);
		_tmpl$30 = /*#__PURE__*/ template(`<p>`);
		KIND_LABELS = {
			application: "Application",
			environment: "Environment",
			service: "Service",
			service_instance: "Service instance",
			identity: "Identity",
			system_ref: "Connected system",
			repo: "Repository",
			deployed_resource: "Observed resource",
			execution_surface: "Execution surface",
			declared_resource: "Supporting resource"
		};
		FILTER_KIND_LABELS = {
			...KIND_LABELS,
			deployed_resource: "Observed resources",
			execution_surface: "Execution surfaces",
			declared_resource: "Supporting resources"
		};
		delegateEvents(["click", "input"]);
	})))();
}
export { readTakenOut as C, removedByAnswersText as E, init_taken_out_client as S, init_withdrawal_wording as T, init_step_lines as _, subjectCostDateRange as a, init_surface_taken as b, isWholeEstateScope as c, init_topology_adapter as d, relationshipDisplayLabel as f, infrastructureStepLines as g, factLine as h, subjectCostCoverageMessage as i, selectedApplicationKeys as l, factActs as m, init_topology_page$1 as n, environmentEntityKeysForScope as o, CORE_INFRASTRUCTURE_DEFINITION as p, init_subject_cost_state as r, init_topology_scope as s, TopologyPage as t, handAddedId as u, instancesStepLines as v, undoTakenOut as w, surfaceTakenFor as x, pipelinesStepLines as y };
