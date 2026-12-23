import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, b as unionType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, s as arrayType, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { at as credentialNameKindSchema, lt as nonEmptyStringSchema, st as init_nodes } from "./app-73oIsIiR.js";
import { m as recordedAccountSchema, p as init_access } from "./app-C6L78lt1.js";
import { d as init_declared_resource_kinds, f as refusesConnectsToReference, l as init_credential_shape, u as isCredentialShaped } from "./app-BugsvegW.js";
// ../contract/src/topology/edges.ts
/** An Instance does not connect to itself: a workload reaching its own address says nothing about the estate. */
function refusesSelfConnection(payload) {
	return payload.target.kind === "service_instance" && payload.target.key === payload.source.key;
}
var endpointSchema, environmentRefSchema, serviceRefSchema, serviceInstanceRefSchema, systemRefSchema, identityRefSchema, repoRefSchema, applicationRefSchema, pipelineRefSchema, cloudResourceRefSchema, cloudAccountRefSchema, coreInfrastructureRefSchema, accessedAsEdgePayloadSchema, observedByEdgePayloadSchema, implementedInEdgePayloadSchema, deployedFromEdgePayloadSchema, providedAsEdgePayloadSchema, placementOriginSchema, placedUnderEdgePayloadSchema, instantiatedFromEdgePayloadSchema, pipelineTriggerVariableSchema, triggersEdgePayloadSchema, writesStateSchema, appliedRootSchema, deploysEdgePayloadSchema, deliversToEdgePayloadSchema, buildsEdgePayloadSchema, pipelineRunsAsEdgePayloadSchema, serviceInstanceRunsAsEdgePayloadSchema, runsAsEdgePayloadSchema, withinEdgePayloadSchema, CONFIGURED_ADDRESS, configuredAddressSchema, connectsToAddressSchema, connectsToReferenceSchema, connectsToEdgePayloadObjectSchema, connectsToEdgePayloadSchema, provisionedForEdgePayloadSchema, runsOnEdgePayloadSchema, topologyEdgeKindSchema;
function init_edges() {
	return (init_edges = __esmMin((() => {
		init_types(), init_ZodError();
		init_access();
		init_declared_resource_kinds();
		init_credential_shape();
		init_nodes();
		endpointSchema = (kinds) => objectType({
			kind: enumType(kinds),
			key: nonEmptyStringSchema
		}).strict();
		environmentRefSchema = endpointSchema(["environment"]);
		serviceRefSchema = endpointSchema(["service"]);
		serviceInstanceRefSchema = endpointSchema(["service_instance"]);
		systemRefSchema = endpointSchema(["system_ref"]);
		identityRefSchema = endpointSchema(["identity"]);
		repoRefSchema = endpointSchema(["repo"]);
		applicationRefSchema = endpointSchema(["application"]);
		pipelineRefSchema = endpointSchema(["pipeline"]);
		cloudResourceRefSchema = endpointSchema(["cloud_resource"]);
		cloudAccountRefSchema = endpointSchema(["cloud_account"]);
		coreInfrastructureRefSchema = endpointSchema(["core_infrastructure"]);
		accessedAsEdgePayloadSchema = objectType({
			source: environmentRefSchema,
			target: identityRefSchema.nullable(),
			credentialName: nonEmptyStringSchema.nullable(),
			credentialKind: credentialNameKindSchema.nullable(),
			account: recordedAccountSchema.optional()
		}).strict().superRefine((payload, context) => {
			if (payload.credentialName === null !== (payload.credentialKind === null)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A credential name is carried with its kind, and a kind with its name."
			});
			if (payload.target === null && payload.credentialName === null && payload.account === void 0) context.addIssue({
				code: ZodIssueCode.custom,
				message: "An accessed_as carries an Identity, a credential name, an account, or more than one."
			});
		});
		observedByEdgePayloadSchema = objectType({
			source: unionType([environmentRefSchema, serviceInstanceRefSchema]),
			target: systemRefSchema
		}).strict();
		implementedInEdgePayloadSchema = objectType({
			source: unionType([applicationRefSchema, serviceRefSchema]),
			target: repoRefSchema
		}).strict();
		deployedFromEdgePayloadSchema = objectType({
			source: unionType([environmentRefSchema, serviceInstanceRefSchema]),
			target: repoRefSchema
		}).strict();
		providedAsEdgePayloadSchema = objectType({
			source: unionType([environmentRefSchema, serviceInstanceRefSchema]),
			target: systemRefSchema
		}).strict();
		placementOriginSchema = enumType(["automatic_name_match", "operator"]);
		placedUnderEdgePayloadSchema = objectType({
			source: environmentRefSchema,
			target: applicationRefSchema,
			placementOrigin: placementOriginSchema
		}).strict();
		instantiatedFromEdgePayloadSchema = objectType({
			source: serviceInstanceRefSchema,
			target: serviceRefSchema,
			placementOrigin: placementOriginSchema
		}).strict();
		pipelineTriggerVariableSchema = objectType({
			name: nonEmptyStringSchema,
			value: stringType()
		}).strict();
		triggersEdgePayloadSchema = objectType({
			source: pipelineRefSchema,
			target: pipelineRefSchema,
			job: nonEmptyStringSchema,
			targetRef: nonEmptyStringSchema.nullable(),
			variables: arrayType(pipelineTriggerVariableSchema),
			excludedVariables: arrayType(nonEmptyStringSchema),
			evidenceSide: enumType(["source", "target"]).optional()
		}).strict();
		writesStateSchema = objectType({
			path: nonEmptyStringSchema,
			field: nonEmptyStringSchema
		}).strict();
		appliedRootSchema = objectType({
			root: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		deploysEdgePayloadSchema = objectType({
			source: pipelineRefSchema,
			target: unionType([
				environmentRefSchema,
				serviceInstanceRefSchema,
				coreInfrastructureRefSchema
			]),
			job: nonEmptyStringSchema,
			writesState: writesStateSchema.nullable(),
			applies: arrayType(appliedRootSchema).optional()
		}).strict();
		deliversToEdgePayloadSchema = objectType({
			source: pipelineRefSchema,
			target: systemRefSchema,
			job: nonEmptyStringSchema
		}).strict();
		buildsEdgePayloadSchema = objectType({
			source: pipelineRefSchema,
			target: serviceRefSchema,
			job: nonEmptyStringSchema,
			tagScheme: nonEmptyStringSchema
		}).strict();
		pipelineRunsAsEdgePayloadSchema = objectType({
			source: pipelineRefSchema,
			target: identityRefSchema,
			job: nonEmptyStringSchema
		}).strict();
		serviceInstanceRunsAsEdgePayloadSchema = objectType({
			source: serviceInstanceRefSchema,
			target: identityRefSchema
		}).strict();
		runsAsEdgePayloadSchema = unionType([pipelineRunsAsEdgePayloadSchema, serviceInstanceRunsAsEdgePayloadSchema]);
		withinEdgePayloadSchema = objectType({
			source: cloudResourceRefSchema,
			target: unionType([cloudAccountRefSchema, cloudResourceRefSchema])
		}).strict();
		CONFIGURED_ADDRESS = /^(?:[A-Za-z][A-Za-z0-9+.-]*:\/\/)?(?:\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9._-]+)(?::[0-9]{1,5})?$/;
		configuredAddressSchema = stringType().superRefine((address, context) => {
			if (address.includes("@")) {
				context.addIssue({
					code: ZodIssueCode.custom,
					message: "A configured address must not carry userinfo."
				});
				return;
			}
			if (isCredentialShaped(address)) {
				context.addIssue({
					code: ZodIssueCode.custom,
					message: "A configured address must not carry a credential."
				});
				return;
			}
			if (!CONFIGURED_ADDRESS.test(address)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A configured address is a scheme, a host and a port, and nothing else."
			});
		});
		connectsToAddressSchema = objectType({
			address: configuredAddressSchema,
			reference: nonEmptyStringSchema
		}).strict().superRefine((entry, context) => {
			if (refusesConnectsToReference(entry.reference)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A connects_to reference must not carry a secret value."
			});
		});
		connectsToReferenceSchema = objectType({
			reference: nonEmptyStringSchema,
			addresses: arrayType(connectsToAddressSchema).min(1).optional()
		}).strict().superRefine((payload, context) => {
			if (refusesConnectsToReference(payload.reference)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A connects_to reference must not carry a secret value."
			});
		});
		connectsToEdgePayloadObjectSchema = objectType({
			source: serviceInstanceRefSchema,
			target: unionType([cloudResourceRefSchema, serviceInstanceRefSchema]),
			detail: connectsToReferenceSchema
		}).strict();
		connectsToEdgePayloadSchema = connectsToEdgePayloadObjectSchema.superRefine((payload, context) => {
			if (refusesSelfConnection(payload)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A Service Instance does not connect to itself."
			});
		});
		provisionedForEdgePayloadSchema = objectType({
			source: cloudResourceRefSchema,
			target: unionType([coreInfrastructureRefSchema, serviceInstanceRefSchema])
		}).strict();
		runsOnEdgePayloadSchema = objectType({
			source: serviceInstanceRefSchema,
			target: cloudResourceRefSchema
		}).strict();
		topologyEdgeKindSchema = enumType([
			"placed_under",
			"instantiated_from",
			"accessed_as",
			"observed_by",
			"implemented_in",
			"deployed_from",
			"provided_as",
			"triggers",
			"deploys",
			"delivers_to",
			"builds",
			"runs_as",
			"within",
			"provisioned_for",
			"runs_on",
			"connects_to"
		]);
		discriminatedUnionType("kind", [
			objectType({
				kind: literalType("placed_under"),
				payload: placedUnderEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("instantiated_from"),
				payload: instantiatedFromEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("accessed_as"),
				payload: accessedAsEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("observed_by"),
				payload: observedByEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("implemented_in"),
				payload: implementedInEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("deployed_from"),
				payload: deployedFromEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("provided_as"),
				payload: providedAsEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("triggers"),
				payload: triggersEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("deploys"),
				payload: deploysEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("delivers_to"),
				payload: deliversToEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("builds"),
				payload: buildsEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("runs_as"),
				payload: runsAsEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("within"),
				payload: withinEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("provisioned_for"),
				payload: provisionedForEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("runs_on"),
				payload: runsOnEdgePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("connects_to"),
				payload: connectsToEdgePayloadSchema
			}).strict()
		]);
	})))();
}
export { withinEdgePayloadSchema as _, deployedFromEdgePayloadSchema as a, init_edges as c, provisionedForEdgePayloadSchema as d, refusesSelfConnection as f, triggersEdgePayloadSchema as g, topologyEdgeKindSchema as h, deliversToEdgePayloadSchema as i, pipelineRunsAsEdgePayloadSchema as l, serviceInstanceRunsAsEdgePayloadSchema as m, configuredAddressSchema as n, deploysEdgePayloadSchema as o, runsOnEdgePayloadSchema as p, connectsToEdgePayloadObjectSchema as r, implementedInEdgePayloadSchema as s, buildsEdgePayloadSchema as t, pipelineTriggerVariableSchema as u, writesStateSchema as v };
