import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { a as init_types, c as numberType, i as enumType, l as objectType, m as unionType, n as booleanType, o as literalType, r as discriminatedUnionType, t as arrayType } from "./vendor-CEhkXK6P.js";
import { U as init_response, W as responseSchema } from "./app-C6y1M7Wy.js";
import { A as init_team_fact_context, K as nonEmptyStringSchema, W as init_nodes, j as topologyFactLabelSchema } from "./app-CVlao_QW.js";
import { o as topologyEditableKindSchema, r as topologyChangeEntrySchema, t as init_hand_edit } from "./app-E6RuD0a8.js";
import { C as topologyEdgeKindSchema, _ as init_edges } from "./app-CNLOFAof.js";
// ../contract/src/topology.ts
var topologyGraphNodeBaseSchema, TOPOLOGY_GRAPH_NODE_KINDS, topologyGraphNodeKindSchema, topologyNodeSchema, topologyEdgeSchema, topologyFacetsSchema, topologyTotalsSchema, topologyHandAddedSchema, topologyNodeEditSchema, topologyValueSchema, topologyResponseSchema;
function init_topology() {
	return (init_topology = __esmMin((() => {
		init_types();
		init_response();
		init_edges();
		init_hand_edit();
		init_nodes();
		init_team_fact_context();
		topologyGraphNodeBaseSchema = {
			id: nonEmptyStringSchema,
			key: nonEmptyStringSchema,
			label: nonEmptyStringSchema,
			providers: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		};
		TOPOLOGY_GRAPH_NODE_KINDS = [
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
		topologyGraphNodeKindSchema = enumType(TOPOLOGY_GRAPH_NODE_KINDS);
		topologyNodeSchema = discriminatedUnionType("kind", [
			objectType({
				kind: literalType("application"),
				...topologyGraphNodeBaseSchema
			}).strip(),
			objectType({
				kind: literalType("environment"),
				...topologyGraphNodeBaseSchema,
				applicationName: nonEmptyStringSchema,
				applicationKey: nonEmptyStringSchema.nullable()
			}).strip(),
			objectType({
				kind: literalType("service"),
				...topologyGraphNodeBaseSchema,
				applicationKeys: arrayType(nonEmptyStringSchema),
				applicationMemberships: arrayType(objectType({
					applicationKey: nonEmptyStringSchema,
					factLabel: topologyFactLabelSchema
				}).strip()).optional()
			}).strip(),
			objectType({
				kind: literalType("service_instance"),
				...topologyGraphNodeBaseSchema,
				environmentKey: nonEmptyStringSchema.nullable(),
				coreInfrastructureKey: nonEmptyStringSchema.nullable(),
				logicalServiceName: nonEmptyStringSchema,
				serviceKey: nonEmptyStringSchema.nullable()
			}).strip(),
			objectType({
				kind: literalType("identity"),
				...topologyGraphNodeBaseSchema
			}).strip(),
			objectType({
				kind: literalType("system_ref"),
				...topologyGraphNodeBaseSchema
			}).strip(),
			objectType({
				kind: literalType("repo"),
				...topologyGraphNodeBaseSchema
			}).strip(),
			objectType({
				kind: literalType("execution_surface"),
				...topologyGraphNodeBaseSchema,
				/** What it is, as a practitioner reads it: "Kubernetes cluster". */
				surfaceLabel: nonEmptyStringSchema
			}).strip(),
			objectType({
				kind: literalType("declared_resource"),
				...topologyGraphNodeBaseSchema,
				resourceType: nonEmptyStringSchema,
				declaredResourceKind: nonEmptyStringSchema,
				declaredResourceLabel: nonEmptyStringSchema,
				networkRole: nonEmptyStringSchema.nullable().optional()
			}).strip(),
			objectType({
				kind: literalType("deployed_resource"),
				...topologyGraphNodeBaseSchema,
				bindingId: nonEmptyStringSchema,
				sourceAddress: nonEmptyStringSchema,
				discriminator: nonEmptyStringSchema,
				sourceLabel: nonEmptyStringSchema,
				resourceType: nonEmptyStringSchema,
				resourceKey: nonEmptyStringSchema,
				resourceKeyVersion: nonEmptyStringSchema
			}).strip()
		]);
		topologyEdgeSchema = objectType({
			id: nonEmptyStringSchema,
			kind: unionType([topologyEdgeKindSchema, literalType("has_resource")]),
			source: nonEmptyStringSchema,
			target: nonEmptyStringSchema,
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyFacetsSchema = objectType({
			providers: arrayType(nonEmptyStringSchema),
			kinds: arrayType(topologyGraphNodeKindSchema),
			applications: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyTotalsSchema = objectType({
			nodeCount: numberType().int().nonnegative(),
			edgeCount: numberType().int().nonnegative()
		}).strip();
		objectType({
			provider: nonEmptyStringSchema.optional(),
			kind: topologyGraphNodeKindSchema.optional(),
			q: nonEmptyStringSchema.optional()
		}).strict();
		topologyHandAddedSchema = objectType({
			kind: enumType([
				"application",
				"service",
				"environment",
				"service_instance",
				"cloud_resource"
			]),
			key: nonEmptyStringSchema,
			at: nonEmptyStringSchema,
			installationId: nonEmptyStringSchema.optional()
		}).strip();
		topologyNodeEditSchema = objectType({
			kind: topologyEditableKindSchema,
			key: nonEmptyStringSchema,
			readAt: nonEmptyStringSchema,
			/** Local committed values used by Save and Undo. Older daemons do not send this snapshot. */
			local: objectType({
				name: nonEmptyStringSchema,
				applicationKeys: arrayType(nonEmptyStringSchema).optional(),
				serviceKey: nonEmptyStringSchema.nullable().optional(),
				runsOnKey: nonEmptyStringSchema.nullable().optional()
			}).optional(),
			/** A pending placement edit needs to be confirmed again before publishing. */
			placementPublicationBlocked: booleanType().optional(),
			/** Other names the node answers to, such as the one it had before a rename. */
			alternateNames: arrayType(nonEmptyStringSchema),
			/** Whether the Team graph holds this node, so removing or replacing it is refused. */
			shared: booleanType(),
			/** Newest first; the one marked `canUndo` is what Undo would reverse. */
			changes: arrayType(topologyChangeEntrySchema)
		}).strip();
		topologyValueSchema = objectType({
			nodes: arrayType(topologyNodeSchema),
			handAdded: arrayType(topologyHandAddedSchema).default([]),
			edits: arrayType(topologyNodeEditSchema).default([]),
			edges: arrayType(topologyEdgeSchema),
			facets: topologyFacetsSchema,
			totals: topologyTotalsSchema
		}).strip();
		topologyResponseSchema = responseSchema(topologyValueSchema).extend({ source: literalType("daemon") });
	})))();
}
export { topologyResponseSchema as n, init_topology as t };
