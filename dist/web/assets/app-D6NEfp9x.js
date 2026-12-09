import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { _ as init_ZodError, a as init_types, c as numberType, f as stringType, g as ZodIssueCode, i as enumType, l as objectType, m as unionType, n as booleanType, o as literalType, r as discriminatedUnionType, t as arrayType } from "./vendor-CEhkXK6P.js";
import { H as credentialNameKindSchema, J as pipelinePayloadSchema, K as nonEmptyStringSchema, L as cloudAccountPayloadSchema, M as init_template_segments, P as templateSegmentsSchema, R as cloudResourceFingerprintV1Projection, U as identityKindSchema, V as coreInfrastructurePayloadSchema, W as init_nodes, X as repoRoleSchema, Y as refineServiceInstanceScope, q as pipelineListenEntrySchema, z as cloudResourcePayloadSchema } from "./app-CVlao_QW.js";
import { f as init_execution_surfaces } from "./app-E6RuD0a8.js";
import { S as serviceInstanceRunsAsEdgePayloadSchema, T as withinEdgePayloadSchema, _ as init_edges, b as provisionedForEdgePayloadSchema, d as buildsEdgePayloadSchema, f as connectsToEdgePayloadSchema, g as implementedInEdgePayloadSchema, h as deploysEdgePayloadSchema, m as deployedFromEdgePayloadSchema, p as deliversToEdgePayloadSchema, v as pipelineRunsAsEdgePayloadSchema, w as triggersEdgePayloadSchema, x as runsOnEdgePayloadSchema } from "./app-CNLOFAof.js";
// ../contract/src/topology/access.ts
/**
* Whether a provider forms accounts and an id is one of them, by the same
* rule an access key's scope is checked by: an AWS account, a GCP project, an
* Azure or DigitalOcean subscription id. A provider with no accounts (a kube
* context, a source host) records none.
*/
function isRecordableAccount(provider, accountId) {
	if (!ACCESS_KEY_PROVIDERS.includes(provider)) return false;
	const scope = ACCESS_KEY_SCOPES[provider];
	return scope !== null && scope.test(accountId);
}
var ACCESS_KEY_PROVIDERS, ACCESS_KEY_SCOPES, recordedAccountSchema, ACCESS_KEY_PATTERN, ciIdentifiersSchema, sourceIdentifiersSchema, topologyAccessSchema;
function init_access() {
	return (init_access = __esmMin((() => {
		init_types();
		init_execution_surfaces();
		ACCESS_KEY_PROVIDERS = [
			"aws",
			"azure",
			"gcp",
			"digitalocean",
			"kubernetes",
			"github",
			"gitlab"
		];
		ACCESS_KEY_SCOPES = {
			aws: /^\d{12}$/,
			azure: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
			gcp: /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/,
			digitalocean: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
			kubernetes: null,
			github: null,
			gitlab: null
		};
		recordedAccountSchema = objectType({
			provider: stringType().min(1),
			accountId: stringType().min(1)
		}).strict().refine((account) => isRecordableAccount(account.provider, account.accountId), { message: "An account is a provider's own account id, in the form that provider issues it." });
		ACCESS_KEY_PATTERN = /^([a-z][a-z0-9-]*):(\S+)$/;
		stringType().regex(ACCESS_KEY_PATTERN);
		ciIdentifiersSchema = objectType({
			system: stringType().min(1),
			repo: stringType().min(1),
			path: stringType().min(1)
		}).strip();
		sourceIdentifiersSchema = objectType({
			host: stringType().min(1),
			path: stringType().min(1)
		}).strip();
		topologyAccessSchema = objectType({
			access: arrayType(stringType().min(1)),
			ci: ciIdentifiersSchema.optional(),
			source: sourceIdentifiersSchema.optional(),
			/** Where it carries no key: why. */
			note: stringType().min(1).optional()
		}).strip();
	})))();
}
// ../contract/src/topology/candidates.ts
/**
* Whether a practitioner may exclude a candidate of this kind from a commit.
*
* Everything except `repo_role` and `provisioned_for`. What a repository
* holds is an answer rather than a dismissal, and a repository holding
* nothing this model records is ignored. A `provisioned_for` is the cluster's
* own declaration naming its root, so it is kept or withdrawn with the
* cluster and the root, never on its own. Stated once here because the browser offers the control and the
* daemon enforces the rule, and two hand-maintained spellings of "everything
* except" is how one side grows a kind the other refuses.
*/
function isExcludableTopologyCandidateKind(kind) {
	return kind !== "repo_role" && kind !== "provisioned_for";
}
/**
* Which of a candidate's fields a practitioner may change.
*
* A logical Service exposes only its name: its key is derived by a versioned
* identity protocol, and retyping it would produce a Service no rescan can ever
* match again, which silently breaks the accumulation the whole design rests
* on. Repo role is settled as a decision about the Repo rather than by editing
* a proposed fact about it. A Service Instance's Scope, its `environmentKey` or
* its `coreInfrastructureKey`, is not editable: a different Scope is a
* different deployment, not a correction to this one.
*
* Stated once here because the browser offers exactly these fields and the
* daemon refuses an edit to any other, whichever client sent it.
*/
function editableTopologyCandidateFields(kind) {
	switch (kind) {
		case "repo_role": return [];
		case "application": return ["name", "aliases"];
		case "service": return ["name"];
		case "application_service_membership": return ["applicationKey", "serviceKey"];
		case "implemented_in": return ["source", "target"];
		case "environment": return ["name", "application"];
		case "service_instance": return ["name", "logicalService"];
		case "deployed_from": return ["source", "target"];
		case "accessed_as": return [];
		case "pipeline": return [];
		case "triggers": return [];
		case "deploys": return [];
		case "delivers_to": return [];
		case "builds": return [];
		case "cloud_resource": return [];
		case "cloud_account": return [];
		case "core_infrastructure": return [];
		case "provisioned_for": return [];
		case "within": return [];
		case "runs_on": return [];
		case "connects_to": return [];
		case "runs_as": return [];
	}
}
/**
* The name a commit writes for an Application, logical Service, Environment or
* Service Instance, from what discovery proposed, what the review now holds,
* and the committed name where there is one. A name is explicit when it differs
* from both what discovery proposed and the committed name: a person typed it.
* An explicit name is written, and on any one copy of a row it wins over every
* other copy; otherwise the committed name stands, since a rescan still
* reading a former name is describing the row, not renaming it.
*
* Stated once here because the daemon settles names at commit and the browser
* previews them, and two spellings of the rule is how the preview stops
* showing what the commit writes.
*/
function settledTopologyName(input) {
	const explicit = input.effectiveName !== input.discoveredName && input.effectiveName !== input.committedName;
	return {
		name: explicit ? input.effectiveName : input.committedName ?? input.effectiveName,
		explicit
	};
}
/**
* The reference as the evidence wrote it. What a reader displays and what
* identity projects beside `match`; never compared without it, since the two
* spellings mean different comparisons.
*/
function topologyRepoReferenceValue(reference) {
	if (reference.match === "project") return reference.project;
	if (reference.match === "key") return reference.repoKey;
	return reference.reference;
}
var topologyReviewScopeSchema, repoProjectReferenceSchema, repoKeyReferenceSchema, topologyResolvableRepoReferenceSchema, topologyAmbiguousRepoReferenceSchema, topologyRepoReferenceSchema, parkedRepoReferenceSchema, parkedPipelineReferenceSchema, parkedServiceReferenceSchema, parkedExecutionSurfaceReferenceSchema, serviceInstanceTemplateInputSchema, parkedTemplateReferenceSchema, KNOWN_PARKED_REFERENCE_KINDS, unrecognizedParkedReferenceSchema, parkedPipelineReferenceResponseSchema, topologyParkedReferenceSchema, topologyAssertedTargetReferenceSchema, repoRoleCandidatePayloadSchema, applicationCandidatePayloadSchema, serviceCandidatePayloadSchema, applicationServiceMembershipCandidatePayloadSchema, implementedInCandidatePayloadSchema, environmentCandidatePayloadSchema, serviceInstanceCandidatePayloadObjectSchema, serviceInstanceCandidatePayloadSchema, deployedFromCandidatePayloadSchema, parkedDeployedFromCandidatePayloadSchema, parkedTriggersSourceKnownSchema, parkedTriggersTargetKnownSchema, parkedTriggersCandidatePayloadSchema, parkedBuildsCandidatePayloadSchema, parkedRunsOnCandidatePayloadSchema, parkedServiceInstanceCandidatePayloadSchema, accessedAsCandidatePayloadSchema, pipelineCandidatePayloadSchema, triggersCandidatePayloadSchema, deploysCandidatePayloadSchema, deliversToCandidatePayloadSchema, buildsCandidatePayloadSchema, cloudResourceCandidatePayloadSchema, coreInfrastructureCandidatePayloadSchema, cloudAccountCandidatePayloadSchema, runsAsIdentityFields, pipelineRunsAsCandidatePayloadSchema, serviceInstanceRunsAsCandidatePayloadSchema, runsAsCandidatePayloadSchema, provisionedForCandidatePayloadSchema, endpointPairIdentity, endpointPairFingerprint, withinCandidatePayloadSchema, connectsToCandidatePayloadSchema, runsOnCandidatePayloadSchema, topologyCandidatePayloadSchema;
function init_candidates() {
	return (init_candidates = __esmMin((() => {
		init_types(), init_ZodError();
		init_template_segments();
		init_edges();
		init_access();
		init_nodes();
		enumType([
			"repo_role",
			"application",
			"service",
			"application_service_membership",
			"implemented_in",
			"environment",
			"service_instance",
			"deployed_from",
			"accessed_as",
			"pipeline",
			"triggers",
			"deploys",
			"delivers_to",
			"builds",
			"cloud_resource",
			"cloud_account",
			"core_infrastructure",
			"provisioned_for",
			"within",
			"runs_on",
			"runs_as",
			"connects_to"
		]);
		topologyReviewScopeSchema = enumType(["hierarchy", "environment"]);
		repoProjectReferenceSchema = objectType({
			kind: literalType("repo"),
			match: literalType("project"),
			project: nonEmptyStringSchema
		}).strict();
		repoKeyReferenceSchema = objectType({
			kind: literalType("repo"),
			match: literalType("key"),
			repoKey: nonEmptyStringSchema
		}).strict();
		topologyResolvableRepoReferenceSchema = discriminatedUnionType("match", [repoProjectReferenceSchema, repoKeyReferenceSchema]);
		topologyAmbiguousRepoReferenceSchema = objectType({
			kind: literalType("repo"),
			match: literalType("ambiguous"),
			reference: nonEmptyStringSchema
		}).strict();
		topologyRepoReferenceSchema = discriminatedUnionType("match", [
			repoProjectReferenceSchema,
			repoKeyReferenceSchema,
			topologyAmbiguousRepoReferenceSchema
		]);
		parkedRepoReferenceSchema = topologyRepoReferenceSchema;
		parkedPipelineReferenceSchema = objectType({
			kind: literalType("pipeline"),
			project: topologyRepoReferenceSchema,
			entry: pipelineListenEntrySchema
		}).strict();
		parkedServiceReferenceSchema = objectType({
			kind: literalType("service"),
			name: nonEmptyStringSchema
		}).strict();
		parkedExecutionSurfaceReferenceSchema = objectType({
			kind: literalType("execution_surface"),
			name: nonEmptyStringSchema
		}).strict();
		serviceInstanceTemplateInputSchema = objectType({
			expression: nonEmptyStringSchema,
			variable: nonEmptyStringSchema
		}).strict();
		parkedTemplateReferenceSchema = objectType({
			kind: literalType("template"),
			template: nonEmptyStringSchema,
			inputs: arrayType(serviceInstanceTemplateInputSchema).min(1)
		}).strict();
		KNOWN_PARKED_REFERENCE_KINDS = /* @__PURE__ */ new Set([
			"repo",
			"pipeline",
			"service",
			"execution_surface",
			"template"
		]);
		unrecognizedParkedReferenceSchema = objectType({ kind: nonEmptyStringSchema.refine((kind) => !KNOWN_PARKED_REFERENCE_KINDS.has(kind), { message: "a known parked-reference kind must match its own shape" }) }).strip();
		parkedPipelineReferenceResponseSchema = objectType({
			kind: literalType("pipeline"),
			project: discriminatedUnionType("match", [
				repoProjectReferenceSchema.strip(),
				repoKeyReferenceSchema.strip(),
				topologyAmbiguousRepoReferenceSchema.strip()
			]),
			entry: discriminatedUnionType("kind", [
				objectType({ kind: literalType("default") }).strip(),
				objectType({
					kind: literalType("named"),
					name: nonEmptyStringSchema
				}).strip(),
				objectType({
					kind: literalType("dispatch"),
					event: nonEmptyStringSchema
				}).strip(),
				objectType({
					kind: literalType("workflow_call"),
					path: nonEmptyStringSchema
				}).strip()
			])
		}).strip();
		topologyParkedReferenceSchema = unionType([
			repoProjectReferenceSchema.strip(),
			repoKeyReferenceSchema.strip(),
			topologyAmbiguousRepoReferenceSchema.strip(),
			parkedPipelineReferenceResponseSchema,
			parkedServiceReferenceSchema.strip(),
			parkedExecutionSurfaceReferenceSchema.strip(),
			objectType({
				kind: literalType("template"),
				template: nonEmptyStringSchema,
				inputs: arrayType(objectType({
					expression: nonEmptyStringSchema,
					variable: nonEmptyStringSchema
				}).strip()).min(1)
			}).strip(),
			unrecognizedParkedReferenceSchema
		]);
		topologyAssertedTargetReferenceSchema = discriminatedUnionType("kind", [objectType({
			kind: literalType("name"),
			name: nonEmptyStringSchema
		}).strict(), objectType({
			kind: literalType("legacy_key"),
			key: nonEmptyStringSchema
		}).strict()]);
		repoRoleCandidatePayloadSchema = objectType({
			repoKey: nonEmptyStringSchema,
			role: repoRoleSchema,
			hasApplication: booleanType(),
			hasService: booleanType(),
			hasIac: booleanType(),
			/**
			* Whether the repository holds Pipelines. Optional because a row staged
			* before it was written without it, and reads as holding none, which is
			* what the role it was staged with implies.
			*/
			hasPipelines: booleanType().optional()
		}).strict();
		applicationCandidatePayloadSchema = objectType({
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema)
		}).strict();
		serviceCandidatePayloadSchema = objectType({
			serviceKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema),
			derivedFromRepoIdentity: booleanType(),
			owningRepoKey: nonEmptyStringSchema.nullable().optional(),
			serviceCardinality: numberType().int().positive().optional(),
			serviceDiscriminator: nonEmptyStringSchema.optional()
		}).strict();
		applicationServiceMembershipCandidatePayloadSchema = objectType({
			applicationKey: nonEmptyStringSchema,
			serviceKey: nonEmptyStringSchema
		}).strict();
		implementedInCandidatePayloadSchema = implementedInEdgePayloadSchema;
		environmentCandidatePayloadSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			application: topologyAssertedTargetReferenceSchema
		}).strict();
		serviceInstanceCandidatePayloadObjectSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema.optional(),
			coreInfrastructureKey: nonEmptyStringSchema.optional(),
			name: nonEmptyStringSchema,
			logicalService: topologyAssertedTargetReferenceSchema
		}).strict();
		serviceInstanceCandidatePayloadSchema = serviceInstanceCandidatePayloadObjectSchema.superRefine(refineServiceInstanceScope);
		objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema,
			logicalServiceKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		deployedFromCandidatePayloadSchema = deployedFromEdgePayloadSchema;
		parkedDeployedFromCandidatePayloadSchema = objectType({ source: deployedFromEdgePayloadSchema.shape.source }).strict();
		parkedDeployedFromCandidatePayloadSchema.extend({ reference: topologyRepoReferenceSchema }).strict();
		parkedTriggersSourceKnownSchema = objectType({
			evidenceSide: literalType("source"),
			source: triggersEdgePayloadSchema.shape.source,
			job: triggersEdgePayloadSchema.shape.job,
			targetRef: triggersEdgePayloadSchema.shape.targetRef,
			variables: triggersEdgePayloadSchema.shape.variables,
			excludedVariables: triggersEdgePayloadSchema.shape.excludedVariables
		}).strict();
		parkedTriggersTargetKnownSchema = objectType({
			evidenceSide: literalType("target"),
			target: triggersEdgePayloadSchema.shape.target,
			job: triggersEdgePayloadSchema.shape.job,
			targetRef: triggersEdgePayloadSchema.shape.targetRef,
			variables: triggersEdgePayloadSchema.shape.variables,
			excludedVariables: triggersEdgePayloadSchema.shape.excludedVariables
		}).strict();
		parkedTriggersCandidatePayloadSchema = discriminatedUnionType("evidenceSide", [parkedTriggersSourceKnownSchema, parkedTriggersTargetKnownSchema]);
		discriminatedUnionType("evidenceSide", [parkedTriggersSourceKnownSchema.extend({ reference: parkedPipelineReferenceSchema }), parkedTriggersTargetKnownSchema.extend({ reference: parkedPipelineReferenceSchema })]);
		parkedBuildsCandidatePayloadSchema = buildsEdgePayloadSchema.omit({ target: true });
		parkedBuildsCandidatePayloadSchema.extend({ reference: parkedServiceReferenceSchema }).strict();
		parkedRunsOnCandidatePayloadSchema = runsOnEdgePayloadSchema.omit({ target: true });
		parkedRunsOnCandidatePayloadSchema.extend({ reference: parkedExecutionSurfaceReferenceSchema }).strict();
		parkedServiceInstanceCandidatePayloadSchema = serviceInstanceCandidatePayloadObjectSchema.omit({
			serviceInstanceKey: true,
			coreInfrastructureKey: true
		}).extend({ environmentKey: nonEmptyStringSchema });
		parkedServiceInstanceCandidatePayloadSchema.extend({ reference: parkedTemplateReferenceSchema }).strict();
		accessedAsCandidatePayloadSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			identityKey: nonEmptyStringSchema.nullable(),
			identityKind: identityKindSchema.nullable(),
			identifier: nonEmptyStringSchema.nullable(),
			credentialName: nonEmptyStringSchema.nullable(),
			credentialKind: credentialNameKindSchema.nullable(),
			account: recordedAccountSchema.optional(),
			contributingCandidateId: nonEmptyStringSchema.optional()
		}).strict().superRefine((payload, context) => {
			const identitySet = [
				payload.identityKey,
				payload.identityKind,
				payload.identifier
			].filter((value) => value !== null).length;
			if (identitySet !== 0 && identitySet !== 3) context.addIssue({
				code: ZodIssueCode.custom,
				message: "An Identity is carried with its key, kind and identifier together."
			});
			if (payload.credentialName === null !== (payload.credentialKind === null)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A credential name is carried with its kind, and a kind with its name."
			});
			if (payload.identityKey === null && payload.credentialName === null && payload.account === void 0) context.addIssue({
				code: ZodIssueCode.custom,
				message: "An accessed_as carries an Identity, a credential name, an account, or more than one."
			});
		});
		pipelineCandidatePayloadSchema = pipelinePayloadSchema;
		triggersCandidatePayloadSchema = triggersEdgePayloadSchema;
		deploysCandidatePayloadSchema = deploysEdgePayloadSchema;
		deliversToCandidatePayloadSchema = objectType({
			source: deliversToEdgePayloadSchema.shape.source,
			job: deliversToEdgePayloadSchema.shape.job,
			systemKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema.nullable(),
			kind: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		buildsCandidatePayloadSchema = buildsEdgePayloadSchema;
		cloudResourceCandidatePayloadSchema = cloudResourcePayloadSchema.extend({ segments: templateSegmentsSchema.optional() });
		coreInfrastructureCandidatePayloadSchema = coreInfrastructurePayloadSchema;
		cloudAccountCandidatePayloadSchema = cloudAccountPayloadSchema;
		cloudResourceFingerprintV1Projection.arrays;
		runsAsIdentityFields = {
			identityKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			authorityKind: identityKindSchema,
			authorityDisplayName: nonEmptyStringSchema
		};
		pipelineRunsAsCandidatePayloadSchema = objectType({
			source: pipelineRunsAsEdgePayloadSchema.shape.source,
			job: pipelineRunsAsEdgePayloadSchema.shape.job,
			...runsAsIdentityFields
		}).strict();
		serviceInstanceRunsAsCandidatePayloadSchema = objectType({
			source: serviceInstanceRunsAsEdgePayloadSchema.shape.source,
			...runsAsIdentityFields
		}).strict();
		runsAsCandidatePayloadSchema = unionType([pipelineRunsAsCandidatePayloadSchema, serviceInstanceRunsAsCandidatePayloadSchema]);
		provisionedForCandidatePayloadSchema = provisionedForEdgePayloadSchema;
		endpointPairIdentity = () => ({ project: ({ source, target }) => [
			["sourceKind", source.kind],
			["sourceKey", source.key],
			["targetKind", target.kind],
			["targetKey", target.key]
		] });
		endpointPairFingerprint = () => ({
			project: ({ source, target }) => ({
				source: {
					kind: source.kind,
					key: source.key
				},
				target: {
					kind: target.kind,
					key: target.key
				}
			}),
			arrays: {}
		});
		endpointPairIdentity();
		endpointPairFingerprint();
		withinCandidatePayloadSchema = discriminatedUnionType("targetKind", [objectType({
			source: withinEdgePayloadSchema.shape.source,
			targetKind: literalType("cloud_account"),
			accountKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema
		}).strict(), objectType({
			source: withinEdgePayloadSchema.shape.source,
			targetKind: literalType("cloud_resource"),
			targetKey: nonEmptyStringSchema
		}).strict()]);
		connectsToCandidatePayloadSchema = objectType({
			source: connectsToEdgePayloadSchema.shape.source,
			target: connectsToEdgePayloadSchema.shape.target,
			detail: connectsToEdgePayloadSchema.shape.detail
		}).strict();
		runsOnCandidatePayloadSchema = runsOnEdgePayloadSchema;
		endpointPairIdentity();
		endpointPairFingerprint();
		endpointPairIdentity();
		topologyCandidatePayloadSchema = discriminatedUnionType("kind", [
			objectType({
				kind: literalType("repo_role"),
				reviewScope: literalType("hierarchy"),
				payload: repoRoleCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("application"),
				reviewScope: literalType("hierarchy"),
				payload: applicationCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("service"),
				reviewScope: literalType("hierarchy"),
				payload: serviceCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("application_service_membership"),
				reviewScope: literalType("hierarchy"),
				payload: applicationServiceMembershipCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("implemented_in"),
				reviewScope: literalType("hierarchy"),
				payload: implementedInCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("environment"),
				reviewScope: literalType("environment"),
				payload: environmentCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("service_instance"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: serviceInstanceCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("deployed_from"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: deployedFromCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("accessed_as"),
				reviewScope: literalType("environment"),
				payload: accessedAsCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("pipeline"),
				reviewScope: literalType("hierarchy"),
				payload: pipelineCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("triggers"),
				reviewScope: literalType("hierarchy"),
				payload: triggersCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("deploys"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: deploysCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("delivers_to"),
				reviewScope: literalType("hierarchy"),
				payload: deliversToCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("builds"),
				reviewScope: literalType("hierarchy"),
				payload: buildsCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("cloud_resource"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: cloudResourceCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("cloud_account"),
				reviewScope: literalType("hierarchy"),
				payload: cloudAccountCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("core_infrastructure"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: coreInfrastructureCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("provisioned_for"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: provisionedForCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("within"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: withinCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("runs_on"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: runsOnCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("runs_as"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: runsAsCandidatePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("connects_to"),
				reviewScope: literalType("environment"),
				payload: connectsToCandidatePayloadSchema
			}).strict()
		]);
		discriminatedUnionType("kind", [
			objectType({
				kind: literalType("deployed_from"),
				reviewScope: literalType("environment"),
				payload: parkedDeployedFromCandidatePayloadSchema,
				parked: parkedRepoReferenceSchema
			}).strict(),
			objectType({
				kind: literalType("triggers"),
				reviewScope: literalType("hierarchy"),
				payload: parkedTriggersCandidatePayloadSchema,
				parked: parkedPipelineReferenceSchema
			}).strict(),
			objectType({
				kind: literalType("builds"),
				reviewScope: literalType("hierarchy"),
				payload: parkedBuildsCandidatePayloadSchema,
				parked: parkedServiceReferenceSchema
			}).strict(),
			objectType({
				kind: literalType("runs_on"),
				reviewScope: enumType(["environment", "hierarchy"]),
				payload: parkedRunsOnCandidatePayloadSchema,
				parked: parkedExecutionSurfaceReferenceSchema
			}).strict(),
			objectType({
				kind: literalType("service_instance"),
				reviewScope: literalType("environment"),
				payload: parkedServiceInstanceCandidatePayloadSchema,
				parked: parkedTemplateReferenceSchema
			}).strict()
		]);
		objectType({
			applicationKey: nonEmptyStringSchema,
			alias: nonEmptyStringSchema
		}).strict();
		objectType({
			environmentKey: nonEmptyStringSchema,
			alias: nonEmptyStringSchema
		}).strict();
		objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			alias: nonEmptyStringSchema
		}).strict();
		objectType({
			serviceKey: nonEmptyStringSchema,
			alias: nonEmptyStringSchema
		}).strict();
	})))();
}
export { recordedAccountSchema as _, parkedServiceReferenceSchema as a, topologyAmbiguousRepoReferenceSchema as c, topologyRepoReferenceSchema as d, topologyRepoReferenceValue as f, init_access as g, ciIdentifiersSchema as h, parkedPipelineReferenceSchema as i, topologyCandidatePayloadSchema as l, topologyReviewScopeSchema as m, init_candidates as n, serviceInstanceTemplateInputSchema as o, topologyResolvableRepoReferenceSchema as p, isExcludableTopologyCandidateKind as r, settledTopologyName as s, editableTopologyCandidateFields as t, topologyParkedReferenceSchema as u, sourceIdentifiersSchema as v, topologyAccessSchema as y };
