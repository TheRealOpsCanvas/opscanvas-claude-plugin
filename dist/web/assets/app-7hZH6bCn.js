import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { t as init_src } from "./app-C6y1M7Wy.js";
import { C as parseServiceInstanceKeyV1, S as isSpecificTopologyEntityName, b as applicationKeyV1, f as templatedSurfaceNames, l as resolveSurfaceNames, s as inferredSurfaceName, u as surfaceNamePreview } from "./app-CVlao_QW.js";
import { l as executionSurfaceHosts, p as isExecutionSurfaceType, u as executionSurfaceLabel } from "./app-E6RuD0a8.js";
import { r as isExcludableTopologyCandidateKind, s as settledTopologyName, t as editableTopologyCandidateFields } from "./app-D6NEfp9x.js";
import { D as declaredResourceLabel, E as declaredResourceKind, O as declaredResourceNetworkRole, a as applicationsOfferedContent } from "./app-CNLOFAof.js";
import { ot as init_instant_view, st as localInstant } from "./app-B-t3wpHq.js";
import { $ as workloadRunsAsLine, J as accountName, Q as runsAsEdgeLine, Y as accountOfAuthority, Z as init_pipeline_edge_line, q as accessedAsEdgeLine } from "./app-CGQVK-Ru.js";
// src/topology/review-draft.ts
function createReviewDraft(projection) {
	return {
		projection: inReviewOrder(projection),
		data: EMPTY,
		past: [],
		future: []
	};
}
/**
* The review's units in the order they are worked through: a repository after
* every repository staging a target one of its parked rows is added together
* with, so by the time a practitioner reaches the row its target is confirmed
* and the row reads as part of the add. Otherwise by key, as the daemon sends
* them, and among repositories free at the same point the key decides, so a
* repository with no such row keeps its place. Repositories waiting on each
* other have no order that settles them: they stay together, in key order,
* where the smallest of their keys would place them.
*
* Applied wherever a projection enters a draft, so the rail, the next unit,
* and everything else that walks the units agree. Fixed for the projection
* rather than recomputed as ticks change: rows moving under a practitioner as
* they work would be worse than one they meet early.
*/
function inReviewOrder(projection) {
	const waitsOn = /* @__PURE__ */ new Map();
	for (const row of offeredParkedRows(projection).values()) {
		if (row.inReview.unitKey === row.unitKey) continue;
		const targets = waitsOn.get(row.unitKey) ?? /* @__PURE__ */ new Set();
		targets.add(row.inReview.unitKey);
		waitsOn.set(row.unitKey, targets);
	}
	if (waitsOn.size === 0) return projection;
	const byKey = [...projection.units].sort((left, right) => left.unitKey.localeCompare(right.unitKey));
	const present = new Set(byKey.map((unit) => unit.unitKey));
	const reaches = (from) => {
		const seen = /* @__PURE__ */ new Set();
		const stack = [from];
		for (let next = stack.pop(); next !== void 0; next = stack.pop()) for (const target of waitsOn.get(next) ?? []) {
			if (!present.has(target) || seen.has(target)) continue;
			seen.add(target);
			stack.push(target);
		}
		return seen;
	};
	const reach = new Map(byKey.map((unit) => [unit.unitKey, reaches(unit.unitKey)]));
	const groupOf = /* @__PURE__ */ new Map();
	for (const unit of byKey) {
		if (groupOf.has(unit.unitKey)) continue;
		const group = byKey.filter((other) => other.unitKey === unit.unitKey || reach.get(unit.unitKey)?.has(other.unitKey) === true && reach.get(other.unitKey)?.has(unit.unitKey) === true);
		for (const member of group) groupOf.set(member.unitKey, group);
	}
	const groups = [...new Set(groupOf.values())];
	const placed = /* @__PURE__ */ new Set();
	const ordered = [];
	while (ordered.length < byKey.length) {
		const ready = groups.find((group) => !placed.has(group[0]?.unitKey ?? "") && group.every((member) => [...waitsOn.get(member.unitKey) ?? []].every((target) => placed.has(target) || !present.has(target) || groupOf.get(target) === group)));
		if (ready === void 0) break;
		for (const member of ready) {
			placed.add(member.unitKey);
			ordered.push(member);
		}
	}
	return {
		...projection,
		units: ordered
	};
}
/**
* Applies one change and makes it reversible. Every decision goes through here,
* so nothing can be made that cannot be taken back before commit.
*/
function withChange(state, next) {
	return {
		projection: state.projection,
		data: next,
		past: [...state.past, state.data],
		future: []
	};
}
/**
* Runs each step in turn and folds the result into exactly one step of Undo,
* however many of the steps individually called `withChange`.
*
* Simply calling one draft transition on the result of another - as, for
* example, an `onCreate` handler in `confirm-page.tsx` composes
* `createApplication` with `placeService` - makes each transition's own
* `withChange` push its own entry onto `past`: one user action, two (or
* more) presses of Undo to take it back. `placeUnderNewApplication` avoids
* this for its own two fields by hand-fusing both into a single `withChange`
* call; this generalizes that fix into a combinator a call site can use with
* any sequence of transitions, without any of them needing to know they are
* being composed.
*/
function composeChanges(state, ...steps) {
	let next = state;
	for (const step of steps) next = step(next);
	if (next.data === state.data) return state;
	return {
		projection: state.projection,
		data: next.data,
		past: [...state.past, state.data],
		future: [],
		...next.editRun === void 0 ? {} : { editRun: next.editRun }
	};
}
/**
* A snapshot with the progress that is not part of it: which repositories have
* been opened and which are confirmed.
*
* Neither is recorded through `withChange`, because neither is a decision to
* take back, and `resetUnit` keeps both for the same reason. A snapshot the
* stack holds is therefore from before whatever confirming happened after it,
* and restoring it as-is un-confirmed the repository: one press of Undo, meant
* for the last edit, took the only confirmed repository out of the commit and
* left a Commit button that wrote nothing.
*/
function keepingProgress(snapshot, current) {
	return {
		...snapshot,
		reviewedUnitKeys: current.reviewedUnitKeys,
		confirmedUnitKeys: current.confirmedUnitKeys
	};
}
/**
* Whether leaving this review would lose something a practitioner did: an
* edit, a decision, or a repository confirmed and not yet committed. Read from
* the data rather than the edit history, because a stale reload keeps the
* edits on units that did not move and clears the history. Which units have
* been on screen is not work: the page marks the first one as it opens.
*/
function holdsUncommittedWork(state) {
	return Object.entries(state.data).some(([field, entries]) => field !== "reviewedUnitKeys" && entries.length > 0);
}
/**
* Whether the review kept for a stage not on screen holds work. The stage that
* is open resumed from its kept copy, and its live draft answers for it: the
* copy is what it was when the practitioner left, not what it is now. While
* no stage is open, every kept copy counts.
*/
function keptReviewsHoldWork(kept, openScope) {
	return [...kept].some(([scope, draft]) => scope !== openScope && holdsUncommittedWork(draft));
}
function undoDraft(state) {
	const previous = state.past.at(-1);
	if (previous === void 0) return state;
	return {
		projection: state.projection,
		data: keepingProgress(previous, state.data),
		past: state.past.slice(0, -1),
		future: [state.data, ...state.future]
	};
}
function indexOf(projection) {
	const cached = projectionIndexes.get(projection);
	if (cached !== void 0) return cached;
	const byId = /* @__PURE__ */ new Map();
	const unitByCandidate = /* @__PURE__ */ new Map();
	for (const unit of projection.units) for (const candidate of unit.candidates) {
		byId.set(candidate.candidateId, candidate);
		unitByCandidate.set(candidate.candidateId, unit);
	}
	const built = {
		byId,
		unitByCandidate
	};
	projectionIndexes.set(projection, built);
	return built;
}
function unitOf(state, candidateId) {
	return indexOf(state.projection).unitByCandidate.get(candidateId);
}
function candidateById(state, candidateId) {
	return indexOf(state.projection).byId.get(candidateId);
}
/**
* The payload a commit would carry for this candidate: the practitioner's edit
* where there is one, and what discovery proposed otherwise. The discovered
* payload stays available beside it, because presenting an override as though
* it were an inference destroys exactly the provenance this surface protects.
*/
function effectivePayload(state, candidateId) {
	const edit = state.data.edits.find((entry) => entry.candidateId === candidateId);
	if (edit !== void 0) return edit.payload;
	const candidate = candidateById(state, candidateId);
	return candidate === void 0 ? void 0 : { ...candidate.candidate.payload };
}
/**
* Whether a practitioner unticked this claim outright.
*
* Narrower than "not being written", which `isIncluded` answers: a claim
* resting only on a note is left out without anybody having unticked it. Read
* this only where the question really is what somebody did.
*/
function isDismissed(state, candidateId) {
	return state.data.dismissals.some((entry) => entry.candidateId === candidateId);
}
/**
* Whether a practitioner answered that this repository holds nothing this model
* records, which is the same fact as it not being part of the estate.
*
* Read from an answer that was actually given, never from the absence of one. A
* repository nobody has opened reports the same empty categories, and treating
* that as an answer would drop it from the commit without anybody saying so,
* which is the opposite of what the surface is for.
*
* There was a second way to say this, a button that set the repository aside
* and greyed the card around it. Two controls for one fact, on a card with
* plenty already: a repository that holds no Application, no logical Service
* and no infrastructure or Pipelines holds nothing this topology models, and
* there is no role for it to commit. The question already asks that, so the question
* answers it.
*/
function isUnitIgnored(state, unitKey) {
	const categories = state.data.repoDecisions.find((decision) => decision.unitKey === unitKey)?.categories ?? (roleCandidateOf(state, unitKey) === void 0 ? void 0 : unitCategories(state, unitKey));
	return categories !== void 0 && holdsNothing(categories);
}
/**
* Implements nothing logical and holds nothing either: no infrastructure as
* code and no Pipelines. The one answer that sets a repository aside, because
* it is the one with no role to commit.
*/
function holdsNothing(categories) {
	return !categories.hasApplication && !categories.hasService && !categories.hasIac && !categories.hasPipelines;
}
/**
* Whether a change was made while reviewing a repository that is now ignored,
* which makes it something no commit can act on.
*
* The daemon drops an ignored repository's candidates whole, and then refuses
* any dismissal naming a candidate the commit does not draw from. So a
* dismissal made before ignoring — including the ones unchecking a category
* makes on a practitioner's behalf — refused the entire commit, naming an
* internal candidate id for a decision that was no longer on screen to undo.
* Ignoring says the repository is not part of the estate, not that each fact
* about it was judged, so what was decided about it goes with it.
*/
function fromIgnoredUnit(state, entry) {
	return isUnitIgnored(state, entry.originUnitKey);
}
/**
* The Repos nobody is modelling: ignored in the estate already, or by an answer
* in this draft.
*
* Used to mark a citation rather than to withdraw it. Both halves matter: a Repo
* ignored in an earlier review has no unit here at all, and one being ignored
* right now has not been committed yet.
*/
function ignoredRepoKeys(state) {
	const keys = new Set(state.projection.ignoredRepoKeys);
	for (const unit of state.projection.units) if (unit.repo !== null && isUnitIgnored(state, unit.unitKey)) keys.add(unit.repo.repoKey);
	return keys;
}
/** Whether this citation comes from a Repo nobody is modelling. */
function isFromIgnoredRepo(state, item) {
	return item.kind === "repo_file" && ignoredRepoKeys(state).has(item.repoKey);
}
/**
* How much of what discovery read stands behind a row.
*
* The same figure as the contract's own `evidenceCount` summed, and worth
* having in one place anyway: a row is usually several candidates, and the
* count on screen is the count for the row rather than for any one of them.
*
* It was once deliberately different. Ignoring a repository used to strike its
* citations out of the count, so a card showed the daemon's number beside a
* badge computed here and the two contradicted each other as soon as anything
* was ignored. Ignoring marks evidence now rather than removing it, so there is
* nothing left for the two to disagree about.
*/
function supportingEvidenceCount(_state, candidates) {
	return candidates.reduce((total, candidate) => total + candidate.evidence.length, 0);
}
/** Why this candidate cannot take this edit, or null when it can. */
function editError(state, candidateId, fields) {
	const candidate = candidateById(state, candidateId);
	if (candidate === void 0) return "That candidate is not part of this review.";
	const editable = editableTopologyCandidateFields(candidate.candidate.kind);
	if (editable.length === 0) return "This candidate is not editable.";
	const forbidden = Object.keys(fields).filter((field) => !editable.includes(field));
	return forbidden.length === 0 ? null : `${candidate.candidate.kind} candidates do not expose ${forbidden.join(", ")} for editing.`;
}
/** Records an edit, which is also how a candidate is placed under other topology. */
function editCandidate(state, candidateId, fields, burst = false) {
	return editCandidates(state, [candidateId], fields, burst);
}
/**
* The same edit to several candidates that one row decides, as one step of
* Undo: every scan's proposal of one Environment, renamed from its one field.
*/
function editCandidates(state, candidateIds, fields, burst = false) {
	let data = state.data;
	for (const candidateId of candidateIds) {
		if (editError(state, candidateId, fields) !== null) return state;
		const unit = unitOf(state, candidateId);
		const current = effectivePayload(state, candidateId);
		if (unit === void 0 || current === void 0) return state;
		data = {
			...data,
			edits: [...data.edits.filter((entry) => entry.candidateId !== candidateId), {
				originUnitKey: unit.unitKey,
				candidateId,
				payload: {
					...current,
					...fields
				}
			}]
		};
	}
	if (data === state.data) return state;
	const run = candidateIds.join("\0");
	if (burst && state.editRun === run) return {
		projection: state.projection,
		data,
		past: state.past,
		future: [],
		editRun: run
	};
	const pushed = withChange(state, data);
	return burst ? {
		...pushed,
		editRun: run
	} : pushed;
}
/** Only a relationship can be dismissed. An identity candidate is wrong by way of a relationship. */
function isDismissible(kind) {
	return kind === "application_service_membership" || kind === "implemented_in" || kind === "deployed_from" || kind === "accessed_as" || kind === "triggers" || kind === "deploys" || kind === "delivers_to" || kind === "builds" || kind === "runs_as" || kind === "within" || kind === "runs_on";
}
/**
* Whether the only thing behind a claim is somebody saying they believe it.
*
* Nothing is staged with no evidence at all, so the question is never whether
* there is any but what kind. A `repo_file` or an `api_response` is something
* that was read, at a path and a line somebody can go and check. A
* `derived_note` is discovery reporting an inference honestly, and an honest
* inference is still an inference: it says the observation is uncited and why.
*/
function restsOnNotes(candidate) {
	return candidate.evidence.every((item) => item.kind === "derived_note" || item.kind === "operator_note");
}
/**
* Whether this claim is one the commit writes.
*
* An answer where there is one, and a default where there is not, and the
* default is where the judgment lives. A claim discovery can point at a file
* and a line for starts ticked: commit-by-default is right when somebody can
* check the basis in a second and the cost of the surface being wrong is a
* correction. A claim resting only on a note starts unticked, because the same
* default there means a guess is written unless a practitioner notices it and
* objects, and that is the wrong way round for something nothing cites. It is
* the difference between needing agreement and needing an objection.
*/
function isIncluded(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	return candidate !== void 0 && includedIn(state.data, candidate, state.projection);
}
function withdrawnEndpointKeys(state) {
	const cached = withdrawnByState.get(state);
	if (cached !== void 0) return cached;
	const committed = state.projection.committed;
	const kept = {
		pipeline: new Set(committed.pipelineKeys),
		service: new Set(committed.services.map((service) => service.serviceKey)),
		environment: new Set(committed.environments.map((environment) => environment.environmentKey)),
		cloud_resource: new Set(committed.cloudResources.map((cluster) => cluster.cloudResourceKey)),
		core_infrastructure: new Set(committed.coreInfrastructure.map((root) => root.coreInfrastructureKey))
	};
	const left = {
		pipeline: /* @__PURE__ */ new Set(),
		service: /* @__PURE__ */ new Set(),
		environment: /* @__PURE__ */ new Set(),
		cloud_resource: /* @__PURE__ */ new Set(),
		core_infrastructure: /* @__PURE__ */ new Set()
	};
	for (const unit of state.projection.units) for (const candidate of unit.candidates) {
		const kind = candidate.candidate.kind;
		if (kind !== "pipeline" && kind !== "service" && kind !== "environment" && kind !== "cloud_resource" && kind !== "core_infrastructure") continue;
		const key = stringField(effectivePayload(state, candidate.candidateId), ENDPOINT_KEY_FIELDS[kind]);
		if (key.length === 0) continue;
		(isIncluded(state, candidate.candidateId) ? kept : left)[kind].add(key);
	}
	const withdrawnOf = (kind) => new Set([...left[kind]].filter((key) => !kept[kind].has(key)));
	const environments = withdrawnOf("environment");
	const coreInfrastructure = withdrawnOf("core_infrastructure");
	const committedInstances = new Set(committed.serviceInstanceKeys);
	const droppedInstances = /* @__PURE__ */ new Set();
	const survivingInstances = /* @__PURE__ */ new Set();
	for (const unit of state.projection.units) for (const candidate of unit.candidates) {
		if (candidate.candidate.kind !== "service_instance") continue;
		const payload = effectivePayload(state, candidate.candidateId);
		const key = stringField(payload, "serviceInstanceKey");
		if (key.length === 0 || committedInstances.has(key)) continue;
		(environments.has(stringField(payload, "environmentKey")) || coreInfrastructure.has(stringField(payload, "coreInfrastructureKey")) || !isIncluded(state, candidate.candidateId) ? droppedInstances : survivingInstances).add(key);
	}
	const instances = new Set([...droppedInstances].filter((key) => !survivingInstances.has(key)));
	const built = {
		pipelines: withdrawnOf("pipeline"),
		services: withdrawnOf("service"),
		environments,
		instances,
		clusters: withdrawnOf("cloud_resource"),
		coreInfrastructure,
		deployedFrom: withdrawnDeployedFrom(state, ...splitByTick(state, state.projection.units.flatMap((unit) => unit.candidates)))
	};
	withdrawnByState.set(state, built);
	return built;
}
function jobEdgeNamesWithdrawn(state, edgeCandidateId) {
	const candidate = candidateById(state, edgeCandidateId);
	if (candidate === void 0) return false;
	const kind = candidate.candidate.kind;
	if (kind !== "triggers" && kind !== "deploys" && kind !== "delivers_to" && kind !== "builds" && kind !== "runs_as") return false;
	const withdrawn = withdrawnEndpointKeys(state);
	const payload = effectivePayload(state, edgeCandidateId) ?? {};
	const source = payload["source"];
	if (typeof source?.key === "string" && withdrawn.pipelines.has(source.key)) return true;
	if (kind === "triggers") {
		const target = payload["target"];
		if (typeof target?.key === "string" && withdrawn.pipelines.has(target.key)) return true;
	}
	if (kind === "builds") {
		const target = payload["target"];
		if (typeof target?.key === "string" && withdrawn.services.has(target.key)) return true;
	}
	if (kind === "deploys") {
		const target = payload["target"];
		const targetKey = typeof target?.key === "string" ? target.key : "";
		if (target?.kind === "environment" && withdrawn.environments.has(targetKey)) return true;
		if (target?.kind === "service_instance" && withdrawn.instances.has(targetKey)) return true;
		if (target?.kind === "core_infrastructure" && withdrawn.coreInfrastructure.has(targetKey)) return true;
		if (deploysFromWithdrawnRepo(state, payload, withdrawn.deployedFrom)) return true;
	}
	return false;
}
/** Candidates split by the practitioner's tick alone: those left out, then those kept. */
function splitByTick(state, candidates) {
	const left = [];
	const kept = [];
	for (const candidate of candidates) (isIncluded(state, candidate.candidateId) ? kept : left).push(candidate);
	return [left, kept];
}
/**
* Whether a `deploys` is into a target its Pipeline's Repo no longer deploys,
* as the daemon's commit plan dismisses it with that `deployed_from`. The
* Pipeline's Repo is read from the committed Pipelines alone, as the daemon
* reads it, by the key's Repo prefix as the Repo answers below read it.
*/
function deploysFromWithdrawnRepo(state, payload, deployedFrom) {
	const repos = deployedFrom.get(`${endpointKind(payload, "target")}:${endpointKey(payload, "target")}`);
	if (repos === void 0) return false;
	const pipelineKey = endpointKey(payload, "source");
	return state.projection.committed.pipelineKeys.includes(pipelineKey) && [...repos].some((repoKey) => pipelineKey.startsWith(`${repoKey}::`));
}
/**
* The rows a "Clusters and their accounts" section shows for one unit:
* clusters, their Core Infrastructure and accounts, and the jobs that apply a
* root. None has another row on the page, so without this none would be seen
* before it is written.
*/
function clusterRows(state, unitKey) {
	const candidates = state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates ?? [];
	const installed = new Set(candidates.flatMap((candidate) => candidate.candidate.kind === "service_instance" && candidate.candidate.payload.coreInfrastructureKey !== void 0 ? [candidate.candidate.payload.serviceInstanceKey] : []));
	return candidates.filter((candidate) => CLUSTER_KINDS.has(candidate.candidate.kind) || candidate.candidate.kind === "deploys" && candidate.candidate.payload.target.kind === "core_infrastructure" || candidate.candidate.kind === "service_instance" && candidate.candidate.payload.coreInfrastructureKey !== void 0 || (candidate.candidate.kind === "deployed_from" || candidate.candidate.kind === "runs_on" || candidate.candidate.kind === "runs_as") && candidate.candidate.payload.source.kind === "service_instance" && installed.has(candidate.candidate.payload.source.key) || candidate.candidate.kind === "runs_as" && candidate.candidate.payload.source.kind === "service_instance" && parseServiceInstanceKeyV1(candidate.candidate.payload.source.key)?.scopeKind === "core_infrastructure");
}
/**
* A cluster's evidence with its definition's: each line once, so a
* declaration both cite is not shown or counted twice.
*/
function clusterEvidence(group) {
	const seen = new Set(group.cluster.evidence.map((item) => JSON.stringify(item)));
	return [group.cluster, ...group.definition.map((candidate) => ({
		...candidate,
		evidence: candidate.evidence.filter((item) => {
			const key = JSON.stringify(item);
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		})
	}))];
}
function clusterSection(state, unitKey) {
	const rows = clusterRows(state, unitKey);
	const of = (kind) => rows.filter((row) => row.candidate.kind === kind);
	const clusters = of("cloud_resource");
	const cores = of("core_infrastructure");
	const provisioned = of("provisioned_for");
	const withins = of("within");
	const deploys = of("deploys");
	const accounts = of("cloud_account");
	const installed = of("service_instance");
	const edges = rows.filter((row) => row.candidate.kind === "deployed_from" || row.candidate.kind === "runs_on" || row.candidate.kind === "runs_as");
	const placed = /* @__PURE__ */ new Set();
	const instanceRow = (instance) => {
		placed.add(instance.candidateId);
		const key = instance.candidate.payload.serviceInstanceKey;
		const own = edges.filter((edge) => endpointKey(effectivePayload(state, edge.candidateId) ?? {}, "source") === key);
		for (const edge of own) placed.add(edge.candidateId);
		const placement = own.find((edge) => edge.candidate.kind === "runs_on");
		const reference = (effectivePayload(state, instance.candidateId) ?? {})["logicalService"];
		const service = typeof reference?.name === "string" ? reference.name : "";
		const recorded = state.projection.committed.cloudResources.find((surface) => (surface.instanceKeys ?? []).includes(key));
		const surfaceName = placement === void 0 ? "" : clusterName(state, endpointKey(effectivePayload(state, placement.candidateId) ?? {}, "target"));
		const where = placement === void 0 ? recorded === void 0 ? ", where it runs not declared" : `, running on ${recorded.name}` : isPlacementRowIncluded(state, placement.candidateId) || !isPlacementRowIncluded(state, instance.candidateId) ? `, running on ${surfaceName}` : `, proposed to run on ${surfaceName}, which this commit leaves out`;
		const identities = own.filter((edge) => edge.candidate.kind === "runs_as").map((edge) => {
			const proposed = effectivePayload(state, edge.candidateId) ?? {};
			return workloadRunsAsLine(stringField(proposed, "authorityKind"), stringField(proposed, "authorityDisplayName")).replace(/^Runs/, "runs");
		});
		const runsAs = identities.length === 0 ? "" : `, and ${identities.join(" and ")}`;
		return {
			instance,
			edges: own,
			text: `${settledServiceInstanceName(state, instance.candidateId)}, installed by this root${service.length === 0 ? "" : ` as ${service}`}${where}${runsAs}`
		};
	};
	const rootOf = (instance) => instance.candidate.payload.coreInfrastructureKey ?? "";
	const runsOnOf = (instance) => {
		const placement = edges.find((edge) => edge.candidate.kind === "runs_on" && endpointKey(effectivePayload(state, edge.candidateId) ?? {}, "source") === instance.candidate.payload.serviceInstanceKey);
		return placement === void 0 ? "" : endpointKey(effectivePayload(state, placement.candidateId) ?? {}, "target");
	};
	const definedBy = (clusterKey) => new Set(provisioned.filter((row) => row.candidate.payload.source.key === clusterKey).map((row) => row.candidate.payload.target.key));
	const homeOf = /* @__PURE__ */ new Map();
	for (const instance of installed) {
		const root = rootOf(instance);
		const home = clusters.find((cluster) => cluster.candidate.payload.cloudResourceKey === runsOnOf(instance) && definedBy(cluster.candidate.payload.cloudResourceKey).has(root)) ?? clusters.find((cluster) => definedBy(cluster.candidate.payload.cloudResourceKey).has(root));
		if (home !== void 0) homeOf.set(instance.candidateId, home.candidateId);
	}
	return {
		groups: clusters.map((cluster) => {
			placed.add(cluster.candidateId);
			const clusterKey = cluster.candidate.payload.cloudResourceKey;
			const groupRows = [];
			const definition = [];
			for (const link of provisioned.filter((row) => row.candidate.payload.source.key === clusterKey)) {
				placed.add(link.candidateId);
				definition.push(link);
				const rootKey = link.candidate.payload.target.key;
				const root = cores.find((row) => row.candidate.payload.coreInfrastructureKey === rootKey);
				if (root !== void 0) {
					placed.add(root.candidateId);
					definition.push(root);
				}
				for (const job of deploys.filter((row) => row.candidate.payload.target.key === rootKey)) {
					placed.add(job.candidateId);
					groupRows.push({
						candidate: job,
						job: job.candidate.payload.job,
						text: "the CI job that applies its root"
					});
				}
			}
			for (const within of withins.filter((row) => row.candidate.payload.source.key === clusterKey)) {
				placed.add(within.candidateId);
				const placement = within.candidate.payload;
				if (placement.targetKind === "cloud_account") {
					for (const account of accounts.filter((row) => row.candidate.payload.cloudAccountKey === placement.accountKey)) if (!accountStandsAlone(withins, account)) placed.add(account.candidateId);
					const accountId = placement.accountId;
					const line = citedLineCarrying(within, accountId);
					groupRows.push({
						candidate: within,
						job: null,
						text: `In ${accountName(placement.provider, accountId)}${line === null ? "" : `, per ${line}`}`
					});
				} else groupRows.push({
					candidate: within,
					job: null,
					text: `Within ${clusterName(state, placement.targetKey)}`
				});
			}
			return {
				cluster,
				definition,
				rows: groupRows,
				instances: installed.filter((instance) => homeOf.get(instance.candidateId) === cluster.candidateId).map(instanceRow)
			};
		}),
		roots: [...new Set(installed.filter((instance) => !homeOf.has(instance.candidateId)).map(rootOf))].sort().flatMap((key) => {
			const staged = cores.find((row) => !placed.has(row.candidateId) && row.candidate.payload.coreInfrastructureKey === key) ?? null;
			const committed = state.projection.committed.coreInfrastructure.some((root) => root.coreInfrastructureKey === key);
			if (staged === null && !committed) return [];
			if (staged !== null) placed.add(staged.candidateId);
			return [{
				coreInfrastructureKey: key,
				rootName: coreInfrastructureNameByKey(state, key),
				root: staged,
				instances: installed.filter((instance) => !homeOf.has(instance.candidateId) && rootOf(instance) === key).map(instanceRow)
			}];
		}),
		accounts: accounts.filter((row) => !placed.has(row.candidateId)),
		other: rows.filter((row) => !placed.has(row.candidateId) && row.candidate.kind !== "cloud_account")
	};
}
function clusterSectionHeadings(section) {
	const clusters = section.groups.length > 0 || section.roots.some((root) => root.root !== null);
	const accounts = section.accounts.length > 0;
	const other = section.other.length > 0 || section.roots.some((root) => root.root === null);
	return {
		title: clusters ? "Execution Surfaces and their accounts" : accounts ? "Accounts named in this repository" : other ? "For Execution Surfaces and roots already recorded" : null,
		accounts: clusters && accounts ? "Other accounts named in this repository" : null,
		other: (clusters || accounts) && other ? "For Execution Surfaces and roots already recorded" : null
	};
}
/**
* Whether an account has evidence of its own beyond the placements naming
* it: a line that established it apart from any cluster's declaration. Such
* an account is listed and ticked by itself; one whose only evidence is the
* placements' follows them, since nothing else says it is there.
*/
function accountStandsAlone(withins, account) {
	if (account.candidate.kind !== "cloud_account") return false;
	const accountKey = account.candidate.payload.cloudAccountKey;
	const placementEvidence = new Set(withins.filter((row) => row.candidate.kind === "within" && row.candidate.payload.targetKind === "cloud_account" && row.candidate.payload.accountKey === accountKey).flatMap((row) => row.evidence.map((item) => JSON.stringify(item))));
	return account.evidence.some((item) => !placementEvidence.has(JSON.stringify(item)));
}
/**
* Ticks a cluster-section row, and what is shown under it follows.
*
* A cluster's rows follow the cluster, the way a Pipeline's jobs follow the
* Pipeline: unticking it unticks the code that defines it (and so the CI jobs
* deploying that code) and its account, and ticking it brings them back. Code
* another cluster that is still kept is defined in stays, as does an account
* another kept placement names.
*
* A `within` row stands for its account too, so the account's own candidate
* follows it, unless the account is cited on its own as well (it then has its
* own row and tick), or another `within` still names that account and is
* still written, which one whose cluster is left out is not.
*/
function setClusterRowIncluded(state, candidateId, included) {
	const next = setCandidateIncluded(state, candidateId, included);
	const candidate = candidateById(state, candidateId);
	if (candidate?.candidate.kind === "cloud_resource") return withClusterRowsFollowing(next, candidate.candidate.payload.cloudResourceKey, candidateId, included);
	if (candidate?.candidate.kind === "within") return withAccountFollowing(next, candidateId, included);
	if (candidate?.candidate.kind === "service_instance" && candidate.candidate.payload.coreInfrastructureKey !== void 0) return withInstanceEdgesFollowing(next, candidate.candidate.payload.serviceInstanceKey, candidateId, included);
	return next;
}
/**
* The `deployed_from`, `runs_on` and `runs_as` shown riding on an Instance row
* follow its tick as decisions of their own: a committed Instance keeps its key
* whatever the row says, so leaving out its reoffered update must leave out
* what the rescan proposed with it. Ticking it back restores them, except a
* placement onto a surface already taken, which starts unticked and stays a
* choice.
*/
function withInstanceEdgesFollowing(state, instanceKey, instanceId, included) {
	let next = state;
	for (const edge of unitOf(state, instanceId)?.candidates ?? []) {
		if (edge.candidate.kind !== "deployed_from" && edge.candidate.kind !== "runs_on" && edge.candidate.kind !== "runs_as" || edge.candidate.payload.source.key !== instanceKey) continue;
		if (included && alreadyRunning(state.projection, edge) !== void 0) continue;
		next = setCandidateIncluded(next, edge.candidateId, included);
	}
	return next;
}
function withClusterRowsFollowing(state, clusterKey, clusterId, included) {
	let next = state;
	const candidates = unitOf(state, clusterId)?.candidates ?? [];
	for (const link of candidates) {
		if (link.candidate.kind !== "provisioned_for" || link.candidate.payload.source.key !== clusterKey) continue;
		const rootKey = link.candidate.payload.target.key;
		const keptElsewhere = candidates.some((other) => other.candidate.kind === "provisioned_for" && other.candidate.payload.target.key === rootKey && other.candidate.payload.source.key !== clusterKey && isPlacementRowIncluded(next, other.candidateId));
		if (!included && keptElsewhere) continue;
		for (const root of candidates) if (root.candidate.kind === "core_infrastructure" && root.candidate.payload.coreInfrastructureKey === rootKey) next = setCandidateIncluded(next, root.candidateId, included);
	}
	for (const within of candidates) {
		if (within.candidate.kind !== "within" || within.candidate.payload.source.key !== clusterKey) continue;
		if (included && !isPlacementRowIncluded(next, within.candidateId)) continue;
		next = withAccountFollowing(next, within.candidateId, included);
	}
	return next;
}
function withAccountFollowing(state, withinId, included) {
	const within = candidateById(state, withinId);
	if (within?.candidate.kind !== "within" || within.candidate.payload.targetKind !== "cloud_account") return state;
	const accountKey = within.candidate.payload.accountKey;
	const candidates = unitOf(state, withinId)?.candidates ?? [];
	const others = candidates.filter((row) => row.candidateId !== withinId && row.candidate.kind === "within" && row.candidate.payload.targetKind === "cloud_account" && row.candidate.payload.accountKey === accountKey && isPlacementRowIncluded(state, row.candidateId));
	if (!included && others.length > 0) return state;
	const withins = candidates.filter((row) => row.candidate.kind === "within");
	let next = state;
	for (const account of candidates) if (account.candidate.kind === "cloud_account" && account.candidate.payload.cloudAccountKey === accountKey && !accountStandsAlone(withins, account)) next = setCandidateIncluded(next, account.candidateId, included);
	return next;
}
/** Whether a row names a cluster or Core Infrastructure this commit leaves out, which it cannot outlive. */
function placementNamesWithdrawn(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	if (candidate === void 0) return false;
	const withdrawn = withdrawnEndpointKeys(state);
	const payload = effectivePayload(state, candidateId) ?? {};
	const endpoint = (field) => endpointKey(payload, field);
	switch (candidate.candidate.kind) {
		case "within": return withdrawn.clusters.has(endpoint("source"));
		case "provisioned_for": return withdrawn.clusters.has(endpoint("source")) || withdrawn.coreInfrastructure.has(endpoint("target"));
		case "deploys": return jobEdgeNamesWithdrawn(state, candidateId);
		case "service_instance": return !state.projection.committed.serviceInstanceKeys.includes(stringField(payload, "serviceInstanceKey")) && (withdrawn.environments.has(stringField(payload, "environmentKey")) || withdrawn.coreInfrastructure.has(stringField(payload, "coreInfrastructureKey")));
		case "runs_as":
		case "deployed_from":
		case "runs_on": {
			if (candidate.candidate.kind === "runs_as" && endpointKind(payload, "source") !== "service_instance") return false;
			const instanceKey = endpointKey(payload, "source");
			const instance = unitOf(state, candidateId)?.candidates.find((entry) => entry.candidate.kind === "service_instance" && stringField(effectivePayload(state, entry.candidateId), "serviceInstanceKey") === instanceKey);
			return withdrawn.instances.has(instanceKey) || instance !== void 0 && !isIncluded(state, instance.candidateId) && !state.projection.committed.serviceInstanceKeys.includes(instanceKey) || candidate.candidate.kind === "runs_on" && withdrawn.clusters.has(endpointKey(payload, "target"));
		}
		default: return false;
	}
}
/** Whether a cluster row shows as included: its own tick, and every endpoint it names still written. */
function isPlacementRowIncluded(state, candidateId) {
	return isIncluded(state, candidateId) && !placementNamesWithdrawn(state, candidateId);
}
/** Whether that tick can change: not while a cluster or root it names is left out. */
function canEditPlacementRow(state, candidateId) {
	return !placementNamesWithdrawn(state, candidateId) && canExclude(state, candidateId);
}
function instanceNamesWithdrawn(state, candidateId) {
	if (candidateById(state, candidateId)?.candidate.kind !== "service_instance") return false;
	const payload = effectivePayload(state, candidateId);
	return withdrawnEndpointKeys(state).environments.has(stringField(payload, "environmentKey")) && !state.projection.committed.serviceInstanceKeys.includes(stringField(payload, "serviceInstanceKey"));
}
/**
* Whether the Environment or Service Instance a `deployed_from` says is
* deployed is left out of the add, which withdraws the edge with it: the
* Environment's, or the Instance's while nothing keeps that Instance.
*/
function deploymentSourceLeftOut(state, candidateId) {
	if (candidateById(state, candidateId)?.candidate.kind !== "deployed_from") return false;
	const payload = effectivePayload(state, candidateId);
	const kind = endpointKind(payload, "source");
	const key = endpointKey(payload, "source");
	if (kind === "environment") return withdrawnEndpointKeys(state).environments.has(key);
	if (kind !== "service_instance") return false;
	if (withdrawnEndpointKeys(state).instances.has(key)) return true;
	if (state.projection.committed.serviceInstanceKeys.includes(key)) return false;
	const proposals = state.projection.units.flatMap((unit) => unit.candidates).filter((entry) => entry.candidate.kind === "service_instance" && stringField(effectivePayload(state, entry.candidateId), "serviceInstanceKey") === key);
	return proposals.length > 0 && !proposals.some((entry) => isEnvironmentRowIncluded(state, entry.candidateId));
}
/** Whether a credential's Environment is left out, which withdraws the credential with it. */
function credentialEnvironmentWithdrawn(state, candidateId) {
	if (candidateById(state, candidateId)?.candidate.kind !== "accessed_as") return false;
	return withdrawnEndpointKeys(state).environments.has(stringField(effectivePayload(state, candidateId), "environmentKey"));
}
/**
* Whether a row on an Environment card should show as included. Unticking the
* Environment leaves out its Service Instances, deploys, credentials and the
* `deployed_from` naming each Repo it is deployed from at commit without a
* dismissal of their own, so their ticks follow it the way a job edge's
* follows its Pipeline. Unticking one Repo's `deployed_from` leaves out that
* Repo's `deploys` into the same target the same way.
*/
function isEnvironmentRowIncluded(state, candidateId) {
	if (!isIncluded(state, candidateId)) return false;
	return !instanceNamesWithdrawn(state, candidateId) && !jobEdgeNamesWithdrawn(state, candidateId) && !placementInstanceLeftOut(state, candidateId) && !credentialEnvironmentWithdrawn(state, candidateId) && !declaredResourceWithdrawn(state, candidateId) && !deploymentSourceLeftOut(state, candidateId);
}
/**
* Whether a connection or a `within` names a declared resource left out, which
* the commit withdraws it with: a connection goes with its resource, a
* subnet's `within` with the subnet or its network, and a resource's `within`
* its account with the resource.
*/
function declaredResourceWithdrawn(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	const clusters = () => withdrawnEndpointKeys(state).clusters;
	if (candidate?.candidate.kind === "connects_to") return clusters().has(candidate.candidate.payload.target.key);
	if (candidate?.candidate.kind === "within" && candidate.candidate.payload.targetKind === "cloud_resource") return clusters().has(candidate.candidate.payload.source.key) || clusters().has(candidate.candidate.payload.targetKey);
	if (candidate?.candidate.kind === "within") return clusters().has(candidate.candidate.payload.source.key);
	return false;
}
/**
* `isEnvironmentRowIncluded` as one card shows it. What a surface that needs a
* name holds beside its placements (the surface, its links, its root and the
* jobs applying it) can sit on several cards, and commits only with a name
* the add carries: one given on this card, or on a card already confirmed. A
* name left on a card that is skipped does not tick it here.
*/
function isEnvironmentRowIncludedOn(state, unitKey, candidateId) {
	if (!isEnvironmentRowIncluded(state, candidateId)) return false;
	const candidate = candidateById(state, candidateId);
	if (candidate === void 0 || candidate.candidate.kind === "runs_on" || !isHeldWithName(candidate.candidate, state.projection)) return true;
	const confirmed = new Set(state.data.confirmedUnitKeys);
	return namedInclusion({
		...state.data,
		namedSurfaces: state.data.namedSurfaces.filter((entry) => entry.originUnitKey === unitKey || confirmed.has(entry.originUnitKey))
	}, candidate, state.projection) === true;
}
/** Whether that tick can be changed: not while the Environment it depends on is left out. */
function canEditEnvironmentRow(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	if (candidate !== void 0 && isHeldWithName(candidate.candidate, state.projection)) return false;
	if (instanceNamesWithdrawn(state, candidateId) || jobEdgeNamesWithdrawn(state, candidateId) || placementInstanceLeftOut(state, candidateId) || credentialEnvironmentWithdrawn(state, candidateId) || declaredResourceWithdrawn(state, candidateId) || deploymentSourceLeftOut(state, candidateId)) return false;
	return canExclude(state, candidateId);
}
/**
* Whether a placement's Instance, or the Instance whose identity a `runs_as`
* names, is left out of the add. Each is the Instance's, so the commit
* withdraws it with an Instance the add does not write, and its tick follows
* the Instance's the way a deploy's follows its Environment. An Instance
* already committed keeps it, and so does any proposal of it still ticked,
* from whichever repository: the commit withdraws one only when nothing keeps
* its Instance.
*/
function placementInstanceLeftOut(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	if (candidate?.candidate.kind !== "runs_on" && candidate?.candidate.kind !== "connects_to" && !(candidate?.candidate.kind === "runs_as" && candidate.candidate.payload.source.kind === "service_instance")) return false;
	const instanceKey = endpointKey(effectivePayload(state, candidateId) ?? {}, "source");
	if (state.projection.committed.serviceInstanceKeys.includes(instanceKey)) return false;
	const proposals = state.projection.units.flatMap((unit) => unit.candidates).filter((entry) => entry.candidate.kind === "service_instance" && stringField(effectivePayload(state, entry.candidateId), "serviceInstanceKey") === instanceKey);
	return proposals.length > 0 && !proposals.some((entry) => isEnvironmentRowIncluded(state, entry.candidateId));
}
/** The placements an Environment card offers, each beside the Instance it places. */
function placementRows(state, unitKey) {
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	if (unit === void 0) return [];
	return unit.candidates.flatMap((candidate) => {
		if (candidate.candidate.kind !== "runs_on") return [];
		const payload = effectivePayload(state, candidate.candidateId) ?? {};
		const instanceKey = endpointKey(payload, "source");
		const instance = unit.candidates.find((entry) => entry.candidate.kind === "service_instance" && entry.candidate.payload.serviceInstanceKey === instanceKey);
		const deployedName = instance !== void 0 ? settledServiceInstanceName(state, instance.candidateId) : state.projection.committed.serviceInstances.find((entry) => entry.serviceInstanceKey === instanceKey)?.name ?? instanceKey;
		const target = endpointKey(payload, "target");
		const replaced = (unit.replacedPlacements ?? []).filter((entry) => entry.candidateId === candidate.candidateId);
		const needsName = needsNameOf(state, unitKey, candidate.candidateId, target);
		return [{
			candidate,
			deployedName,
			clusterName: needsName?.named ?? clusterName(state, target),
			surfaceLabel: surfaceLabelOf(state, target),
			replaces: replaced.map((entry) => ({
				clusterName: entry.clusterName,
				surfaceLabel: entry.surfaceLabel,
				chosenByOperator: entry.chosenByOperator === true
			})),
			needsName
		}];
	});
}
/**
* The card's rows, keyed by Instance: each Instance candidate in its order,
* then each committed Instance with a placement or an identity here, in the
* order its proposal arrived.
*/
function instanceRows(state, unitKey) {
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	if (unit === void 0) return [];
	const placements = placementRows(state, unitKey);
	const waiting = unit.waitingPlacements ?? [];
	const parked = unit.parkedPlacements ?? [];
	const placementKey = (row) => endpointKey(effectivePayload(state, row.candidate.candidateId) ?? {}, "source");
	const identities = unit.candidates.filter((candidate) => candidate.candidate.kind === "runs_as" && candidate.candidate.payload.source.kind === "service_instance");
	const identityKey = (candidate) => endpointKey(effectivePayload(state, candidate.candidateId) ?? {}, "source");
	const deployments = unit.candidates.filter((candidate) => candidate.candidate.kind === "deployed_from" && endpointKind(effectivePayload(state, candidate.candidateId), "source") === "service_instance");
	const rowFor = (serviceInstanceKey, deployedName, instance) => ({
		serviceInstanceKey,
		deployedName,
		instance,
		repositories: instance === null ? deployments.filter((candidate) => identityKey(candidate) === serviceInstanceKey) : [],
		placements: placements.filter((row) => placementKey(row) === serviceInstanceKey),
		runsAs: identities.filter((candidate) => identityKey(candidate) === serviceInstanceKey),
		waiting: waiting.find((entry) => entry.serviceInstanceKey === serviceInstanceKey) ?? null,
		parked: parked.find((entry) => entry.serviceInstanceKey === serviceInstanceKey) ?? null
	});
	const rows = serviceInstanceFacts(state, unitKey).map((fact) => rowFor(stringField(effectivePayload(state, fact.instance.candidate.candidateId), "serviceInstanceKey"), fact.instance.value, fact));
	const seen = new Set(rows.map((row) => row.serviceInstanceKey));
	const committedName = (key, fallback) => state.projection.committed.serviceInstances.find((entry) => entry.serviceInstanceKey === key)?.name ?? fallback;
	const others = [
		...placements.map((row) => ({
			key: placementKey(row),
			name: row.deployedName
		})),
		...waiting.map((entry) => ({
			key: entry.serviceInstanceKey,
			name: entry.deployedName
		})),
		...parked.map((entry) => ({
			key: entry.serviceInstanceKey,
			name: entry.deployedName
		})),
		...identities.map((candidate) => ({
			key: identityKey(candidate),
			name: identityKey(candidate)
		})),
		...deployments.map((candidate) => ({
			key: identityKey(candidate),
			name: identityKey(candidate)
		}))
	];
	for (const other of others) {
		if (seen.has(other.key)) continue;
		seen.add(other.key);
		rows.push(rowFor(other.key, committedName(other.key, other.name), null));
	}
	return rows;
}
/** Where a practitioner said an Instance runs on this card, if they did. */
function chosenSurface(state, serviceInstanceKey) {
	const entry = state.data.chosenSurfaces.find((chosen) => chosen.serviceInstanceKey === serviceInstanceKey);
	if (entry === void 0) return void 0;
	if (entry.named === true && entry.cloudResourceKey !== null && sharedSurfaceNamedOn(state, entry.originUnitKey, entry.cloudResourceKey) === void 0) return void 0;
	return { cloudResourceKey: entry.cloudResourceKey };
}
/**
* Say where an Instance runs: a committed Execution Surface, or null for
* none declared. Choosing a surface discovery proposed is ticking that
* proposal and unticking any other, so it records no choice; anything else
* leaves discovery's placements of the Instance out while it stands. One
* step of Undo.
*/
function chooseSurface(state, unitKey, serviceInstanceKey, cloudResourceKey) {
	const others = state.data.chosenSurfaces.filter((entry) => entry.serviceInstanceKey !== serviceInstanceKey);
	const discovered = discoveredPlacements(state, serviceInstanceKey);
	const proposed = discovered.find((candidate) => candidate.candidate.kind === "runs_on" && candidate.candidate.payload.target.key === cloudResourceKey);
	if (proposed !== void 0) {
		const rivals = discovered.filter((candidate) => candidate.candidateId !== proposed.candidateId);
		const touched = new Set(discovered.map((candidate) => candidate.candidateId));
		const owner = (candidate) => unitOf(state, candidate.candidateId)?.unitKey ?? unitKey;
		return withChange(state, {
			...state.data,
			chosenSurfaces: others,
			dismissals: [...state.data.dismissals.filter((entry) => !touched.has(entry.candidateId)), ...rivals.map((candidate) => ({
				originUnitKey: owner(candidate),
				candidateId: candidate.candidateId
			}))],
			inclusions: [...state.data.inclusions.filter((entry) => !touched.has(entry.candidateId)), {
				originUnitKey: owner(proposed),
				candidateId: proposed.candidateId
			}]
		});
	}
	const named = cloudResourceKey !== null && sharedSurfaceNamedOn(state, unitKey, cloudResourceKey) !== void 0;
	return withChange(state, {
		...state.data,
		chosenSurfaces: [...others, {
			originUnitKey: unitKey,
			serviceInstanceKey,
			cloudResourceKey,
			...named ? { named: true } : {}
		}]
	});
}
/**
* A surface named on this card in this review, of a kind that hosts many, with
* values that build a name: what another row on the card can choose, by the
* name those values build. Undefined for any other key.
*/
function sharedSurfaceNamedOn(state, unitKey, cloudResourceKey) {
	const surface = surfaceNeedingName(state.projection, cloudResourceKey);
	if (surface === void 0 || executionSurfaceHosts(surface.sourceKind, surface.resourceType) !== "many") return void 0;
	const values = namedSurfaceValues(state, unitKey, cloudResourceKey);
	const resolved = values === null ? null : resolveSurfaceNames(surface, values);
	return resolved?.ok === true ? {
		surface,
		name: resolved.name
	} : void 0;
}
/**
* The choices of where an Instance runs this commit carries: in a unit it
* names, for an Instance it leaves standing (committed already, or written by
* it), and naming a surface. "Runs on no declared surface" travels as the
* dismissals of discovery's placements, not as an entry.
*/
function committingChosenSurfaces(state) {
	const committing = committingUnitKeys(state);
	const writtenInstances = new Set(committingCandidates(state).filter((candidate) => candidate.candidate.kind === "service_instance").map((candidate) => stringField(effectivePayload(state, candidate.candidateId), "serviceInstanceKey")));
	return state.data.chosenSurfaces.flatMap((entry) => {
		if (!committing.has(entry.originUnitKey) || isUnitIgnored(state, entry.originUnitKey) || entry.cloudResourceKey === null) return [];
		if (entry.named === true && sharedSurfaceNamedOn(state, entry.originUnitKey, entry.cloudResourceKey) === void 0) return [];
		if (!state.projection.committed.serviceInstanceKeys.includes(entry.serviceInstanceKey) && !writtenInstances.has(entry.serviceInstanceKey)) return [];
		return [{
			...entry,
			cloudResourceKey: entry.cloudResourceKey
		}];
	});
}
/**
* Whether the choice of where an Instance runs is written by the add: it
* stands, and the add keeps its Instance. What ticks the line that shows it.
*/
function chosenSurfaceCommits(state, serviceInstanceKey) {
	return chosenSurface(state, serviceInstanceKey) !== void 0 && instanceKept(state.data, state.projection, serviceInstanceKey);
}
/** Take back a choice of where an Instance runs, from its row. */
function clearChosenSurface(state, serviceInstanceKey) {
	if (chosenSurface(state, serviceInstanceKey) === void 0) return state;
	return withChange(state, {
		...state.data,
		chosenSurfaces: state.data.chosenSurfaces.filter((entry) => entry.serviceInstanceKey !== serviceInstanceKey)
	});
}
/**
* Every committed Execution Surface that can take this Instance, for its row:
* discovery's proposal first, then grouped by kind, the surfaces running the
* most Instances first and then by name. A surface that hosts one Instance and
* is taken for another is left out (`takenFor`). Staged surfaces are not
* offered; they are added in their own repository's review first.
*/
function surfaceChoices(state, unitKey, serviceInstanceKey) {
	const proposed = new Set(discoveredPlacements(state, serviceInstanceKey).flatMap((candidate) => candidate.candidate.kind === "runs_on" ? [candidate.candidate.payload.target.key] : []));
	const named = state.data.namedSurfaces.flatMap((entry) => {
		if (entry.originUnitKey !== unitKey || proposed.has(entry.cloudResourceKey)) return [];
		const shared = sharedSurfaceNamedOn(state, unitKey, entry.cloudResourceKey);
		if (shared === void 0) return [];
		return [{
			cloudResourceKey: entry.cloudResourceKey,
			name: shared.name,
			surfaceLabel: executionSurfaceLabel(shared.surface.sourceKind, shared.surface.resourceType) ?? void 0,
			repoName: state.projection.committed.repos.find((repo) => repo.repoKey === shared.surface.repoKey)?.name,
			proposed: false,
			namedInReview: true,
			instanceCount: void 0
		}];
	}).sort((left, right) => left.name.localeCompare(right.name));
	const committed = state.projection.committed.cloudResources.filter((surface) => surface.executionSurface !== false && !takenFor(state, surface, serviceInstanceKey)).map((surface) => ({
		cloudResourceKey: surface.cloudResourceKey,
		name: surface.name,
		surfaceLabel: surface.surfaceLabel,
		repoName: surface.repoName,
		proposed: proposed.has(surface.cloudResourceKey),
		instanceCount: surface.instanceCount
	})).sort((left, right) => Number(right.proposed) - Number(left.proposed) || (left.surfaceLabel ?? "").localeCompare(right.surfaceLabel ?? "") || (right.instanceCount ?? 0) - (left.instanceCount ?? 0) || left.name.localeCompare(right.name));
	const firstUnproposed = committed.findIndex((choice) => !choice.proposed);
	const at = firstUnproposed === -1 ? committed.length : firstUnproposed;
	return [
		...committed.slice(0, at),
		...named,
		...committed.slice(at)
	];
}
/**
* The committed Instance a placement onto a surface that hosts one would join,
* by name: the first other one already running there, or undefined where the
* surface hosts many, runs nothing else, or is not committed.
*/
function alreadyRunning(projection, candidate) {
	if (candidate.candidate.kind !== "runs_on") return void 0;
	const { source, target } = candidate.candidate.payload;
	const surface = projection.committed.cloudResources.find((entry) => entry.cloudResourceKey === target.key);
	if (surface?.hostsOne !== true) return void 0;
	const other = (surface.instanceKeys ?? []).find((key) => key !== source.key);
	if (other === void 0) return void 0;
	return projection.committed.serviceInstances.find((entry) => entry.serviceInstanceKey === other)?.name ?? other;
}
/** What a placement onto a surface already running another Instance says beside it, or null. */
function alreadyRunsLine(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	const name = candidate === void 0 ? void 0 : alreadyRunning(state.projection, candidate);
	return name === void 0 ? null : `Already runs ${name}`;
}
/**
* Whether a surface that hosts one Instance is taken for this one: another
* committed Instance runs on it, and this one neither runs on it nor chose it,
* or this review places another Instance the add keeps there, by a choice or by
* a placement still ticked (which choosing discovery's own proposal is). Read as free where the daemon sends no
* `instanceKeys`, since leaving a surface out without knowing would hide a
* correct answer.
*/
function takenFor(state, surface, serviceInstanceKey) {
	if (surface.hostsOne !== true) return false;
	const running = surface.instanceKeys ?? [];
	if (running.includes(serviceInstanceKey) || chosenSurface(state, serviceInstanceKey)?.cloudResourceKey === surface.cloudResourceKey) return false;
	return running.length > 0 || state.data.chosenSurfaces.some((entry) => entry.serviceInstanceKey !== serviceInstanceKey && entry.cloudResourceKey === surface.cloudResourceKey && instanceKept(state.data, state.projection, entry.serviceInstanceKey)) || state.projection.units.some((unit) => unit.candidates.some((candidate) => candidate.candidate.kind === "runs_on" && candidate.candidate.payload.target.key === surface.cloudResourceKey && candidate.candidate.payload.source.key !== serviceInstanceKey && isEnvironmentRowIncluded(state, candidate.candidateId)));
}
/** Discovery's reviewable placements of an Instance, from any unit. */
function discoveredPlacements(state, serviceInstanceKey) {
	return state.projection.units.flatMap((unit) => unit.candidates).filter((candidate) => candidate.candidate.kind === "runs_on" && candidate.candidate.payload.source.key === serviceInstanceKey);
}
/**
* Whether a job edge's tick should show as included.
*
* Dismissing a Pipeline or a build's target Service withdraws the edge at
* commit without a per-edge dismissal. The tick has to follow every endpoint
* the cascade uses, and must not treat a restaged committed Pipeline as gone,
* or Confirm shows included for something that will not be written (or
* excluded for something that will). The containing row's candidate id is
* unused: the payload is the cascade's input, including when the row itself is
* already committed and has no tick.
*/
function isJobEdgeIncluded(state, _pipelineCandidateId, edgeCandidateId) {
	if (!isIncluded(state, edgeCandidateId) || isRetypedAway(state, edgeCandidateId)) return false;
	return !jobEdgeNamesWithdrawn(state, edgeCandidateId);
}
/**
* Whether a job-edge tick can be changed. An edge the current ticks would drop
* cannot: the click would record an inclusion commit still drops.
*/
function canEditJobEdge(state, _pipelineCandidateId, edgeCandidateId) {
	if (jobEdgeNamesWithdrawn(state, edgeCandidateId) || isRetypedAway(state, edgeCandidateId)) return false;
	return canExclude(state, edgeCandidateId);
}
function offeredParkedRows(projection) {
	const cached = offeredIndexes.get(projection);
	if (cached !== void 0) return cached;
	const rows = /* @__PURE__ */ new Map();
	for (const unit of projection.units) {
		for (const trigger of unit.parkedTriggers ?? []) {
			if (trigger.inReview === null || trigger.inReview === void 0) continue;
			rows.set(trigger.candidateId, {
				candidateId: trigger.candidateId,
				unitKey: unit.unitKey,
				ownPipelineKey: trigger.knownPipelineKey,
				inReview: trigger.inReview,
				reference: trigger.reference
			});
		}
		for (const pipeline of unit.pipelines ?? []) for (const job of pipeline.jobs) for (const build of job.builds) {
			if (build.inReview === null || build.inReview === void 0) continue;
			rows.set(build.candidateId, {
				candidateId: build.candidateId,
				unitKey: unit.unitKey,
				ownPipelineKey: pipeline.pipelineKey,
				inReview: build.inReview
			});
		}
	}
	offeredIndexes.set(projection, rows);
	return rows;
}
/**
* The unit and candidate an offered row's `inReview` names. The daemon names
* only a candidate this same projection carries, so one that is missing is a
* broken response, reported rather than drawn as some placeholder target.
*/
function offeredRowTarget(projection, row) {
	const unit = projection.units.find((entry) => entry.unitKey === row.inReview.unitKey);
	const candidate = unit?.candidates.find((entry) => entry.candidateId === row.inReview.candidateId);
	if (unit === void 0 || candidate === void 0) throw new TypeError(`Parked row ${row.candidateId} is offered against ${row.inReview.candidateId} in ${row.inReview.unitKey}, which this review does not stage.`);
	return {
		unit,
		candidate
	};
}
function parkedRowStatus(state, candidateId) {
	const row = offeredParkedRows(state.projection).get(candidateId);
	if (row === void 0) return void 0;
	const target = offeredRowTarget(state.projection, row).candidate;
	if (isUnitIgnored(state, row.inReview.unitKey) || !isIncluded(state, target.candidateId) || isRetypedAway(state, target.candidateId)) return "target-left-out";
	if (!ownPipelineKept(state, row.ownPipelineKey) || isUnitIgnored(state, row.unitKey) || answeredNoPipelines(state.data, row.unitKey)) return "pipeline-left-out";
	if (!committingUnitKeys(state).has(row.inReview.unitKey)) return "target-unconfirmed";
	return isDismissed(state, candidateId) ? "unticked" : "included";
}
/**
* Whether a parked row's own Pipeline exists once the add is written: the
* planner's own test, a committed Pipeline or an included candidate for it.
* Unticking the restaging of a committed one withdraws nothing.
*/
function ownPipelineKept(state, pipelineKey) {
	if (state.projection.committed.pipelineKeys.includes(pipelineKey)) return true;
	return state.projection.units.some((unit) => unit.candidates.some((candidate) => candidate.candidate.kind === "pipeline" && isIncluded(state, candidate.candidateId) && stringField(effectivePayload(state, candidate.candidateId), "pipelineKey") === pipelineKey));
}
/** The repository an offered parked row's target is in, and the target's own name, as its line names them. */
function parkedRowTarget(state, candidateId) {
	const row = offeredParkedRows(state.projection).get(candidateId);
	if (row === void 0) return void 0;
	const { unit, candidate: target } = offeredRowTarget(state.projection, row);
	return {
		name: stringField(effectivePayload(state, target.candidateId) ?? {}, "name"),
		repository: unit.repo?.name ?? unit.label
	};
}
function inboundParkedRows(state, targetUnitKey, targetCandidateId) {
	const offered = offeredParkedRows(state.projection);
	const grouped = /* @__PURE__ */ new Map();
	for (const unit of state.projection.units) {
		if (unit.unitKey === targetUnitKey) continue;
		const rows = [...(unit.parkedTriggers ?? []).map((entry) => ({
			candidateId: entry.candidateId,
			inReview: entry.inReview,
			direction: entry.direction,
			job: entry.job
		})), ...(unit.pipelines ?? []).flatMap((pipeline) => pipeline.jobs.flatMap((job) => job.builds.map((build) => ({
			candidateId: build.candidateId,
			inReview: build.inReview,
			direction: "builds",
			job: job.job
		}))))];
		for (const row of rows) {
			if (row.inReview?.unitKey !== targetUnitKey || row.inReview.candidateId !== targetCandidateId) continue;
			const ownPipelineKey = offered.get(row.candidateId)?.ownPipelineKey ?? "";
			if (isDismissed(state, row.candidateId) || !ownPipelineKept(state, ownPipelineKey) || isUnitIgnored(state, unit.unitKey) || answeredNoPipelines(state.data, unit.unitKey)) continue;
			const key = `${unit.unitKey}\0${row.direction}`;
			const group = grouped.get(key) ?? {
				unitKey: unit.unitKey,
				repository: unit.repo?.name ?? unit.label,
				direction: row.direction,
				jobs: []
			};
			group.jobs.push(row.job);
			grouped.set(key, group);
		}
	}
	return [...grouped.values()];
}
/** Tick or untick an offered parked row: an untick is an ordinary dismissal naming it. */
function setParkedRowIncluded(state, candidateId, included) {
	const row = offeredParkedRows(state.projection).get(candidateId);
	if (row === void 0 || isDismissed(state, candidateId) === !included) return state;
	const dismissals = state.data.dismissals.filter((entry) => entry.candidateId !== candidateId);
	return withChange(state, {
		...state.data,
		dismissals: included ? dismissals : [...dismissals, {
			originUnitKey: row.unitKey,
			candidateId
		}]
	});
}
function includedIn(data, candidate, projection) {
	const named = namedInclusion(data, candidate, projection);
	if (named !== null) return named;
	if (isPipelineFact(candidate.candidate)) {
		const unitKey = indexOf(projection).unitByCandidate.get(candidate.candidateId)?.unitKey;
		if (unitKey !== void 0 && answeredNoPipelines(data, unitKey)) return false;
	}
	if (data.dismissals.some((entry) => entry.candidateId === candidate.candidateId)) return false;
	if (candidate.candidate.kind === "runs_on") {
		const instanceKey = candidate.candidate.payload.source.key;
		if (data.chosenSurfaces.some((entry) => entry.serviceInstanceKey === instanceKey)) return false;
	}
	if (data.inclusions.some((entry) => entry.candidateId === candidate.candidateId)) return true;
	if (replacesPractitionerSurface(projection, candidate.candidateId)) return false;
	if (candidate.candidate.kind === "cloud_resource" && isDeclaredResource(candidate.candidate)) return declaredResourceTickedByDefault();
	if (!isDismissible(candidate.candidate.kind)) return true;
	if (replacesOperatorChoice(projection, candidate.candidateId)) return false;
	if (alreadyRunning(projection, candidate) !== void 0) return false;
	return !restsOnNotes(candidate);
}
/**
* Whether a practitioner answered that this repository holds no Pipelines,
* which leaves out its Pipelines, their job edges and its offered parked rows
* while the answer stands. Read only from an answer given, never from the
* default, the way `isUnitIgnored` reads one.
*/
function answeredNoPipelines(data, unitKey) {
	return data.repoDecisions.find((decision) => decision.unitKey === unitKey)?.categories?.hasPipelines === false;
}
/** A Cloud Resource offered in environment review that is not an Execution Surface. */
function isDeclaredResource(candidate) {
	return candidate.kind === "cloud_resource" && candidate.reviewScope === "environment" && !isExecutionSurfaceType(candidate.payload.sourceKind, candidate.payload.resourceType);
}
/**
* Every declared resource starts ticked: what the repository declares is what
* the estate holds, and a practitioner unticks what does not belong, with the
* per-kind "Untick all" where a whole kind does not.
*/
function declaredResourceTickedByDefault() {
	return true;
}
function declaredResourceSection(state, unitKey) {
	const candidates = state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates ?? [];
	const connections = candidates.filter((candidate) => candidate.candidate.kind === "connects_to");
	const networkWithins = candidates.filter((candidate) => candidate.candidate.kind === "within" && candidate.candidate.payload.targetKind === "cloud_resource");
	const accountWithins = candidates.filter((candidate) => candidate.candidate.kind === "within" && candidate.candidate.payload.targetKind === "cloud_account");
	const resources = candidates.filter((candidate) => isDeclaredResource(candidate.candidate));
	const rowOf = (resource) => {
		const payload = resource.candidate.kind === "cloud_resource" ? resource.candidate.payload : void 0;
		const key = payload?.cloudResourceKey ?? "";
		const within = networkWithins.find((candidate) => candidate.candidate.kind === "within" && candidate.candidate.payload.source.key === key) ?? null;
		const account = accountWithins.find((candidate) => candidate.candidate.kind === "within" && candidate.candidate.payload.source.key === key) ?? null;
		const role = payload === void 0 ? null : declaredResourceNetworkRole(payload.sourceKind, payload.resourceType, payload.internetFacing);
		return {
			resource,
			label: payload === void 0 ? "" : declaredResourceLabel(payload.sourceKind, payload.resourceType),
			facing: role === "entry" ? "internet-facing" : payload?.internetFacing === false ? "internal" : null,
			within,
			withinName: within?.candidate.kind === "within" && within.candidate.payload.targetKind === "cloud_resource" ? clusterName(state, within.candidate.payload.targetKey) : null,
			account,
			accountName: account?.candidate.kind === "within" && account.candidate.payload.targetKind === "cloud_account" ? accountName(account.candidate.payload.provider, account.candidate.payload.accountId) : null,
			connections: connections.filter((candidate) => candidate.candidate.kind === "connects_to" && candidate.candidate.payload.target.key === key)
		};
	};
	const rows = resources.map(rowOf);
	const used = rows.filter((row) => row.connections.length > 0);
	const rest = rows.filter((row) => row.connections.length === 0);
	const kindOf = (row) => row.resource.candidate.kind === "cloud_resource" ? declaredResourceKind(row.resource.candidate.payload.sourceKind, row.resource.candidate.payload.resourceType) : "other";
	const staged = new Set(resources.flatMap((resource) => resource.candidate.kind === "cloud_resource" ? [resource.candidate.payload.cloudResourceKey] : []));
	return {
		used,
		groups: DECLARED_KIND_TITLES.map(([kind, title]) => ({
			kind,
			title,
			rows: rest.filter((row) => kindOf(row) === kind)
		})).filter((group) => group.rows.length > 0),
		toAdded: connections.filter((candidate) => candidate.candidate.kind === "connects_to" && !staged.has(candidate.candidate.payload.target.key))
	};
}
/**
* What a discovered surface would replace, said beside it: the name and
* alternate names a practitioner gave the same declaration, which ticking it
* updates. Null where it replaces nothing.
*/
function replacedSurfaceLine(state, candidateId) {
	const replaced = state.projection.units.flatMap((unit) => unit.replacedSurfaces ?? []).filter((entry) => entry.candidateId === candidateId);
	if (replaced.length === 0) return null;
	return `Replaces yours: ${replaced.map((entry) => [entry.name, entry.aliases.length === 0 ? "" : ` · answers to ${entry.aliases.join(", ")}`].join("")).join("; ")}`;
}
/**
* A surface that needs a name, as an Environment card offers it: staged for
* environment review, which only such a surface is.
*/
function surfaceNeedingName(projection, cloudResourceKey) {
	for (const unit of projection.units) for (const candidate of unit.candidates) if (candidate.candidate.kind === "cloud_resource" && candidate.candidate.reviewScope === "environment" && !isDeclaredResource(candidate.candidate) && candidate.candidate.payload.cloudResourceKey === cloudResourceKey) return candidate.candidate.payload;
}
/**
* Whether a candidate is held with a surface that needs a name: the surface,
* what defines it, and the placements on it. Such a candidate is never
* dismissed: it is named, set aside, or left undecided.
*/
function isHeldWithName(candidate, projection) {
	if (candidate.reviewScope !== "environment") return false;
	switch (candidate.kind) {
		case "cloud_resource": return !isDeclaredResource(candidate);
		case "within": return surfaceNeedingName(projection, candidate.payload.source.key) !== void 0;
		case "core_infrastructure":
		case "provisioned_for": return true;
		case "deploys": return candidate.payload.target.kind === "core_infrastructure";
		case "runs_on": return surfaceNeedingName(projection, candidate.payload.target.key) !== void 0;
		default: return false;
	}
}
function unitHolding(projection, candidateId) {
	return projection.units.find((unit) => unit.candidates.some((candidate) => candidate.candidateId === candidateId))?.unitKey;
}
/**
* Whether a held candidate commits: once its surface is named, on its card
* for a placement and on any card for the rest, and for a placement only
* where it is not set aside. Null for every other candidate. Unticked here is
* undecided, never a dismissal.
*/
function namedInclusion(data, candidate, projection) {
	const payload = candidate.candidate;
	if (!isHeldWithName(payload, projection)) return null;
	const named = (key, unitKey) => data.namedSurfaces.some((entry) => entry.cloudResourceKey === key && entry.originUnitKey === unitKey);
	const placed = (placement, unitKey) => placement.candidate.kind === "runs_on" && named(placement.candidate.payload.target.key, unitKey) && !data.setAsidePlacements.some((entry) => entry.candidateId === placement.candidateId) && !heldPlacementDismissed(data, placement) && instanceKept(data, projection, placement.candidate.payload.source.key);
	const chosenThere = (key) => data.chosenSurfaces.some((entry) => entry.named === true && entry.cloudResourceKey === key && named(key, entry.originUnitKey) && instanceKept(data, projection, entry.serviceInstanceKey));
	const carried = (key) => chosenThere(key) || projection.units.some((unit) => unit.candidates.some((other) => other.candidate.kind === "runs_on" && other.candidate.payload.target.key === key && placed(other, unit.unitKey)));
	const rootNamed = (rootKey) => projection.units.some((unit) => unit.candidates.some((other) => other.candidate.kind === "provisioned_for" && other.candidate.reviewScope === "environment" && other.candidate.payload.target.key === rootKey && carried(other.candidate.payload.source.key)));
	switch (payload.kind) {
		case "cloud_resource": return carried(payload.payload.cloudResourceKey);
		case "within":
		case "provisioned_for": return carried(payload.payload.source.key);
		case "core_infrastructure": return rootNamed(payload.payload.coreInfrastructureKey);
		case "deploys": return rootNamed(payload.payload.target.key);
		case "runs_on": {
			const unitKey = unitHolding(projection, candidate.candidateId);
			return unitKey !== void 0 && placed(candidate, unitKey);
		}
		default: return null;
	}
}
/**
* Whether the commit writes this Instance, or has it already: committed, or
* proposed still ticked in an Environment that is itself kept. Read from the
* ticks alone, as the commit withdraws a placement with an Instance it does
* not write.
*/
function instanceKept(data, projection, instanceKey) {
	if (projection.committed.serviceInstanceKeys.includes(instanceKey)) return true;
	const candidates = projection.units.flatMap((unit) => unit.candidates);
	const proposals = candidates.filter((entry) => entry.candidate.kind === "service_instance" && entry.candidate.payload.serviceInstanceKey === instanceKey);
	if (proposals.length === 0) return true;
	const environmentKept = (environmentKey) => projection.committed.environments.some((environment) => environment.environmentKey === environmentKey) || candidates.some((entry) => entry.candidate.kind === "environment" && entry.candidate.payload.environmentKey === environmentKey && includedIn(data, entry, projection));
	return proposals.some((entry) => entry.candidate.kind === "service_instance" && includedIn(data, entry, projection) && (entry.candidate.payload.environmentKey === void 0 || environmentKept(entry.candidate.payload.environmentKey)));
}
/**
* Whether a placement on a surface that needs a name was answered as not
* where its Instance runs: another of discovery's proposals chosen, which
* dismisses its rivals, any other committed surface chosen, or no declared
* surface at all. Left alone, it stays undecided.
*/
function heldPlacementDismissed(data, candidate) {
	if (candidate.candidate.kind !== "runs_on") return false;
	if (data.setAsidePlacements.some((entry) => entry.candidateId === candidate.candidateId)) return false;
	const instanceKey = candidate.candidate.payload.source.key;
	const target = candidate.candidate.payload.target.key;
	return data.dismissals.some((entry) => entry.candidateId === candidate.candidateId) || data.chosenSurfaces.some((entry) => entry.serviceInstanceKey === instanceKey && entry.cloudResourceKey !== target);
}
function needsNameOf(state, unitKey, candidateId, cloudResourceKey) {
	const surface = surfaceNeedingName(state.projection, cloudResourceKey);
	if (surface === void 0) return null;
	const names = templatedSurfaceNames(surface);
	const [shown] = names;
	if (shown === void 0) return null;
	const missing = names.find((name) => name.parts.some((part) => part.kind === "asked" && part.inferred === null));
	const values = namedSurfaceValues(state, unitKey, cloudResourceKey);
	const resolved = values === null ? null : resolveSurfaceNames(surface, values);
	return {
		cloudResourceKey,
		surface,
		found: surfaceNamePreview(missing ?? shown, /* @__PURE__ */ new Map()).map((part) => part.text).join(""),
		inferred: missing === void 0 ? inferredSurfaceName(shown) : null,
		named: values === null || resolved?.ok !== true ? null : surfaceNamePreview(shown, values).map((part) => part.text).join(""),
		setAside: state.data.setAsidePlacements.some((entry) => entry.candidateId === candidateId)
	};
}
/**
* The values the name dialog opens with on one card: those given there, or,
* for a surface declared with its configuration, the ones another card gave
* it. Such a surface is one resource whichever Environment runs on it, so it
* has one name, and the daemon refuses two different ones in one add.
*/
function offeredSurfaceValues(state, unitKey, cloudResourceKey) {
	const own = namedSurfaceValues(state, unitKey, cloudResourceKey);
	if (own !== null) return own;
	if (surfaceNeedingName(state.projection, cloudResourceKey)?.appliedWith == null) return null;
	const elsewhere = state.data.namedSurfaces.find((named) => named.cloudResourceKey === cloudResourceKey);
	return elsewhere === void 0 ? null : new Map(elsewhere.values.map((value) => [value.expression, value.value]));
}
/** The values given a surface on one card, or null where none were. */
function namedSurfaceValues(state, unitKey, cloudResourceKey) {
	const entry = state.data.namedSurfaces.find((named) => named.originUnitKey === unitKey && named.cloudResourceKey === cloudResourceKey);
	return entry === void 0 ? null : new Map(entry.values.map((value) => [value.expression, value.value]));
}
/**
* OK in the name dialog: the values for a surface on one card, which every
* row on that card placed on it shares. Naming it takes back setting any of
* those placements aside. Refused, leaving the draft as it was, unless the
* values build a name the surface can carry; the dialog offers OK only then.
*/
function nameSurface(state, unitKey, cloudResourceKey, values) {
	const surface = surfaceNeedingName(state.projection, cloudResourceKey);
	if (surface === void 0 || !resolveSurfaceNames(surface, values).ok) return state;
	const placements = new Set(placementRows(state, unitKey).filter((row) => row.needsName?.cloudResourceKey === cloudResourceKey).map((row) => row.candidate.candidateId));
	return withChange(state, {
		...state.data,
		namedSurfaces: [...state.data.namedSurfaces.filter((entry) => !(entry.originUnitKey === unitKey && entry.cloudResourceKey === cloudResourceKey)), {
			originUnitKey: unitKey,
			cloudResourceKey,
			values: [...values.entries()].map(([expression, value]) => ({
				expression,
				value
			}))
		}],
		setAsidePlacements: state.data.setAsidePlacements.filter((entry) => !placements.has(entry.candidateId))
	});
}
/**
* OK in the name dialog, opened from one placement's row: name the surface
* for the card and say that this placement's Instance runs on it, leaving out
* discovery's other proposals for it and taking back a choice of another
* surface, or of none, made for that Instance. The other Instances on the card
* the name places leave their other proposals out too, unless one was already
* answered, which stands. One step of Undo.
*/
function nameSurfaceFrom(state, unitKey, placementCandidateId, cloudResourceKey, values) {
	return composeChanges(state, (current) => nameSurface(current, unitKey, cloudResourceKey, values), (current) => {
		const placement = candidateById(current, placementCandidateId);
		if (placement?.candidate.kind !== "runs_on") return current;
		let next = chooseSurface(current, unitKey, placement.candidate.payload.source.key, cloudResourceKey);
		for (const row of placementRows(next, unitKey)) {
			if (row.candidate.candidateId === placementCandidateId || row.needsName?.cloudResourceKey !== cloudResourceKey) continue;
			const instanceKey = endpointKey(row.candidate.candidate.payload, "source");
			if (heldPlacementDismissed(next.data, row.candidate) || chosenSurface(next, instanceKey) !== void 0) continue;
			next = chooseSurface(next, unitKey, instanceKey, cloudResourceKey);
		}
		return next;
	});
}
/** Ignore placement in the name dialog: set this placement aside until the template changes. */
function setPlacementAside(state, unitKey, candidateId) {
	if (state.data.setAsidePlacements.some((entry) => entry.candidateId === candidateId)) return state;
	return withChange(state, {
		...state.data,
		dismissals: state.data.dismissals.filter((entry) => entry.candidateId !== candidateId),
		setAsidePlacements: [...state.data.setAsidePlacements, {
			originUnitKey: unitKey,
			candidateId
		}]
	});
}
/** Same as: this candidate is the committed node `key`, kept as another name it answers to. */
function setSameAs(state, unitKey, candidateId, kind, key) {
	return withChange(state, {
		...state.data,
		sameAs: [...state.data.sameAs.filter((entry) => entry.candidateId !== candidateId), {
			originUnitKey: unitKey,
			candidateId,
			kind,
			key
		}]
	});
}
function clearSameAs(state, candidateId) {
	if (!state.data.sameAs.some((entry) => entry.candidateId === candidateId)) return state;
	return withChange(state, {
		...state.data,
		sameAs: state.data.sameAs.filter((entry) => entry.candidateId !== candidateId)
	});
}
function sameAsOf(state, candidateId) {
	return state.data.sameAs.find((entry) => entry.candidateId === candidateId);
}
function removeAlternateName(state, unitKey, kind, key, alias) {
	if (isAliasRemoved(state, kind, key, alias)) return state;
	return withChange(state, {
		...state.data,
		removedAliases: [...state.data.removedAliases, {
			originUnitKey: unitKey,
			kind,
			key,
			alias
		}]
	});
}
function restoreAlternateName(state, kind, key, alias) {
	if (!isAliasRemoved(state, kind, key, alias)) return state;
	return withChange(state, {
		...state.data,
		removedAliases: state.data.removedAliases.filter((entry) => !(entry.kind === kind && entry.key === key && entry.alias === alias))
	});
}
function isAliasRemoved(state, kind, key, alias) {
	return state.data.removedAliases.some((entry) => entry.kind === kind && entry.key === key && entry.alias === alias);
}
function addSuppliedJob(state, job) {
	return withChange(state, {
		...state.data,
		suppliedJobs: [...state.data.suppliedJobs, job]
	});
}
function removeSuppliedJob(state, index) {
	return withChange(state, {
		...state.data,
		suppliedJobs: state.data.suppliedJobs.filter((_, at) => at !== index)
	});
}
function sameJobEdge(left, right) {
	return left.kind === right.kind && left.pipelineKey === right.pipelineKey && left.job === right.job && left.target.kind === right.target.kind && left.target.key === right.target.key;
}
/** Delete, on a committed job edge offered as no longer read. */
function deleteJobNoLongerRead(state, unitKey, job) {
	if (isJobDeleted(state, job)) return state;
	const { kind, pipelineKey, target, job: name } = job;
	return withChange(state, {
		...state.data,
		deletedJobs: [...state.data.deletedJobs, {
			originUnitKey: unitKey,
			kind,
			pipelineKey,
			target,
			job: name
		}]
	});
}
/** Keep, which is where every job offered as no longer read starts. */
function keepJobNoLongerRead(state, job) {
	if (!isJobDeleted(state, job)) return state;
	return withChange(state, {
		...state.data,
		deletedJobs: state.data.deletedJobs.filter((entry) => !sameJobEdge(entry, job))
	});
}
function isJobDeleted(state, job) {
	return state.data.deletedJobs.some((entry) => sameJobEdge(entry, job));
}
/** The other Environments whose cards ask for this surface's name. */
function environmentsAskingFor(state, unitKey, cloudResourceKey) {
	return state.projection.units.filter((unit) => unit.unitKey !== unitKey && unit.candidates.some((candidate) => candidate.candidate.kind === "cloud_resource" && candidate.candidate.payload.cloudResourceKey === cloudResourceKey)).map((unit) => unit.unitKey);
}
/**
* The Instances on a card whose placement still waits for a name: not named,
* not set aside, not answered by choosing another surface, or none, for the
* Instance, and not left out of the add, which withdraws the placement with
* it. What confirming the card leaves pending.
*/
function instancesAwaitingName(state, unitKey) {
	return placementsAwaitingNameOn(state, unitKey).map((row) => row.deployedName);
}
/** The placements behind `instancesAwaitingName`, in card order: what Resolve now opens the first of. */
function placementsAwaitingNameOn(state, unitKey) {
	return placementRows(state, unitKey).filter((row) => row.needsName !== null && row.needsName.named === null && !row.needsName.setAside && !heldPlacementDismissed(state.data, row.candidate) && !placementInstanceLeftOut(state, row.candidate.candidateId) && chosenSurface(state, endpointKey(row.candidate.candidate.payload, "source")) === void 0);
}
/** How many placements on a card still wait for a name. */
function placementsAwaitingName(state, unitKey) {
	return instancesAwaitingName(state, unitKey).length;
}
function replacesPractitionerSurface(projection, candidateId) {
	return projection.units.some((unit) => (unit.replacedSurfaces ?? []).some((entry) => entry.candidateId === candidateId));
}
function replacesOperatorChoice(projection, candidateId) {
	return projection.units.some((unit) => (unit.replacedPlacements ?? []).some((entry) => entry.candidateId === candidateId && entry.chosenByOperator === true));
}
/** What the commit request can carry an exclusion for, which the daemon mirrors. */
function isExcludableKind(kind) {
	return isExcludableTopologyCandidateKind(kind);
}
/**
* Whether this claim offers a practitioner a tick of its own.
*
* A relationship always does. A logical Service does only where its Repo
* contributes more than one: with a single Service, "this repository does not
* hold one" is the answer above, and a second control saying the same thing is
* how a card ends up with two ways to make one decision. With two, "not this
* one" is a claim the answer cannot make and no relationship carries.
*
* Counted over what the Repo contributes rather than over what is still ticked,
* so unticking the first does not take the tick away from the second — and so
* both can be unticked, which the answer above then follows.
*/
function canExclude(state, candidateId) {
	const candidate = candidateById(state, candidateId);
	if (candidate === void 0) return false;
	const kind = candidate.candidate.kind;
	if (isDismissible(kind)) return true;
	if (isExcludableKind(kind) && kind !== "service") return true;
	if (kind !== "service") return false;
	return (unitOf(state, candidateId)?.candidates.filter((entry) => entry.candidate.kind === "service").length ?? 0) > 1;
}
/**
* Tick or untick one claim.
*
* Recorded as an answer either way rather than as the presence or absence of a
* dismissal, because the two directions are not symmetrical about nothing:
* unticking a claim that started ticked and ticking one that started unticked
* are both somebody deciding, and a draft that stored only exclusions could
* express the first and not the second.
*/
function setCandidateIncluded(state, candidateId, included) {
	const candidate = candidateById(state, candidateId);
	const unit = unitOf(state, candidateId);
	if (candidate === void 0 || unit === void 0) return state;
	if (!canExclude(state, candidateId)) return state;
	if (isIncluded(state, candidateId) === included) return state;
	const dismissals = state.data.dismissals.filter((entry) => entry.candidateId !== candidateId);
	const inclusions = state.data.inclusions.filter((entry) => entry.candidateId !== candidateId);
	const next = {
		...state.data,
		dismissals: included ? dismissals : [...dismissals, {
			originUnitKey: unit.unitKey,
			candidateId
		}],
		inclusions: included ? [...inclusions, {
			originUnitKey: unit.unitKey,
			candidateId
		}] : inclusions
	};
	const kind = candidate.candidate.kind;
	const lastOfItsKind = (entityKind) => kind === entityKind && !included && !unit.candidates.some((entry) => entry.candidate.kind === entityKind && includedIn(next, entry, state.projection));
	const categories = unitCategories(state, unit.unitKey);
	const repoKey = unit.repo?.repoKey;
	const holdsCommittedPipeline = repoKey !== void 0 && state.projection.committed.pipelineKeys.some((key) => key.startsWith(`${repoKey}::`));
	const lastPipeline = kind === "pipeline" && !included && categories.hasPipelines && !holdsCommittedPipeline && unitHasAnswer(state, unit.unitKey) && !unit.candidates.some((entry) => entry.candidate.kind === "pipeline" && includedIn(next, entry, state.projection));
	const pipelineBack = kind === "pipeline" && included && !categories.hasPipelines;
	const flipped = lastOfItsKind("service") && categories.hasService ? { hasService: false } : lastOfItsKind("application") && categories.hasApplication ? { hasApplication: false } : lastPipeline ? { hasPipelines: false } : pipelineBack ? { hasPipelines: true } : void 0;
	return withChange(state, flipped === void 0 ? next : categoriesApplied(state, next, unit.unitKey, flipped));
}
/** One string field of a candidate payload, or "" where it is absent or is not one. */
function stringField(payload, field) {
	const value = payload?.[field];
	return typeof value === "string" ? value : "";
}
/** A migration-only asserted target key, or null for an ordinary name reference. */
function legacyTargetKey(payload, field) {
	const value = payload[field];
	if (typeof value !== "object" || value === null) return null;
	const reference = value;
	return reference["kind"] === "legacy_key" && typeof reference["key"] === "string" ? reference["key"] : null;
}
/**
* Every Application a practitioner may place something under: committed,
* created here, or proposed anywhere in the review.
*
* Deliberately not scoped to what this commit writes. An Application proposed
* in a repository nobody has opened yet is still going to exist, and offering
* it is what stops somebody creating a second one by the same name.
*/
/**
* The name this draft currently gives an Application, resolved by key.
*
* The key is the identity and the name is display, so a line that reports the
* Application by name follows the practitioner's rename the moment it is
* typed: one entity never wears two names on one card. Falls back to what the
* projection reported where no candidate in this review carries the key,
* which is the ordinary second visit, where the Application is already
* committed and only its Environments are left.
*/
function applicationNameFor(state, applicationKey, reported, preferredUnitKey) {
	const preferred = state.projection.units.find((unit) => unit.unitKey === preferredUnitKey);
	const rest = state.projection.units.filter((unit) => unit !== preferred);
	for (const unit of preferred === void 0 ? rest : [preferred, ...rest]) {
		if (isUnitIgnored(state, unit.unitKey)) continue;
		for (const candidate of unit.candidates) {
			if (candidate.candidate.kind !== "application") continue;
			if (!isIncluded(state, candidate.candidateId)) continue;
			const payload = effectivePayload(state, candidate.candidateId);
			if (stringField(payload, "applicationKey") !== applicationKey) continue;
			const name = stringField(payload, "name");
			if (name.length > 0) return name;
		}
	}
	return reported;
}
/**
* Whether this Application will exist once the review's decisions land:
* already committed, created here, or still carried by an included candidate.
* What the deploys line branches on, since a promise that its Environments
* become reviewable is false while the Application they hang off is excluded
* on the same card.
*/
function applicationSurvivesReview(state, applicationKey) {
	return knownApplicationKeys(state).has(applicationKey);
}
function knownApplicationKeys(state) {
	return applicationKeysFrom(state, acceptedCandidates(state));
}
/**
* The Applications this commit could actually attach something to.
*
* Includes a key a practitioner asserted from a different unit's card, once
* that asserting unit is itself committing: the selection is what makes the
* daemon write the Application, the same way a created one already does, so
* an endpoint referencing it is no longer unresolved from the moment of
* selection, not only once the Application's own review unit is confirmed.
*/
function committableApplicationKeys(state) {
	const committing = committingUnitKeys(state);
	const known = knownApplicationKeys(state);
	return /* @__PURE__ */ new Set([...applicationKeysFrom(state, committingCandidates(state)), ...state.data.assertedApplicationKeys.filter((entry) => committing.has(entry.originUnitKey) && known.has(entry.applicationKey)).map((entry) => entry.applicationKey)]);
}
function applicationKeysFrom(state, candidates) {
	return new Set([
		...state.projection.committed.applications.map((application) => application.applicationKey),
		...state.data.createdApplications.map((application) => application.applicationKey),
		...candidates.filter((candidate) => candidate.candidate.kind === "application").map((candidate) => stringField(effectivePayload(state, candidate.candidateId), "applicationKey"))
	].filter((key) => key.length > 0));
}
/**
* Every Application something can be placed under right now: the ones already
* committed, the accepted proposals in this review, and the ones added by hand.
*
* Accepted proposals include one that currently has no content in the preview.
* Selecting it may be the act that places its first Service under it, so hiding
* it would make the same key known to duplicate validation but impossible to
* select. A commit is one transaction: once selected, the membership gives the
* Application content and both are written together.
*/
function applicationOptions(state) {
	const byKey = /* @__PURE__ */ new Map();
	for (const option of state.projection.committed.applications) byKey.set(option.applicationKey, {
		applicationKey: option.applicationKey,
		name: option.name,
		source: "committed"
	});
	for (const candidate of acceptedCandidates(state)) {
		if (candidate.candidate.kind !== "application") continue;
		const payload = effectivePayload(state, candidate.candidateId);
		const applicationKey = stringField(payload, "applicationKey");
		if (applicationKey.length === 0 || byKey.has(applicationKey)) continue;
		byKey.set(applicationKey, {
			applicationKey,
			name: stringField(payload, "name"),
			source: "proposed"
		});
	}
	for (const application of draftHierarchy(state)) {
		if (!application.named) continue;
		if (state.projection.committed.applications.some((entry) => entry.applicationKey === application.applicationKey)) continue;
		byKey.set(application.applicationKey, {
			applicationKey: application.applicationKey,
			name: application.name,
			source: application.createdDuringReview ? "created" : "proposed"
		});
	}
	for (const created of state.data.createdApplications) byKey.set(created.applicationKey, {
		applicationKey: created.applicationKey,
		name: created.name,
		source: "created"
	});
	return [...byKey.values()].sort((left, right) => left.name.localeCompare(right.name));
}
/**
* Creates an Application and puts this candidate under it, as one decision.
*
* One rather than two because they are one intention. Creating an Application
* is never the thing somebody wants; putting something under one is, and the
* Application exists because there was nowhere to put it. Splitting them left
* a practitioner having to know the derived key to finish the job they started.
*/
function placeUnderNewApplication(state, unitKey, candidateId, name) {
	if (applicationCreationError(state, name) !== null) return state;
	const applicationKey = applicationKeyV1(name);
	if (applicationKey === null) return state;
	if (editError(state, candidateId, { applicationKey }) !== null) return state;
	const current = effectivePayload(state, candidateId);
	if (current === void 0) return state;
	return withChange(state, {
		...state.data,
		createdApplications: [...state.data.createdApplications, {
			originUnitKey: unitKey,
			applicationKey,
			name: name.trim()
		}],
		edits: [...state.data.edits.filter((entry) => entry.candidateId !== candidateId), {
			originUnitKey: unitKey,
			candidateId,
			payload: {
				...current,
				applicationKey
			}
		}]
	});
}
/**
* The name-validity and key-collision check `applicationCreationError` and
* `applicationRenameError` both need, with the one difference between them
* as a parameter: creation has no prior key of its own to exempt from the
* collision check, so it passes `null`; a rename passes the candidate's
* current key, so renaming it back to a name that already canonically has
* that key - or any edit that leaves the key unchanged - is not misread as
* a collision against itself.
*/
function applicationNameError(state, name, ownKey, collisionMessage) {
	if (!isSpecificTopologyEntityName(name)) return "An Application needs a name that says which one it is.";
	const key = applicationKeyV1(name);
	if (key === null) return "An Application needs a name that says which one it is.";
	if (key === ownKey) return null;
	return knownApplicationKeys(state).has(key) ? collisionMessage : null;
}
/** Why an Application cannot be created under this name, or null when it can. */
function applicationCreationError(state, name) {
	return applicationNameError(state, name, null, "An Application with this name already exists. Place this under it instead of creating a second one.");
}
/**
* Why renaming this Application candidate to this name cannot be committed,
* or null when it can.
*
* Naming an Application under a name whose canonical key already belongs to
* a different Application in the review is never committed under that name,
* whether the name is typed to create a new Application or typed onto one
* discovery proposed: two different repositories may legitimately name the
* same Application, but a name that already belongs to something else is
* never a second thing to create, it is the thing already there.
*
* Shares `applicationCreationError`'s key-collision check via
* `applicationNameError`, passing the candidate's own current key as the one
* to exempt - see that helper for why.
*
* Unlike creation, this is not wired to refuse the edit outright: the field
* it validates applies every keystroke live, and refusing the one keystroke
* that completes a collision would make the field appear to stop responding.
* `draftBlockers` calls this to report the collision against the candidate
* instead, the same way every other candidate-level problem on this page is
* reported, leaving the edit itself untouched.
*
* The message points at excluding the row rather than at placing it under
* anything: unlike a Service, this candidate is not something that goes
* under an Application, it is itself a claim that an Application by this
* name exists, and it is already excludable on its own account for exactly
* this reason. Where the practitioner does mean the existing Application,
* nothing is lost by not recording this repository's claim separately - the
* existing entity stands on whatever evidence already committed it, and
* committing a second, differently-keyed claim for what is really the same
* thing is the state this whole check exists to prevent.
*/
function applicationRenameError(state, candidateId, name) {
	const candidate = candidateById(state, candidateId);
	if (candidate === void 0 || candidate.candidate.kind !== "application") return null;
	return applicationNameError(state, name, candidate.candidate.payload.applicationKey, "An Application with this name already exists. If this repository is part of it, exclude this row instead of renaming it here - nothing else needs it recorded a second time.");
}
function createApplication(state, unitKey, name) {
	if (applicationCreationError(state, name) !== null) return state;
	const applicationKey = applicationKeyV1(name);
	if (applicationKey === null) return state;
	return withChange(state, {
		...state.data,
		createdApplications: [...state.data.createdApplications, {
			originUnitKey: unitKey,
			applicationKey,
			name: name.trim()
		}]
	});
}
/**
* Whether this Repo already has a logical Service, from any of the three places
* one can come from. A practitioner supplies only a name for one they create,
* because its key is derived by the daemon from the Repo's identity exactly as
* a discovered one is.
*/
function repoHasLogicalService(state, unitKey, repoKey) {
	const discovered = state.projection.units.find((entry) => entry.unitKey === unitKey)?.candidates.some((candidate) => candidate.candidate.kind === "service" && !isDismissed(state, candidate.candidateId)) ?? false;
	const created = state.data.createdServices.some((service) => service.repoKey === repoKey);
	const committed = state.projection.committed.services.some((service) => service.owningRepoKeys.includes(repoKey));
	return discovered || created || committed;
}
/** Why a logical Service cannot be created here, or null when it can. */
function serviceCreationError(state, input) {
	if (!isSpecificTopologyEntityName(input.name)) return "A logical Service needs a name that says which one it is.";
	if (repoHasLogicalService(state, input.unitKey, input.repoKey)) return "This repository already has a logical Service.";
	return knownApplicationKeys(state).has(input.applicationKey) ? null : "Choose an Application for this Service, or create one first.";
}
function createService(state, input) {
	if (serviceCreationError(state, input) !== null) return state;
	return withChange(state, {
		...state.data,
		createdServices: [...state.data.createdServices, {
			originUnitKey: input.unitKey,
			repoKey: input.repoKey,
			applicationKey: input.applicationKey,
			name: input.name.trim()
		}]
	});
}
/**
* Takes back a logical Service a practitioner created for this unit, before
* it commits.
*
* A Repo carries at most one - `repoHasLogicalService` already refuses a
* second - so nothing else in the draft can have come to reference it: an
* edit or a placement is always keyed by a candidate's id, and a created
* Service never has one. Unlike `resetUnit`'s removal of a created
* Application, there is no cascade to clean up alongside it.
*/
function removeCreatedService(state, unitKey) {
	return withChange(state, {
		...state.data,
		createdServices: state.data.createdServices.filter((entry) => entry.originUnitKey !== unitKey)
	});
}
/**
* Moving on from a unit. Recorded so a practitioner can see what they have been
* through, and deliberately not a reversible decision: navigation and opening
* evidence are not judgments to take back. Written outside `withChange`, and
* `undoDraft` carries it across every snapshot it restores, so that holds
* against Undo as well as Reset.
*/
function markUnitReviewed(state, unitKey) {
	if (state.data.reviewedUnitKeys.includes(unitKey)) return state;
	return {
		projection: state.projection,
		past: state.past,
		future: state.future,
		data: {
			...state.data,
			reviewedUnitKeys: [...state.data.reviewedUnitKeys, unitKey]
		}
	};
}
/**
* Saying a repository is settled and should be committed.
*
* Written deliberately, by its own control or by moving on, never by arriving
* at a repository or stepping back off it. Confirming is the one act that puts
* a repository into a commit, so it is the one act that says so, and only its
* own control takes it back: not Reset, and not Undo, which keeps it across
* every snapshot.
*/
function markUnitConfirmed(state, unitKey) {
	return setUnitConfirmed(state, unitKey, true);
}
/**
* Confirming as its own control: set or unset, visible on the repository it
* concerns, and outside the undo stack either way. Unsetting is the one act
* that takes a confirmation back; a snapshot restored by Undo carries the
* confirmed set forward unchanged, so reversing an edit can never quietly
* empty a commit.
*/
function setUnitConfirmed(state, unitKey, confirmed) {
	if (confirmed === state.data.confirmedUnitKeys.includes(unitKey)) return state;
	if (!confirmed) return {
		projection: state.projection,
		past: state.past,
		future: state.future,
		data: {
			...state.data,
			confirmedUnitKeys: state.data.confirmedUnitKeys.filter((key) => key !== unitKey)
		}
	};
	return {
		projection: state.projection,
		past: state.past,
		future: state.future,
		data: {
			...state.data,
			reviewedUnitKeys: state.data.reviewedUnitKeys.includes(unitKey) ? state.data.reviewedUnitKeys : [...state.data.reviewedUnitKeys, unitKey],
			confirmedUnitKeys: [...state.data.confirmedUnitKeys, unitKey]
		}
	};
}
/**
* Returns one unit to the state it was projected in, undoing the changes whose
* origin was that unit including the effects they had elsewhere: an edit that
* placed a candidate under an Application created in the unit being reset is
* itself undone, because the thing it named is gone.
*/
function resetUnit(state, unitKey) {
	const kept = {
		edits: state.data.edits.filter((entry) => entry.originUnitKey !== unitKey),
		dismissals: state.data.dismissals.filter((entry) => entry.originUnitKey !== unitKey),
		inclusions: state.data.inclusions.filter((entry) => entry.originUnitKey !== unitKey),
		createdApplications: state.data.createdApplications.filter((entry) => entry.originUnitKey !== unitKey),
		createdServices: state.data.createdServices.filter((entry) => entry.originUnitKey !== unitKey),
		placements: state.data.placements.filter((entry) => entry.originUnitKey !== unitKey),
		assertedApplicationKeys: state.data.assertedApplicationKeys.filter((entry) => entry.originUnitKey !== unitKey),
		chosenSurfaces: state.data.chosenSurfaces.filter((entry) => entry.originUnitKey !== unitKey),
		namedSurfaces: state.data.namedSurfaces.filter((entry) => entry.originUnitKey !== unitKey),
		setAsidePlacements: state.data.setAsidePlacements.filter((entry) => entry.originUnitKey !== unitKey),
		sameAs: state.data.sameAs.filter((entry) => entry.originUnitKey !== unitKey),
		removedAliases: state.data.removedAliases.filter((entry) => entry.originUnitKey !== unitKey),
		suppliedJobs: state.data.suppliedJobs.filter((entry) => entry.originUnitKey !== unitKey),
		deletedJobs: state.data.deletedJobs.filter((entry) => entry.originUnitKey !== unitKey),
		repoDecisions: state.data.repoDecisions.filter((decision) => decision.originUnitKey !== unitKey),
		reviewedUnitKeys: state.data.reviewedUnitKeys,
		confirmedUnitKeys: state.data.confirmedUnitKeys
	};
	const removedApplicationKeys = new Set(state.data.createdApplications.filter((entry) => entry.originUnitKey === unitKey).map((entry) => entry.applicationKey));
	const edits = removedApplicationKeys.size === 0 ? kept.edits : kept.edits.filter((edit) => !referencesAnyKey(edit.payload, removedApplicationKeys));
	const createdServices = removedApplicationKeys.size === 0 ? kept.createdServices : kept.createdServices.filter((service) => !removedApplicationKeys.has(service.applicationKey));
	return withChange(state, {
		...kept,
		edits,
		createdServices
	});
}
function referencesAnyKey(payload, keys) {
	for (const value of Object.values(payload)) {
		if (typeof value === "string" && keys.has(value)) return true;
		if (typeof value === "object" && value !== null) {
			const nested = value;
			if (typeof nested["key"] === "string" && keys.has(nested["key"])) return true;
		}
	}
	return false;
}
function roleCandidateOf(state, unitKey) {
	return state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates.find((candidate) => candidate.candidate.kind === "repo_role");
}
/**
* The role this repository was committed with, where this review can no longer
* change it.
*
* Confirming a role consumes the candidate that carried it, and a Repo decision
* is only ever applied to such a candidate, so a second pass over the same
* repository has nothing for the question to act on. Asked again anyway, it
* read as unanswered and its answers did nothing, which is worse than not
* asking: a practitioner could believe they had recategorized a repository.
*
* Distinct from `unitCategories`, which says what the current decisions hold.
* This says the question was settled somewhere else, and is what the card
* states in place of a control that would change nothing.
*/
function settledRepoRole(state, unitKey) {
	const repo = state.projection.units.find((entry) => entry.unitKey === unitKey)?.repo;
	if (repo === void 0 || repo === null || !repo.committed) return null;
	const role = repo.role ?? null;
	if (role === null || roleCandidateOf(state, unitKey) !== void 0) return null;
	return role;
}
/**
* What a committed role says a repository holds.
*
* `app` covers an Application and a logical Service alike, so this says what
* the stored role actually distinguishes rather than inventing which of the two
* it was.
*/
function describeRepoRole(role) {
	if (role === "iac") return "infrastructure as code";
	if (role === "mixed") return "logical topology and infrastructure as code";
	if (role === "pipeline") return "Pipelines only";
	return "logical topology";
}
/**
* What this repository is: an Application, a Service, and whether it carries
* infrastructure. Read off the role candidate discovery staged, or off the
* practitioner's own decision once they have made one.
*
* Application and Service are exclusive here, as they are in oscar3: a
* repository implements an Application directly or contributes a Service to
* one, and offering both invites a commit that says two things at once.
*/
function unitCategories(state, unitKey) {
	const decided = state.data.repoDecisions.find((decision) => decision.unitKey === unitKey)?.categories;
	if (decided !== void 0) return decided;
	const role = roleCandidateOf(state, unitKey);
	const stagesPipelines = () => state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates.some((candidate) => isPipelineFact(candidate.candidate)) ?? false;
	if (role === void 0 || role.candidate.kind !== "repo_role") return {
		hasApplication: false,
		hasService: false,
		hasIac: false,
		hasPipelines: stagesPipelines()
	};
	const payload = role.candidate.payload;
	const hasService = payload.hasService;
	return {
		hasApplication: !hasService && payload.hasApplication,
		hasService,
		hasIac: payload.hasIac,
		hasPipelines: payload.hasPipelines ?? stagesPipelines()
	};
}
/**
* A Pipeline, or a job edge from one: what "Pipelines" answers for. An edge
* counts in its own right, since its Pipeline may have been committed by an
* earlier review and stage nothing here.
*/
function isPipelineFact(candidate) {
	switch (candidate.kind) {
		case "pipeline": return true;
		case "triggers":
		case "deploys":
		case "delivers_to":
		case "builds":
		case "runs_as": return candidate.payload.source.kind === "pipeline";
		default: return false;
	}
}
/** The role those categories add up to, which is what a commit records. */
function roleFor(categories) {
	const logical = categories.hasApplication || categories.hasService;
	if (logical && categories.hasIac) return "mixed";
	if (logical) return "app";
	if (categories.hasIac) return "iac";
	return categories.hasPipelines ? "pipeline" : null;
}
/**
* Whether anything actually says what this repository holds.
*
* The categories fall back to all false where nothing does, which is the same
* shape as answering "neither". Drawn as a selection, that told a practitioner
* the question was answered when it was not: the radio showed "Neither", the
* review said nothing was selected, and clicking the option already checked
* fired no change for the answer to be recorded by. It happens on a second pass
* over a repository whose Repo role was committed in the first, so there is no
* candidate left to fall back to.
*/
function unitHasAnswer(state, unitKey) {
	return state.data.repoDecisions.find((decision) => decision.unitKey === unitKey)?.categories !== void 0 || candidatesOfKind(state, unitKey, "repo_role").length > 0;
}
/**
* Says what this repository is, and makes the answer true.
*
* A checkbox that only changed what was drawn would be a lie: unchecking
* "Application" would hide the row while the commit still wrote it. So the
* relationships that carry each category are dismissed along with it, which is
* the mechanism the daemon already honors, and an Application left with nothing
* beneath it then disappears from the preview and the commit by the rule that
* already governs that.
*/
/**
* The answer applied to a draft's data, without recording a change.
*
* Split out so that unticking the last logical Service can carry the answer it
* implies inside the same change. Composing the two calls instead would put two
* entries in the history, and one click would take two presses of Undo to
* reverse — which reads as Undo being broken rather than as one act having been
* two.
*/
function categoriesApplied(state, data, unitKey, change) {
	const categories = {
		...unitCategories(state, unitKey),
		...change
	};
	const role = roleFor(categories);
	const { role: _cleared, ...withoutRole } = data.repoDecisions.find((decision) => decision.unitKey === unitKey) ?? {
		originUnitKey: unitKey,
		unitKey
	};
	return {
		...data,
		repoDecisions: [...data.repoDecisions.filter((decision) => decision.unitKey !== unitKey), {
			...withoutRole,
			originUnitKey: unitKey,
			unitKey,
			categories,
			...role === null ? {} : { role }
		}],
		createdServices: categories.hasService ? data.createdServices : data.createdServices.filter((service) => service.originUnitKey !== unitKey)
	};
}
function setUnitCategories(state, unitKey, change) {
	return withChange(state, categoriesApplied(state, state.data, unitKey, change));
}
/**
* Puts a logical Service under an Application where discovery proposed no
* membership to edit.
*
* One placement per Service candidate, replaced rather than added to: the model
* allows a Service under several Applications, and the review deliberately
* offers one until somebody asks for the other.
*/
function placeService(state, unitKey, candidateId, applicationKey) {
	return withChange(state, {
		...state.data,
		placements: [...state.data.placements.filter((entry) => entry.candidateId !== candidateId), {
			originUnitKey: unitKey,
			candidateId,
			relationship: "service_membership",
			applicationKey
		}]
	});
}
function placeEnvironment(state, unitKey, candidateId, applicationKey) {
	const proposals = [...new Set((environmentFact(state, unitKey)?.proposals ?? []).map((proposal) => proposal.candidateId))];
	const placed = proposals.includes(candidateId) ? proposals : [candidateId];
	const retained = state.data.placements.filter((entry) => !placed.includes(entry.candidateId));
	if (applicationKey === "" && retained.length === state.data.placements.length) return state;
	return withChange(state, {
		...state.data,
		placements: applicationKey === "" ? retained : [...retained, ...placed.map((id) => ({
			originUnitKey: unitKey,
			candidateId: id,
			relationship: "placed_under",
			applicationKey
		}))]
	});
}
function placeServiceInstance(state, unitKey, candidateId, serviceKey) {
	const placed = instanceRowProposals(state, unitKey, candidateId);
	const retained = state.data.placements.filter((entry) => !placed.includes(entry.candidateId));
	if (serviceKey === "" && retained.length === state.data.placements.length) return state;
	return withChange(state, {
		...state.data,
		placements: serviceKey === "" ? retained : [...retained, ...placed.map((id) => ({
			originUnitKey: unitKey,
			candidateId: id,
			relationship: "instantiated_from",
			serviceKey
		}))]
	});
}
function deploymentPlacement(state, candidateId, relationship) {
	if (relationship === "placed_under") {
		for (const entry of state.data.placements) if (entry.candidateId === candidateId && entry.relationship === "placed_under") return entry.applicationKey;
		return "";
	}
	for (const entry of state.data.placements) if (entry.candidateId === candidateId && entry.relationship === "instantiated_from") return entry.serviceKey;
	return "";
}
/**
* Records that a practitioner selected an Application among the choices
* offered - one discovery proposed elsewhere in the review but nothing has
* committed yet - rather than typing a name. Idempotent per `(unitKey,
* applicationKey)`: the same selection recorded twice is the same fact, not
* two, and returning the same state unchanged keeps a re-render from pushing
* a needless entry onto the undo stack.
*/
function assertApplication(state, unitKey, applicationKey) {
	if (state.data.assertedApplicationKeys.some((entry) => entry.originUnitKey === unitKey && entry.applicationKey === applicationKey)) return state;
	return withChange(state, {
		...state.data,
		assertedApplicationKeys: [...state.data.assertedApplicationKeys, {
			originUnitKey: unitKey,
			applicationKey
		}]
	});
}
/**
* What choosing an Application in a picker does to the draft, beyond
* whatever the picker's own `onSelect` already does with the key. Only a
* choice among "proposed here" options needs this: a committed Application
* already resolves on its own, and one a practitioner created already
* resolves through `createdApplications`. Meant to be composed with the
* picker's own action via `composeChanges`, so a selection is one decision
* and one step of Undo, not two - calling this and the picker's own action
* as two separate `change(...)` calls, or nesting one inside the other,
* would each push their own entry onto `past`.
*/
function selectApplication(state, unitKey, applicationKey, options = applicationOptions(state)) {
	return options.find((entry) => entry.applicationKey === applicationKey)?.source === "proposed" ? assertApplication(state, unitKey, applicationKey) : state;
}
/**
* Applications a form on this unit can name without the commit losing its
* endpoint. The visible unit is evaluated as confirmed because moving on is
* the act that confirms it; otherwise a newly selected proposed Application
* would look unavailable until after the selection had already been cleared.
*/
function applicationKeysAvailableToUnit(state, unitKey) {
	return committableApplicationKeys(markUnitConfirmed(state, unitKey));
}
/**
* Which of a unit's candidates the answer retypes away.
*
* The same rule the daemon applies at commit, so the preview and the commit
* agree. It used to be expressed by generating dismissals: the answer was
* translated into a list of edges to leave out, which is a mechanism rather
* than a decision, could not reach the Service candidate at all, and left the
* daemon unable to tell an answer of "an Application" from one of "a Service".
* The answer travels now, and this derives from it on both sides.
*/
function retypedAway(state, unitKey) {
	const away = /* @__PURE__ */ new Set();
	const decision = state.data.repoDecisions.find((entry) => entry.unitKey === unitKey);
	if (decision?.categories === void 0) return away;
	const holds = decision.categories;
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	if (unit === void 0) return away;
	const retypedServiceKeys = /* @__PURE__ */ new Set();
	if (!holds.hasService) for (const candidate of unit.candidates) {
		if (candidate.candidate.kind !== "service") continue;
		retypedServiceKeys.add(candidate.candidate.payload.serviceKey);
		away.add(candidate.candidateId);
	}
	for (const candidate of unit.candidates) {
		const payload = candidate.candidate;
		if (!holds.hasPipelines && isPipelineFact(payload)) {
			away.add(candidate.candidateId);
			continue;
		}
		if (payload.kind === "application_service_membership" && retypedServiceKeys.has(payload.payload.serviceKey)) {
			away.add(candidate.candidateId);
			continue;
		}
		if (payload.kind === "builds") {
			const target = payload.payload.target.key;
			if (retypedServiceKeys.has(target) && !serviceKeptOutside(state, unitKey, target)) away.add(candidate.candidateId);
			continue;
		}
		if (payload.kind !== "implemented_in") continue;
		const source = payload.payload.source;
		if (source.kind === "service" && retypedServiceKeys.has(source.key)) away.add(candidate.candidateId);
		if (source.kind === "application" && !holds.hasApplication) away.add(candidate.candidateId);
	}
	return away;
}
/**
* Whether a Service key outlives this unit's answer: already committed, or
* ticked in another unit whose own answer keeps Services. The daemon keeps a
* build whose target survives that way.
*/
function serviceKeptOutside(state, unitKey, serviceKey) {
	if (state.projection.committed.services.some((service) => service.serviceKey === serviceKey)) return true;
	return state.projection.units.some((unit) => {
		if (unit.unitKey === unitKey) return false;
		if (state.data.repoDecisions.find((entry) => entry.unitKey === unit.unitKey)?.categories?.hasService === false) return false;
		return unit.candidates.some((candidate) => candidate.candidate.kind === "service" && candidate.candidate.payload.serviceKey === serviceKey && isIncluded(state, candidate.candidateId));
	});
}
/** Whether the answer about this candidate's repository retypes it away. */
function isRetypedAway(state, candidateId) {
	const unitKey = unitOf(state, candidateId)?.unitKey;
	return unitKey !== void 0 && retypedAway(state, unitKey).has(candidateId);
}
/**
* The Applications each repository implements directly because the answer said
* so: the Application a retyped Service belonged to is the one its repository
* implements now.
*/
function answeredImplementations(state, unitKey) {
	if (state.data.repoDecisions.find((entry) => entry.unitKey === unitKey)?.categories?.hasApplication !== true) return [];
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	if (unit === void 0) return [];
	const away = retypedAway(state, unitKey);
	const becomes = /* @__PURE__ */ new Set();
	const already = /* @__PURE__ */ new Set();
	for (const candidate of unit.candidates) {
		const payload = candidate.candidate;
		if (payload.kind === "application_service_membership" && away.has(candidate.candidateId)) becomes.add(payload.payload.applicationKey);
		if (payload.kind === "implemented_in" && payload.payload.source.kind === "application" && !away.has(candidate.candidateId)) already.add(payload.payload.source.key);
	}
	return [...becomes].filter((applicationKey) => !already.has(applicationKey)).filter((applicationKey) => applicationSurvivesReview(state, applicationKey)).sort();
}
function toFact(state, candidate, field) {
	return {
		candidate,
		value: stringField(effectivePayload(state, candidate.candidateId), field),
		dismissed: isDismissed(state, candidate.candidateId)
	};
}
function candidatesOfKind(state, unitKey, kind) {
	return state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates.filter((candidate) => candidate.candidate.kind === kind) ?? [];
}
/** The `key` of an edge endpoint, or "" where the payload does not carry one. */
function endpointKey(payload, field) {
	const value = payload?.[field];
	if (typeof value !== "object" || value === null) return "";
	const key = value.key;
	return typeof key === "string" ? key : "";
}
/** The `kind` of an edge endpoint, or "" where the payload does not carry one. */
function endpointKind(payload, field) {
	const value = payload?.[field];
	if (typeof value !== "object" || value === null) return "";
	const kind = value.kind;
	return typeof kind === "string" ? kind : "";
}
function implementationOf(state, unitKey, sourceKind, sourceKey) {
	return candidatesOfKind(state, unitKey, "implemented_in").find((candidate) => {
		const payload = effectivePayload(state, candidate.candidateId);
		const source = payload?.["source"];
		return (typeof source === "object" && source !== null ? source.kind : void 0) === sourceKind && endpointKey(payload, "source") === sourceKey;
	}) ?? null;
}
/**
* The Applications this repository implements.
*
* A list rather than one, because nothing stops discovery proposing two and
* showing only the first would make the commit write something the screen
* never mentioned.
*/
function applicationFacts(state, unitKey) {
	return candidatesOfKind(state, unitKey, "application").map((candidate) => ({
		application: toFact(state, candidate, "name"),
		implementation: implementationOf(state, unitKey, "application", stringField(effectivePayload(state, candidate.candidateId), "applicationKey"))
	}));
}
/**
* The Application key this Repo names, where it names exactly one.
*
* A repository that names an Application without implementing one is the
* single most common shape a logical Service is created for, and the card
* already shows that Application above the create-Service form. Asking a
* practitioner to restate a choice their own card already carries is the
* refusal a correct answer should never get. Empty where the Repo names none,
* more than one, or the one it names is excluded: guessing among several
* would trade one wrong default for another, and defaulting to an
* Application the commit will not write would default the form straight
* into `serviceCreationError`.
*
* `rows` defaults to a fresh `applicationFacts(state, unitKey)`, but a caller
* that already has that list from its own memo - `confirm-page.tsx` already
* builds one to render this same card's Application rows - passes it through
* rather than paying for a second, identical scan.
*/
function soleApplicationKey(state, unitKey, rows = applicationFacts(state, unitKey)) {
	const included = rows.filter((row) => isIncluded(state, row.application.candidate.candidateId));
	const [sole] = included;
	if (sole === void 0 || included.length !== 1) return "";
	return stringField(effectivePayload(state, sole.application.candidate.candidateId), "applicationKey");
}
/**
* The logical Services this repository contributes, each with its own
* membership and implementation.
*
* Paired rather than listed separately because a repository with two Services
* has two of each, and three flat lists lose which belongs to which. That is
* also the case where committing rekeys both Services from the Repo identity
* plus a discriminator, so it is the case the screen most needs to be right
* about.
*/
function serviceFacts(state, unitKey) {
	const memberships = candidatesOfKind(state, unitKey, "application_service_membership");
	return candidatesOfKind(state, unitKey, "service").map((candidate) => {
		const serviceKey = stringField(effectivePayload(state, candidate.candidateId), "serviceKey");
		const membership = memberships.find((entry) => stringField(effectivePayload(state, entry.candidateId), "serviceKey") === serviceKey);
		let placement = "";
		for (const entry of state.data.placements) if (entry.candidateId === candidate.candidateId && entry.relationship === "service_membership") {
			placement = entry.applicationKey;
			break;
		}
		return {
			service: toFact(state, candidate, "name"),
			membership: membership === void 0 ? null : toFact(state, membership, "applicationKey"),
			placement,
			implementation: implementationOf(state, unitKey, "service", serviceKey)
		};
	});
}
/**
* The logical Service a practitioner created for this unit's Repo, if any.
*
* A Repo carries at most one - `repoHasLogicalService` refuses a second - so
* `originUnitKey` is enough to find it without a synthetic candidate id.
* Distinct from `serviceFacts`, which reads discovered candidates: a created
* Service has none to read.
*
* `options` defaults to a fresh `applicationOptions(state)`, but a caller
* that already built that list - it is a full rebuild-and-sort of every
* Application in the review, and `confirm-page.tsx` already memoizes one to
* feed this same card's pickers - passes it through instead of paying for a
* second one just to read one entry's name.
*/
function createdServiceFact(state, unitKey, options = applicationOptions(state)) {
	const created = state.data.createdServices.find((entry) => entry.originUnitKey === unitKey);
	if (created === void 0) return null;
	const application = options.find((option) => option.applicationKey === created.applicationKey);
	return {
		name: created.name,
		applicationKey: created.applicationKey,
		applicationName: application?.name ?? created.applicationKey
	};
}
/**
* The Environment this unit is about, with what says which Repos deploy it.
*
* Deployed from one Repo, the `deployed_from` rides on the row for the same
* reason `serviceInstanceFacts` pairs an Instance with its deployment: "this
* Environment" and "this Environment is deployed from this Repo" are one
* claim, and two rows would ask a practitioner to answer it twice. Deployed
* from several, each Repo's is a claim of its own, and leaving one out takes
* that Repo's `deploys` into the Environment with it, so each has its own row;
* so does one for an Environment committed earlier, which the row's tick
* cannot take with it.
*/
function environmentFact(state, unitKey) {
	const proposals = candidatesOfKind(state, unitKey, "environment");
	const candidate = proposals[0];
	if (candidate === void 0) return null;
	const environmentKey = stringField(effectivePayload(state, candidate.candidateId), "environmentKey");
	const deployedFrom = candidatesOfKind(state, unitKey, "deployed_from").filter((entry) => endpointKind(effectivePayload(state, entry.candidateId), "source") === "environment" && endpointKey(effectivePayload(state, entry.candidateId), "source") === environmentKey);
	const committed = state.projection.committed.environments.some((entry) => entry.environmentKey === environmentKey);
	return {
		environment: toFact(state, candidate, "name"),
		proposals,
		...carriedOrEach(deployedFrom, committed)
	};
}
/**
* Each `deployed_from` this unit offers for its Environment where no proposal
* of the Environment is here to carry one: the Environment is committed, and a
* rescan asks a dismissed one again beside a renamed job, or a second
* repository's scan offers only its own. Each is a decision of its own, even
* alone; empty where the unit proposes the Environment, whose fact has them.
*/
function unproposedEnvironmentDeployments(state, unitKey) {
	if (candidatesOfKind(state, unitKey, "environment").length > 0) return [];
	return candidatesOfKind(state, unitKey, "deployed_from").filter((entry) => endpointKind(effectivePayload(state, entry.candidateId), "source") === "environment" && endpointKey(effectivePayload(state, entry.candidateId), "source") === unitKey);
}
/**
* One `deployed_from` rides on its row; several are each their own decision,
* and so is one for a target committed earlier: unticking its row leaves the
* committed target standing, so the edge would stay in the add unseen.
*/
function carriedOrEach(deployedFrom, targetCommitted) {
	return deployedFrom.length > 1 || targetCommitted && deployedFrom.length > 0 ? {
		deployment: null,
		repositories: deployedFrom
	} : {
		deployment: deployedFrom[0] ?? null,
		repositories: []
	};
}
/**
* What is deployed in this Environment: one row per Instance and Service it
* is said to run, with its deployment edges.
*
* A Service Instance is one deployment of a Service into one Environment, and
* it is the subject of environment review rather than a detail of it. Leaving
* these out drew the edges between things while never naming the things. Each
* repository deploying an Instance stages its own proposal of it, and those
* are one row, or the card lists the Instance once per repository and asks
* each repository's `deployed_from` on none of them.
*/
function serviceInstanceFacts(state, unitKey) {
	const keyOf = (candidate) => stringField(effectivePayload(state, candidate.candidateId), "serviceInstanceKey");
	const serviceOf = (candidate) => {
		const service = effectivePayload(state, candidate.candidateId)?.["logicalService"];
		return `${String(service?.kind)}:${String(service?.kind === "name" ? service.name : service?.key)}`;
	};
	const groups = /* @__PURE__ */ new Map();
	for (const candidate of candidatesOfKind(state, unitKey, "service_instance")) {
		const id = `${keyOf(candidate)}\u0000${serviceOf(candidate)}`;
		groups.set(id, [...groups.get(id) ?? [], candidate]);
	}
	const deployments = candidatesOfKind(state, unitKey, "deployed_from").filter((entry) => endpointKind(effectivePayload(state, entry.candidateId), "source") === "service_instance");
	const rowsOfKey = (key) => [...groups.values()].filter((proposals) => proposals[0] !== void 0 && keyOf(proposals[0]) === key).length;
	const asked = /* @__PURE__ */ new Set();
	return [...groups.values()].flatMap((proposals) => {
		const candidate = proposals[0];
		if (candidate === void 0) return [];
		const key = keyOf(candidate);
		const own = deployments.filter((entry) => endpointKey(effectivePayload(state, entry.candidateId), "source") === key);
		const rides = own.length === 1 && rowsOfKey(key) === 1 && !state.projection.committed.serviceInstanceKeys.includes(key);
		const first = !asked.has(key);
		asked.add(key);
		return [{
			instance: {
				...toFact(state, candidate, "name"),
				value: settledServiceInstanceName(state, candidate.candidateId)
			},
			proposals,
			deployment: rides ? own[0] ?? null : null,
			repositories: rides || !first ? [] : own
		}];
	});
}
/**
* The ids a Service Instance row decides, by any one of them, each once:
* proposals of one Instance share their identity's id, and the commit refuses
* a candidate placed twice.
*/
function instanceRowProposals(state, unitKey, candidateId) {
	const row = serviceInstanceFacts(state, unitKey).find((fact) => fact.proposals.some((proposal) => proposal.candidateId === candidateId));
	return row === void 0 ? [candidateId] : [...new Set(row.proposals.map((proposal) => proposal.candidateId))];
}
/** A Service Instance by name, committed or proposed in this review, else by its key. */
function serviceInstanceNameByKey(state, key) {
	const proposed = state.projection.units.flatMap((unit) => unit.candidates).find((candidate) => candidate.candidate.kind === "service_instance" && candidate.candidate.payload.serviceInstanceKey === key);
	return proposed === void 0 ? state.projection.committed.serviceInstances.find((entry) => entry.serviceInstanceKey === key)?.name ?? key : settledServiceInstanceName(state, proposed.candidateId);
}
/**
* The name a commit writes for this candidate's Service Instance: a name a
* person typed on any accepted copy of it, else its committed name, else the
* candidate's own (`settledTopologyName`, as the daemon settles it).
*/
function settledServiceInstanceName(state, candidateId) {
	const own = effectivePayload(state, candidateId);
	const key = stringField(own, "serviceInstanceKey");
	const committedName = state.projection.committed.serviceInstances.find((entry) => entry.serviceInstanceKey === key)?.name;
	let settled = null;
	for (const unit of state.projection.units) for (const candidate of unit.candidates) {
		if (candidate.candidate.kind !== "service_instance" || isDismissed(state, candidate.candidateId)) continue;
		const payload = effectivePayload(state, candidate.candidateId);
		if (stringField(payload, "serviceInstanceKey") !== key) continue;
		const result = settledTopologyName({
			committedName,
			discoveredName: candidate.candidate.payload.name,
			effectiveName: stringField(payload, "name")
		});
		if (result.explicit) return result.name;
		if (candidate.candidateId === candidateId) settled = result.name;
	}
	return settled ?? committedName ?? stringField(own, "name");
}
/**
* Every candidate one row above already speaks for. Nothing here is drawn a
* second time.
*/
function pairedRelationshipIds(state, unitKey) {
	const unit = state.projection.units.find((entry) => entry.unitKey === unitKey);
	return new Set([
		...applicationFacts(state, unitKey).map((entry) => entry.implementation?.candidateId),
		...serviceFacts(state, unitKey).flatMap((entry) => [entry.membership?.candidate.candidateId, entry.implementation?.candidateId]),
		environmentFact(state, unitKey)?.deployment?.candidateId,
		...environmentFact(state, unitKey)?.repositories.map((entry) => entry.candidateId) ?? [],
		...unproposedEnvironmentDeployments(state, unitKey).map((entry) => entry.candidateId),
		...instanceRows(state, unitKey).flatMap((row) => row.repositories.map((entry) => entry.candidateId)),
		...serviceInstanceFacts(state, unitKey).flatMap((entry) => [entry.deployment?.candidateId, ...entry.repositories.map((repository) => repository.candidateId)]),
		...(unit?.pipelines ?? []).flatMap((pipeline) => pipeline.jobs.flatMap((job) => [
			...job.triggers.map((entry) => entry.candidateId),
			...job.delivers.map((entry) => entry.candidateId),
			...job.builds.map((entry) => entry.candidateId),
			...job.runsAs.map((entry) => entry.candidateId)
		]))
	].filter((id) => id !== void 0));
}
/**
* What a relationship claims, with both ends named.
*
* A label alone says nothing a practitioner can act on: "This Service belongs
* to this Application" has no subject, and a row with no subject is a question
* about something the reader has to go and find. These rows exist precisely
* because nothing above them named the thing.
*/
/**
* What an entity is called, rather than the key it is filed under.
*
* A relationship written in keys beside rows written in names reads as the same
* fact restated: "Service acme-payments belongs to Application marketing-site"
* sat under a row naming Marketing Site Web and Marketing Site, and looked like
* a second copy of it rather than a claim about a Service from a different
* repository entirely.
*/
function nameOf(state, kind, key) {
	const committed = kind === "application" ? state.projection.committed.applications.find((entry) => entry.applicationKey === key)?.name : state.projection.committed.services.find((entry) => entry.serviceKey === key)?.name;
	if (committed !== void 0) return committed;
	const created = kind === "application" ? state.data.createdApplications.find((entry) => entry.applicationKey === key)?.name : void 0;
	if (created !== void 0) return created;
	const field = kind === "application" ? "applicationKey" : "serviceKey";
	for (const candidate of acceptedCandidates(state)) {
		const shape = effectiveKind(state, candidate);
		if (shape.kind !== kind || stringField(shape.payload, field) !== key) continue;
		return stringField(shape.payload, "name");
	}
	return key;
}
/**
* Which Repo a logical Service belongs to, committed or still under review.
*
* Read from the estate first and from the review second, because a Service
* confirmed on an earlier pass is no longer a candidate anywhere: the review
* holds only what is still undecided, so looking there alone would report that
* the most established Services in the estate live nowhere.
*/
function serviceHome(state, serviceKey) {
	const committed = state.projection.committed.services.find((entry) => entry.serviceKey === serviceKey);
	if (committed !== void 0) return committed.owningRepoKeys[0] ?? null;
	for (const unit of state.projection.units) if (unit.candidates.some((candidate) => candidate.candidate.kind === "service" && stringField(candidate.candidate.payload, "serviceKey") === serviceKey)) return unit.repo?.repoKey ?? null;
	return null;
}
/**
* What a relationship's sentence leaves out: whose things it is about, and who
* saw it.
*
* Both are already in the data and neither was on screen, which is what made a
* line like "Service Payments API belongs to Application Marketing Site" read
* as arriving from nowhere while reviewing a repository that contains no
* Payments API. Naming the far end's Repo answers what it is doing here;
* naming where the claim was read answers why this card is the one being asked,
* which for a relationship an infrastructure repository observed is not
* guessable from the sentence at all.
*
* Said only when it is not this repository, since a relationship among a
* repository's own things needs neither.
*/
function relationshipNotes(state, unitKey, candidate) {
	const here = state.projection.units.find((unit) => unit.unitKey === unitKey)?.repo?.repoKey ?? null;
	const notes = [];
	const payload = effectivePayload(state, candidate.candidateId) ?? {};
	const serviceKey = candidate.candidate.kind === "application_service_membership" ? stringField(payload, "serviceKey") : "";
	if (serviceKey.length > 0) {
		const home = serviceHome(state, serviceKey);
		if (home !== null && home !== here) notes.push(`${nameOf(state, "service", serviceKey)} is a Service of ${home}`);
	}
	const cited = [...new Set(candidate.evidence.flatMap((item) => item.kind === "repo_file" ? [item.repoKey] : []))].sort();
	if (here !== null && cited.length > 0 && !cited.includes(here)) notes.push(`Read in ${cited.join(", ")}`);
	return notes;
}
/** The account an `accessed_as` payload says its credential is used in, or null where it says none. */
function accountField(payload) {
	const account = typeof payload === "object" && payload !== null ? payload["account"] : void 0;
	if (typeof account !== "object" || account === null) return null;
	const { provider, accountId } = account;
	return typeof provider === "string" && typeof accountId === "string" ? {
		provider,
		accountId
	} : null;
}
function relationshipSummary(state, candidate) {
	const payload = effectivePayload(state, candidate.candidateId);
	switch (candidate.candidate.kind) {
		case "application_service_membership": return `Service ${nameOf(state, "service", stringField(payload, "serviceKey"))} belongs to Application ${nameOf(state, "application", stringField(payload, "applicationKey"))}`;
		case "implemented_in": return `${endpointKey(payload, "source")} is implemented in ${endpointKey(payload, "target")}`;
		case "deployed_from": return `${endpointKey(payload, "source")} is deployed from ${endpointKey(payload, "target")}`;
		case "accessed_as": {
			const nullable = (field) => {
				const value = stringField(payload, field);
				return value === "" ? null : value;
			};
			return accessedAsEdgeLine({
				provider: stringField(payload, "provider"),
				identityKind: nullable("identityKind"),
				identifier: nullable("identifier"),
				credentialName: nullable("credentialName"),
				credentialKind: nullable("credentialKind"),
				account: accountField(payload)
			});
		}
		case "triggers": return `${endpointKey(payload, "source")} triggers ${endpointKey(payload, "target")} (job ${stringField(payload, "job")})`;
		case "deploys": return endpointKind(payload, "target") === "core_infrastructure" ? `Job ${stringField(payload, "job")} applies ${coreInfrastructureNameByKey(state, endpointKey(payload, "target")).replace(" applied with ", " with ")}` : `${endpointKey(payload, "source")} deploys to ${endpointKey(payload, "target")} (job ${stringField(payload, "job")})`;
		case "delivers_to": return `${endpointKey(payload, "source")} delivers to ${stringField(payload, "name")} (${[stringField(payload, "provider"), stringField(payload, "kind")].filter((word) => word.length > 0).join(" ")})`;
		case "builds": return `${endpointKey(payload, "source")} builds ${endpointKey(payload, "target")} (job ${stringField(payload, "job")})`;
		case "cloud_resource": {
			const appliedWith = stringField(payload, "appliedWith");
			return `${isDeclaredResource(candidate.candidate) ? declaredResourceLabel(candidate.candidate.payload.sourceKind, candidate.candidate.payload.resourceType) : "Cluster"} ${stringField(payload, "name")}, ${articleFor(stringField(payload, "resourceType"))} ${stringField(payload, "resourceType")} declared by ${stringField(payload, "address")} in ${stringField(payload, "root")}${appliedWith === "" ? "" : ` applied with ${appliedWith}`}`;
		}
		case "core_infrastructure": return `Core Infrastructure ${coreInfrastructureName(stringField(payload, "root"), stringField(payload, "appliedWith"))}`;
		case "cloud_account": {
			const accountId = stringField(payload, "accountId");
			const line = citedLineCarrying(candidate, accountId);
			return `${accountName(stringField(payload, "provider"), accountId)}${line === null ? "" : `, per ${line}`}`;
		}
		case "within": {
			if (payload?.["targetKind"] === "cloud_resource") return `${clusterName(state, endpointKey(payload, "source"))} is within ${clusterName(state, stringField(payload, "targetKey"))}`;
			const accountId = stringField(payload, "accountId");
			const line = citedLineCarrying(candidate, accountId);
			return `${clusterName(state, endpointKey(payload, "source"))} is in ${accountName(stringField(payload, "provider"), accountId)}${line === null ? "" : `, per ${line}`}`;
		}
		case "provisioned_for": return `${clusterName(state, endpointKey(payload, "source"))} is declared by Core Infrastructure ${coreInfrastructureNameByKey(state, endpointKey(payload, "target"))}`;
		case "runs_on": return `${endpointKey(payload, "source")} runs on ${clusterName(state, endpointKey(payload, "target"))}`;
		case "connects_to": {
			const detail = payload?.["detail"];
			return `${serviceInstanceNameByKey(state, endpointKey(payload, "source"))} connects to ${clusterName(state, endpointKey(payload, "target"))}${typeof detail?.reference === "string" ? ` through ${detail.reference}` : ""}`;
		}
		case "runs_as":
			if (endpointKind(payload, "source") === "service_instance") return `${serviceInstanceNameByKey(state, endpointKey(payload, "source"))} ${workloadRunsAsLine(stringField(payload, "authorityKind"), stringField(payload, "authorityDisplayName")).replace(/^Runs/, "runs")}`;
			return `${endpointKey(payload, "source")} job ${stringField(payload, "job")} ${runsAsEdgeLine({
				authorityKind: stringField(payload, "authorityKind"),
				identifier: stringField(payload, "authorityDisplayName"),
				accountId: accountOfAuthority(stringField(payload, "authorityKind"), stringField(payload, "authorityDisplayName"))
			}).replace(/^Acts/, "acts")}`;
		default: return candidate.candidate.kind.replaceAll("_", " ");
	}
}
/**
* The cited line that carries a value, as `path:line` and the line itself.
* What established an account is a line a practitioner should read before
* keeping it, since the daemon only checks that the id is there.
*/
function citedLineCarrying(candidate, value) {
	if (value.length === 0) return null;
	const whole = new RegExp(`(?:^|[^A-Za-z0-9_-])${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:[^A-Za-z0-9_-]|$)`, "i");
	for (const item of candidate.evidence) {
		if (item.kind !== "repo_file" || item.snippet === void 0 || !whole.test(item.snippet)) continue;
		const text = item.snippet.trim();
		const shortened = text.length > QUOTED_LINE_LIMIT ? `${text.slice(0, 399)}…` : text;
		return `${item.path}:${String(item.line)} ${shortened}`;
	}
	return null;
}
function articleFor(word) {
	return /^[aeiou]/i.test(word) ? "an" : "a";
}
/** A Core Infrastructure as a practitioner names it: the root, and the configuration it is applied with. */
function coreInfrastructureName(root, appliedWith) {
	return appliedWith === "" ? root : `${root} applied with ${appliedWith}`;
}
/** A cluster's declared name: staged in this review, or committed, or its key where neither says. */
function clusterName(state, key) {
	for (const unit of state.projection.units) for (const candidate of unit.candidates) if (candidate.candidate.kind === "cloud_resource" && candidate.candidate.payload.cloudResourceKey === key) return candidate.candidate.payload.name;
	return state.projection.committed.cloudResources.find((cluster) => cluster.cloudResourceKey === key)?.name ?? key;
}
/** What kind of Execution Surface a key names, staged in this review or committed, or undefined where neither says. */
function surfaceLabelOf(state, key) {
	for (const unit of state.projection.units) for (const candidate of unit.candidates) if (candidate.candidate.kind === "cloud_resource" && candidate.candidate.payload.cloudResourceKey === key) {
		const { sourceKind, resourceType } = candidate.candidate.payload;
		return executionSurfaceLabel(sourceKind, resourceType) ?? resourceType;
	}
	return state.projection.committed.cloudResources.find((cluster) => cluster.cloudResourceKey === key)?.surfaceLabel;
}
function coreInfrastructureByKey(state, key) {
	for (const unit of state.projection.units) for (const candidate of unit.candidates) if (candidate.candidate.kind === "core_infrastructure" && candidate.candidate.payload.coreInfrastructureKey === key) return {
		root: candidate.candidate.payload.root,
		appliedWith: candidate.candidate.payload.appliedWith ?? ""
	};
	const committed = state.projection.committed.coreInfrastructure.find((root) => root.coreInfrastructureKey === key);
	return committed === void 0 ? null : {
		root: committed.root,
		appliedWith: committed.appliedWith
	};
}
/** A Core Infrastructure root by key, as a practitioner names it, staged or committed; its key where neither says. */
function coreInfrastructureNameByKey(state, key) {
	const root = coreInfrastructureByKey(state, key);
	return root === null ? key : coreInfrastructureName(root.root, root.appliedWith);
}
/**
* The relationships no row above already carries, which is what is genuinely
* left for a practitioner to judge on its own terms. Normally empty in
* hierarchy review, and the whole content of an environment one.
*/
function looseRelationships(state, unitKey) {
	const paired = pairedRelationshipIds(state, unitKey);
	const placed = new Set(clusterRows(state, unitKey).map((candidate) => candidate.candidateId));
	return state.projection.units.find((unit) => unit.unitKey === unitKey)?.candidates.filter((candidate) => isDismissible(candidate.candidate.kind) && !paired.has(candidate.candidateId) && !placed.has(candidate.candidateId)) ?? [];
}
/**
* The review units a commit draws from: the ones somebody has actually opened.
*
* A commit used to name every unit in the review, which is why the preview had
* to warn that it wrote repositories nobody had looked at. Confirming the first
* Application and Service is worth something on its own, and a practitioner
* should not have to decide twenty repositories before any of it counts. The
* daemon has always committed only the units the request names; this is the
* browser saying which.
*/
function committingUnitKeys(state) {
	return new Set(state.data.confirmedUnitKeys);
}
/** Whether a change made in one unit belongs to the commit being prepared. */
function inCommit(state, entry) {
	return committingUnitKeys(state).has(entry.originUnitKey);
}
function acceptedCandidates(state) {
	const cached = acceptedByState.get(state);
	if (cached !== void 0) return cached;
	const accepted = deriveAcceptedCandidates(state);
	acceptedByState.set(state, accepted);
	return accepted;
}
function deriveAcceptedCandidates(state) {
	const keptByUnit = state.projection.units.filter((unit) => !isUnitIgnored(state, unit.unitKey)).map((unit) => {
		const away = retypedAway(state, unit.unitKey);
		return {
			unit,
			kept: unit.candidates.filter((candidate) => !away.has(candidate.candidateId) && isIncluded(state, candidate.candidateId))
		};
	});
	const deciding = committingUnitKeys(state);
	const left = [];
	const keptAll = [];
	for (const entry of keptByUnit) {
		if (!deciding.has(entry.unit.unitKey)) continue;
		for (const candidate of entry.unit.candidates) (isIncluded(state, candidate.candidateId) ? keptAll : left).push(candidate);
	}
	const committed = state.projection.committed;
	const minus = (dropped, keeping) => new Set([...dropped].filter((key) => !keeping.has(key)));
	const withdrawnEnvironments = minus(keysOf(state, left, "environment", "environmentKey"), /* @__PURE__ */ new Set([...committed.environments.map((environment) => environment.environmentKey), ...keysOf(state, keptAll, "environment", "environmentKey")]));
	const withdrawnCoreInfrastructure = minus(keysOf(state, left, "core_infrastructure", "coreInfrastructureKey"), /* @__PURE__ */ new Set([...committed.coreInfrastructure.map((root) => root.coreInfrastructureKey), ...keysOf(state, keptAll, "core_infrastructure", "coreInfrastructureKey")]));
	const instanceSurvives = (candidate) => {
		if (candidate.candidate.kind !== "service_instance") return true;
		const payload = effectivePayload(state, candidate.candidateId);
		return !withdrawnEnvironments.has(stringField(payload, "environmentKey")) && !withdrawnCoreInfrastructure.has(stringField(payload, "coreInfrastructureKey"));
	};
	const survivingInstances = /* @__PURE__ */ new Set([...committed.serviceInstanceKeys, ...keysOf(state, keptAll.filter(instanceSurvives), "service_instance", "serviceInstanceKey")]);
	const droppedInstances = /* @__PURE__ */ new Set([...keysOf(state, left, "service_instance", "serviceInstanceKey"), ...keysOf(state, keptAll.filter((candidate) => !instanceSurvives(candidate)), "service_instance", "serviceInstanceKey")]);
	const withdrawn = {
		services: minus(keysOf(state, left, "service", "serviceKey"), /* @__PURE__ */ new Set([...committed.services.map((service) => service.serviceKey), ...keysOf(state, keptAll, "service", "serviceKey")])),
		applications: minus(keysOf(state, left, "application", "applicationKey"), /* @__PURE__ */ new Set([...committed.applications.map((application) => application.applicationKey), ...keysOf(state, keptAll, "application", "applicationKey")])),
		environments: withdrawnEnvironments,
		instances: minus(droppedInstances, survivingInstances),
		pipelines: minus(keysOf(state, left, "pipeline", "pipelineKey"), /* @__PURE__ */ new Set([...committed.pipelineKeys, ...keysOf(state, keptAll, "pipeline", "pipelineKey")])),
		clusters: minus(keysOf(state, left, "cloud_resource", "cloudResourceKey"), /* @__PURE__ */ new Set([...committed.cloudResources.map((cluster) => cluster.cloudResourceKey), ...keysOf(state, keptAll, "cloud_resource", "cloudResourceKey")])),
		coreInfrastructure: withdrawnCoreInfrastructure,
		deployedFrom: withdrawnDeployedFrom(state, left, keptAll)
	};
	return keptByUnit.flatMap((entry) => deciding.has(entry.unit.unitKey) ? entry.kept.filter((candidate) => instanceSurvives(candidate) && !namesWithdrawn(state, candidate, withdrawn)) : entry.kept);
}
/**
* The `deployed_from` this commit leaves out while nothing it keeps says the
* same, so the `deploys` into that target from the Repo's Pipelines go with
* it, as the daemon's commit plan dismisses them. A committed row keeps its
* pair as an included copy does: a Team download commits one without a
* discovery decision, so a scan can offer that pair again to untick.
*/
function withdrawnDeployedFrom(state, left, kept) {
	const pairs = (candidates) => new Set(candidates.filter((candidate) => candidate.candidate.kind === "deployed_from").map((candidate) => {
		const payload = effectivePayload(state, candidate.candidateId);
		return `${endpointKind(payload, "source")}:${endpointKey(payload, "source")}\u0000${endpointKey(payload, "target")}`;
	}));
	const keeping = pairs(kept);
	for (const entry of state.projection.committed.deployedFrom) keeping.add(`${entry.source.kind}:${entry.source.key}\u0000${entry.repoKey}`);
	const withdrawn = /* @__PURE__ */ new Map();
	for (const pair of pairs(left)) {
		if (keeping.has(pair)) continue;
		const [target = "", repoKey = ""] = pair.split("\0");
		withdrawn.set(target, (withdrawn.get(target) ?? /* @__PURE__ */ new Set()).add(repoKey));
	}
	return withdrawn;
}
function keysOf(state, candidates, kind, field) {
	return new Set(candidates.filter((candidate) => candidate.candidate.kind === kind).map((candidate) => stringField(effectivePayload(state, candidate.candidateId), field)).filter((key) => key.length > 0));
}
/**
* Whether this candidate names something the commit no longer writes.
*
* Read from the effective payload, never the discovered one: the daemon
* applies a practitioner's edits before running this same cascade, and an
* `applicationKey` or `environmentKey` is editable. Reading the raw payload
* withdrew a membership the practitioner had already repointed elsewhere, and
* because a commit carries edits only for candidates it draws from, the
* repointing went with it: the correction still on screen never reached the
* daemon at all.
*/
function namesWithdrawn(state, candidate, withdrawn) {
	const kind = candidate.candidate.kind;
	const payload = effectivePayload(state, candidate.candidateId) ?? {};
	if (kind === "application_service_membership") return withdrawn.services.has(stringField(payload, "serviceKey")) || withdrawn.applications.has(stringField(payload, "applicationKey"));
	if (kind === "accessed_as") return withdrawn.environments.has(stringField(payload, "environmentKey"));
	if (kind === "runs_on") return withdrawn.instances.has(endpointKey(payload, "source")) || withdrawn.clusters.has(endpointKey(payload, "target"));
	if (kind === "runs_as" && endpointKind(payload, "source") === "service_instance") return withdrawn.instances.has(endpointKey(payload, "source"));
	if (kind === "within") return withdrawn.clusters.has(endpointKey(payload, "source")) || payload["targetKind"] === "cloud_resource" && withdrawn.clusters.has(stringField(payload, "targetKey"));
	if (kind === "connects_to") return withdrawn.instances.has(endpointKey(payload, "source")) || withdrawn.clusters.has(endpointKey(payload, "target"));
	if (kind === "provisioned_for") return withdrawn.clusters.has(endpointKey(payload, "source")) || withdrawn.coreInfrastructure.has(endpointKey(payload, "target"));
	if (kind === "implemented_in" || kind === "deployed_from") {
		const source = payload["source"];
		const key = typeof source?.key === "string" ? source.key : "";
		if (source?.kind === "service") return withdrawn.services.has(key);
		if (source?.kind === "application") return withdrawn.applications.has(key);
		if (source?.kind === "environment") return withdrawn.environments.has(key);
		if (source?.kind === "service_instance") return withdrawn.instances.has(key);
	}
	if (kind === "triggers" || kind === "deploys" || kind === "delivers_to" || kind === "builds" || kind === "runs_as") {
		const source = payload["source"];
		if (typeof source?.key === "string" && withdrawn.pipelines.has(source.key)) return true;
		if (kind === "triggers") {
			const target = payload["target"];
			if (typeof target?.key === "string" && withdrawn.pipelines.has(target.key)) return true;
		}
		if (kind === "deploys") {
			const target = payload["target"];
			const targetKey = typeof target?.key === "string" ? target.key : "";
			if (target?.kind === "environment" && withdrawn.environments.has(targetKey)) return true;
			if (target?.kind === "service_instance" && withdrawn.instances.has(targetKey)) return true;
			if (target?.kind === "core_infrastructure" && withdrawn.coreInfrastructure.has(targetKey)) return true;
			if (deploysFromWithdrawnRepo(state, payload, withdrawn.deployedFrom)) return true;
		}
		if (kind === "builds") {
			const target = payload["target"];
			if (typeof target?.key === "string" && withdrawn.services.has(target.key)) return true;
		}
	}
	return false;
}
/**
* What this commit would write: the pending candidates from the units it names.
*
* Distinct from everything pending, because a review holds every unit's
* candidates while an add finishes only the part somebody has worked through.
*/
function committingCandidates(state) {
	const committing = committingUnitKeys(state);
	return acceptedCandidates(state).filter((candidate) => committing.has(unitOf(state, candidate.candidateId)?.unitKey ?? ""));
}
function effectiveKind(state, candidate) {
	return {
		kind: candidate.candidate.kind,
		payload: effectivePayload(state, candidate.candidateId) ?? {}
	};
}
/**
* The Application and logical Service hierarchy the current decisions would
* commit. A practitioner deciding candidate by candidate cannot otherwise tell
* what shape the estate is about to take, and the shape is what they are
* accountable for.
*
* An Application appears only while something gives it content. One left behind
* because the Services that named it were dismissed or placed elsewhere is an
* empty row nobody asked for, created purely from a membership that no longer
* exists, so it disappears from the preview and from the commit alike.
*/
function draftHierarchy(state) {
	const accepted = acceptedCandidates(state);
	const names = /* @__PURE__ */ new Map();
	const serviceNames = /* @__PURE__ */ new Map();
	const memberships = /* @__PURE__ */ new Map();
	const implemented = /* @__PURE__ */ new Map();
	for (const application of state.projection.committed.applications) names.set(application.applicationKey, application.name);
	for (const service of state.projection.committed.services) serviceNames.set(service.serviceKey, service.name);
	for (const created of state.data.createdApplications) names.set(created.applicationKey, created.name);
	const committedApplicationNames = new Map(state.projection.committed.applications.map((application) => [application.applicationKey, application.name]));
	const committedServiceNames = new Map(state.projection.committed.services.map((service) => [service.serviceKey, service.name]));
	const typedApplicationNames = /* @__PURE__ */ new Set();
	const typedServiceNames = /* @__PURE__ */ new Set();
	const settle = (target, typed, key, committedName, discovered, effective) => {
		const settled = settledTopologyName({
			committedName,
			discoveredName: typeof discovered === "string" ? discovered : effective,
			effectiveName: effective
		});
		if (settled.explicit) {
			typed.add(key);
			target.set(key, settled.name);
		} else if (!typed.has(key)) target.set(key, settled.name);
	};
	for (const candidate of accepted) {
		const { kind, payload } = effectiveKind(state, candidate);
		const unitKey = unitOf(state, candidate.candidateId)?.unitKey ?? "";
		const discoveredName = candidate.candidate.payload.name;
		if (kind === "application") {
			const key = stringField(payload, "applicationKey");
			settle(names, typedApplicationNames, key, committedApplicationNames.get(key), discoveredName, stringField(payload, "name"));
		}
		if (kind === "service") {
			const key = stringField(payload, "serviceKey");
			settle(serviceNames, typedServiceNames, key, committedServiceNames.get(key), discoveredName, stringField(payload, "name"));
		}
		if (kind === "application_service_membership") {
			const applicationKey = stringField(payload, "applicationKey");
			const serviceKey = stringField(payload, "serviceKey");
			const services = memberships.get(applicationKey) ?? /* @__PURE__ */ new Map();
			const units = services.get(serviceKey) ?? /* @__PURE__ */ new Set();
			units.add(unitKey);
			services.set(serviceKey, units);
			memberships.set(applicationKey, services);
		}
		if (kind === "implemented_in") {
			const source = payload["source"];
			if (source?.kind === "application" && typeof source.key === "string") {
				const units = implemented.get(source.key) ?? /* @__PURE__ */ new Set();
				units.add(unitKey);
				implemented.set(source.key, units);
			}
		}
	}
	const acceptedIds = new Set(accepted.map((candidate) => candidate.candidateId));
	for (const placement of state.data.placements) {
		if (placement.relationship !== "service_membership") continue;
		if (!acceptedIds.has(placement.candidateId)) continue;
		const payload = effectivePayload(state, placement.candidateId);
		const serviceKey = stringField(payload, "serviceKey");
		if (!serviceNames.has(serviceKey)) serviceNames.set(serviceKey, stringField(payload, "name"));
		const services = memberships.get(placement.applicationKey) ?? /* @__PURE__ */ new Map();
		const units = services.get(serviceKey) ?? /* @__PURE__ */ new Set();
		units.add(placement.originUnitKey);
		services.set(serviceKey, units);
		memberships.set(placement.applicationKey, services);
	}
	for (const unit of state.projection.units) {
		if (isUnitIgnored(state, unit.unitKey)) continue;
		for (const applicationKey of answeredImplementations(state, unit.unitKey)) {
			const units = implemented.get(applicationKey) ?? /* @__PURE__ */ new Set();
			units.add(unit.unitKey);
			implemented.set(applicationKey, units);
		}
	}
	for (const created of state.data.createdServices) {
		if (fromIgnoredUnit(state, created)) continue;
		const services = memberships.get(created.applicationKey) ?? /* @__PURE__ */ new Map();
		services.set(`created:${created.repoKey}`, /* @__PURE__ */ new Set([created.originUnitKey]));
		serviceNames.set(`created:${created.repoKey}`, created.name);
		memberships.set(created.applicationKey, services);
	}
	const proposedBy = /* @__PURE__ */ new Map();
	for (const candidate of accepted) {
		if (candidate.candidate.kind !== "application") continue;
		const applicationKey = stringField(effectivePayload(state, candidate.candidateId), "applicationKey");
		const unitKey = unitOf(state, candidate.candidateId)?.unitKey;
		if (applicationKey.length === 0 || unitKey === void 0) continue;
		const units = proposedBy.get(applicationKey) ?? /* @__PURE__ */ new Set();
		units.add(unitKey);
		proposedBy.set(applicationKey, units);
	}
	const offeredContent = applicationsOfferedContent(state.projection.units.filter((unit) => !(isUnitIgnored(state, unit.unitKey) && committingUnitKeys(state).has(unit.unitKey))));
	const applicationKeys = /* @__PURE__ */ new Set([...memberships.keys(), ...implemented.keys()]);
	for (const [applicationKey] of proposedBy) if (!offeredContent.has(applicationKey)) applicationKeys.add(applicationKey);
	return [...applicationKeys].sort().map((applicationKey) => {
		const services = [...(memberships.get(applicationKey) ?? /* @__PURE__ */ new Map()).entries()].sort(([left], [right]) => left.localeCompare(right)).map(([serviceKey, units]) => ({
			serviceKey: serviceKey.startsWith("created:") ? null : serviceKey,
			name: serviceNames.get(serviceKey) ?? serviceKey,
			sourceUnitKeys: [...units].sort()
		}));
		return {
			applicationKey,
			name: names.get(applicationKey) ?? applicationKey,
			named: names.has(applicationKey),
			createdDuringReview: state.data.createdApplications.some((created) => created.applicationKey === applicationKey),
			implementedDirectly: implemented.has(applicationKey),
			services,
			sourceUnitKeys: [.../* @__PURE__ */ new Set([
				...implemented.get(applicationKey) ?? [],
				...services.flatMap((service) => service.sourceUnitKeys),
				...proposedBy.get(applicationKey) ?? []
			])].sort()
		};
	});
}
/**
* Every repository in this review, with what it is said to hold.
*
* The shape panel is Application-rooted, so a repository holding nothing
* logical — infrastructure or tooling, which is one of the three answers —
* contributed no line to it and vanished, while the commit still wrote its
* role. Whether it also carries infrastructure as code has the same problem
* from the other end: the answer decides the role that commits and appeared
* nowhere in the shape a practitioner is accountable for.
*
* Environment review has no repositories to list, and its units are not repos.
*/
function draftRepositories(state) {
	if (state.projection.reviewScope !== "hierarchy") return [];
	return state.projection.units.map((unit) => {
		const categories = unitCategories(state, unit.unitKey);
		const settled = settledRepoRole(state, unit.unitKey);
		const holds = settled !== null ? describeRepoRole(settled) : categories.hasApplication && categories.hasService ? "an Application and a Service" : categories.hasApplication ? "an Application" : categories.hasService ? "a Service" : categories.hasIac ? "infrastructure only" : categories.hasPipelines ? "Pipelines only" : "nothing logical";
		return {
			unitKey: unit.unitKey,
			name: unit.repo?.name ?? unit.label,
			holds,
			hasIac: settled === null ? categories.hasIac : false,
			ignored: isUnitIgnored(state, unit.unitKey)
		};
	});
}
function draftReviewCounts(state) {
	const units = state.projection.units;
	const candidates = units.flatMap((unit) => unit.candidates);
	const offered = [...offeredParkedRows(state.projection).values()];
	return {
		totalUnits: units.length,
		reviewedUnits: state.data.reviewedUnitKeys.length,
		ignoredUnits: units.filter((unit) => isUnitIgnored(state, unit.unitKey)).length,
		needsAttentionUnits: units.filter((unit) => unit.status === "needs_attention").length,
		committableCandidates: committingCandidates(state).length + offered.filter((row) => committingUnitKeys(state).has(row.unitKey) && parkedRowStatus(state, row.candidateId) === "included").length,
		dismissedCandidates: candidates.filter((candidate) => isExcludableKind(candidate.candidate.kind) && !isIncluded(state, candidate.candidateId)).length + offered.filter((row) => parkedRowStatus(state, row.candidateId) === "unticked").length
	};
}
/**
* What one repository has to resolve before a practitioner moves on from it.
*
* Asked as though it were already confirmed, because that is what moving on
* does. Blockers are scoped to what a commit carries, so asking about a
* repository nobody has confirmed yet answers "nothing" every time: the card
* said all was well, moving on was offered, and the problem appeared afterwards
* against a repository the practitioner had already left.
*
* Answered this way, a repository cannot be confirmed into a state that blocks
* the commit, which is what makes the card the only place any of this has to be
* reported.
*/
function unitBlockers(state, unitKey) {
	return draftBlockers(markUnitConfirmed(state, unitKey)).filter((blocker) => blocker.unitKey === unitKey && blocker.awaitsAnotherRepository !== true);
}
/**
* What stands between this draft and a commit, each naming where to go back to.
* Shown instead of the summary while any remain: a commit is atomic and
* irreversible, so nothing is sent while something in it is known to be wrong.
*/
function draftBlockers(state) {
	const blockers = [];
	const units = state.projection.units.filter((unit) => committingUnitKeys(state).has(unit.unitKey));
	for (const unit of units) {
		if (isUnitIgnored(state, unit.unitKey)) continue;
		const repo = unit.repo;
		if (repo?.requiresIdentityResolution !== true) continue;
		blockers.push({
			message: `${repo.name} was recorded with no remote, so its facts cannot be committed: scan it again from a checkout with a remote, or ignore it.`,
			unitKey: unit.unitKey,
			resolves: "rescan"
		});
	}
	for (const unit of units) {
		if (unit.repo === null || isUnitIgnored(state, unit.unitKey)) continue;
		if (roleFor(unitCategories(state, unit.unitKey)) !== null) continue;
		if (settledRepoRole(state, unit.unitKey) !== null) continue;
		blockers.push({
			message: `Nothing is selected for ${unit.repo.name}. Say what it holds, or ignore the repository.`,
			unitKey: unit.unitKey,
			resolves: "role"
		});
	}
	for (const unit of units) {
		const repo = unit.repo;
		if (repo === null || isUnitIgnored(state, unit.unitKey) || settledRepoRole(state, unit.unitKey) !== null) continue;
		if (roleFor(unitCategories(state, unit.unitKey)) !== "pipeline") continue;
		const included = unit.candidates.some((candidate) => candidate.candidate.kind === "pipeline" && isIncluded(state, candidate.candidateId));
		const committed = state.projection.committed.pipelineKeys.some((key) => key.startsWith(`${repo.repoKey}::`));
		if (included || committed) continue;
		blockers.push({
			message: `${repo.name} is said to hold only Pipelines, and none of its Pipelines is included. Tick one, or untick Pipelines.`,
			unitKey: unit.unitKey,
			resolves: "role"
		});
	}
	for (const candidate of committingCandidates(state)) {
		if (candidate.candidate.kind !== "service" && candidate.candidate.kind !== "application") continue;
		const unit = unitOf(state, candidate.candidateId);
		if (unit === void 0 || isUnitIgnored(state, unit.unitKey)) continue;
		if (!units.some((entry) => entry.unitKey === unit.unitKey)) continue;
		const name = stringField(effectivePayload(state, candidate.candidateId), "name");
		if (name.trim().length === 0) {
			blockers.push({
				message: candidate.candidate.kind === "service" ? "A logical Service needs a name. Give this one a name, or say this repository holds something else." : "An Application needs a name. Give this one a name, or say this repository holds something else.",
				unitKey: unit.unitKey,
				candidateId: candidate.candidateId
			});
			continue;
		}
		if (candidate.candidate.kind === "application") {
			const renameError = applicationRenameError(state, candidate.candidateId, name);
			if (renameError !== null) blockers.push({
				message: renameError,
				unitKey: unit.unitKey,
				candidateId: candidate.candidateId
			});
		}
	}
	const withdrawnBy = (kind, key, namedFrom) => units.filter((unit) => unit.unitKey !== namedFrom && unit.candidates.some((candidate) => candidate.candidate.kind === ENDPOINT_SHAPES[kind].kind && stringField(effectivePayload(state, candidate.candidateId), ENDPOINT_SHAPES[kind].keyField) === key && (isUnitIgnored(state, unit.unitKey) || !isIncluded(state, candidate.candidateId) || isRetypedAway(state, candidate.candidateId))));
	const withdrawalBlockers = (kind, key, namedFrom, subject) => {
		const name = namedFrom.repo?.name ?? namedFrom.label;
		return withdrawnBy(kind, key, namedFrom.unitKey).map((unit) => ({
			message: `This repository's answer withdraws ${kind} ${key}, but ${subject} in ${name} still names it. Keep the ${kind} here, or go back to ${name} and change that first.`,
			unitKey: unit.unitKey
		}));
	};
	const acceptedIds = new Set(acceptedCandidates(state).map((candidate) => candidate.candidateId));
	const placedServiceKeys = /* @__PURE__ */ new Set([
		...state.projection.committed.services.map((service) => service.serviceKey),
		...acceptedCandidates(state).filter((candidate) => candidate.candidate.kind === "application_service_membership").map((candidate) => stringField(effectivePayload(state, candidate.candidateId), "serviceKey")),
		...state.data.placements.filter((placement) => placement.relationship === "service_membership").map((placement) => stringField(effectivePayload(state, placement.candidateId) ?? {}, "serviceKey"))
	]);
	for (const unit of units) {
		if (isUnitIgnored(state, unit.unitKey)) continue;
		for (const candidate of committingCandidates(state)) {
			if (candidate.candidate.kind !== "service") continue;
			if (unitOf(state, candidate.candidateId)?.unitKey !== unit.unitKey) continue;
			const payload = effectivePayload(state, candidate.candidateId);
			const serviceKey = stringField(payload, "serviceKey");
			if (placedServiceKeys.has(serviceKey)) continue;
			if (sameAsOf(state, candidate.candidateId) !== void 0) continue;
			blockers.push({
				message: `Every Service belongs to an Application, and "${stringField(payload, "name")}" has none. Choose one in "Belongs to Application", or type a new name there.`,
				unitKey: unit.unitKey,
				candidateId: candidate.candidateId,
				resolves: "application"
			});
			for (const membership of unit.candidates) {
				if (membership.candidate.kind !== "application_service_membership") continue;
				if (!isIncluded(state, membership.candidateId) || isRetypedAway(state, membership.candidateId)) continue;
				if (acceptedIds.has(membership.candidateId)) continue;
				const membershipPayload = effectivePayload(state, membership.candidateId);
				if (stringField(membershipPayload, "serviceKey") !== serviceKey) continue;
				blockers.push(...withdrawalBlockers("Application", stringField(membershipPayload, "applicationKey"), unit, `Service "${stringField(payload, "name")}"`));
			}
		}
	}
	for (const unit of units) {
		if (unit.repo === null || isUnitIgnored(state, unit.unitKey)) continue;
		if ((state.data.repoDecisions.find((decision) => decision.unitKey === unit.unitKey)?.categories)?.hasService !== true) continue;
		if (unit.candidates.some((candidate) => candidate.candidate.kind === "service")) continue;
		if (repoHasLogicalService(state, unit.unitKey, unit.repo.repoKey)) continue;
		blockers.push({
			message: `${unit.repo.name} is answered as holding a Service, and none has been added. Give it a name and an Application under "Belongs to Application", then press Add.`,
			unitKey: unit.unitKey,
			resolves: "service"
		});
	}
	const applications = committableApplicationKeys(state);
	const services = /* @__PURE__ */ new Set([...state.projection.committed.services.map((service) => service.serviceKey), ...committingCandidates(state).filter((candidate) => candidate.candidate.kind === "service").map((candidate) => stringField(effectivePayload(state, candidate.candidateId), "serviceKey"))]);
	const environments = /* @__PURE__ */ new Set([...state.projection.committed.environments.map((environment) => environment.environmentKey), ...committingCandidates(state).filter((candidate) => candidate.candidate.kind === "environment").map((candidate) => stringField(effectivePayload(state, candidate.candidateId), "environmentKey"))]);
	const elsewhereInReview = (kind, key) => acceptedCandidates(state).some((entry) => {
		const shape = effectiveKind(state, entry);
		return shape.kind === ENDPOINT_SHAPES[kind].kind && stringField(shape.payload, ENDPOINT_SHAPES[kind].keyField) === key;
	});
	const endpointBlocker = (subject, kind, key, unitKey, candidateId, dependent = subject) => {
		const waiting = elsewhereInReview(kind, key);
		const own = {
			message: waiting ? `${subject} names ${kind} ${key}, which another repository in this review contributes. Confirm that one too before committing.` : `${subject} names ${kind} ${key}, which nothing in this commit creates.`,
			unitKey,
			...candidateId === void 0 ? {} : { candidateId },
			...waiting ? { awaitsAnotherRepository: true } : {}
		};
		const namedFrom = units.find((unit) => unit.unitKey === unitKey);
		return waiting || namedFrom === void 0 ? [own] : [own, ...withdrawalBlockers(kind, key, namedFrom, dependent)];
	};
	const dependentOf = (candidate) => {
		const { kind, payload } = effectiveKind(state, candidate);
		if (kind === "application_service_membership") {
			const serviceKey = stringField(payload, "serviceKey");
			const service = unitOf(state, candidate.candidateId)?.candidates.find((entry) => entry.candidate.kind === "service" && stringField(effectivePayload(state, entry.candidateId), "serviceKey") === serviceKey);
			return `Service "${service === void 0 ? serviceKey : stringField(effectivePayload(state, service.candidateId), "name")}"`;
		}
		if (kind === "service") return `Service "${stringField(payload, "name")}"`;
		if (kind === "environment") return `Environment "${stringField(payload, "name")}"`;
		if (kind === "service_instance") return `Service Instance "${stringField(payload, "name")}"`;
		return `A ${kind} candidate`;
	};
	const unresolved = (candidate, kind, key) => endpointBlocker(`A ${candidate.candidate.kind} candidate`, kind, key, unitOf(state, candidate.candidateId)?.unitKey ?? "", candidate.candidateId, dependentOf(candidate));
	for (const placement of state.data.placements) {
		if (!committingUnitKeys(state).has(placement.originUnitKey)) continue;
		if (isUnitIgnored(state, placement.originUnitKey)) continue;
		if (isRetypedAway(state, placement.candidateId)) continue;
		const targetKind = placement.relationship === "instantiated_from" ? "logical Service" : "Application";
		const targetKey = placement.relationship === "instantiated_from" ? placement.serviceKey : placement.applicationKey;
		if ((placement.relationship === "instantiated_from" ? services : applications).has(targetKey)) continue;
		const placed = candidateById(state, placement.candidateId);
		if (placed === void 0) {
			blockers.push({
				message: `A placement names ${targetKind} ${targetKey}, which nothing in this commit creates.`,
				unitKey: placement.originUnitKey
			});
			continue;
		}
		blockers.push(...unresolved(placed, targetKind, targetKey));
	}
	for (const created of state.data.createdServices) {
		if (!committingUnitKeys(state).has(created.originUnitKey)) continue;
		if (isUnitIgnored(state, created.originUnitKey)) continue;
		if (applications.has(created.applicationKey)) continue;
		blockers.push(...endpointBlocker("A created logical Service", "Application", created.applicationKey, created.originUnitKey, void 0, `created Service "${created.name}"`));
	}
	for (const candidate of committingCandidates(state)) {
		const { kind, payload } = effectiveKind(state, candidate);
		if (kind === "application_service_membership") {
			const applicationKey = stringField(payload, "applicationKey");
			const serviceKey = stringField(payload, "serviceKey");
			if (!applications.has(applicationKey)) blockers.push(...unresolved(candidate, "Application", applicationKey));
			if (!services.has(serviceKey)) blockers.push(...unresolved(candidate, "logical Service", serviceKey));
		}
		if (kind === "service_instance" && stringField(payload, "coreInfrastructureKey").length === 0) {
			const environmentKey = stringField(payload, "environmentKey");
			if (!environments.has(environmentKey)) blockers.push(...unresolved(candidate, "Environment", environmentKey));
		}
		if (kind === "environment") {
			const applicationKey = legacyTargetKey(payload, "application");
			if (applicationKey !== null && !applications.has(applicationKey)) blockers.push(...unresolved(candidate, "Application", applicationKey));
		}
		if (kind === "service_instance") {
			const serviceKey = legacyTargetKey(payload, "logicalService");
			if (serviceKey !== null && !services.has(serviceKey)) blockers.push(...unresolved(candidate, "logical Service", serviceKey));
		}
	}
	return blockers;
}
/**
* The commit request this draft would send: the changes a practitioner made,
* never an enumeration of what they agreed with. The daemon derives what is
* committed by applying these to the candidates currently reviewable, so a
* request cannot disagree with the projection it was made against.
*/
function commitRequestFor(state) {
	const accepted = new Set(committingCandidates(state).map((candidate) => candidate.candidateId));
	const committing = committingUnitKeys(state);
	const known = knownApplicationKeys(state);
	return {
		reviewScope: state.projection.reviewScope,
		units: state.projection.units.filter((unit) => committing.has(unit.unitKey)).map((unit) => ({
			unitKey: unit.unitKey,
			projectionToken: unit.projectionToken
		})),
		edits: state.data.edits.filter((edit) => accepted.has(edit.candidateId)).map((edit) => ({
			candidateId: edit.candidateId,
			payload: edit.payload
		})),
		dismissals: state.projection.units.filter((unit) => committing.has(unit.unitKey) && !isUnitIgnored(state, unit.unitKey)).flatMap((unit) => {
			const away = retypedAway(state, unit.unitKey);
			return unit.candidates.filter((candidate) => isExcludableKind(candidate.candidate.kind) && !away.has(candidate.candidateId) && (isHeldWithName(candidate.candidate, state.projection) ? heldPlacementDismissed(state.data, candidate) : !isIncluded(state, candidate.candidateId)));
		}).map((candidate) => ({ candidateId: candidate.candidateId })).concat([...offeredParkedRows(state.projection).values()].filter((row) => committing.has(row.unitKey) && !isUnitIgnored(state, row.unitKey) && isDismissed(state, row.candidateId)).map((row) => ({ candidateId: row.candidateId }))),
		createdApplications: state.data.createdApplications.filter((created) => draftHierarchy(state).some((application) => application.applicationKey === created.applicationKey && application.sourceUnitKeys.some((unitKey) => committing.has(unitKey)))).map((created) => ({
			applicationKey: created.applicationKey,
			name: created.name
		})),
		createdServices: state.data.createdServices.filter((created) => inCommit(state, created) && !fromIgnoredUnit(state, created)).map((created) => ({
			repoKey: created.repoKey,
			applicationKey: created.applicationKey,
			name: created.name
		})),
		placements: state.data.placements.filter((placement) => inCommit(state, placement) && !fromIgnoredUnit(state, placement) && !isRetypedAway(state, placement.candidateId)).map((placement) => placement.relationship === "instantiated_from" ? {
			candidateId: placement.candidateId,
			relationship: placement.relationship,
			serviceKey: placement.serviceKey
		} : placement.relationship === "placed_under" ? {
			candidateId: placement.candidateId,
			relationship: placement.relationship,
			applicationKey: placement.applicationKey
		} : {
			candidateId: placement.candidateId,
			applicationKey: placement.applicationKey
		}),
		assertedApplications: [...new Set(state.data.assertedApplicationKeys.filter((entry) => inCommit(state, entry) && !fromIgnoredUnit(state, entry) && known.has(entry.applicationKey)).map((entry) => entry.applicationKey))].map((applicationKey) => ({ applicationKey })),
		chosenSurfaces: committingChosenSurfaces(state).map((entry) => entry.named === true ? {
			serviceInstanceKey: entry.serviceInstanceKey,
			namedSurface: {
				environmentKey: entry.originUnitKey,
				cloudResourceKey: entry.cloudResourceKey
			}
		} : {
			serviceInstanceKey: entry.serviceInstanceKey,
			cloudResourceKey: entry.cloudResourceKey
		}),
		namedSurfaces: state.data.namedSurfaces.filter((entry) => committing.has(entry.originUnitKey) && surfaceNeedingName(state.projection, entry.cloudResourceKey) !== void 0).map((entry) => ({
			environmentKey: entry.originUnitKey,
			cloudResourceKey: entry.cloudResourceKey,
			values: [...entry.values]
		})),
		setAsidePlacements: state.data.setAsidePlacements.filter((entry) => committing.has(entry.originUnitKey)).map((entry) => ({ candidateId: entry.candidateId })),
		sameAs: state.data.sameAs.filter((entry) => committing.has(entry.originUnitKey) && accepted.has(entry.candidateId)).map((entry) => ({
			candidateId: entry.candidateId,
			key: entry.key
		})),
		removedAliases: state.data.removedAliases.filter((entry) => committing.has(entry.originUnitKey)).map((entry) => ({
			kind: entry.kind,
			key: entry.key,
			alias: entry.alias
		})),
		suppliedJobs: state.data.suppliedJobs.filter((entry) => committing.has(entry.originUnitKey)).map((entry) => ({
			pipelineKey: entry.pipelineKey,
			kind: entry.kind,
			job: entry.job,
			...entry.stage === void 0 ? {} : { stage: entry.stage },
			target: entry.target,
			...entry.tagScheme === void 0 ? {} : { tagScheme: entry.tagScheme }
		})),
		deletedJobs: state.data.deletedJobs.filter((entry) => committing.has(entry.originUnitKey)).map(({ kind, pipelineKey, target, job }) => ({
			kind,
			pipelineKey,
			target,
			job
		})),
		repoDecisions: [...state.data.repoDecisions, ...[...committing].filter((unitKey) => isUnitIgnored(state, unitKey) && !state.data.repoDecisions.some((decision) => decision.unitKey === unitKey)).map((unitKey) => ({
			unitKey,
			originUnitKey: unitKey
		}))].filter((decision) => committing.has(decision.unitKey)).map((decision) => ({
			unitKey: decision.unitKey,
			...isUnitIgnored(state, decision.unitKey) ? { ignored: true } : {},
			...decision.categories === void 0 ? {} : { holds: {
				application: decision.categories.hasApplication,
				service: decision.categories.hasService,
				iac: decision.categories.hasIac,
				pipelines: decision.categories.hasPipelines
			} },
			...decision.role === void 0 ? {} : { role: decision.role }
		}))
	};
}
/**
* Picks up a draft left by switching stages, against the projection the stage
* reloaded with. A unit whose token moved, or that is gone, is reloaded the
* way a stale commit reloads it; every other unit keeps its work.
*/
function resumeDraft(kept, unordered) {
	const reloaded = inReviewOrder(unordered);
	const tokens = new Map(reloaded.units.map((unit) => [unit.unitKey, unit.projectionToken]));
	return applyStaleReload(kept, reloaded, kept.projection.units.filter((unit) => tokens.get(unit.unitKey) !== unit.projectionToken).map((unit) => unit.unitKey));
}
/**
* Reloads the review units a rejection named, keeping every overlay on the
* units it did not. Per-unit tokens are what make this mechanical rather than
* hand-waving: a rejection says which units moved, those reload, and every
* other unit keeps its work.
*/
function applyStaleReload(state, unordered, staleUnitKeys) {
	const reloaded = inReviewOrder(unordered);
	const stale = new Set(staleUnitKeys);
	const survivingCandidateIds = /* @__PURE__ */ new Set([...reloaded.units.filter((unit) => !stale.has(unit.unitKey)).flatMap((unit) => unit.candidates.map((candidate) => candidate.candidateId)), ...[...offeredParkedRows(reloaded).values()].filter((row) => !stale.has(row.unitKey)).map((row) => row.candidateId)]);
	const keptFromUnstale = (entries) => entries.filter((entry) => !stale.has(entry.originUnitKey));
	return {
		projection: reloaded,
		data: {
			edits: keptFromUnstale(state.data.edits).filter((edit) => survivingCandidateIds.has(edit.candidateId)),
			dismissals: keptFromUnstale(state.data.dismissals).filter((entry) => survivingCandidateIds.has(entry.candidateId)),
			inclusions: keptFromUnstale(state.data.inclusions).filter((entry) => survivingCandidateIds.has(entry.candidateId)),
			createdApplications: keptFromUnstale(state.data.createdApplications),
			createdServices: keptFromUnstale(state.data.createdServices),
			placements: keptFromUnstale(state.data.placements).filter((entry) => survivingCandidateIds.has(entry.candidateId)),
			assertedApplicationKeys: keptFromUnstale(state.data.assertedApplicationKeys),
			chosenSurfaces: keptFromUnstale(state.data.chosenSurfaces),
			namedSurfaces: keptFromUnstale(state.data.namedSurfaces),
			setAsidePlacements: keptFromUnstale(state.data.setAsidePlacements).filter((entry) => survivingCandidateIds.has(entry.candidateId)),
			sameAs: keptFromUnstale(state.data.sameAs).filter((entry) => survivingCandidateIds.has(entry.candidateId)),
			removedAliases: keptFromUnstale(state.data.removedAliases),
			suppliedJobs: keptFromUnstale(state.data.suppliedJobs),
			deletedJobs: keptFromUnstale(state.data.deletedJobs),
			repoDecisions: keptFromUnstale(state.data.repoDecisions),
			reviewedUnitKeys: state.data.reviewedUnitKeys.filter((key) => !stale.has(key)),
			confirmedUnitKeys: state.data.confirmedUnitKeys.filter((key) => !stale.has(key))
		},
		past: [],
		future: []
	};
}
var EMPTY, projectionIndexes, withdrawnByState, ENDPOINT_KEY_FIELDS, CLUSTER_KINDS, offeredIndexes, DECLARED_KIND_TITLES, QUOTED_LINE_LIMIT, acceptedByState, ENDPOINT_SHAPES;
function init_review_draft() {
	return (init_review_draft = __esmMin((() => {
		init_src();
		init_pipeline_edge_line();
		EMPTY = {
			edits: [],
			dismissals: [],
			inclusions: [],
			createdApplications: [],
			createdServices: [],
			placements: [],
			assertedApplicationKeys: [],
			chosenSurfaces: [],
			namedSurfaces: [],
			setAsidePlacements: [],
			sameAs: [],
			removedAliases: [],
			suppliedJobs: [],
			deletedJobs: [],
			repoDecisions: [],
			reviewedUnitKeys: [],
			confirmedUnitKeys: []
		};
		projectionIndexes = /* @__PURE__ */ new WeakMap();
		withdrawnByState = /* @__PURE__ */ new WeakMap();
		ENDPOINT_KEY_FIELDS = {
			pipeline: "pipelineKey",
			service: "serviceKey",
			environment: "environmentKey",
			cloud_resource: "cloudResourceKey",
			core_infrastructure: "coreInfrastructureKey"
		};
		CLUSTER_KINDS = /* @__PURE__ */ new Set([
			"cloud_resource",
			"core_infrastructure",
			"cloud_account",
			"provisioned_for",
			"within"
		]);
		offeredIndexes = /* @__PURE__ */ new WeakMap();
		DECLARED_KIND_TITLES = [
			["data store", "Data stores"],
			["secret store", "Secret stores"],
			["messaging", "Messaging"],
			["object storage", "Object storage"],
			["network", "Network"],
			["compute", "Compute"],
			["other", "Other"]
		];
		QUOTED_LINE_LIMIT = 400;
		acceptedByState = /* @__PURE__ */ new WeakMap();
		ENDPOINT_SHAPES = {
			"Application": {
				kind: "application",
				keyField: "applicationKey"
			},
			"logical Service": {
				kind: "service",
				keyField: "serviceKey"
			},
			"Environment": {
				kind: "environment",
				keyField: "environmentKey"
			}
		};
	})))();
}
// src/topology/review-evidence.ts
/**
* Where one citation is filed.
*
* Switched exhaustively rather than falling through to an operator-note
* default. That default was wrong for `derived_note`, which also carries
* `text`: a machine-derived justification would have been filed under
* "Operator notes", attributing it to a person in the one subsystem whose
* purpose is provenance.
*
* No fallback branch, unlike oscar3's, which needed one because its projection
* was not schema-validated in the browser. The review projection here is parsed
* against the contract on arrival, and the bundle is always served by the
* daemon that answered it, so a kind outside the union cannot reach this.
*/
function groupFor(item) {
	switch (item.kind) {
		case "repo_file": return {
			key: `repo:${item.repoKey}`,
			label: item.repoKey
		};
		case "api_response": return {
			key: `system:${item.systemKey}`,
			label: item.systemKey
		};
		case "operator_note": return {
			key: "operator-notes",
			label: "Operator notes"
		};
		case "derived_note": return {
			key: "derived-notes",
			label: "Derived notes"
		};
	}
}
/**
* Names the reason a derived note has no citation.
*
* Grouping derived notes away from operator notes stops the surface claiming a
* person wrote them, but it does not say how much weight one carries, and the
* origins differ sharply: `uncited_observation` means discovery really saw the
* fact and only the citation is missing, while `name_match` means nothing was
* observed at all and two similar names are the entire basis. Rendering only
* the text collapses those into one row, discarding the distinction `origin`
* exists to preserve.
*/
function derivedNoteOriginLabel(origin) {
	switch (origin) {
		case "legacy_migration": return "Migrated legacy evidence";
		case "uncited_observation": return "Observed, no citable source";
		case "name_match": return "Name match only";
	}
}
/**
* What a citation says in place of its text, where translation held the text
* back. Only a citation marked withheld says so: a missing snippet alone is
* also what a reading from before snippets, or a seeded one, looks like.
*/
function withheldCitationText(item) {
	return item.kind === "repo_file" && item.withheld === "secret_like" ? "text withheld because it looks like a secret" : void 0;
}
/**
* What an API reading says: what was read, where there is a summary of it, and
* from which system and when. A value read from a CI variable is summarized by
* the reference its cited line reads it through, so the reading names the
* variable beside the line that uses it. The instant is the one the reading
* was made at, which for a value carried forward from an earlier pass is that
* earlier pass's, never when this one ran. A value read from a variable its
* system masks says so, as the daemon marks it in the locator.
*/
function apiResponseReading(item, options = {}) {
	const masked = item.locator !== void 0 && new URLSearchParams(item.locator).get("masked") === "true";
	return {
		summary: item.summary,
		read: `read from ${masked ? "a masked variable in " : ""}${item.systemKey} at ${localInstant(item.capturedAt, options)}`
	};
}
function groupEvidence(evidence) {
	const groups = /* @__PURE__ */ new Map();
	for (const item of evidence) {
		const { key, label } = groupFor(item);
		const existing = groups.get(key);
		if (existing === void 0) groups.set(key, {
			key,
			label,
			evidence: [item]
		});
		else existing.evidence.push(item);
	}
	return [...groups.values()];
}
function init_review_evidence() {
	return (init_review_evidence = __esmMin((() => {
		init_instant_view();
	})))();
}
export { instancesAwaitingName as $, unitCategories as $t, committingUnitKeys as A, removeSuppliedJob as At, describeRepoRole as B, setCandidateIncluded as Bt, clearSameAs as C, placementRows as Ct, commitRequestFor as D, relationshipSummary as Dt, clusterSectionHeadings as E, relationshipNotes as Et, createService as F, sameAsOf as Ft, editCandidate as G, setUnitCategories as Gt, draftHierarchy as H, setParkedRowIncluded as Ht, createdServiceFact as I, selectApplication as It, environmentsAskingFor as J, soleApplicationKey as Jt, effectivePayload as K, setUnitConfirmed as Kt, declaredResourceSection as L, serviceCreationError as Lt, coreInfrastructureNameByKey as M, resetUnit as Mt, createApplication as N, restoreAlternateName as Nt, committingCandidates as O, removeAlternateName as Ot, createReviewDraft as P, resumeDraft as Pt, instanceRows as Q, unitBlockers as Qt, deleteJobNoLongerRead as R, serviceFacts as Rt, clearChosenSurface as S, placeUnderNewApplication as St, clusterSection as T, placementsAwaitingNameOn as Tt, draftRepositories as U, setPlacementAside as Ut, draftBlockers as V, setClusterRowIncluded as Vt, draftReviewCounts as W, setSameAs as Wt, inboundParkedRows as X, surfaceChoices as Xt, holdsUncommittedWork as Y, supportingEvidenceCount as Yt, init_review_draft as Z, undoDraft as Zt, canEditPlacementRow as _, parkedRowStatus as _t, withheldCitationText as a, isIncluded as at, chosenSurface as b, placeService as bt, answeredImplementations as c, isPlacementRowIncluded as ct, applicationKeysAvailableToUnit as d, keptReviewsHoldWork as dt, unitHasAnswer as en, isAliasRemoved as et, applicationNameFor as f, looseRelationships as ft, canEditJobEdge as g, offeredSurfaceValues as gt, canEditEnvironmentRow as h, nameSurfaceFrom as ht, init_review_evidence as i, isFromIgnoredRepo as it, composeChanges as j, replacedSurfaceLine as jt, committingChosenSurfaces as k, removeCreatedService as kt, applicationCreationError as l, isUnitIgnored as lt, applyStaleReload as m, markUnitReviewed as mt, derivedNoteOriginLabel as n, isEnvironmentRowIncluded as nt, addSuppliedJob as o, isJobDeleted as ot, applicationOptions as p, markUnitConfirmed as pt, environmentFact as q, settledRepoRole as qt, groupEvidence as r, isEnvironmentRowIncludedOn as rt, alreadyRunsLine as s, isJobEdgeIncluded as st, apiResponseReading as t, isDismissed as tt, applicationFacts as u, keepJobNoLongerRead as ut, canExclude as v, parkedRowTarget as vt, clusterEvidence as w, placementsAwaitingName as wt, chosenSurfaceCommits as x, placeServiceInstance as xt, chooseSurface as y, placeEnvironment as yt, deploymentPlacement as z, serviceInstanceFacts as zt };
