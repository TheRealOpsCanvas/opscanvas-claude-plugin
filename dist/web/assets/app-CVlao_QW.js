import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { _ as init_ZodError, a as init_types, c as numberType, d as recordType, f as stringType, g as ZodIssueCode, h as unknownType, i as enumType, l as objectType, m as unionType, n as booleanType, o as literalType, p as tupleType, r as discriminatedUnionType, t as arrayType } from "./vendor-CEhkXK6P.js";
import { B as init_identity, P as identityEntrySchema, U as init_response, W as responseSchema, ct as ok, ot as err } from "./app-C6y1M7Wy.js";
import { _ as storedTopologyEvidenceArraySchema, c as executionSurfaceCloud, f as init_execution_surfaces, h as isoTimestampSchema, m as init_evidence, o as topologyEditableKindSchema, s as topologyHandEditKindSchema, t as init_hand_edit, u as executionSurfaceLabel, v as topologyEvidenceKindSchema } from "./app-E6RuD0a8.js";
import { a as parkedServiceReferenceSchema, c as topologyAmbiguousRepoReferenceSchema, g as init_access, h as ciIdentifiersSchema, i as parkedPipelineReferenceSchema, n as init_candidates, p as topologyResolvableRepoReferenceSchema, v as sourceIdentifiersSchema, y as topologyAccessSchema } from "./app-D6NEfp9x.js";
import { _ as init_edges, c as topologyPlacementNotMovedSchema, o as init_confirmation, y as pipelineTriggerVariableSchema } from "./app-CNLOFAof.js";
// ../contract/src/topology/nodes.ts
/**
* Refuses a Service Instance payload that names both Scopes or neither: an
* Instance is in exactly one, an Environment or a Core Infrastructure.
*/
function refineServiceInstanceScope(payload, context) {
	if (payload.environmentKey === void 0 === (payload.coreInfrastructureKey === void 0)) context.addIssue({
		code: ZodIssueCode.custom,
		path: ["environmentKey"],
		message: "a Service Instance names exactly one Scope: environmentKey or coreInfrastructureKey"
	});
}
/** Whether a runtime authority kind is one an Identity is keyed under. */
function isIdentityKind(kind) {
	return IDENTITY_KINDS.includes(kind);
}
var nonEmptyStringSchema, repoRoleSchema, committedTopologyNodeKindSchema, applicationPayloadSchema, environmentPayloadSchema, servicePayloadSchema, serviceInstancePayloadSchema, systemRefPayloadSchema, IDENTITY_KINDS, identityKindSchema, CREDENTIAL_NAME_KINDS, credentialNameKindSchema, identityPayloadSchema, repoPayloadSchema, repoScanPayloadSchema, pipelineListenEntrySchema, pipelinePayloadSchema, cloudResourceSourceKindSchema, cloudResourcePayloadSchema, cloudAccountPayloadSchema, coreInfrastructurePayloadSchema, cloudResourceFingerprintV1Projection;
function init_nodes() {
	return (init_nodes = __esmMin((() => {
		init_types(), init_ZodError();
		nonEmptyStringSchema = stringType().trim().min(1);
		repoRoleSchema = enumType([
			"app",
			"iac",
			"mixed",
			"pipeline"
		]);
		committedTopologyNodeKindSchema = enumType([
			"application",
			"environment",
			"service",
			"service_instance",
			"system_ref",
			"identity",
			"repo",
			"pipeline",
			"cloud_resource",
			"cloud_account",
			"core_infrastructure"
		]);
		objectType({
			kind: committedTopologyNodeKindSchema,
			key: nonEmptyStringSchema
		}).strict();
		applicationPayloadSchema = objectType({
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		environmentPayloadSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			applicationName: nonEmptyStringSchema
		}).strict();
		servicePayloadSchema = objectType({
			serviceKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		serviceInstancePayloadSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema.optional(),
			coreInfrastructureKey: nonEmptyStringSchema.optional(),
			name: nonEmptyStringSchema,
			logicalServiceName: nonEmptyStringSchema
		}).strict().superRefine(refineServiceInstanceScope);
		systemRefPayloadSchema = objectType({
			systemRefKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema.nullable(),
			kind: nonEmptyStringSchema,
			name: nonEmptyStringSchema.nullish(),
			source: nonEmptyStringSchema.nullish()
		}).strict();
		IDENTITY_KINDS = [
			"aws-role",
			"gcp-service-account",
			"azure-service-principal",
			"azure-managed-identity"
		];
		identityKindSchema = enumType(IDENTITY_KINDS);
		CREDENTIAL_NAME_KINDS = ["aws-profile", "gcp-configuration"];
		credentialNameKindSchema = enumType(CREDENTIAL_NAME_KINDS);
		identityPayloadSchema = objectType({
			identityKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			kind: identityKindSchema,
			identifier: nonEmptyStringSchema
		}).strict();
		repoPayloadSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			role: repoRoleSchema,
			remoteUrl: nonEmptyStringSchema.nullish()
		}).strict();
		objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			role: repoRoleSchema.nullable(),
			remoteUrl: nonEmptyStringSchema.nullish()
		}).strict();
		repoScanPayloadSchema = objectType({
			repoKey: nonEmptyStringSchema,
			localPath: nonEmptyStringSchema,
			branch: nonEmptyStringSchema.nullable(),
			commitSha: nonEmptyStringSchema.nullable(),
			dirty: booleanType(),
			detachedHead: booleanType(),
			discoveryRunFingerprint: nonEmptyStringSchema,
			scanSourceKey: nonEmptyStringSchema,
			scannedAt: nonEmptyStringSchema
		}).strict();
		pipelineListenEntrySchema = discriminatedUnionType("kind", [
			objectType({ kind: literalType("default") }).strict(),
			objectType({
				kind: literalType("named"),
				name: nonEmptyStringSchema
			}).strict(),
			objectType({
				kind: literalType("dispatch"),
				event: nonEmptyStringSchema
			}).strict(),
			objectType({
				kind: literalType("workflow_call"),
				path: nonEmptyStringSchema
			}).strict()
		]);
		pipelinePayloadSchema = objectType({
			pipelineKey: nonEmptyStringSchema,
			repoKey: nonEmptyStringSchema,
			path: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			listensFor: arrayType(pipelineListenEntrySchema)
		}).strict();
		cloudResourceSourceKindSchema = enumType([
			"terraform",
			"cloudformation",
			"cdk",
			"pulumi",
			"kubernetes"
		]);
		cloudResourcePayloadSchema = objectType({
			cloudResourceKey: nonEmptyStringSchema,
			repoKey: nonEmptyStringSchema,
			sourceKind: cloudResourceSourceKindSchema,
			root: nonEmptyStringSchema,
			address: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable(),
			resourceType: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema).optional(),
			internetFacing: booleanType().nullable().optional()
		}).strict();
		cloudAccountPayloadSchema = objectType({
			cloudAccountKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema
		}).strict();
		coreInfrastructurePayloadSchema = objectType({
			coreInfrastructureKey: nonEmptyStringSchema,
			repoKey: nonEmptyStringSchema,
			root: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		cloudResourceFingerprintV1Projection = {
			project: ({ cloudResourceKey, repoKey, sourceKind, root, address, appliedWith, resourceType, name, aliases, internetFacing }) => ({
				cloudResourceKey,
				repoKey,
				sourceKind,
				root,
				address,
				appliedWith,
				resourceType,
				module: null,
				name,
				...aliases !== void 0 && aliases.length > 0 ? { aliases } : {},
				...internetFacing === void 0 ? {} : { internetFacing }
			}),
			arrays: { "/aliases": { kind: "set" } }
		};
		objectType({
			applicationKey: nonEmptyStringSchema,
			serviceKey: nonEmptyStringSchema
		}).strict();
		discriminatedUnionType("kind", [
			objectType({
				kind: literalType("application"),
				payload: applicationPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("environment"),
				payload: environmentPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("service"),
				payload: servicePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("service_instance"),
				payload: serviceInstancePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("system_ref"),
				payload: systemRefPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("identity"),
				payload: identityPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("repo"),
				payload: repoPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("pipeline"),
				payload: pipelinePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("cloud_resource"),
				payload: cloudResourcePayloadSchema
			}).strict(),
			objectType({
				kind: literalType("cloud_account"),
				payload: cloudAccountPayloadSchema
			}).strict(),
			objectType({
				kind: literalType("core_infrastructure"),
				payload: coreInfrastructurePayloadSchema
			}).strict()
		]);
	})))();
}
// ../contract/src/topology/repo-identity.ts
function invalid(message) {
	return {
		ok: false,
		message
	};
}
/**
* A hostname in the form DNS carries it: lowercased, and non-ASCII labels in
* their punycode form. `URL` does the IDNA conversion in both runtimes; an
* ASCII host is only lowercased, and never goes near a parser that would
* quietly rewrite a numeric-looking label into an address.
*/
function asciiHost(value) {
	if (/^[\x00-\x7f]*$/.test(value)) return value.toLowerCase();
	if (/[/?#@\\\s]/.test(value)) return "";
	try {
		return new URL(`http://${value}/`).hostname;
	} catch {
		return "";
	}
}
function repoHostV1(value) {
	if (value.length === 0 || value.includes(":") || value.endsWith(".")) return invalid("the host must be a DNS hostname");
	const host = asciiHost(value);
	if (host.length === 0 || host.length > 253 || host.includes("/") || host.split(".").some((label) => label.length === 0 || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return invalid("the host is invalid");
	return {
		ok: true,
		value: host
	};
}
function repoPathV1(rawPath, host) {
	const withoutGit = rawPath.replace(/^\/+|\/+$/g, "").replace(/\.git$/i, "");
	if (withoutGit.length === 0) return invalid("the path is empty");
	if (withoutGit.split("/").some((segment) => segment.length === 0 || segment === "." || segment === "..")) return invalid("the path contains an invalid segment");
	return {
		ok: true,
		value: host === "github.com" || host === "gitlab.com" ? withoutGit.toLowerCase() : withoutGit
	};
}
function rejectRepoDotPath(raw) {
	return /\/(?:\.{1,2})(?:\/|$|[?#])/.test(raw) ? invalid("the path contains an invalid segment") : {
		ok: true,
		value: void 0
	};
}
/**
* URL parsing normalizes dot paths before exposing `pathname`; inspect raw
* path segments first so percent-encoded traversal or separators cannot turn
* into a different persisted Repo identity.
*/
function rejectUnsafeRepoPath(rawPath) {
	for (const rawSegment of rawPath.split("/")) {
		if (rawSegment.includes("\\")) return invalid("the path contains an invalid separator");
		if (!rawSegment.includes("%")) continue;
		let decoded;
		try {
			decoded = decodeURIComponent(rawSegment);
		} catch {
			return invalid("the path contains invalid percent encoding");
		}
		if (decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\")) return invalid("the path contains an encoded invalid segment");
	}
	return {
		ok: true,
		value: void 0
	};
}
// ../contract/src/topology/result-document.ts
var topologyResultFileSchema;
function init_result_document() {
	return (init_result_document = __esmMin((() => {
		init_types();
		topologyResultFileSchema = objectType({
			path: stringType().min(1),
			asOf: stringType().datetime(),
			expiresAt: stringType().datetime()
		}).strip();
	})))();
}
// ../contract/src/topology/template-segments.ts
/**
* Whether a name still carries what a template or a CI variable fills in
* (`${var.env}`, `{env}`, `%s`, `{{ .Values.env }}`, `$(ENV)`, `#{env}`,
* `$ENV`), so it names no one resource: the same template declares a surface
* per applied configuration, and a deploy names the one it targets by its
* resolved name. Translation reads a template by this, and so does a lookup,
* which never matches or returns one as a name.
*/
function isTemplatedName(name) {
	return TEMPLATE_PLACEHOLDER.test(name) || /\$\{|\{\{|\$\(|#\{|%\{|\$[A-Za-z_]/.test(name);
}
var TEMPLATE_PLACEHOLDER, templateSegmentCitationSchema, templateLiteralSegmentSchema, templateExpressionSegmentSchema, templateSegmentSchema, templateSegmentsSchema;
function init_template_segments() {
	return (init_template_segments = __esmMin((() => {
		init_types();
		init_nodes();
		TEMPLATE_PLACEHOLDER = /\$\{[^}]+\}|\{[^{}]+\}|%[sdv]/;
		templateSegmentCitationSchema = objectType({
			sourceFile: nonEmptyStringSchema,
			sourceLine: numberType().int().positive()
		}).strict();
		templateLiteralSegmentSchema = objectType({ literal: stringType().min(1) }).strict();
		templateExpressionSegmentSchema = objectType({
			expression: nonEmptyStringSchema,
			status: enumType([
				"set",
				"inferred",
				"missing"
			]),
			value: nonEmptyStringSchema.nullable(),
			cites: arrayType(templateSegmentCitationSchema).min(1)
		}).strict();
		templateSegmentSchema = unionType([templateLiteralSegmentSchema, templateExpressionSegmentSchema]);
		templateSegmentsSchema = recordType(nonEmptyStringSchema, arrayType(templateSegmentSchema).min(1));
	})))();
}
// ../contract/src/topology/team-fact-context.ts
var topologyFactLabelSchema;
function init_team_fact_context() {
	return (init_team_fact_context = __esmMin((() => {
		init_types();
		init_evidence();
		topologyFactLabelSchema = objectType({
			kind: enumType([
				"team_current",
				"local_unpublished",
				"not_yet_shared",
				"local_inferred"
			]),
			assertionId: stringType().optional(),
			installedRevision: stringType().nullable(),
			localAlternativesOmitted: numberType().int().nonnegative().optional(),
			localAlternatives: arrayType(objectType({
				values: arrayType(objectType({
					field: stringType(),
					value: unknownType()
				}).strip()),
				provenance: stringType(),
				evidence: storedTopologyEvidenceArraySchema
			}).strip())
		}).strip();
	})))();
}
// ../contract/src/topology/lookup.ts
var TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS, TOPOLOGY_LOOKUP_INPUT_MAX_BYTES, TOPOLOGY_LOOKUP_COLLECTION_CAPS, topologyNeighborhoodEntityKindSchema, topologyDiagnosticIdentitySchema, topologyNeighborhoodEntityReferenceSchema, TOPOLOGY_NEIGHBORHOOD_FACT_KINDS, topologyNeighborhoodFactSchema, topologyNeighborhoodTeamRelationshipSchema, topologyNeighborhoodCitationSchema, topologyNeighborhoodMembershipSchema, topologyNeighborhoodImplementationSchema, topologyNeighborhoodDeployedFromSchema, topologyNeighborhoodConnectedViaSchema, topologyNeighborhoodPipelineSchema, topologyNeighborhoodTriggerSchema, topologyNeighborhoodPinnedDeployStateSchema, topologyNeighborhoodDeploySchema, topologyNeighborhoodDeliverySchema, topologyNeighborhoodBuildSchema, topologyNeighborhoodRunsAsSchema, topologyNeighborhoodServiceInstanceRunsAsSchema, topologyNeighborhoodInheritedOperationalContextSchema, topologyUnresolvedNameSchema, topologyNeighborhoodCloudResourceSchema, topologyNeighborhoodCloudAccountSchema, topologyNeighborhoodApplyingJobSchema, topologyNeighborhoodCoreInfrastructureSchema, topologyNeighborhoodRunsOnSchema, topologyNeighborhoodConnectsToSchema, topologyNeighborhoodCoreInfrastructureRunsOnSchema, topologyNeighborhoodWithinSchema, topologyNeighborhoodProvisionedForSchema, topologyNeighborhoodProvisionedForOwnerSchema, topologyWhereToLookReasonSchema, topologyWhereToLookCandidateSchema, topologyWaitingPlacementSchema, topologyNeighborhoodWhereToLookSchema, topologyNeighborhoodCoreInfrastructureWhereToLookSchema, topologyNeighborhoodPlacementScopeSchema, topologyNeighborhoodTruncationSchema, topologyNeighborhoodSearchedRelationshipSchema, topologyNeighborhoodSchema, topologyLookupSuccessSchema, allSubjectKindsSchema, topologyLookupExtendableSubjectKindsSchema, topologyLookupExtendableAliasesSchema, topologyLookupSearchScopeSchema, topologySubjectNotFoundValueSchema, topologySubjectNotFoundSchema, topologyLookupAmbiguousMatchSchema, topologySubjectAmbiguousValueSchema, topologySubjectAmbiguousSchema, topologyLookupMissingApplicationSchema, topologyLookupMissingServiceSchema, topologyEstateIncompleteApplicationStepSchema, topologyEstateIncompleteServiceStepSchema, topologyEstateIncompleteRepoStepSchema, topologyEstateIncompleteAmbiguousSourceStepSchema, estateIncompleteCommonSchema, topologyEstateMissingServiceSchema, topologyEstateMissingRepoSchema, topologyEstateAmbiguousSourceSchema, topologyEstateMissingApplicationSchema, topologyEstateIncompleteValueSchema, topologyEstateIncompleteSchema, topologyLookupResponseSchema, topologyRegistrationRequiredSchema, topologyDiscoveryRequiredSchema, topologyLookupInputErrorSchema, topologyLookupOutputErrorSchema, topologyLookupStorageErrorSchema;
function init_lookup() {
	return (init_lookup = __esmMin((() => {
		init_result_document();
		init_types();
		init_response();
		init_access();
		init_candidates();
		init_edges();
		init_evidence();
		init_nodes();
		init_team_fact_context();
		TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS = 1024;
		TOPOLOGY_LOOKUP_INPUT_MAX_BYTES = 2048;
		TOPOLOGY_LOOKUP_COLLECTION_CAPS = {
			applications: 25,
			services: 25,
			memberships: 24,
			implementations: 48,
			repos: 48,
			facts: 128,
			citations: 128,
			environments: 25,
			serviceInstances: 48,
			deployedFrom: 48,
			connectedVia: 24,
			pipelines: 48,
			triggers: 48,
			deployments: 48,
			deliveries: 48,
			builds: 48,
			runsAs: 48,
			cloudResources: 25,
			cloudAccounts: 25,
			coreInfrastructure: 25,
			runsOn: 48,
			within: 25,
			provisionedFor: 25,
			provisionedForOwner: 25,
			whereToLook: 25,
			coreInfrastructureRunsOn: 48,
			coreInfrastructureWhereToLook: 25,
			serviceInstanceRunsAs: 48,
			connectsTo: 48
		};
		objectType({
			applications: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.applications),
			services: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.services),
			memberships: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.memberships),
			implementations: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.implementations),
			repos: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.repos),
			facts: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.facts),
			citations: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.citations),
			environments: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.environments),
			serviceInstances: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.serviceInstances),
			deployedFrom: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.deployedFrom),
			connectedVia: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.connectedVia),
			pipelines: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.pipelines),
			triggers: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.triggers),
			deployments: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.deployments),
			deliveries: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.deliveries),
			builds: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.builds),
			runsAs: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.runsAs),
			cloudResources: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.cloudResources),
			cloudAccounts: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.cloudAccounts),
			coreInfrastructure: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.coreInfrastructure),
			runsOn: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.runsOn),
			within: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.within),
			provisionedFor: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.provisionedFor),
			provisionedForOwner: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.provisionedForOwner),
			whereToLook: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.whereToLook),
			coreInfrastructureRunsOn: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.coreInfrastructureRunsOn),
			coreInfrastructureWhereToLook: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.coreInfrastructureWhereToLook),
			serviceInstanceRunsAs: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.serviceInstanceRunsAs),
			connectsTo: literalType(TOPOLOGY_LOOKUP_COLLECTION_CAPS.connectsTo)
		}).strict();
		topologyNeighborhoodEntityKindSchema = nonEmptyStringSchema;
		topologyDiagnosticIdentitySchema = objectType({
			canonicalKey: nonEmptyStringSchema,
			visibility: literalType("diagnostic_only")
		}).strip();
		topologyNeighborhoodEntityReferenceSchema = objectType({
			kind: topologyNeighborhoodEntityKindSchema,
			displayName: nonEmptyStringSchema,
			diagnostic: topologyDiagnosticIdentitySchema,
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		TOPOLOGY_NEIGHBORHOOD_FACT_KINDS = [
			"application",
			"service",
			"environment",
			"service_instance",
			"repo",
			"application_service_membership",
			"implemented_in",
			"deployed_from",
			"accessed_as",
			"pipeline",
			"triggers",
			"deploys",
			"delivers_to",
			"builds",
			"runs_as",
			"cloud_resource",
			"cloud_account",
			"core_infrastructure",
			"runs_on",
			"within",
			"provisioned_for",
			"connects_to"
		];
		enumType(TOPOLOGY_NEIGHBORHOOD_FACT_KINDS);
		topologyNeighborhoodFactSchema = objectType({
			kind: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyNeighborhoodTeamRelationshipSchema = objectType({
			kind: stringType(),
			source: topologyNeighborhoodEntityReferenceSchema,
			target: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema
		}).strip();
		topologyNeighborhoodCitationSchema = objectType({
			key: nonEmptyStringSchema,
			kind: topologyEvidenceKindSchema,
			label: nonEmptyStringSchema,
			labelTruncated: booleanType(),
			/**
			* When this reading's content was current, normalized across every evidence
			* kind: a repository file by the commit it was read at, an API reading by
			* its capture, a note by its authoring.
			*
			* The same thing the envelope's `asOf` means, at the scope of one reading;
			* the envelope's is the oldest of these. A citation is one reading, so this
			* needs no flattening: a fact resting on a May reading and a September one
			* shows both, through the citation keys it already carries, where a per-fact
			* instant would have to pick one.
			*
			* Null where nothing can date the reading, and absent from a daemon that
			* predates this. Both say the same thing, that this reading's age is
			* unknown, and a substitute would claim fresher than the truth.
			*/
			asOf: isoTimestampSchema.nullable().optional(),
			/**
			* For a repository reading, the ref its commit was read from, such as
			* `origin/main`: the default branch as the remote has it, not whatever the
			* checkout was on. Absent where the scan that read it recorded none, which
			* every scan before refs were recorded is, and from a daemon that predates
			* the field; a guessed ref would be worse than none.
			*/
			ref: nonEmptyStringSchema.optional()
		}).strip();
		topologyNeighborhoodMembershipSchema = objectType({
			application: topologyNeighborhoodEntityReferenceSchema,
			service: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodImplementationSchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			repo: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodDeployedFromSchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			repo: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			note: nonEmptyStringSchema
		}).strip();
		topologyNeighborhoodConnectedViaSchema = objectType({
			environment: topologyNeighborhoodEntityReferenceSchema,
			system: topologyNeighborhoodEntityReferenceSchema,
			credentialName: nonEmptyStringSchema.optional(),
			credentialKind: nonEmptyStringSchema.optional(),
			access: arrayType(nonEmptyStringSchema).optional(),
			accountId: nonEmptyStringSchema.nullable().optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodPipelineSchema = objectType({
			pipeline: topologyNeighborhoodEntityReferenceSchema,
			environmentsReached: arrayType(topologyNeighborhoodEntityReferenceSchema),
			/** Its access keys and what its CI system knows it by; optional because a daemon from before them sends none. */
			access: arrayType(nonEmptyStringSchema).optional(),
			ci: ciIdentifiersSchema.optional(),
			accessNote: nonEmptyStringSchema.optional()
		}).strip();
		topologyNeighborhoodTriggerSchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema.nullable(),
			job: nonEmptyStringSchema,
			target: topologyNeighborhoodEntityReferenceSchema.nullable(),
			parked: parkedPipelineReferenceSchema.nullable(),
			targetRef: nonEmptyStringSchema.nullable(),
			variables: arrayType(pipelineTriggerVariableSchema).optional(),
			excludedVariables: arrayType(nonEmptyStringSchema).optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodPinnedDeployStateSchema = objectType({
			path: nonEmptyStringSchema,
			field: nonEmptyStringSchema,
			repoKey: nonEmptyStringSchema,
			commitSha: nonEmptyStringSchema
		}).strip();
		topologyNeighborhoodDeploySchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			job: nonEmptyStringSchema,
			target: topologyNeighborhoodEntityReferenceSchema,
			writesState: topologyNeighborhoodPinnedDeployStateSchema.nullable(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodDeliverySchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			job: nonEmptyStringSchema,
			system: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodBuildSchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			job: nonEmptyStringSchema,
			target: topologyNeighborhoodEntityReferenceSchema.nullable(),
			parked: parkedServiceReferenceSchema.nullable(),
			tagScheme: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodRunsAsSchema = objectType({
			source: topologyNeighborhoodEntityReferenceSchema,
			job: nonEmptyStringSchema,
			identity: topologyNeighborhoodEntityReferenceSchema,
			accountId: nonEmptyStringSchema.nullable(),
			fetched: arrayType(objectType({
				system: nonEmptyStringSchema,
				reference: nonEmptyStringSchema,
				readAt: isoTimestampSchema,
				masked: literalType(true).optional()
			}).strip()).optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodServiceInstanceRunsAsSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			identity: topologyNeighborhoodEntityReferenceSchema,
			accountId: nonEmptyStringSchema.nullable(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodInheritedOperationalContextSchema = objectType({
			parentEnvironment: topologyNeighborhoodEntityReferenceSchema,
			deployedFrom: arrayType(topologyNeighborhoodDeployedFromSchema),
			connectedVia: arrayType(topologyNeighborhoodConnectedViaSchema),
			label: literalType("supplemental_inherited_operational_context"),
			note: nonEmptyStringSchema
		}).strip();
		topologyUnresolvedNameSchema = objectType({
			templates: arrayType(nonEmptyStringSchema),
			environments: arrayType(topologyNeighborhoodEntityReferenceSchema),
			appliedWith: nonEmptyStringSchema.nullable(),
			note: nonEmptyStringSchema
		}).strip();
		topologyNeighborhoodCloudResourceSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			resourceType: nonEmptyStringSchema,
			/** What a practitioner calls the type, such as "Kubernetes cluster"; null for a type no row of the execution-surface table names. */
			executionSurface: nonEmptyStringSchema.nullable(),
			/** Practitioner-facing kind from the declared-resource table; absent from a daemon before it. */
			declaredResourceLabel: nonEmptyStringSchema.optional(),
			declaredResourceKind: nonEmptyStringSchema.optional(),
			networkRole: nonEmptyStringSchema.nullable().optional(),
			aliases: arrayType(nonEmptyStringSchema),
			/** The declaration it was read from. All four are null for a resource a practitioner added by hand, which no repository declares. */
			repo: topologyNeighborhoodEntityReferenceSchema.nullable(),
			sourceKind: nonEmptyStringSchema.nullable(),
			root: nonEmptyStringSchema.nullable(),
			address: nonEmptyStringSchema.nullable(),
			appliedWith: nonEmptyStringSchema.nullable(),
			/** Its access keys; optional because a daemon from before them sends none. */
			access: arrayType(nonEmptyStringSchema).optional(),
			accessNote: nonEmptyStringSchema.optional(),
			/** Where its name or an alias is a template: that it is not resolved, and for whom. Absent from a daemon before it. */
			unresolved: topologyUnresolvedNameSchema.optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodCloudAccountSchema = objectType({
			cloudAccount: topologyNeighborhoodEntityReferenceSchema,
			provider: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema,
			access: arrayType(nonEmptyStringSchema).optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodApplyingJobSchema = objectType({
			pipeline: topologyNeighborhoodEntityReferenceSchema,
			job: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodCoreInfrastructureSchema = objectType({
			coreInfrastructure: topologyNeighborhoodEntityReferenceSchema,
			repo: topologyNeighborhoodEntityReferenceSchema,
			root: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable(),
			appliedBy: arrayType(topologyNeighborhoodApplyingJobSchema),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodRunsOnSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			environment: topologyNeighborhoodEntityReferenceSchema,
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			provenance: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodConnectsToSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			reference: nonEmptyStringSchema,
			declaredResourceKind: nonEmptyStringSchema,
			declaredResourceLabel: nonEmptyStringSchema,
			networkRole: nonEmptyStringSchema.nullable().optional(),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodCoreInfrastructureRunsOnSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			coreInfrastructure: topologyNeighborhoodEntityReferenceSchema,
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			provenance: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodWithinSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			cloudAccount: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodProvisionedForSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			coreInfrastructure: topologyNeighborhoodEntityReferenceSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodProvisionedForOwnerSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			owner: topologyNeighborhoodEntityReferenceSchema,
			appliedBy: arrayType(topologyNeighborhoodApplyingJobSchema),
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyWhereToLookReasonSchema = objectType({
			kind: nonEmptyStringSchema,
			/** For `same_environment`: the Instance that runs on the surface. */
			serviceInstance: topologyNeighborhoodEntityReferenceSchema.optional(),
			/** For `deploy_account`: the role the deploying job acts as. */
			role: topologyNeighborhoodEntityReferenceSchema.optional(),
			/** For `deploy_account`: the account read from the role's ARN. */
			accountId: nonEmptyStringSchema.optional(),
			/** The fact the reason rests on; `citationKeys` cite it and every supporting fact. */
			canonicalFactKey: nonEmptyStringSchema,
			/** For `deploy_account`: the `deploys` fact sharing the role's Pipeline and job, and the surface's `within` fact, the rest of the join. */
			supportingFactKeys: arrayType(nonEmptyStringSchema).optional(),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyWhereToLookCandidateSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			executionSurface: nonEmptyStringSchema.nullable(),
			cloudAccount: topologyNeighborhoodEntityReferenceSchema.nullable(),
			reasons: arrayType(topologyWhereToLookReasonSchema),
			/** The candidate's access keys; the identities they admit are `list_identities`'s answer for it. */
			access: arrayType(nonEmptyStringSchema),
			/** Where it carries no key: why. */
			accessNote: nonEmptyStringSchema.optional()
		}).strip();
		topologyWaitingPlacementSchema = objectType({
			surface: nonEmptyStringSchema,
			cloudResource: topologyNeighborhoodEntityReferenceSchema.nullable(),
			state: nonEmptyStringSchema,
			confirmed: literalType(false),
			note: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyNeighborhoodWhereToLookSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			environment: topologyNeighborhoodEntityReferenceSchema,
			/** First where it has one: the placement discovery staged and nobody confirmed. Absent from a daemon before it. */
			waitingPlacement: topologyWaitingPlacementSchema.optional(),
			deployedName: nonEmptyStringSchema,
			deployedBy: arrayType(topologyNeighborhoodApplyingJobSchema),
			candidates: arrayType(topologyWhereToLookCandidateSchema),
			note: nonEmptyStringSchema
		}).strip();
		topologyNeighborhoodCoreInfrastructureWhereToLookSchema = objectType({
			serviceInstance: topologyNeighborhoodEntityReferenceSchema,
			coreInfrastructure: topologyNeighborhoodEntityReferenceSchema,
			waitingPlacement: topologyWaitingPlacementSchema.optional(),
			deployedName: nonEmptyStringSchema,
			deployedBy: arrayType(topologyNeighborhoodApplyingJobSchema),
			candidates: arrayType(topologyWhereToLookCandidateSchema),
			note: nonEmptyStringSchema
		}).strip();
		topologyNeighborhoodPlacementScopeSchema = objectType({
			note: nonEmptyStringSchema,
			unplacedServiceInstances: numberType().int().nonnegative()
		}).strip();
		topologyNeighborhoodTruncationSchema = objectType({
			applications: booleanType(),
			services: booleanType(),
			memberships: booleanType(),
			implementations: booleanType(),
			repos: booleanType(),
			facts: booleanType(),
			citations: booleanType(),
			environments: booleanType(),
			serviceInstances: booleanType(),
			deployedFrom: booleanType(),
			connectedVia: booleanType(),
			pipelines: booleanType(),
			triggers: booleanType(),
			deployments: booleanType(),
			deliveries: booleanType(),
			builds: booleanType(),
			cloudResources: booleanType().optional(),
			cloudAccounts: booleanType().optional(),
			coreInfrastructure: booleanType().optional(),
			runsOn: booleanType().optional(),
			within: booleanType().optional(),
			provisionedFor: booleanType().optional(),
			provisionedForOwner: booleanType().optional(),
			whereToLook: booleanType().optional(),
			runsAs: booleanType().optional(),
			coreInfrastructureRunsOn: booleanType().optional(),
			coreInfrastructureWhereToLook: booleanType().optional(),
			serviceInstanceRunsAs: booleanType().optional(),
			connectsTo: booleanType().optional(),
			teamRelationships: booleanType().optional()
		}).strip();
		topologyNeighborhoodSearchedRelationshipSchema = enumType([
			"applications",
			"services",
			"environments",
			"serviceInstances",
			"repos",
			"memberships",
			"implementations",
			"directDeploymentProvenance",
			"providerAssociations",
			"pipelines",
			"triggers",
			"deployments",
			"deliveries",
			"builds",
			"runsAs",
			"cloudResources",
			"cloudAccounts",
			"coreInfrastructure",
			"runsOn",
			"within",
			"provisionedFor",
			"provisionedForOwner",
			"whereToLook",
			"coreInfrastructureRunsOn",
			"coreInfrastructureWhereToLook",
			"serviceInstanceRunsAs",
			"connectsTo",
			"teamRelationships"
		]);
		topologyNeighborhoodSchema = objectType({
			matched: topologyNeighborhoodEntityReferenceSchema,
			applications: arrayType(topologyNeighborhoodEntityReferenceSchema),
			services: arrayType(topologyNeighborhoodEntityReferenceSchema),
			environments: arrayType(topologyNeighborhoodEntityReferenceSchema),
			serviceInstances: arrayType(topologyNeighborhoodEntityReferenceSchema),
			repos: arrayType(topologyNeighborhoodEntityReferenceSchema),
			memberships: arrayType(topologyNeighborhoodMembershipSchema),
			teamRelationships: arrayType(topologyNeighborhoodTeamRelationshipSchema).optional(),
			implementations: arrayType(topologyNeighborhoodImplementationSchema),
			directDeploymentProvenance: arrayType(topologyNeighborhoodDeployedFromSchema),
			providerAssociations: arrayType(topologyNeighborhoodConnectedViaSchema),
			pipelines: arrayType(topologyNeighborhoodPipelineSchema),
			triggers: arrayType(topologyNeighborhoodTriggerSchema),
			deployments: arrayType(topologyNeighborhoodDeploySchema),
			deliveries: arrayType(topologyNeighborhoodDeliverySchema),
			builds: arrayType(topologyNeighborhoodBuildSchema),
			/**
			* The identity each answered Pipeline's jobs act as. Optional for the reason
			* the collections below are: a daemon from before it sends none, read as
			* not searched, and a session from before it strips it.
			*/
			runsAs: arrayType(topologyNeighborhoodRunsAsSchema).optional(),
			/**
			* Where things run, each optional for the same reason as the truncation
			* flags that go with them: a daemon from before them sends none, and that is
			* read as not searched. Every daemon that has them sends them.
			*/
			cloudResources: arrayType(topologyNeighborhoodCloudResourceSchema).optional(),
			cloudAccounts: arrayType(topologyNeighborhoodCloudAccountSchema).optional(),
			coreInfrastructure: arrayType(topologyNeighborhoodCoreInfrastructureSchema).optional(),
			runsOn: arrayType(topologyNeighborhoodRunsOnSchema).optional(),
			within: arrayType(topologyNeighborhoodWithinSchema).optional(),
			provisionedFor: arrayType(topologyNeighborhoodProvisionedForSchema).optional(),
			provisionedForOwner: arrayType(topologyNeighborhoodProvisionedForOwnerSchema).optional(),
			whereToLook: arrayType(topologyNeighborhoodWhereToLookSchema).optional(),
			/**
			* The same two for a Service Instance in a Core Infrastructure, which the
			* collections above cannot carry without an Environment. Optional for the
			* same reason, and stripped by a session from before them.
			*/
			coreInfrastructureRunsOn: arrayType(topologyNeighborhoodCoreInfrastructureRunsOnSchema).optional(),
			coreInfrastructureWhereToLook: arrayType(topologyNeighborhoodCoreInfrastructureWhereToLookSchema).optional(),
			/**
			* The identity each answered Service Instance runs as, apart from `runsAs`,
			* whose entries name a job. Optional, and stripped by a session from before it.
			*/
			serviceInstanceRunsAs: arrayType(topologyNeighborhoodServiceInstanceRunsAsSchema).optional(),
			connectsTo: arrayType(topologyNeighborhoodConnectsToSchema).optional(),
			placementScope: topologyNeighborhoodPlacementScopeSchema.optional(),
			/**
			* How the matched subject is reached, where it is a Cloud Resource, Cloud
			* Account, Pipeline, or Code Repo: its access keys, and what a CI system or
			* source host knows it by. Never an identity.
			*/
			subjectAccess: topologyAccessSchema.optional(),
			inheritedOperationalContext: topologyNeighborhoodInheritedOperationalContextSchema.optional(),
			facts: arrayType(topologyNeighborhoodFactSchema),
			citations: arrayType(topologyNeighborhoodCitationSchema),
			truncation: topologyNeighborhoodTruncationSchema,
			/**
			* Additive rather than required. A session requiring this of a daemon is
			* what moves the contract era, and an era gates which daemons a session may
			* talk to at all, which is far more than a field naming what was searched is
			* worth. The daemon always sends it; a reader that does not find it knows no
			* less than it did before the field existed.
			*
			* Strings rather than the enum above, which names what this daemon can say
			* today. A closed enum inside an array rejects the whole array, so the first
			* relationship a later daemon names would fail the parse and cost an older
			* session its entire neighborhood over a field it does not read. Every value
			* this daemon sends is a member of that enum; a reader may treat one it does
			* not recognize the way it treats a collection it does not know.
			*/
			searchedRelationships: arrayType(stringType()).optional(),
			/**
			* How many entries each collection holds, keyed by the collection's name in
			* this same neighborhood. Only the complete neighborhood
			* (`TOPOLOGY_LOOKUP_COMPLETE_PATH`) carries it, where every count equals the
			* entries returned, so a reader holding a slice of that answer can tell a
			* collection the slice omitted from one the estate holds nothing for. The
			* bounded lookup sends none: a count of what a cap let through would say
			* nothing the array does not, and would read as what the estate holds.
			*
			* A record of strings for the same reason as `searchedRelationships`: a
			* closed key set would cost an older reader the whole neighborhood over the
			* first collection a later daemon counts.
			*/
			counts: recordType(stringType(), numberType().int().nonnegative()).optional()
		}).strip();
		/**
		* Every searched-relationship name is a collection of this same neighborhood,
		* which is what the field promises a reader and what makes it usable without a
		* second table to translate through.
		*
		* Renaming a collection would otherwise leave a name nothing in the envelope
		* answers to, with every test green: the daemon's per-kind sets are pinned
		* against the same literals and would move with the rename. This fails at the
		* one place that cannot.
		*/
		topologyNeighborhoodSearchedRelationshipSchema.options;
		topologyLookupSuccessSchema = responseSchema(topologyNeighborhoodSchema).extend({
			source: literalType("daemon"),
			fullResult: topologyResultFileSchema.optional()
		});
		allSubjectKindsSchema = tupleType([
			literalType("application"),
			literalType("service"),
			literalType("environment"),
			literalType("service_instance")
		]);
		topologyLookupExtendableSubjectKindsSchema = arrayType(stringType()).optional();
		topologyLookupExtendableAliasesSchema = arrayType(stringType()).optional();
		topologyLookupSearchScopeSchema = objectType({
			subjectKinds: allSubjectKindsSchema,
			aliasKinds: tupleType([literalType("application"), literalType("service")]),
			environmentAliases: booleanType(),
			extendableSubjectKinds: topologyLookupExtendableSubjectKindsSchema,
			extendableAliases: topologyLookupExtendableAliasesSchema
		}).strip();
		topologySubjectNotFoundValueSchema = objectType({
			code: literalType("topology_subject_not_found"),
			message: nonEmptyStringSchema,
			searchScope: topologyLookupSearchScopeSchema,
			/**
			* How many committed Cloud Resources have a templated declared or alternate
			* name, which no query matches, so the negative says what it could not
			* search. Absent from a daemon before it, and where none has.
			*/
			templatedCloudResourcesNotMatched: numberType().int().positive().optional()
		}).strip();
		topologySubjectNotFoundSchema = responseSchema(topologySubjectNotFoundValueSchema).extend({ source: literalType("daemon") });
		topologyLookupAmbiguousMatchSchema = topologyNeighborhoodEntityReferenceSchema;
		topologySubjectAmbiguousValueSchema = objectType({
			code: literalType("topology_subject_ambiguous"),
			message: nonEmptyStringSchema,
			searchScope: objectType({
				subjectKinds: allSubjectKindsSchema,
				extendableSubjectKinds: topologyLookupExtendableSubjectKindsSchema
			}).strip(),
			matches: arrayType(topologyLookupAmbiguousMatchSchema).min(2).max(25),
			matchesTruncated: booleanType(),
			retryWith: literalType("canonical_key")
		}).strip();
		topologySubjectAmbiguousSchema = responseSchema(topologySubjectAmbiguousValueSchema).extend({ source: literalType("daemon") });
		topologyLookupMissingApplicationSchema = objectType({
			kind: literalType("application"),
			name: nonEmptyStringSchema.nullable()
		}).strict();
		topologyLookupMissingServiceSchema = objectType({
			kind: literalType("service"),
			name: nonEmptyStringSchema,
			withinApplicationKey: nonEmptyStringSchema
		}).strict();
		topologyEstateIncompleteApplicationStepSchema = objectType({
			kind: literalType("scan_repository_naming_application"),
			applicationName: nonEmptyStringSchema.nullable()
		}).strict();
		topologyEstateIncompleteServiceStepSchema = objectType({
			kind: literalType("scan_implementing_repository"),
			serviceName: nonEmptyStringSchema,
			withinApplication: topologyNeighborhoodEntityReferenceSchema
		}).strict();
		topologyEstateIncompleteRepoStepSchema = objectType({
			kind: literalType("scan_repository"),
			/** The reference as the evidence wrote it, host-qualified where it carried a host. */
			project: nonEmptyStringSchema,
			/** Set where the estate has a Repo for the project, scanned or not. */
			repoKey: nonEmptyStringSchema.nullable(),
			checkouts: arrayType(nonEmptyStringSchema)
		}).strict();
		topologyEstateIncompleteAmbiguousSourceStepSchema = objectType({
			kind: literalType("clarify_deployment_source"),
			/** The text as the deployment evidence wrote it. */
			reference: nonEmptyStringSchema,
			/** The committed Repo whose scan parked the fact, or null where it is not confirmed. */
			scannedRepoKey: nonEmptyStringSchema.nullable()
		}).strict();
		estateIncompleteCommonSchema = objectType({
			code: literalType("estate_incomplete"),
			message: nonEmptyStringSchema,
			/** Committed entities only. A parked candidate's payload and evidence are staging and stay there. */
			holds: arrayType(topologyNeighborhoodEntityReferenceSchema),
			searchScope: topologyLookupSearchScopeSchema
		});
		topologyEstateMissingServiceSchema = estateIncompleteCommonSchema.extend({
			missing: topologyLookupMissingServiceSchema,
			step: topologyEstateIncompleteServiceStepSchema
		}).strip();
		topologyEstateMissingRepoSchema = estateIncompleteCommonSchema.extend({
			missing: topologyResolvableRepoReferenceSchema,
			step: topologyEstateIncompleteRepoStepSchema
		}).strip();
		topologyEstateAmbiguousSourceSchema = estateIncompleteCommonSchema.extend({
			missing: topologyAmbiguousRepoReferenceSchema,
			step: topologyEstateIncompleteAmbiguousSourceStepSchema
		}).strip();
		topologyEstateMissingApplicationSchema = estateIncompleteCommonSchema.extend({
			missing: topologyLookupMissingApplicationSchema,
			step: topologyEstateIncompleteApplicationStepSchema
		}).strip();
		topologyEstateIncompleteValueSchema = unionType([
			topologyEstateMissingServiceSchema,
			topologyEstateMissingRepoSchema,
			topologyEstateAmbiguousSourceSchema,
			topologyEstateMissingApplicationSchema
		]);
		topologyEstateIncompleteSchema = responseSchema(topologyEstateIncompleteValueSchema).extend({ source: literalType("daemon") });
		topologyLookupResponseSchema = unionType([
			topologyLookupSuccessSchema,
			topologySubjectNotFoundSchema,
			topologySubjectAmbiguousSchema,
			topologyEstateIncompleteSchema
		]);
		topologyRegistrationRequiredSchema = objectType({
			code: literalType("registration_required"),
			attempted: literalType("look up committed topology"),
			message: nonEmptyStringSchema,
			/**
			* The registration page on this installation's confirmation surface.
			* Optional because an older daemon does not send it; the message carries
			* the same address for a session that does not read this field.
			*/
			registerAt: stringType().url().optional()
		}).strip();
		topologyDiscoveryRequiredSchema = objectType({
			code: literalType("discovery_required"),
			attempted: literalType("look up committed topology"),
			message: nonEmptyStringSchema
		}).strip();
		topologyLookupInputErrorSchema = objectType({
			code: enumType(["topology_lookup_invalid_input", "topology_lookup_input_too_large"]),
			attempted: literalType("look up committed topology"),
			message: nonEmptyStringSchema
		}).strip();
		topologyLookupOutputErrorSchema = objectType({
			code: literalType("topology_lookup_output_too_large"),
			attempted: literalType("serialize a committed topology lookup"),
			message: nonEmptyStringSchema
		}).strip();
		topologyLookupStorageErrorSchema = objectType({
			code: literalType("topology_storage_fault"),
			attempted: literalType("project a committed topology neighborhood"),
			message: nonEmptyStringSchema
		}).strip();
		unionType([
			topologyLookupResponseSchema,
			topologyDiscoveryRequiredSchema,
			topologyRegistrationRequiredSchema,
			topologyLookupInputErrorSchema,
			topologyLookupOutputErrorSchema,
			topologyLookupStorageErrorSchema
		]);
	})))();
}
// ../contract/src/topology/pending-work.ts
var PENDING_TOPOLOGY_REVIEW_SCOPE, pendingTopologyReviewScopeSchema, pendingTopologyReviewValueSchema, pendingTopologyReviewSchema;
function init_pending_work() {
	return (init_pending_work = __esmMin((() => {
		init_types();
		init_response();
		PENDING_TOPOLOGY_REVIEW_SCOPE = "currently_reviewable_topology_candidates_v1";
		pendingTopologyReviewScopeSchema = literalType(PENDING_TOPOLOGY_REVIEW_SCOPE);
		pendingTopologyReviewValueSchema = objectType({
			count: numberType().int().nonnegative(),
			scope: pendingTopologyReviewScopeSchema
		}).strip();
		pendingTopologyReviewSchema = responseSchema(pendingTopologyReviewValueSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/taken-out.ts
var isoTimeSchema, takenOutDeleteSchema, takenOutDeletedJobSchema, takenOutDecisionSchema, takenOutIgnoredSchema, takenOutRepositorySchema, takenOutWaitingSchema, takenOutSchema, takenOutResponseSchema, topologyUndoRefusalCodeSchema, topologyUndoOutcomeSchema, topologyUndoResponseSchema;
function init_taken_out() {
	return (init_taken_out = __esmMin((() => {
		init_types();
		init_response();
		init_nodes();
		init_confirmation();
		init_hand_edit();
		isoTimeSchema = nonEmptyStringSchema;
		takenOutDeleteSchema = objectType({
			act: literalType("deleted"),
			entryId: numberType().int().positive(),
			kind: topologyHandEditKindSchema,
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** What went with it, in the words the Delete dialog used. */
			removes: arrayType(nonEmptyStringSchema),
			publishedRevision: stringType().regex(/^(0|[1-9][0-9]*)$/).optional(),
			at: isoTimeSchema,
			workstation: nonEmptyStringSchema
		});
		takenOutDeletedJobSchema = objectType({
			act: literalType("deleted_job"),
			entryId: numberType().int().positive(),
			edgeKind: enumType([
				"builds",
				"deploys",
				"triggers",
				"delivers_to",
				"runs_as"
			]),
			name: nonEmptyStringSchema,
			at: isoTimeSchema,
			workstation: nonEmptyStringSchema
		});
		takenOutDecisionSchema = objectType({
			act: enumType(["dismissed", "set_aside"]),
			/** What the candidate is, such as `environment` or `runs_on`. */
			candidateKind: nonEmptyStringSchema,
			candidateIdentity: nonEmptyStringSchema,
			payloadFingerprint: nonEmptyStringSchema,
			/** Absent for a decision made before dismissals recorded their name. */
			name: nonEmptyStringSchema.nullable(),
			at: isoTimeSchema
		});
		takenOutIgnoredSchema = objectType({
			act: literalType("ignored"),
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			at: isoTimeSchema
		});
		takenOutRepositorySchema = objectType({
			/** Null for decisions made before dismissals recorded their repository. */
			repoKey: nonEmptyStringSchema.nullable(),
			name: nonEmptyStringSchema,
			deleted: arrayType(takenOutDeleteSchema),
			decisions: arrayType(takenOutDecisionSchema),
			/** Job edges deleted from Confirm. Defaulted so a listing from before they were recorded still parses. */
			deletedJobs: arrayType(takenOutDeletedJobSchema).default([])
		});
		takenOutWaitingSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			undoneAt: isoTimeSchema
		});
		takenOutSchema = objectType({
			/** Deletes and review decisions of discovered content, by repository. */
			repositories: arrayType(takenOutRepositorySchema),
			/** Nodes a practitioner added and later deleted. */
			handAdded: arrayType(takenOutDeleteSchema),
			ignored: arrayType(takenOutIgnoredSchema),
			waiting: arrayType(takenOutWaitingSchema)
		});
		takenOutResponseSchema = responseSchema(takenOutSchema).extend({ source: literalType("daemon") });
		discriminatedUnionType("kind", [
			objectType({
				kind: literalType("delete"),
				entryId: numberType().int().positive()
			}).strict(),
			objectType({
				kind: literalType("edit"),
				entryId: numberType().int().positive()
			}).strict(),
			objectType({
				kind: literalType("add"),
				entryId: numberType().int().positive()
			}).strict(),
			objectType({
				kind: literalType("decision"),
				candidateKind: nonEmptyStringSchema,
				candidateIdentity: nonEmptyStringSchema,
				payloadFingerprint: nonEmptyStringSchema
			}).strict(),
			objectType({
				kind: literalType("ignored_repository"),
				repoKey: nonEmptyStringSchema
			}).strict(),
			objectType({
				kind: literalType("job"),
				entryId: numberType().int().positive()
			}).strict()
		]);
		topologyUndoRefusalCodeSchema = enumType([
			"invalid_request",
			"not_found",
			"already_undone",
			"changed_since",
			"cost_busy",
			"installation_unknown",
			"storage_refused",
			"team_assertion_protected",
			"publication_pending"
		]);
		topologyUndoOutcomeSchema = discriminatedUnionType("outcome", [
			objectType({
				outcome: literalType("restored"),
				kind: topologyHandEditKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** Present only when there are any, and absent from a daemon from before they were reported. */
				placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
			}),
			objectType({
				outcome: literalType("reverted"),
				kind: topologyEditableKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}),
			objectType({
				outcome: literalType("removed"),
				kind: topologyHandEditKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}),
			objectType({
				outcome: literalType("job_restored"),
				name: nonEmptyStringSchema
			}),
			objectType({
				outcome: literalType("offered"),
				name: nonEmptyStringSchema.nullable(),
				/** `now` when a staged row is waiting for review, `next_scan` when the repository has to be scanned again. */
				offered: enumType(["now", "next_scan"])
			}),
			objectType({
				outcome: literalType("refused"),
				code: topologyUndoRefusalCodeSchema,
				message: nonEmptyStringSchema
			})
		]);
		topologyUndoResponseSchema = responseSchema(topologyUndoOutcomeSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/keys.ts
/**
* One canonical-key-v1 segment, or `null` where the input has nothing to
* canonicalize. Null rather than a substituted default: a key is persisted and
* later re-derived, so a name that quietly became something else would make an
* entity no rescan can match.
*/
function canonicalKeySegmentV1(value) {
	const normalized = value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
	return normalized.length === 0 ? null : normalized;
}
/** An Application's canonical key, which is derived from its name alone. */
function applicationKeyV1(name) {
	return canonicalKeySegmentV1(name.trim());
}
/**
* Whether a name says which entity is meant. A blank name, one with nothing to
* canonicalize, and the fallback discovery falls back to all fail: an entity
* committed under any of them is one nobody can tell apart from the next.
*/
function isSpecificTopologyEntityName(name) {
	const key = applicationKeyV1(name);
	return key !== null && key !== "unknown";
}
/** Whether every `/`-delimited part of a key is one canonical-key-v1 segment. */
function isCanonicalPath(value, segments) {
	const parts = value.split("/");
	return parts.length === segments && parts.every((part) => canonicalKeySegmentV1(part) === part);
}
/**
* Whether a key is core-infrastructure-key-v1: its label, then exactly three
* length-prefixed components, the Repository and root non-blank. Every
* component carries `:`, which a canonical segment never does, so no
* Environment key can be read as one.
*/
function isCoreInfrastructureKey(value) {
	const [label, ...frames] = value.split("/");
	if (label !== "core-infrastructure-key-v1" || frames.length !== 3) return false;
	const components = [];
	for (const frame of frames) {
		const separator = frame.indexOf(":");
		if (separator === -1) return false;
		const encoded = frame.slice(separator + 1);
		if (frame.slice(0, separator) !== String(encoded.length)) return false;
		try {
			components.push(decodeURIComponent(encoded));
		} catch {
			return false;
		}
	}
	const [repoKey = "", root = ""] = components;
	return repoKey.trim().length > 0 && root.trim().length > 0;
}
/**
* Which kind of Scope a key is the key of, or null where it is neither: an
* Environment key is exactly two canonical segments, and a Core
* Infrastructure key is core-infrastructure-key-v1. A third shape is refused
* rather than guessed at, so a Scope kind added later cannot be keyed by
* accident.
*/
function serviceInstanceScopeKindV1(scopeKey) {
	if (isCanonicalPath(scopeKey, 2)) return "environment";
	if (isCoreInfrastructureKey(scopeKey)) return "core_infrastructure";
	return null;
}
/**
* The parts of a service-instance-key-v1 key: its last segment is the deployed
* name, and the rest is the Scope key, whose shape gives its kind. Null where
* the key is not one.
*/
function parseServiceInstanceKeyV1(key) {
	const separator = key.lastIndexOf("/");
	if (separator === -1) return null;
	const scopeKey = key.slice(0, separator);
	const deployedName = key.slice(separator + 1);
	if (canonicalKeySegmentV1(deployedName) !== deployedName) return null;
	const scopeKind = serviceInstanceScopeKindV1(scopeKey);
	return scopeKind === null ? null : {
		scopeKind,
		scopeKey,
		deployedName
	};
}
function init_keys() {
	return (init_keys = __esmMin((() => {})))();
}
// ../contract/src/topology/repository-key.ts
function graphValidationFailure(message) {
	return err({
		code: "graph_validation_failed",
		message
	});
}
/**
* Accepts a `{host, path}` only when it is already canonical: a lowercase DNS
* name with no port or user, and a path with no outer slash, no empty, `.` or
* `..` segment, no `.git`, lowercase on github.com and gitlab.com.
*/
function validateRepositoryKey(key) {
	const host = repoHostV1(key.host);
	if (!host.ok) return graphValidationFailure(`Repository host ${JSON.stringify(key.host)}: ${host.message}`);
	if (host.value !== key.host) return graphValidationFailure(`Repository host ${JSON.stringify(key.host)} is not lowercase DNS form`);
	if (!CONTRACT_PATH_CHARACTERS.test(key.path)) return graphValidationFailure(`Repository path ${JSON.stringify(key.path)} must be 1 to 1024 characters with no control characters`);
	const unsafe = rejectUnsafeRepoPath(key.path);
	if (!unsafe.ok) return graphValidationFailure(`Repository path ${JSON.stringify(key.path)}: ${unsafe.message}`);
	const path = repoPathV1(key.path, host.value);
	if (!path.ok) return graphValidationFailure(`Repository path ${JSON.stringify(key.path)}: ${path.message}`);
	if (path.value !== key.path) return graphValidationFailure(`Repository path ${JSON.stringify(key.path)} is not canonical: no outer slash or .git, lowercase on github.com and gitlab.com`);
	return ok({
		host: key.host,
		path: key.path
	});
}
/**
* Accepts a Repository's `remoteUrl` only when it is a credential-free https or
* ssh URL that canonicalizes to `key`: scheme, any user, port and a trailing
* `.git` dropped, the host compared case-insensitively, and the path compared
* exactly after lowercasing on github.com and gitlab.com. `http:` is refused
* because it is not one a Team should be handed; the scp-like `git@host:path`
* is not a URL at all.
*
* A failure names the Repository, never the URL: the URL being refused may be
* refused because it carries a token or a password.
*/
function validateRemoteUrl(remoteUrl, key) {
	const subject = `remoteUrl for Repository ${key.host}/${key.path}`;
	if (remoteUrl.includes("\\")) return graphValidationFailure(`${subject} contains a backslash`);
	if (!CONTRACT_REMOTE_URL.test(remoteUrl)) return graphValidationFailure(`${subject} is not a credential-free https:// or ssh:// URL with a host and a path (an ssh URL may name a user, never a password)`);
	let url;
	try {
		url = new URL(remoteUrl);
	} catch {
		return graphValidationFailure(`${subject} is not a URL`);
	}
	if (url.search !== "" || url.hash !== "") return graphValidationFailure(`${subject} carries a query or fragment`);
	const host = repoHostV1(url.hostname);
	if (!host.ok) return graphValidationFailure(`${subject}: ${host.message}`);
	const afterScheme = remoteUrl.slice(remoteUrl.indexOf("//") + 2);
	const rawPath = afterScheme.slice(afterScheme.indexOf("/"));
	const dotPath = rejectRepoDotPath(rawPath);
	if (!dotPath.ok) return graphValidationFailure(`${subject}: ${dotPath.message}`);
	const unsafe = rejectUnsafeRepoPath(rawPath);
	if (!unsafe.ok) return graphValidationFailure(`${subject}: ${unsafe.message}`);
	const path = repoPathV1(url.pathname, host.value);
	if (!path.ok) return graphValidationFailure(`${subject}: ${path.message}`);
	if (host.value !== key.host || path.value !== key.path) return graphValidationFailure(`${subject} names ${host.value}/${path.value} instead`);
	return ok(remoteUrl);
}
var repositoryKeyShapeSchema, CONTRACT_PATH_CHARACTERS, CONTRACT_REMOTE_URL, repositoryKeySchema;
function init_repository_key() {
	return (init_repository_key = __esmMin((() => {
		init_types(), init_ZodError();
		repositoryKeyShapeSchema = objectType({
			host: stringType(),
			path: stringType()
		}).strict();
		CONTRACT_PATH_CHARACTERS = /^[^\u0000-\u001f\u007f]{1,1024}$/;
		CONTRACT_REMOTE_URL = /^(?:https:\/\/(?![^/]*@)|ssh:\/\/(?:[^@:/\s]+@)?)[^\s/@]+\/\S+$/;
		repositoryKeySchema = repositoryKeyShapeSchema.superRefine((key, context) => {
			const valid = validateRepositoryKey(key);
			if (!valid.ok) context.addIssue({
				code: ZodIssueCode.custom,
				message: valid.error.message
			});
		});
	})))();
}
// ../contract/src/topology/team-graph.ts
function nodeAssertion(identity, properties) {
	return objectType({
		recordType: literalType("node"),
		...assertionFields,
		identity,
		properties,
		provenance: teamGraphProvenanceSchema
	}).strict();
}
function edgeAssertion(kind, source, target, provenance) {
	return objectType({
		recordType: literalType("edge"),
		...assertionFields,
		identity: objectType({
			kind: literalType(kind),
			source,
			target
		}).strict(),
		properties: objectType({}).strict(),
		provenance
	}).strict();
}
var TEAM_GRAPH_ONTOLOGY_VERSION, textSchema, freeTextSchema, practitionerIdSchema, digestSchema, assertionIdSchema, uuidV4Schema, aliasesSchema, applicationKeySchema, environmentKeySchema, serviceKeySchema, appliedKeySchema, scopeRefSchema, serviceInstanceKeySchema, applicationRefSchema, serviceRefSchema, environmentRefSchema, serviceInstanceRefSchema, repositoryRefSchema, coreInfrastructureRefSchema, teamGraphNodeRefSchema, applicationPropertiesSchema, servicePropertiesSchema, environmentTierSchema, environmentPropertiesSchema, serviceInstancePropertiesSchema, coreInfrastructurePropertiesSchema, repositoryContainsSchema, repositoryPropertiesSchema, teamGraphRepoFileEvidenceSchema, teamGraphApiResponseEvidenceSchema, teamGraphOperatorNoteEvidenceSchema, teamGraphDerivedNoteEvidenceSchema, teamGraphEvidenceSchema, teamGraphProvenanceSchema, teamGraphPlacementProvenanceSchema, teamGraphConfirmationSchema, assertionFields, repositoryNodeAssertionSchema, teamGraphNodeAssertionSchema, teamGraphEdgeAssertionSchema;
function init_team_graph() {
	return (init_team_graph = __esmMin((() => {
		init_types(), init_ZodError();
		init_evidence();
		init_repository_key();
		TEAM_GRAPH_ONTOLOGY_VERSION = "oc-graph-1";
		textSchema = stringType().min(1).max(1024).regex(/\S/, "Expected non-blank text.");
		freeTextSchema = stringType().min(1).refine((value) => new TextEncoder().encode(value).length <= 4096, "Expected at most 4096 UTF-8 bytes.");
		practitionerIdSchema = stringType().regex(/^[1-9][0-9]{0,9}$/).refine((value) => Number(value) <= 2147483647, "Expected a practitioner ID of at most 2147483647.");
		digestSchema = stringType().regex(/^[0-9a-f]{64}$/, "Expected a lowercase SHA-256 hex digest.");
		assertionIdSchema = stringType().regex(/^a1:[0-9a-f]{64}$/, "Expected a1: and a lowercase SHA-256 hex digest.");
		uuidV4Schema = stringType().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
		aliasesSchema = arrayType(textSchema).refine((aliases) => new Set(aliases).size === aliases.length, "Expected unique aliases.");
		applicationKeySchema = textSchema;
		environmentKeySchema = objectType({
			applicationName: textSchema,
			name: textSchema
		}).strict();
		serviceKeySchema = objectType({
			repository: repositoryKeySchema,
			name: textSchema
		}).strict();
		appliedKeySchema = objectType({
			repository: repositoryKeySchema,
			root: textSchema,
			appliedWith: textSchema.nullable()
		}).strict();
		scopeRefSchema = discriminatedUnionType("class", [objectType({
			class: literalType("Environment"),
			key: environmentKeySchema
		}).strict(), objectType({
			class: literalType("CoreInfrastructure"),
			key: appliedKeySchema
		}).strict()]);
		serviceInstanceKeySchema = objectType({
			scope: scopeRefSchema,
			name: textSchema
		}).strict();
		applicationRefSchema = objectType({
			class: literalType("Application"),
			key: applicationKeySchema
		}).strict();
		serviceRefSchema = objectType({
			class: literalType("Service"),
			key: serviceKeySchema
		}).strict();
		environmentRefSchema = objectType({
			class: literalType("Environment"),
			key: environmentKeySchema
		}).strict();
		serviceInstanceRefSchema = objectType({
			class: literalType("ServiceInstance"),
			key: serviceInstanceKeySchema
		}).strict();
		repositoryRefSchema = objectType({
			class: literalType("Repository"),
			key: repositoryKeySchema
		}).strict();
		coreInfrastructureRefSchema = objectType({
			class: literalType("CoreInfrastructure"),
			key: appliedKeySchema
		}).strict();
		teamGraphNodeRefSchema = discriminatedUnionType("class", [
			applicationRefSchema,
			serviceRefSchema,
			environmentRefSchema,
			serviceInstanceRefSchema,
			repositoryRefSchema,
			coreInfrastructureRefSchema
		]);
		applicationPropertiesSchema = objectType({
			name: textSchema,
			aliases: aliasesSchema
		}).strict();
		servicePropertiesSchema = objectType({
			name: textSchema,
			aliases: aliasesSchema
		}).strict();
		environmentTierSchema = enumType([
			"production",
			"staging",
			"development",
			"sandbox"
		]);
		environmentPropertiesSchema = objectType({
			name: textSchema,
			aliases: aliasesSchema,
			applicationName: textSchema,
			environmentTier: environmentTierSchema.optional()
		}).strict();
		serviceInstancePropertiesSchema = objectType({
			name: textSchema,
			aliases: aliasesSchema,
			logicalServiceName: textSchema
		}).strict();
		coreInfrastructurePropertiesSchema = objectType({
			name: textSchema.nullable(),
			root: textSchema,
			appliedWith: textSchema.nullable()
		}).strict();
		repositoryContainsSchema = objectType({
			software: enumType([
				"monolith",
				"monorepo",
				"service",
				"none"
			]),
			hasIaC: booleanType()
		}).strict().refine((contains) => contains.software !== "none" || contains.hasIaC, "A Repository holds software, IaC, or both.");
		repositoryPropertiesSchema = objectType({
			name: textSchema,
			remoteUrl: stringType().min(1).max(2048),
			contains: repositoryContainsSchema
		}).strict();
		teamGraphRepoFileEvidenceSchema = objectType({
			kind: literalType("repo_file"),
			repository: repositoryKeySchema,
			path: freeTextSchema.refine((path) => !path.startsWith("/") && !/(?:^|\/)\.\.(?:\/|$)/.test(path), "Expected a repository-relative path."),
			line: numberType().int().min(1).max(Number.MAX_SAFE_INTEGER),
			commitSha: stringType().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/, "Expected a full lowercase commit hash."),
			dirty: literalType(false),
			committedAt: isoTimestampSchema.optional(),
			snippet: freeTextSchema.optional(),
			withheld: literalType("secret_like").optional(),
			practitionerId: practitionerIdSchema
		}).strict().refine((evidence) => evidence.snippet === void 0 || evidence.withheld === void 0, "A citation either carries its snippet or says why it was withheld.");
		teamGraphApiResponseEvidenceSchema = objectType({
			kind: literalType("api_response"),
			systemKey: textSchema.regex(/^[^\u0000-\u001f\u007f]+$/, "Expected no control characters."),
			capturedAt: isoTimestampSchema,
			summary: freeTextSchema.optional(),
			locator: freeTextSchema.optional(),
			practitionerId: practitionerIdSchema
		}).strict();
		teamGraphOperatorNoteEvidenceSchema = objectType({
			kind: literalType("operator_note"),
			text: freeTextSchema,
			createdAt: isoTimestampSchema,
			practitionerId: practitionerIdSchema
		}).strict();
		teamGraphDerivedNoteEvidenceSchema = objectType({
			kind: literalType("derived_note"),
			text: freeTextSchema,
			createdAt: isoTimestampSchema,
			origin: enumType([
				"legacy_migration",
				"uncited_observation",
				"name_match"
			]),
			practitionerId: practitionerIdSchema
		}).strict();
		teamGraphEvidenceSchema = unionType([
			teamGraphRepoFileEvidenceSchema,
			teamGraphApiResponseEvidenceSchema,
			teamGraphOperatorNoteEvidenceSchema,
			teamGraphDerivedNoteEvidenceSchema
		]);
		teamGraphProvenanceSchema = objectType({
			origin: enumType([
				"extracted",
				"inferred",
				"operator"
			]),
			createdAt: isoTimestampSchema
		}).strict();
		teamGraphPlacementProvenanceSchema = teamGraphProvenanceSchema.extend({ placementOrigin: enumType(["automatic_name_match", "operator"]).optional() }).strict();
		teamGraphConfirmationSchema = objectType({
			mode: literalType("practitioner"),
			eventId: uuidV4Schema,
			practitionerId: practitionerIdSchema,
			confirmedAt: isoTimestampSchema,
			contentDigest: digestSchema
		}).strict();
		assertionFields = {
			assertionId: assertionIdSchema,
			ontologyVersion: literalType(TEAM_GRAPH_ONTOLOGY_VERSION),
			evidence: arrayType(teamGraphEvidenceSchema).min(1),
			confirmation: teamGraphConfirmationSchema
		};
		repositoryNodeAssertionSchema = nodeAssertion(repositoryRefSchema, repositoryPropertiesSchema).superRefine((record, context) => {
			const remote = validateRemoteUrl(record.properties.remoteUrl, record.identity.key);
			if (!remote.ok) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["properties", "remoteUrl"],
				message: remote.error.message
			});
		});
		teamGraphNodeAssertionSchema = unionType([
			nodeAssertion(applicationRefSchema, applicationPropertiesSchema),
			nodeAssertion(serviceRefSchema, servicePropertiesSchema),
			nodeAssertion(environmentRefSchema, environmentPropertiesSchema),
			nodeAssertion(serviceInstanceRefSchema, serviceInstancePropertiesSchema),
			repositoryNodeAssertionSchema,
			nodeAssertion(coreInfrastructureRefSchema, coreInfrastructurePropertiesSchema)
		]);
		teamGraphEdgeAssertionSchema = unionType([
			edgeAssertion("memberOf", serviceRefSchema, applicationRefSchema, teamGraphProvenanceSchema),
			edgeAssertion("placedUnder", environmentRefSchema, applicationRefSchema, teamGraphPlacementProvenanceSchema),
			edgeAssertion("instantiatedFrom", serviceInstanceRefSchema, serviceRefSchema, teamGraphPlacementProvenanceSchema),
			edgeAssertion("implementedIn", unionType([applicationRefSchema, serviceRefSchema]), repositoryRefSchema, teamGraphProvenanceSchema),
			edgeAssertion("deployedFrom", unionType([environmentRefSchema, serviceInstanceRefSchema]), repositoryRefSchema, teamGraphProvenanceSchema)
		]);
		unionType([teamGraphNodeAssertionSchema, teamGraphEdgeAssertionSchema]);
		objectType({
			op: literalType("remove"),
			ontologyVersion: literalType(TEAM_GRAPH_ONTOLOGY_VERSION),
			assertionId: assertionIdSchema,
			expectedAssertionDigest: digestSchema,
			confirmation: teamGraphConfirmationSchema
		}).strict();
	})))();
}
// ../contract/src/topology/team-graph-hashes.ts
function init_team_graph_hashes() {
	return (init_team_graph_hashes = __esmMin((() => {
		init_repository_key();
	})))();
}
function init_team_graph_evidence_merge() {
	return (init_team_graph_evidence_merge = __esmMin((() => {
		init_repository_key();
		init_team_graph();
		new TextEncoder();
	})))();
}
// ../contract/src/topology/identity-reach.ts
var reachItemSchema, identityReachTargetSchema, identityReachGroupSchema, identityReachUnresolvedSchema, identityReachValueSchema, identityReachSuccessSchema, identityReachErrorSchema;
function init_identity_reach() {
	return (init_identity_reach = __esmMin((() => {
		init_types();
		init_identity();
		init_response();
		init_access();
		init_lookup();
		init_nodes();
		reachItemSchema = stringType().trim().min(1).max(TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS).refine((value) => new TextEncoder().encode(value).length <= TOPOLOGY_LOOKUP_INPUT_MAX_BYTES, { message: `an item exceeds the ${String(TOPOLOGY_LOOKUP_INPUT_MAX_BYTES)}-byte UTF-8 input bound` });
		objectType({ for: arrayType(reachItemSchema).min(1).max(100) }).strict();
		identityReachTargetSchema = objectType({
			/** The item as given in `for`. */
			input: nonEmptyStringSchema,
			/** The committed entity it resolved to; absent where the item was an access key. */
			entity: topologyNeighborhoodEntityReferenceSchema.optional(),
			/** For a Service Instance: the Execution Surface it is reached through. */
			through: topologyNeighborhoodEntityReferenceSchema.optional()
		}).strip();
		identityReachGroupSchema = objectType({
			/** The group's access keys, sorted. */
			access: arrayType(nonEmptyStringSchema),
			/** Every approved identity those keys admit, each once, as `list_identities` returns it. */
			identities: arrayType(identityEntrySchema),
			for: arrayType(identityReachTargetSchema),
			/** Where the keys admit no approved identity: why, and what would have to change. */
			note: nonEmptyStringSchema.optional()
		}).strip();
		identityReachUnresolvedSchema = objectType({
			input: nonEmptyStringSchema,
			reason: nonEmptyStringSchema,
			message: nonEmptyStringSchema,
			entity: topologyNeighborhoodEntityReferenceSchema.optional(),
			matches: arrayType(topologyNeighborhoodEntityReferenceSchema).optional(),
			/** For an ambiguous name, whether `matches` was cut to the first ones, as a lookup says. */
			matchesTruncated: booleanType().optional()
		}).strip();
		identityReachValueSchema = objectType({
			groups: arrayType(identityReachGroupSchema),
			unresolved: arrayType(identityReachUnresolvedSchema)
		}).strip();
		identityReachSuccessSchema = responseSchema(identityReachValueSchema).extend({ source: literalType("daemon") });
		identityReachErrorSchema = objectType({
			code: enumType(["identity_reach_invalid_input", "topology_storage_fault"]),
			attempted: literalType("find the identities that reach what was named"),
			message: nonEmptyStringSchema
		}).strip();
		unionType([
			identityReachSuccessSchema,
			topologyDiscoveryRequiredSchema,
			topologyRegistrationRequiredSchema,
			identityReachErrorSchema
		]);
	})))();
}
// ../contract/src/topology/list.ts
var TOPOLOGY_LIST_KINDS, topologyListKindSchema, scopeSchema, topologyListHopSchema, topologyListSurfaceSchema, topologyListRunsOnSchema, topologyListWaitingPlacementSchema, topologyListUnresolvedNameSchema, topologyListRunsAsSchema, topologyListWithinSchema, topologyListConnectsToSchema, topologyListConnectedResourceSchema, topologyListEntrySchema, topologyListValueSchema, topologyListSuccessSchema, topologyListScopeUnresolvedSchema, topologyListRefusalSchema;
function init_list() {
	return (init_list = __esmMin((() => {
		init_result_document();
		init_types();
		init_response();
		init_access();
		init_lookup();
		init_nodes();
		init_team_fact_context();
		TOPOLOGY_LIST_KINDS = [
			"application",
			"environment",
			"service",
			"service_instance",
			"repo",
			"pipeline",
			"execution_surface",
			"cloud_resource",
			"cloud_account",
			"core_infrastructure"
		];
		topologyListKindSchema = enumType(TOPOLOGY_LIST_KINDS);
		scopeSchema = stringType().trim().min(1).max(TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS).refine((value) => new TextEncoder().encode(value).length <= TOPOLOGY_LOOKUP_INPUT_MAX_BYTES, { message: `a scope exceeds the ${String(TOPOLOGY_LOOKUP_INPUT_MAX_BYTES)}-byte UTF-8 input bound` });
		objectType({
			kind: topologyListKindSchema,
			scope: scopeSchema.optional()
		}).strict();
		topologyListHopSchema = objectType({
			/** The relationship, such as `placed_under`, `runs_on`, or `in_scope` for an Instance's Environment or Core Infrastructure, named as the operational-estate ontology names it. */
			edge: nonEmptyStringSchema,
			from: topologyNeighborhoodEntityReferenceSchema,
			to: topologyNeighborhoodEntityReferenceSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyListSurfaceSchema = objectType({
			surface: topologyNeighborhoodEntityReferenceSchema,
			access: arrayType(nonEmptyStringSchema),
			/** Where it carries no key: why. */
			accessNote: nonEmptyStringSchema.optional()
		}).strip();
		topologyListRunsOnSchema = objectType({
			surfaceKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListWaitingPlacementSchema = objectType({
			surface: nonEmptyStringSchema,
			state: nonEmptyStringSchema,
			confirmed: literalType(false),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListUnresolvedNameSchema = topologyUnresolvedNameSchema.extend({ citationKeys: arrayType(nonEmptyStringSchema) }).strip();
		topologyListRunsAsSchema = objectType({
			identity: topologyNeighborhoodEntityReferenceSchema,
			accountId: nonEmptyStringSchema.nullable(),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListWithinSchema = objectType({
			cloudAccount: topologyNeighborhoodEntityReferenceSchema,
			factLabel: topologyFactLabelSchema.optional(),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListConnectsToSchema = objectType({
			cloudResourceKey: nonEmptyStringSchema,
			reference: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListConnectedResourceSchema = objectType({
			cloudResource: topologyNeighborhoodEntityReferenceSchema,
			declaredResourceKind: nonEmptyStringSchema,
			declaredResourceLabel: nonEmptyStringSchema,
			networkRole: nonEmptyStringSchema.nullable().optional(),
			resourceType: nonEmptyStringSchema,
			executionSurface: nonEmptyStringSchema.nullable()
		}).strip();
		topologyListEntrySchema = objectType({
			entity: topologyNeighborhoodEntityReferenceSchema,
			factLabel: topologyFactLabelSchema.optional(),
			/** Each path from the scope to it, every edge cited; empty with no scope. */
			placedBy: arrayType(arrayType(topologyListHopSchema)),
			/**
			* A Service Instance's Scope, its Environment or its Core Infrastructure,
			* whatever the list is scoped to: the path that placed it runs from the
			* list's scope, which its Scope need not be on. Optional, and stripped by a
			* session from before it.
			*/
			scope: topologyNeighborhoodEntityReferenceSchema.optional(),
			/** A Service Instance's surfaces; empty with `placement` saying none is recorded. */
			runsOn: arrayType(topologyListRunsOnSchema).optional(),
			placement: nonEmptyStringSchema.optional(),
			/** A Service Instance's identities, each it `runs_as`; optional, and stripped by a session from before it. */
			runsAs: arrayType(topologyListRunsAsSchema).optional(),
			/** Cloud Resources this Service Instance connects to; optional, and stripped by a session from before it. */
			connectsTo: arrayType(topologyListConnectsToSchema).optional(),
			/** A Service Instance with no recorded placement: the one discovery staged and nobody confirmed, where there is one. */
			waitingPlacement: topologyListWaitingPlacementSchema.optional(),
			/** A Cloud Resource whose name or an alias is a template: that it is not resolved, for whom, and the declaration that says so. */
			unresolved: topologyListUnresolvedNameSchema.optional(),
			/**
			* A Cloud Resource's Cloud Accounts, each it is `within`; empty is a recorded
			* absence, since the list searched it. Optional, and stripped by a session from before it.
			*/
			within: arrayType(topologyListWithinSchema).optional(),
			/** A Cloud Resource's declared type and the Execution Surface label it has, if any. */
			resourceType: nonEmptyStringSchema.optional(),
			executionSurface: nonEmptyStringSchema.nullable().optional(),
			declaredResourceKind: nonEmptyStringSchema.optional(),
			declaredResourceLabel: nonEmptyStringSchema.optional(),
			networkRole: nonEmptyStringSchema.nullable().optional(),
			access: arrayType(nonEmptyStringSchema).optional(),
			ci: ciIdentifiersSchema.optional(),
			source: sourceIdentifiersSchema.optional(),
			accessNote: nonEmptyStringSchema.optional()
		}).strip();
		topologyListValueSchema = objectType({
			searched: objectType({
				kind: stringType().min(1),
				scope: topologyNeighborhoodEntityReferenceSchema.nullable()
			}).strip(),
			/** How many entries the whole list holds. */
			count: numberType().int().nonnegative(),
			entries: arrayType(topologyListEntrySchema),
			/** Each surface a listed Service Instance runs on, once, in display-name order. */
			surfaces: arrayType(topologyListSurfaceSchema),
			/** Each Cloud Resource a listed Service Instance connects to, once, in display-name order. */
			connectedResources: arrayType(topologyListConnectedResourceSchema).optional(),
			/** Relationship collections walked for this list; absent from a daemon before it. */
			searchedRelationships: arrayType(stringType()).optional(),
			citations: arrayType(topologyNeighborhoodCitationSchema),
			/** For an empty list: what was searched, and that none described is not none existing. */
			note: nonEmptyStringSchema.optional()
		}).strip();
		topologyListSuccessSchema = responseSchema(topologyListValueSchema).extend({
			source: literalType("daemon"),
			fullResult: topologyResultFileSchema.optional()
		});
		topologyListScopeUnresolvedSchema = responseSchema(unionType([topologySubjectNotFoundValueSchema, topologySubjectAmbiguousValueSchema])).extend({ source: literalType("daemon") });
		topologyListRefusalSchema = objectType({
			code: enumType([
				"topology_list_invalid_input",
				"topology_list_pairing_refused",
				"topology_storage_fault"
			]),
			attempted: literalType("list committed topology"),
			message: nonEmptyStringSchema,
			/** For a refused pairing: the scope kinds the listed kind accepts. */
			acceptedScopes: arrayType(stringType().min(1)).optional()
		}).strip();
		unionType([
			topologyListSuccessSchema,
			topologyListScopeUnresolvedSchema,
			topologyDiscoveryRequiredSchema,
			topologyRegistrationRequiredSchema,
			topologyListRefusalSchema
		]);
	})))();
}
// ../contract/src/topology/surface-names.ts
function templateOf(parts) {
	return parts.map((part) => part.kind === "text" ? part.text : part.expression).join("");
}
function partsOf(segments) {
	return segments.map((segment) => {
		if ("literal" in segment) return {
			kind: "text",
			text: segment.literal
		};
		if (segment.status === "set" && segment.value !== null) return {
			kind: "set",
			expression: segment.expression,
			value: segment.value
		};
		return {
			kind: "asked",
			expression: segment.expression,
			inferred: segment.status === "inferred" ? segment.value : null,
			cites: segment.cites
		};
	});
}
/**
* The name and alternate names of a staged surface that need a value, each
* split into what is shown and what is asked: a template's missing
* expressions, and a value discovery inferred, offered for confirmation. A
* templated value with no segments to split it is asked for whole: one part,
* its expression the template itself.
*/
function templatedSurfaceNames(payload) {
	return [{
		field: "name",
		declared: payload.name
	}, ...(payload.aliases ?? []).map((alias) => ({
		field: "alias",
		declared: alias
	}))].flatMap(({ field, declared }) => {
		const segments = payload.segments !== void 0 && Object.hasOwn(payload.segments, declared) ? payload.segments[declared] : void 0;
		const parts = segments !== void 0 && segments.length > 0 ? partsOf(segments) : isTemplatedName(declared) ? [{
			kind: "asked",
			expression: declared,
			inferred: null,
			cites: []
		}] : [];
		if (!parts.some((part) => part.kind === "asked")) return [];
		return [{
			field,
			declared,
			template: templateOf(parts),
			parts
		}];
	});
}
/** Each asked expression once, in the order the names first ask it, with what discovery inferred for it. */
function askedExpressions(names) {
	const asked = /* @__PURE__ */ new Map();
	for (const name of names) for (const part of name.parts) {
		if (part.kind !== "asked") continue;
		const earlier = asked.get(part.expression);
		if (earlier === void 0 || earlier.inferred === null) asked.set(part.expression, {
			expression: part.expression,
			inferred: part.inferred,
			cites: part.cites
		});
	}
	return [...asked.values()];
}
/**
* The name as discovery inferred it, where every value it asks for is one
* discovery inferred, so what is asked is a confirmation; otherwise null.
*/
function inferredSurfaceName(name) {
	const asked = name.parts.filter((part) => part.kind === "asked");
	if (asked.some((part) => part.inferred === null)) return null;
	return surfaceNamePreview(name, new Map(asked.map((part) => [part.expression, part.inferred ?? ""]))).map((part) => part.text).join("");
}
/** A name with the values given so far: text, and each value or, where none is given yet, its expression marked missing. */
function surfaceNamePreview(name, values) {
	return name.parts.map((part) => {
		if (part.kind === "text") return {
			text: part.text,
			missing: false
		};
		if (part.kind === "set") return {
			text: part.value,
			missing: false
		};
		const value = values.get(part.expression);
		return value === void 0 || value.length === 0 ? {
			text: part.expression,
			missing: true
		} : {
			text: value,
			missing: false
		};
	});
}
function namingRule(payload, field) {
	const label = executionSurfaceLabel(payload.sourceKind, payload.resourceType);
	const cloud = executionSurfaceCloud(payload.sourceKind, payload.resourceType);
	if (label === "CloudFront distribution") return field === "alias" ? HOSTNAME : null;
	if (field !== "name" || cloud !== "aws") return null;
	if (label === "Kubernetes cluster") return EKS_CLUSTER;
	if (label === "ECS cluster") return ECS_CLUSTER;
	if (label === "Lambda function") return LAMBDA_FUNCTION;
	return null;
}
/**
* The name and alternate names a surface commits under with these values, or
* the first reason they are refused: a value missing, holding whitespace, or
* still a template, or a built name its resource type's rule refuses.
*/
function resolveSurfaceNames(payload, values) {
	const names = templatedSurfaceNames(payload);
	for (const { expression } of askedExpressions(names)) {
		const value = values.get(expression);
		if (value === void 0 || value.length === 0) return {
			ok: false,
			failure: {
				code: "missing",
				expression,
				message: `A value for ${expression} is needed`
			}
		};
		if (/\s/.test(value)) return {
			ok: false,
			failure: {
				code: "whitespace",
				expression,
				message: `The value for ${expression} cannot contain spaces`
			}
		};
		if (isTemplatedName(value)) return {
			ok: false,
			failure: {
				code: "template",
				expression,
				message: `The value for ${expression} is still a template; give the value it resolves to`
			}
		};
	}
	const built = new Map(names.map((name) => [name.declared, surfaceNamePreview(name, values).map((part) => part.text).join("")]));
	const name = built.get(payload.name) ?? payload.name;
	const aliases = (payload.aliases ?? []).map((alias) => built.get(alias) ?? alias);
	for (const [field, resolved] of [["name", name], ...aliases.map((alias) => ["alias", alias])]) {
		if (isTemplatedName(resolved)) return {
			ok: false,
			failure: {
				code: "naming_rule",
				field,
				name: resolved,
				message: `${JSON.stringify(resolved)} is still a template; give the values it resolves to`
			}
		};
		const rule = namingRule(payload, field);
		if (rule !== null && !rule.test(resolved)) return {
			ok: false,
			failure: {
				code: "naming_rule",
				field,
				name: resolved,
				message: `${JSON.stringify(resolved)} is not ${rule.says}`
			}
		};
	}
	return {
		ok: true,
		name,
		aliases: [...new Set(aliases)].sort()
	};
}
/** What a practitioner calls the resource in the dialog's title: "cluster", "distribution", "function". */
function surfaceNoun(payload) {
	const label = executionSurfaceLabel(payload.sourceKind, payload.resourceType);
	if (label === null) return "resource";
	if (/ (cluster|distribution|function)$/.test(label)) return label.slice(label.lastIndexOf(" ") + 1);
	return label;
}
var LABEL, HOSTNAME, EKS_CLUSTER, ECS_CLUSTER, LAMBDA_FUNCTION;
function init_surface_names() {
	return (init_surface_names = __esmMin((() => {
		init_execution_surfaces();
		init_template_segments();
		LABEL = "[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?";
		HOSTNAME = {
			test: (name) => name.length <= 253 && new RegExp(`^(?:\\*\\.)?${LABEL}(?:\\.${LABEL})+$`).test(name),
			says: "a hostname: letters, digits and hyphens in dot-separated labels, optionally led by `*.`, with no scheme, path, or port"
		};
		EKS_CLUSTER = {
			test: (name) => /^[0-9A-Za-z][A-Za-z0-9_-]{0,99}$/.test(name),
			says: "an EKS cluster name: a letter or digit, then letters, digits, hyphens and underscores, up to 100 characters"
		};
		ECS_CLUSTER = {
			test: (name) => /^[A-Za-z0-9_-]{1,255}$/.test(name),
			says: "an ECS cluster name: letters, digits, hyphens and underscores, up to 255 characters"
		};
		LAMBDA_FUNCTION = {
			test: (name) => /^[A-Za-z0-9_-]{1,64}$/.test(name),
			says: "a Lambda function name: letters, digits, hyphens and underscores, up to 64 characters"
		};
	})))();
}
// ../contract/src/topology/name-collision.ts
/** Supported recovery for a committed name collision, shared by storage refusals and browser notices. */
function topologyNameCollisionGuidance(holderLabel) {
	return `Renaming keeps the old name as an alternate name. Delete ${holderLabel} only if Delete allows everything it would remove. Delete refuses any change that would remove Team facts.`;
}
function init_name_collision() {
	return (init_name_collision = __esmMin((() => {})))();
}
// ../contract/src/topology/staged-job-name.ts
/** A job named with its stage, split at the first separator; a job named without one has no stage. */
function splitStagedJob(name) {
	const at = name.indexOf(" / ");
	if (at <= 0) return null;
	const job = name.slice(at + 3);
	return job === "" ? null : {
		stage: name.slice(0, at),
		job
	};
}
/**
* Whether a job added by hand to this Pipeline is named with a stage. A file no
* convention claims is treated as having stages, so Add a job asks for one
* rather than silently dropping it.
*/
function pipelineHasStages(path) {
	return CI_STAGE_CONVENTIONS.find((convention) => convention.ownsPath(path))?.hasStages ?? true;
}
var CI_STAGE_CONVENTIONS;
function init_staged_job_name() {
	return (init_staged_job_name = __esmMin((() => {
		CI_STAGE_CONVENTIONS = [
			{
				system: "Azure Pipelines",
				hasStages: true,
				ownsPath: (path) => /(^|\/)azure-pipelines[^/]*\.ya?ml$/.test(path),
				stageIs: "the `stage:` identifier, not its `displayName`",
				jobIs: "the `job:` or `deployment:` identifier, not its `displayName`"
			},
			{
				system: "GitLab CI",
				hasStages: true,
				ownsPath: (path) => /(^|\/)\.gitlab-ci\.ya?ml$/.test(path),
				stageIs: "the value of the job's `stage:` key",
				jobIs: "the job's top-level key"
			},
			{
				system: "GitHub Actions",
				hasStages: false,
				ownsPath: (path) => path.startsWith(".github/workflows/"),
				jobIs: "the job id"
			}
		];
	})))();
}
export { init_team_fact_context as A, cloudResourceSourceKindSchema as B, parseServiceInstanceKeyV1 as C, init_pending_work as D, topologyUndoResponseSchema as E, init_result_document as F, isIdentityKind as G, credentialNameKindSchema as H, IDENTITY_KINDS as I, pipelinePayloadSchema as J, nonEmptyStringSchema as K, cloudAccountPayloadSchema as L, init_template_segments as M, templateSegmentCitationSchema as N, pendingTopologyReviewSchema as O, templateSegmentsSchema as P, cloudResourceFingerprintV1Projection as R, isSpecificTopologyEntityName as S, takenOutResponseSchema as T, identityKindSchema as U, coreInfrastructurePayloadSchema as V, init_nodes as W, repoRoleSchema as X, refineServiceInstanceScope as Y, repoScanPayloadSchema as Z, init_team_graph as _, topologyNameCollisionGuidance as a, applicationKeyV1 as b, init_surface_names as c, surfaceNoun as d, templatedSurfaceNames as f, init_team_graph_hashes as g, init_team_graph_evidence_merge as h, init_name_collision as i, topologyFactLabelSchema as j, init_lookup as k, resolveSurfaceNames as l, init_identity_reach as m, pipelineHasStages as n, askedExpressions as o, init_list as p, pipelineListenEntrySchema as q, splitStagedJob as r, inferredSurfaceName as s, init_staged_job_name as t, surfaceNamePreview as u, teamGraphNodeRefSchema as v, init_taken_out as w, init_keys as x, init_repository_key as y, cloudResourcePayloadSchema as z };
