import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, C as createEffect, D as createSignal, M as on, N as onCleanup, P as onMount, T as createRenderEffect, _ as Show, a as init_web, d as template, f as use, g as Match, i as delegateEvents, l as setAttribute, m as For, n as addEventListener, o as insert, r as className, s as memo, v as Switch, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { A as init_routing, j as useLocation } from "./vendor-CalXHP5j.js";
import { t as init_src } from "./app-C6y1M7Wy.js";
import { D as TOPOLOGY_TAKEN_OUT_PATH, O as TOPOLOGY_UNDO_PATH, w as TOPOLOGY_PATH } from "./app-NWKEtUjW.js";
import { E as topologyUndoResponseSchema, T as takenOutResponseSchema } from "./app-CVlao_QW.js";
import { n as topologyResponseSchema } from "./app-Bey2fYqD.js";
import { B as init_topology_preview, Ft as PlusIcon, G as init_dialog, H as DeleteAction, It as init_icons, Pt as PencilIcon, V as topology_preview_default, W as HandAddedActions, ft as useShellSubtitle, ut as init_shell_chrome } from "./app-B-t3wpHq.js";
import { f as TOPOLOGY_CONFIRM_ROUTE, g as hasReviewableTopology, p as TOPOLOGY_NO_READY_COMING_SOON, v as init_navigation_destinations } from "./app-3Im8EZtl.js";
import { c as init_workspace_context, l as useWorkspace } from "./app-Bs-poPQY.js";
import { C as AddToTopologyDialog, E as init_fact_context, L as init_committed_signal, N as focusReturn, P as init_dialog_focus, R as markTopologyCommitted, S as init_delete_dialog, T as TopologyFactContext, b as undoBarAfterReadd, g as filterTopologyGraph, h as scopeTopologyGraph, m as init_focus, v as deletableKind, w as init_add_to_topology_dialog, x as DeleteDialog, y as init_deletable } from "./app-DUGwg8Xe.js";
import { A as NodeEditPanel, C as GRAPH_NODE_KINDS, D as init_importance, E as importanceOf, O as NodeHistory, S as topologyViewSubtitle, T as countDegrees, X as committedNoteFromState, Z as init_landing, _ as init_graph_layout, a as EdgeCurvedArrowMidpointLabelProgram, b as classifyTopologyPage, c as drawMidpointEdgeLabel, d as drawNodeLabelBelow, f as init_graph_rendering, g as forgetPositionsOutside, h as collectConnectedPath, i as init_kind_mark, j as init_node_edit_panel, k as init_node_history, l as drawNodeHoverBelow, m as applyForceLayout, o as NodeGlyphProgram, p as setCanvasGraphPalette, r as TopologyKindMark, rt as scheduleCommittedNoteRelease, s as NodeIconProgram, u as drawNodeIdentity, v as layoutGraphWithCarryOver, w as init_graph_model, x as init_page_state, y as rememberGraphPositions } from "./app-BVK_4lSY.js";
import { A as providerDisplayLabel, D as init_provider_icons, a as init_rendering_decisions, at as undoNote, ct as placementsNotMovedText, d as shouldForceNodeLabel, i as projectRendererGraph, it as readdSentence, k as providerDetailLabel, lt as withPlacementsNotMoved, m as usePendingReview, n as init_resource_cost, nt as init_removed_page, o as isDenseGraph, p as init_pending_review_context, r as init_projection, rt as init_removed_wording, s as nodeProgramType, st as init_placements_not_moved, t as ResourceCost, tt as RemovedStrip, u as retainVisibleNodeKey } from "./app-CGQVK-Ru.js";
import { n as init_subject_cost, t as SubjectCost } from "./app-cPDDaHvu.js";
import { i as init_graphology, r as Graph } from "./vendor-DaRHXrBY.js";
import { n as init_sigma_esm, t as Sigma } from "./vendor-Dp5K0G4O.js";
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
// src/topology/where-things-run.ts
/**
* An Execution Surface named with what kind it is, "the CloudFront
* distribution app.example.com", since a declared name alone often says
* neither: a domain, or a template. Just the name where a daemon from before
* labels sent no kind.
*/
function surfaceNamed(surfaceLabel, name) {
	return surfaceLabel === void 0 ? name : `the ${surfaceLabel} ${name}`;
}
/**
* A placement as its row reads it: where the Instance runs, and, where it is
* committed as running somewhere else, that confirming this moves it.
*/
function placementSentence(row) {
	const runs = `${row.deployedName} runs on ${surfaceNamed(row.surfaceLabel, row.clusterName)}`;
	return row.replaces.length === 0 ? runs : `${runs}, replacing ${replacedList(row.replaces)}`;
}
function replacedList(replaces) {
	const replaced = replaces.map((entry) => surfaceNamed(entry.surfaceLabel, entry.clusterName));
	return replaced.length === 1 ? replaced.join("") : `${replaced.slice(0, -1).join(", ")} and ${replaced.at(-1) ?? ""}`;
}
/**
* A Runs on cell's second line, where its placement moves the Instance: what
* it replaces, and that it was a practitioner's choice where it was.
*/
function replacingLine(replaces) {
	if (replaces.length === 0) return void 0;
	const chosen = replaces.some((entry) => entry.chosenByOperator === true) ? ", chosen by you" : "";
	return `replaces ${replacedList(replaces)}${chosen}`;
}
/** A waiting placement as its cell says it; the full sentence is its help text. */
function waitingPlacementStatus(entry) {
	return `Waits on ${entry.repoName}`;
}
/** A parked placement as its cell says it; the full sentence is its help text. */
function parkedPlacementStatus(entry) {
	return entry.ambiguousMatches.length === 0 ? `Parked, no declaration named ${entry.clusterName}` : `Parked, ${String(entry.ambiguousMatches.length)} declarations named ${entry.clusterName}`;
}
function waitingPlacementSentence(entry) {
	return `${entry.deployedName} runs on ${surfaceNamed(entry.surfaceLabel, entry.clusterName)}, which ${entry.repoName} declares. It can be confirmed once ${entry.repoName} is added in Applications and Services.`;
}
function parkedPlacementSentence(entry) {
	const named = `${entry.deployedName}'s deploy names ${entry.clusterName} as where it runs`;
	if (entry.ambiguousMatches.length === 0) return `${named}, which no added repository declares yet. It is placed once a repository declaring it is added.`;
	const declarations = entry.ambiguousMatches.map((match) => `${match.resourceType} ${match.address} in ${match.repoKey} at ${match.root}`).join("; ");
	return `${named}, and ${String(entry.ambiguousMatches.length)} declared Execution Surfaces carry that name (${declarations}). It stays unplaced rather than one being chosen.`;
}
var NO_PLACEMENT_DECLARED;
function init_where_things_run() {
	return (init_where_things_run = __esmMin((() => {
		NO_PLACEMENT_DECLARED = "None declared";
	})))();
}
// src/topology/unit-list.tsx
/** Every unit in the open stage. Choosing one opens it. */
function UnitList(props) {
	return (() => {
		var _el$ = _tmpl$$3(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;
		insert(_el$2, () => props.heading);
		insert(_el$3, createComponent(For, {
			get each() {
				return props.progress;
			},
			children: (unit) => (() => {
				var _el$5 = _tmpl$2$3(), _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$9 = _el$7.nextSibling.firstChild, _el$0 = _el$9.nextSibling;
				_el$6.$$click = () => {
					props.onChoose(unit.key);
				};
				insert(_el$7, () => STATE_GLYPH[unit.state]);
				insert(_el$9, () => unit.label);
				insert(_el$0, () => unit.detail);
				createRenderEffect((_p$) => {
					var _v$ = !!(unit.key === props.currentKey), _v$2 = unit.key === props.currentKey ? "true" : void 0, _v$3 = `review-unit-state review-unit-state--${unit.state}`, _v$4 = STATE_LABEL[unit.state];
					_v$ !== _p$.e && _el$6.classList.toggle("is-current", _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$6, "aria-current", _p$.t = _v$2);
					_v$3 !== _p$.a && className(_el$7, _p$.a = _v$3);
					_v$4 !== _p$.o && setAttribute(_el$7, "aria-label", _p$.o = _v$4);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0
				});
				return _el$5;
			})()
		}));
		insert(_el$4, () => props.footnote);
		createRenderEffect(() => setAttribute(_el$, "aria-label", props.heading));
		return _el$;
	})();
}
var _tmpl$$3, _tmpl$2$3, STATE_GLYPH, STATE_LABEL;
function init_unit_list() {
	return (init_unit_list = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$$3 = /*#__PURE__*/ template(`<nav class=review-rail><h4 class=review-rail-heading></h4><ol class=review-unit-list></ol><p class=review-rail-note>`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<li><button type=button class=review-unit><span role=img></span><span class=review-unit-text><span class=review-unit-label></span><small>`);
		STATE_GLYPH = {
			confirmed: "✓",
			needs_input: "!",
			reviewing: "",
			opened: "",
			not_opened: ""
		};
		STATE_LABEL = {
			confirmed: "Confirmed",
			needs_input: "Needs input",
			reviewing: "Reviewing",
			opened: "Not confirmed",
			not_opened: "Not confirmed"
		};
		delegateEvents(["click"]);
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
		var _el$ = _tmpl$$2();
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
			var _el$2 = _tmpl$2$2();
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
		var _el$3 = _tmpl$5$1(), _el$5 = _el$3.firstChild.nextSibling, _el$6 = _el$5.firstChild;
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
							var _el$7 = _tmpl$3$1(), _el$9 = _el$7.firstChild.nextSibling;
							_el$9.$$input = (event) => {
								setQuery(event.currentTarget.value);
							};
							createRenderEffect(() => _el$9.value = query());
							return _el$7;
						}
					}),
					(() => {
						var _el$0 = _tmpl$4$1(), _el$10 = _el$0.firstChild.firstChild;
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
								var _el$11 = _tmpl$6$1(), _el$13 = _el$11.firstChild.firstChild, _el$14 = _el$13.nextSibling;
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
		var _el$15 = _tmpl$9$1(), _el$17 = _el$15.firstChild.nextSibling, _el$18 = _el$17.firstChild;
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
							var _el$19 = _tmpl$7$1(), _el$21 = _el$19.firstChild.nextSibling;
							_el$21.$$input = (event) => {
								setQuery(event.currentTarget.value);
							};
							createRenderEffect(() => _el$21.value = query());
							return _el$19;
						}
					}),
					(() => {
						var _el$22 = _tmpl$8$1(), _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild;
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
								var _el$25 = _tmpl$0$1(), _el$26 = _el$25.firstChild, _el$27 = _el$26.firstChild, _el$28 = _el$26.nextSibling;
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
									var _el$29 = _tmpl$1$1(), _el$31 = _el$29.firstChild.firstChild, _el$32 = _el$31.nextSibling;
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
var _tmpl$$2, _tmpl$2$2, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1;
function init_topology_scope_picker() {
	return (init_topology_scope_picker = __esmMin((() => {
		init_web();
		init_solid();
		init_topology_scope();
		_tmpl$$2 = /*#__PURE__*/ template(`<input type=checkbox>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<div class=topology-scope-popover role=dialog aria-modal=false>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<label class=topology-scope-filter><span class=visually-hidden>Filter applications</span><input type=search>`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--all"><label><input type=checkbox><span>All`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<div class=topology-scope-picker><span class=field-label id=topology-application-scope-label>Applications</span><button id=topology-application-scope type=button class=topology-scope-trigger aria-haspopup=dialog aria-labelledby=topology-application-scope-label><span></span><span aria-hidden=true>▾`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<div class=topology-scope-row><label><input type=checkbox><span class=topology-scope-name>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<label class=topology-scope-filter><span class=visually-hidden>Filter environments</span><input type=search>`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--all"><label><span>All`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<div class=topology-scope-picker><span class=field-label id=topology-environment-scope-label>Environments</span><button id=topology-environment-scope type=button class=topology-scope-trigger aria-haspopup=dialog aria-labelledby=topology-environment-scope-label><span></span><span aria-hidden=true>▾`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--group"><label><span class=topology-scope-name></span></label><span class=topology-scope-meta>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<div class="topology-scope-row topology-scope-row--child"><label><input type=checkbox><span class=topology-scope-name>`);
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
		var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$2.nextSibling;
		_el$3.$$click = () => {
			resetLayout?.();
		};
		insert(_el$2, createComponent(Show, {
			get when() {
				return props.onAdd;
			},
			children: (onAdd) => (() => {
				var _el$5 = _tmpl$2$1();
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
var _tmpl$$1, _tmpl$2$1, NODE_COLOR_ROLES, NODE_GLYPH_COLOR_ROLES;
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
		_tmpl$$1 = /*#__PURE__*/ template(`<section class=topology-canvas-region role=region><div class=topology-canvas-actions><button class="button button--subtle topology-reset-layout"type=button>Reset layout</button></div><div class=topology-canvas>`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<button class=topology-add-button type=button title="Add to topology"aria-label="Add to topology">`);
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
				insert(_el$117, note);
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
export { undoTakenOut as C, readTakenOut as S, replacingLine as _, isWholeEstateScope as a, waitingPlacementStatus as b, init_topology_adapter as c, init_unit_list as d, NO_PLACEMENT_DECLARED as f, placementSentence as g, parkedPlacementStatus as h, init_topology_scope as i, relationshipDisplayLabel as l, parkedPlacementSentence as m, init_topology_page$1 as n, selectedApplicationKeys as o, init_where_things_run as p, environmentEntityKeysForScope as r, handAddedId as s, TopologyPage as t, UnitList as u, surfaceNamed as v, init_taken_out_client as x, waitingPlacementSentence as y };
