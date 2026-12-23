import { n as __esmMin, r as __toESM } from "./rolldown-runtime-97cFU5rJ.js";
import { E as createRenderEffect, F as onMount, O as createSignal, P as onCleanup, S as createComponent, a as delegateEvents, c as memo, f as template, h as For, i as className, j as init_solid, o as init_web, p as use, r as addEventListener, s as insert, u as setAttribute, v as Show } from "./vendor-DMJt4-BD.js";
import { _ as link_default, a as DEFAULT_EDGE_CURVATURE, c as init_y, d as x_default, f as init_manyBody, g as init_link, h as simulation_default, i as init_sigma_node_border_esm, l as y_default, m as init_simulation, n as init_sigma_node_image_esm, o as EdgeCurvedArrowProgram, p as manyBody_default, r as NodeBorderProgram, s as init_sigma_edge_curve_esm, t as createNodeImageProgram, u as init_x, v as collide_default, y as init_collide } from "./vendor-BR4Gy9G1.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { b as TOPOLOGY_DELETE_PATH, x as TOPOLOGY_EDIT_PATH, y as TOPOLOGY_ADD_PATH } from "./app-DRtD4REF.js";
import { b as topologyDeleteResponseSchema, v as topologyAddResponseSchema, x as topologyEditResponseSchema } from "./app-73oIsIiR.js";
import { Et as init_components, vt as Button } from "./app-CT4l7Q1l.js";
import { d as useAccount, o as LogInAction, s as init_account_picker, u as init_account_context } from "./app-CVcE-L4i.js";
import { a as init_rendering_decisions, bt as withPlacementsNotMoved, c as relationshipLabelPlacement, f as KIND_GLYPHS, l as requiredRendererNodeColor, m as nodeIdentityGlyph, p as init_provider_icons, vt as init_placements_not_moved } from "./app-CVEK5tGo.js";
import { E as removedByAnswersText, T as init_withdrawal_wording, c as isWholeEstateScope, l as selectedApplicationKeys, o as environmentEntityKeysForScope, s as init_topology_scope } from "./app-BhB0_Hnb.js";
import { i as init_graphology, t as require_random } from "./vendor-DaRHXrBY.js";
import { m as createNodeCompoundProgram, p as createEdgeCompoundProgram, v as init_index_fad77a13_esm } from "./vendor-3BBkMe2b.js";
// src/topology/landing.ts
function writtenText(summary, decisions = true) {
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
	if (decisions && summary.decisionsRecorded > 0) return `${String(summary.decisionsRecorded)} ${summary.decisionsRecorded === 1 ? "decision" : "decisions"}`;
}
/**
* The sentence both the handoff and the landing use for what was added, and
* what was taken out with it. An add that only took something out says that
* alone, rather than that it added nothing.
*/
function addedToContextGraph(summary) {
	const written = writtenText(summary, false);
	const removed = listed([{
		count: summary.jobsDeleted,
		one: "job",
		many: "jobs"
	}, {
		count: summary.aliasesRemoved,
		one: "alternate name",
		many: "alternate names"
	}]);
	const relationships = summary.membershipsCommitted + summary.edgesCommitted;
	const listedOrRelationships = written ?? (relationships > 0 ? `${String(relationships)} ${relationships === 1 ? "relationship" : "relationships"}` : void 0);
	const tookOut = removed === void 0 ? void 0 : `Took out ${removed}.`;
	const answered = removedByAnswersText(summary.removedByAnswers ?? []);
	const removals = [
		summary.jobsRenamed === 0 ? void 0 : `Renamed ${String(summary.jobsRenamed)} ${summary.jobsRenamed === 1 ? "job" : "jobs"}.`,
		tookOut,
		answered
	].filter((part) => part !== void 0);
	const text = listedOrRelationships !== void 0 ? [`Added ${listedOrRelationships} to the topology.`, ...removals].join(" ") : removals.length > 0 ? removals.join(" ") : summary.decisionsRecorded > 0 ? "Nothing changed in the topology." : "Added nothing yet to the topology.";
	return withPlacementsNotMoved(text, summary.placementsNotMoved);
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
* What the context graph says when Confirm is opened and neither stage has a
* reviewable unit.
*
* Distinct from `addedToContextGraph`: that one says what a commit wrote, and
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
* Whether the navigation that landed here offers to publish: a commit in a
* Team workspace left answers or facts on this workstation that reach the
* Team only when published. Read once, with the note.
*/
function publishOfferFromState(state) {
	return state?.offerPublish === true;
}
/** Whether the navigation that opened Teams asked for the publish review. */
function publishReviewRequested(state) {
	return typeof state === "object" && state !== null && state.openPublishReview === true;
}
/** Drops some keys from the history entry without navigating, keeping the rest. */
function releaseState(history, keys) {
	const current = history.state;
	if (current === null || typeof current !== "object" || !keys.some((key) => key in current)) return;
	const rest = Object.fromEntries(Object.entries(current).filter(([key]) => !keys.includes(key)));
	history.replaceState(rest, "");
}
/**
* Drops the note from the history entry without navigating.
*
* A router replace is another navigation. The page has just been reached by
* the navigation that carried the note, and a second one started from its
* mount still sits inside the first: the state is replaced before the note
* can be shown, or the two navigations recurse until the router gives up.
* `replaceState` does not notify the router, so the note already captured on
* the page stays, and a reload reads an entry that no longer has it. The offer
* to publish goes with it, for the same reason.
*/
function releaseCommittedNote(history) {
	releaseState(history, ["committedNote", "offerPublish"]);
}
/** Drops the request for the publish review, once it has opened, so a reload does not open it again. */
function schedulePublishReviewRelease(history) {
	setTimeout(() => {
		releaseState(history, ["openPublishReview"]);
	}, 0);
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
var PUBLISH_REVIEW_STATE;
function init_landing() {
	return (init_landing = __esmMin((() => {
		init_placements_not_moved();
		init_withdrawal_wording();
		PUBLISH_REVIEW_STATE = { openPublishReview: true };
	})))();
}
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
// src/topology/listed.ts
/** Names read as a list: "a", "a and b", "a, b and c". */
function listedNames(names) {
	const head = names.slice(0, -1);
	const last = names.at(-1) ?? "";
	return head.length === 0 ? last : `${head.join(", ")} and ${last}`;
}
function init_listed() {
	return (init_listed = __esmMin((() => {})))();
}
// src/topology/inline-registration.tsx
function RegistrationChip() {
	const [open, setOpen] = createSignal(false);
	return (() => {
		var _el$ = _tmpl$2$1(), _el$2 = _el$.firstChild;
		_el$2.$$click = () => setOpen(!open());
		insert(_el$, createComponent(Show, {
			get when() {
				return open();
			},
			get children() {
				var _el$3 = _tmpl$$2();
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
		var _el$4 = _tmpl$3$1();
		_el$4.firstChild;
		insert(_el$4, createComponent(Show, {
			get when() {
				return complete() === false;
			},
			get fallback() {
				return (() => {
					var _el$6 = _tmpl$4$1();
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
var _tmpl$$2, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1;
function init_inline_registration() {
	return (init_inline_registration = __esmMin((() => {
		init_web();
		init_solid();
		init_components();
		init_account_picker();
		init_account_context();
		_tmpl$$2 = /*#__PURE__*/ template(`<div class=registration-chip-popover>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<div class=registration-chip><button type=button class=registration-chip-toggle>Not registered · Log in`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<div class=form><p class=review-hint>Log in so your model can read the saved estate. Profile details stay out of model responses.`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<p role=status>`);
		delegateEvents(["click"]);
	})))();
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
// src/topology/focus.ts
/**
* Return a graph containing only the selected nodes and relationships whose
* endpoints are both selected.
*
* Totals remain the unfiltered estate totals.
*/
function graphForNodeKeys(graph, nodeKeys) {
	return {
		nodes: graph.nodes.filter((node) => nodeKeys.has(node.key)),
		edges: graph.edges.filter((edge) => nodeKeys.has(edge.source) && nodeKeys.has(edge.target)),
		totals: graph.totals
	};
}
/**
* Add Repo and System Reference nodes that are connected to the current
* focused entities through real topology relationships.
*/
function addConnectedContext(graph, selectedKeys) {
	const nodesByKey = new Map(graph.nodes.map((node) => [node.key, node]));
	const isContextNode = (node) => node?.kind === "repo" || node?.kind === "identity" || node?.kind === "system_ref";
	let changed = true;
	while (changed) {
		changed = false;
		for (const edge of graph.edges) {
			const sourceSelected = selectedKeys.has(edge.source);
			const targetSelected = selectedKeys.has(edge.target);
			if (sourceSelected && !targetSelected && isContextNode(nodesByKey.get(edge.target))) {
				selectedKeys.add(edge.target);
				changed = true;
			}
			if (targetSelected && !sourceSelected && isContextNode(nodesByKey.get(edge.source))) {
				selectedKeys.add(edge.source);
				changed = true;
			}
		}
	}
}
/**
* Add what the selected nodes reach: saved resources they own, the Execution
* Surfaces and Supporting resources a selected Service Instance runs on or
* connects to, the resources provisioned for a selected Instance or
* Environment, and the resources those are within (a subnet's network).
* Scope that stopped at `has_resource` dropped them, and the kind rows built
* from the scoped nodes went with them.
*/
function addScopedResources(graph, selectedKeys) {
	const nodesByKey = new Map(graph.nodes.map((node) => [node.key, node]));
	const isDeclared = (key) => {
		const kind = nodesByKey.get(key)?.kind;
		return kind === "execution_surface" || kind === "declared_resource";
	};
	for (const edge of graph.edges) {
		if ((edge.kind === "has_resource" || edge.kind === "runs_on") && selectedKeys.has(edge.source)) selectedKeys.add(edge.target);
		if (edge.kind === "provisioned_for" && selectedKeys.has(edge.target) && isDeclared(edge.source)) selectedKeys.add(edge.source);
	}
	let changed = true;
	while (changed) {
		changed = false;
		for (const edge of graph.edges) {
			if (!selectedKeys.has(edge.source) || selectedKeys.has(edge.target) || !isDeclared(edge.target)) continue;
			if (edge.kind === "runs_on" || edge.kind === "connects_to" || edge.kind === "within" && isDeclared(edge.source)) {
				selectedKeys.add(edge.target);
				changed = true;
			}
		}
	}
}
/**
* Select the requested Application and all of its Environment nodes.
*/
function applicationOverviewKeys(graph, applicationKey) {
	const selected = /* @__PURE__ */ new Set();
	for (const node of graph.nodes) {
		if (node.kind === "application" && node.entityKey === applicationKey) selected.add(node.key);
		if (node.kind === "environment" && node.applicationKey === applicationKey) selected.add(node.key);
	}
	return selected;
}
/**
* Expand an Application with its Environments, Services, Service Instances,
* Repos, and connected System References.
*/
function applicationFullKeys(graph, applicationKeys) {
	const selected = /* @__PURE__ */ new Set();
	for (const applicationKey of applicationKeys) {
		for (const key of applicationOverviewKeys(graph, applicationKey)) selected.add(key);
		const environmentKeysForApp = new Set(graph.nodes.filter((node) => node.kind === "environment" && node.applicationKey === applicationKey).map((node) => node.entityKey));
		const serviceKeys = new Set(graph.nodes.filter((node) => node.kind === "service" && node.applicationKeys.includes(applicationKey)).map((node) => node.entityKey));
		for (const node of graph.nodes) if (node.kind === "service" && serviceKeys.has(node.entityKey)) selected.add(node.key);
		for (const node of graph.nodes) {
			if (node.kind !== "service_instance") continue;
			const belongsThroughEnvironment = node.environmentKey !== null && environmentKeysForApp.has(node.environmentKey);
			const belongsThroughService = node.environmentKey === null && node.serviceKey !== null && serviceKeys.has(node.serviceKey);
			if (belongsThroughEnvironment || belongsThroughService) {
				selected.add(node.key);
				if (node.serviceKey !== null) serviceKeys.add(node.serviceKey);
			}
		}
		for (const node of graph.nodes) if (node.kind === "service" && serviceKeys.has(node.entityKey)) selected.add(node.key);
	}
	addConnectedContext(graph, selected);
	addScopedResources(graph, selected);
	return selected;
}
/**
* Select Environments, their Service Instances, logical Services, and
* context connected through real relationships.
*/
function environmentKeys(graph, environmentEntityKeys) {
	const selected = /* @__PURE__ */ new Set();
	for (const node of graph.nodes) if (node.kind === "environment" && environmentEntityKeys.has(node.entityKey)) {
		selected.add(node.key);
		if (node.applicationKey !== null) {
			for (const application of graph.nodes) if (application.kind === "application" && application.entityKey === node.applicationKey) selected.add(application.key);
		}
	}
	const serviceKeys = /* @__PURE__ */ new Set();
	for (const node of graph.nodes) if (node.kind === "service_instance" && node.environmentKey !== null && environmentEntityKeys.has(node.environmentKey)) {
		selected.add(node.key);
		if (node.serviceKey !== null) serviceKeys.add(node.serviceKey);
	}
	for (const node of graph.nodes) if (node.kind === "service" && serviceKeys.has(node.entityKey)) selected.add(node.key);
	addConnectedContext(graph, selected);
	addScopedResources(graph, selected);
	return selected;
}
/**
* Project the committed estate into the requested scope.
*/
function scopeTopologyGraph(graph, scope) {
	if (isWholeEstateScope(scope)) return graph;
	const selected = /* @__PURE__ */ new Set();
	const applicationKeys = selectedApplicationKeys(graph, scope.applications);
	if (scope.environments.kind === "all") for (const key of applicationFullKeys(graph, applicationKeys)) selected.add(key);
	else {
		const environmentEntityKeys = environmentEntityKeysForScope(graph, scope);
		for (const key of environmentKeys(graph, environmentEntityKeys)) selected.add(key);
	}
	return graphForNodeKeys(graph, selected);
}
function init_focus() {
	return (init_focus = __esmMin((() => {
		init_topology_scope();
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
export { emptyAddForm as A, listedNames as B, importanceOf as C, ADD_KINDS as D, scopeTopologyGraph as E, editTopologyNode as F, committedNoteFromState as G, init_latest_request as H, init_hand_edit_client as I, publishOfferFromState as J, init_landing as K, RegistrationChip as L, parentNeeded as M, addToTopology as N, addFormProblem as O, deleteFromTopology as P, init_inline_registration as R, countDegrees as S, init_focus as T, PUBLISH_REVIEW_STATE as U, createLatestRequestController as V, addedToContextGraph as W, scheduleCommittedNoteRelease as X, publishReviewRequested as Y, schedulePublishReviewRelease as Z, init_graph_layout as _, EdgeCurvedArrowMidpointLabelProgram as a, GRAPH_NODE_KINDS as b, drawMidpointEdgeLabel as c, drawNodeLabelBelow as d, init_graph_rendering as f, forgetPositionsOutside as g, collectConnectedPath as h, init_kind_mark$1 as i, init_hand_edit_form as j, buildAddRequest as k, drawNodeHoverBelow as l, applyForceLayout as m, init_key_refresh_modal$1 as n, NodeGlyphProgram as o, setCanvasGraphPalette as p, nothingWaitingNote as q, TopologyKindMark as r, NodeIconProgram as s, KeyRefreshModal as t, drawNodeIdentity as u, layoutGraphWithCarryOver as v, init_importance as w, init_graph_model as x, rememberGraphPositions as y, init_listed as z };
