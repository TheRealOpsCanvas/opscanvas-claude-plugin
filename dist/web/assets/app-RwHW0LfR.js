import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
// src/topology/filtering.ts
/**
* Normalize ordinary searchable text.
*/
function normalizeText(value) {
	return value.trim().toLowerCase();
}
/**
* Normalize known provider aliases so a filter for "github" also matches a
* node reported as "git", and "kubernetes" also matches "k8s".
*/
function canonicalProvider(value) {
	const normalized = normalizeText(value);
	if (normalized === "git") return "github";
	if (normalized === "k8s") return "kubernetes";
	return normalized;
}
/**
* Normalize provider filter values once for the filtering operation.
*/
function requestedProviders(providers) {
	const normalized = /* @__PURE__ */ new Set();
	for (const provider of providers) {
		const canonical = canonicalProvider(provider);
		if (canonical.length > 0) normalized.add(canonical);
	}
	return normalized;
}
/**
* Determine whether one node passes all active node-level filters.
*
* Search, node kind, and provider filters combine with AND:
*
* - the node must be one of the selected kinds;
* - its label or entity key must match the search;
* - it must have at least one selected provider.
*
* Multiple selected providers combine with OR. A node matching any selected
* provider passes the provider part of the filter.
*/
function matchesNode(node, filters, query, providers) {
	if (filters.nodeKinds.size > 0 && !filters.nodeKinds.has(node.kind)) return false;
	if (query.length > 0 && !normalizeText(node.label).includes(query) && !normalizeText(node.entityKey).includes(query)) return false;
	if (providers.size === 0) return true;
	const nodeProviders = new Set(node.providers.map(canonicalProvider).filter((provider) => provider.length > 0));
	for (const provider of providers) if (nodeProviders.has(provider)) return true;
	return false;
}
/**
* Whether any interactive filter is currently restricting the graph.
*/
function hasActiveFilters(filters, query, providers) {
	return query.length > 0 || filters.nodeKinds.size > 0 || filters.relationshipKinds.size > 0 || providers.size > 0;
}
/**
* Apply search, node-kind, relationship-kind, and provider filters.
*
* The returned `totals` remain the unfiltered estate totals. An interactive
* filter matching nothing must not make a confirmed estate appear to contain
* no committed topology.
*/
function filterTopologyGraph(graph, filters) {
	const query = normalizeText(filters.query);
	const providers = requestedProviders(filters.providers);
	if (!hasActiveFilters(filters, query, providers)) return graph;
	const matchingNodes = graph.nodes.filter((node) => matchesNode(node, filters, query, providers));
	const matchingNodeKeys = new Set(matchingNodes.map((node) => node.key));
	return {
		nodes: matchingNodes,
		edges: graph.edges.filter((edge) => (filters.relationshipKinds.size === 0 || filters.relationshipKinds.has(edge.kind)) && matchingNodeKeys.has(edge.source) && matchingNodeKeys.has(edge.target)),
		totals: graph.totals
	};
}
function init_filtering() {
	return (init_filtering = __esmMin((() => {})))();
}
export { init_filtering as n, filterTopologyGraph as t };
