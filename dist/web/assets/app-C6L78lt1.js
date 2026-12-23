import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, b as unionType, c as booleanType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, m as numberType, s as arrayType, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { B as templateSegmentsSchema, L as init_template_segments, Y as init_evidence, Z as stagedTopologyEvidenceSchema, at as credentialNameKindSchema, dt as pipelinePayloadSchema, et as cloudAccountPayloadSchema, ft as refineServiceInstanceScope, it as coreInfrastructurePayloadSchema, lt as nonEmptyStringSchema, nt as cloudResourcePayloadSchema, ot as identityKindSchema, q as init_execution_surfaces, st as init_nodes, tt as cloudResourceFingerprintV1Projection, ut as pipelineListenEntrySchema } from "./app-73oIsIiR.js";
import { d as init_declared_resource_kinds, f as refusesConnectsToReference } from "./app-BugsvegW.js";
import { _ as withinEdgePayloadSchema, a as deployedFromEdgePayloadSchema, c as init_edges, d as provisionedForEdgePayloadSchema, f as refusesSelfConnection, g as triggersEdgePayloadSchema, i as deliversToEdgePayloadSchema, l as pipelineRunsAsEdgePayloadSchema, m as serviceInstanceRunsAsEdgePayloadSchema, n as configuredAddressSchema, o as deploysEdgePayloadSchema, p as runsOnEdgePayloadSchema, r as connectsToEdgePayloadObjectSchema, s as implementedInEdgePayloadSchema, t as buildsEdgePayloadSchema } from "./app-C16GYULC.js";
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
var ACCESS_KEY_PROVIDERS, ACCESS_KEY_SCOPES, recordedAccountSchema, ACCESS_KEY_PATTERN, ciIdentifiersSchema, sourceIdentifiersSchema;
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
		objectType({
			access: arrayType(stringType().min(1)),
			ci: ciIdentifiersSchema.optional(),
			source: sourceIdentifiersSchema.optional(),
			/** Where it carries no key: why. */
			note: stringType().min(1).optional()
		}).strip();
	})))();
}
var topologyReviewScopeSchema, repoProjectReferenceSchema, repoKeyReferenceSchema, topologyResolvableRepoReferenceSchema, topologyAmbiguousRepoReferenceSchema, topologyRepoReferenceSchema, parkedRepoReferenceSchema, parkedPipelineReferenceSchema, parkedServiceReferenceSchema, parkedExecutionSurfaceReferenceSchema, parkedDeclaredResourceReferenceSchema, parkedAddressReferenceSchema, parkedConnectsToReferenceSchema, serviceInstanceTemplateInputSchema, parkedTemplateReferenceSchema, KNOWN_PARKED_REFERENCE_KINDS, unrecognizedParkedReferenceSchema, parkedPipelineReferenceResponseSchema, topologyParkedReferenceSchema, topologyAssertedTargetReferenceSchema, repoHoldsCandidatePayloadSchema, applicationCandidatePayloadSchema, serviceCandidatePayloadSchema, applicationServiceMembershipCandidatePayloadSchema, implementedInCandidatePayloadSchema, environmentCandidatePayloadSchema, serviceInstanceCandidatePayloadObjectSchema, serviceInstanceCandidatePayloadSchema, deployedFromCandidatePayloadSchema, parkedDeployedFromCandidatePayloadSchema, parkedTriggersSourceKnownSchema, parkedTriggersTargetKnownSchema, parkedTriggersCandidatePayloadSchema, parkedBuildsCandidatePayloadSchema, parkedRunsOnCandidatePayloadSchema, parkedConnectsToCandidatePayloadSchema, parkedServiceInstanceCandidatePayloadSchema, accessedAsCandidatePayloadSchema, pipelineCandidatePayloadSchema, triggersCandidatePayloadSchema, deploysCandidatePayloadSchema, deliversToCandidatePayloadSchema, buildsCandidatePayloadSchema, cloudResourceCandidatePayloadSchema, coreInfrastructureCandidatePayloadSchema, cloudAccountCandidatePayloadSchema, runsAsIdentityFields, pipelineRunsAsCandidatePayloadSchema, serviceInstanceRunsAsCandidatePayloadSchema, runsAsCandidatePayloadSchema, provisionedForCandidatePayloadSchema, endpointPairIdentity, endpointPairFingerprint, withinCandidatePayloadSchema, connectsToCandidateAddressSchema, connectsToCandidateDetailSchema, connectsToCandidatePayloadSchema, runsOnCandidatePayloadSchema, topologyCandidatePayloadSchema;
function init_candidates() {
	return (init_candidates = __esmMin((() => {
		init_declared_resource_kinds();
		init_types(), init_ZodError();
		init_template_segments();
		init_edges();
		init_access();
		init_evidence();
		init_nodes();
		enumType([
			"repo_holds",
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
		parkedDeclaredResourceReferenceSchema = objectType({
			kind: literalType("declared_resource"),
			name: nonEmptyStringSchema
		}).strict();
		parkedAddressReferenceSchema = objectType({
			kind: literalType("address"),
			address: configuredAddressSchema,
			namespace: nonEmptyStringSchema.nullable()
		}).strict();
		parkedConnectsToReferenceSchema = unionType([parkedDeclaredResourceReferenceSchema, parkedAddressReferenceSchema]);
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
			"declared_resource",
			"address",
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
			parkedDeclaredResourceReferenceSchema.strip(),
			objectType({
				kind: literalType("address"),
				address: nonEmptyStringSchema,
				namespace: nonEmptyStringSchema.nullable()
			}).strip(),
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
		repoHoldsCandidatePayloadSchema = objectType({
			repoKey: nonEmptyStringSchema,
			code: booleanType(),
			iac: booleanType(),
			pipelines: booleanType().nullable()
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
			application: topologyAssertedTargetReferenceSchema,
			/**
			* Discovery's cited reading of whether the Environment is treated as
			* production, staged with it as the Discovered value of its Production row.
			* Absent where the files say nothing, which states nothing. Not part of the
			* Environment's identity or fingerprint: it is a reading a practitioner
			* answers on the Application's entry, not a change to the Environment a
			* decision is matched against, so a row staged before it existed matches
			* the same decisions.
			*/
			production: objectType({
				value: booleanType(),
				evidence: stagedTopologyEvidenceSchema
			}).strict().optional(),
			/**
			* The repository whose files read this Environment without saying which
			* Application it belongs to. Its `application` is then that repository's
			* placeholder (`placeholderApplicationKey`), carried as a key, and its key
			* is provisional: nothing commits it until the placeholder is named.
			*/
			unplacedIn: nonEmptyStringSchema.optional()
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
		parkedConnectsToCandidatePayloadSchema = connectsToEdgePayloadObjectSchema.omit({ target: true });
		parkedConnectsToCandidatePayloadSchema.extend({ reference: parkedConnectsToReferenceSchema }).strict();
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
		connectsToCandidateAddressSchema = objectType({
			address: configuredAddressSchema,
			reference: nonEmptyStringSchema,
			namespace: nonEmptyStringSchema.nullable().optional()
		}).strict().superRefine((entry, context) => {
			if (refusesConnectsToReference(entry.reference)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A connects_to reference must not carry a secret value."
			});
		});
		connectsToCandidateDetailSchema = objectType({
			reference: nonEmptyStringSchema,
			addresses: arrayType(connectsToCandidateAddressSchema).min(1).optional()
		}).strict().superRefine((detail, context) => {
			if (refusesConnectsToReference(detail.reference)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A connects_to reference must not carry a secret value."
			});
		});
		connectsToCandidatePayloadSchema = objectType({
			source: connectsToEdgePayloadObjectSchema.shape.source,
			target: connectsToEdgePayloadObjectSchema.shape.target,
			detail: connectsToCandidateDetailSchema
		}).strict().superRefine((payload, context) => {
			if (refusesSelfConnection(payload)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A Service Instance does not connect to itself."
			});
		});
		runsOnCandidatePayloadSchema = runsOnEdgePayloadSchema;
		endpointPairIdentity();
		endpointPairFingerprint();
		endpointPairIdentity();
		topologyCandidatePayloadSchema = discriminatedUnionType("kind", [
			objectType({
				kind: literalType("repo_holds"),
				reviewScope: literalType("hierarchy"),
				payload: repoHoldsCandidatePayloadSchema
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
				kind: literalType("connects_to"),
				reviewScope: literalType("environment"),
				payload: parkedConnectsToCandidatePayloadSchema,
				parked: parkedConnectsToReferenceSchema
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
export { parkedServiceReferenceSchema as a, topologyCandidatePayloadSchema as c, topologyResolvableRepoReferenceSchema as d, topologyReviewScopeSchema as f, parkedPipelineReferenceSchema as i, topologyParkedReferenceSchema as l, recordedAccountSchema as m, init_candidates as n, serviceInstanceTemplateInputSchema as o, init_access as p, parkedDeclaredResourceReferenceSchema as r, topologyAmbiguousRepoReferenceSchema as s, cloudResourceCandidatePayloadSchema as t, topologyRepoReferenceSchema as u };
