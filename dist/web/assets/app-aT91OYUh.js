import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, _ as recordType, a as ZodObject, b as unionType, c as booleanType, d as init_types, f as literalType, h as objectType, i as ZodNullable, l as discriminatedUnionType, m as numberType, n as ZodDefault, o as ZodOptional, p as nullType, r as ZodEffects, s as arrayType, t as ZodArray, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { U as init_response, W as responseSchema, ct as ok, ot as err } from "./app-D7jE5tcr.js";
import { t as init_analyze_infra_skill } from "./app-DRtD4REF.js";
import { b as workspaceResponseSchema, p as init_workspace, x as workspaceSchema } from "./app-CY_S9dRq.js";
import { $ as IDENTITY_KINDS, B as templateSegmentsSchema, L as init_template_segments, X as isoTimestampSchema, Y as init_evidence, ct as isIdentityKind, lt as nonEmptyStringSchema, n as stagedJobNamingGuidance, ot as identityKindSchema, rt as cloudResourceSourceKindSchema, st as init_nodes, t as init_staged_job_name, ut as pipelineListenEntrySchema, z as templateSegmentCitationSchema } from "./app-73oIsIiR.js";
import { l as topologyParkedReferenceSchema, n as init_candidates, o as serviceInstanceTemplateInputSchema, p as init_access, u as topologyRepoReferenceSchema } from "./app-C6L78lt1.js";
import { c as init_edges, u as pipelineTriggerVariableSchema, v as writesStateSchema } from "./app-C16GYULC.js";
// ../contract/src/topology/discovery-identity-readiness.ts
var nonEmpty, topologyDiscoveryIdentityReadinessSchema;
function init_discovery_identity_readiness() {
	return (init_discovery_identity_readiness = __esmMin((() => {
		init_types();
		init_access();
		nonEmpty = stringType().trim().min(1);
		topologyDiscoveryIdentityReadinessSchema = objectType({
			provider: nonEmpty,
			ciSystem: nonEmpty,
			providerFrom: nonEmpty,
			host: nonEmpty,
			hostFrom: nonEmpty,
			accessKey: nonEmpty,
			covered: booleanType(),
			unlocks: nonEmpty,
			approve: objectType({
				provider: nonEmpty,
				selector: nonEmpty
			}).strip()
		}).strip();
	})))();
}
// ../contract/src/topology/discovery.ts
/**
* `schema` with every `topologyDiscoverySourcesSchema` in it, at any depth,
* replaced by the citations a model is asked for. The collections declare
* their citations once, for the wire, and this derives the model's shape from
* them, so a collection added later is withheld the rationale without being
* written twice. It follows what wraps a collection's citations: objects,
* arrays, optional, nullable and defaulted values, and refinements. A part with
* no citations in it is returned as it was, and a union is one: its options
* name targets, not facts. The submit tool's test reads the shape a harness is
* shown for a rationale anywhere, which is what catches a citation behind
* anything else.
*/
function withSourcesAskedOfTheModel(schema) {
	if (schema === topologyDiscoverySourcesSchema) return topologyDiscoverySourcesAskedOfTheModelSchema;
	if (isObject(schema)) {
		const replaced = Object.entries(schema.shape).map(([key, part]) => [key, withSourcesAskedOfTheModel(part)]);
		if (replaced.every(([key, part]) => part === schema.shape[key])) return schema;
		const shape = Object.fromEntries(replaced);
		return new ZodObject({
			...schema._def,
			shape: () => shape
		});
	}
	if (isArray(schema)) {
		const element = withSourcesAskedOfTheModel(schema.element);
		return element === schema.element ? schema : new ZodArray({
			...schema._def,
			type: element
		});
	}
	if (isOptional(schema)) {
		const inner = withSourcesAskedOfTheModel(schema.unwrap());
		return inner === schema.unwrap() ? schema : new ZodOptional({
			...schema._def,
			innerType: inner
		});
	}
	if (isNullable(schema)) {
		const inner = withSourcesAskedOfTheModel(schema.unwrap());
		return inner === schema.unwrap() ? schema : new ZodNullable({
			...schema._def,
			innerType: inner
		});
	}
	if (isDefault(schema)) {
		const inner = withSourcesAskedOfTheModel(schema.removeDefault());
		return inner === schema.removeDefault() ? schema : new ZodDefault({
			...schema._def,
			innerType: inner
		});
	}
	if (isEffects(schema)) {
		const inner = withSourcesAskedOfTheModel(schema.innerType());
		return inner === schema.innerType() ? schema : new ZodEffects({
			...schema._def,
			schema: inner
		});
	}
	return schema;
}
/** Whether `candidate` is built by the class `like` was, which is all a replacement changes about it. */
function sameKind(candidate, like) {
	return candidate.constructor === like.constructor;
}
/**
* `schema`, asked of a model: every citation in it without a rationale. Typed
* as `schema` was, which keeps its shape readable by a caller, since the
* replacement is built by the same classes; but that static type still names a
* rationale inside each citation, so what a model may submit is typed by
* `TopologyDiscoveryCandidatesAskedOfTheModel`, not inferred from this.
*/
function askedOfTheModel(schema) {
	const replaced = withSourcesAskedOfTheModel(schema);
	if (!sameKind(replaced, schema)) throw new TypeError("withholding a rationale changed what kind of schema this is");
	return replaced;
}
function refineServiceInstanceEntryScope(entry, context) {
	const inEnvironment = entry.environmentName !== void 0 || entry.applicationName !== void 0 && entry.applicationName !== null;
	const inCoreInfrastructure = entry.coreInfrastructure !== void 0;
	if (inEnvironment && inCoreInfrastructure) context.addIssue({
		code: ZodIssueCode.custom,
		message: "names both an Application or Environment and a Core Infrastructure root; a Service Instance is in exactly one Scope, so name the Environment it is deployed into or the shared root that installs it, not both"
	});
	else if (!inCoreInfrastructure && entry.environmentName === void 0) context.addIssue({
		code: ZodIssueCode.custom,
		message: "names no Scope; name the Application and Environment it is deployed into, or the shared root that installs it as coreInfrastructure"
	});
}
/**
* An Identity kind's value read into its one form, or why it has none.
*
* - An AWS role is its account and its name, from a role ARN in any partition
*   with or without a path, or an assumed-role ARN. IAM makes a name unique
*   within its account whatever its path and refuses two that differ only in
*   case, so the name is folded. A role's name alone is refused as named
*   without its account; an IAM user ARN or anything else, as no identifier.
* - A GCP service account is its email or its numeric unique id, bare, after
*   `serviceAccount:`, or as the last segment of a
*   `projects/<project>/serviceAccounts/` resource name, folded. Neither can
*   be computed from the other, so they are two forms.
* - An Azure principal is its client id, or a user-assigned managed identity's
*   resource id, folded. A display name is not unique in Entra and is refused.
*/
function identityForm(kind, value) {
	switch (kind) {
		case "aws-role": {
			const [, accountId, name] = /^arn:aws(?:-[a-z]+)*:iam::(\d{12}):role\/(?:[!-~]*\/)?([\w+=,.@-]+)$/.exec(value) ?? /^arn:aws(?:-[a-z]+)*:sts::(\d{12}):assumed-role\/([\w+=,.@-]+)\/[\w+=,.@-]+$/.exec(value) ?? [];
			if (accountId === void 0 || name === void 0) return err(/^[\w+=,.@-]{1,64}$/.test(value) ? ROLE_WITHOUT_ACCOUNT : NOT_AN_IDENTIFIER);
			return ok({
				provider: "aws",
				components: [accountId, name.toLowerCase()],
				account: {
					provider: "aws",
					accountId
				}
			});
		}
		case "gcp-service-account": {
			const folded = value.toLowerCase();
			const id = /^serviceaccount:(.+)$/.exec(folded)?.[1] ?? /^projects\/[^/]+\/serviceaccounts\/(.+)$/.exec(folded)?.[1] ?? folded;
			if (/^\d+$/.test(id)) return ok({
				provider: "gcp",
				components: [id],
				account: null
			});
			if (!/^[^@\s/]+@[a-z0-9.-]+\.gserviceaccount\.com$/.test(id)) return err(NOT_AN_IDENTIFIER);
			const project = /@([a-z][a-z0-9-]{4,28}[a-z0-9])\.iam\.gserviceaccount\.com$/.exec(id)?.[1];
			return ok({
				provider: "gcp",
				components: [id],
				account: project === void 0 ? null : {
					provider: "gcp",
					accountId: project
				}
			});
		}
		case "azure-service-principal": return AZURE_CLIENT_ID.test(value) ? ok({
			provider: "azure",
			components: [value.toLowerCase()],
			account: null
		}) : err(NOT_AN_IDENTIFIER);
		case "azure-managed-identity": {
			if (AZURE_CLIENT_ID.test(value)) return ok({
				provider: "azure",
				components: [value.toLowerCase()],
				account: null
			});
			const subscription = AZURE_MANAGED_IDENTITY_RESOURCE_ID.exec(value)?.[1];
			return subscription === void 0 ? err(NOT_AN_IDENTIFIER) : ok({
				provider: "azure",
				components: [value.toLowerCase()],
				account: {
					provider: "azure",
					accountId: subscription.toLowerCase()
				}
			});
		}
	}
}
/**
* The account a recorded runtime authority acts in, where its own value
* carries one: read from the Identity's one form (`identityForm`), so an
* assumed-role ARN gives its account wherever a role ARN does. Read from the
* value rather than stored beside it, so it is never stated twice. A role
* recorded by name, an Azure client id, a GCP unique id, or a credential name
* carries none, and none is inferred.
*/
/**
* A runtime authority or credential kind in words: `gcp-service-account` is a
* GCP service account, `aws-profile` an AWS profile. One wording, read by the
* browser's lines and the daemon's preview alike.
*/
function authorityKindName(kind) {
	const providers = {
		aws: "AWS",
		gcp: "GCP",
		azure: "Azure"
	};
	const [provider = "", ...rest] = kind.split("-");
	return `${providers[provider] ?? provider} ${rest.join(" ")}`.trim();
}
/** An account in the provider's own words: an AWS account, a GCP project, an Azure subscription. */
function accountName(provider, accountId) {
	return `${{
		aws: "AWS account",
		gcp: "GCP project",
		azure: "Azure subscription"
	}[provider] ?? `${provider} account`} ${accountId}`;
}
function runtimeAuthorityAccount(kind, value) {
	if (!isIdentityKind(kind)) return null;
	const form = identityForm(kind, value);
	return form.ok ? form.value.account : null;
}
var nonBlankPreservedStringSchema, topologyDiscoverySourceSchema, topologyDiscoverySourcesSchema, topologyDiscoverySourceAskedOfTheModelSchema, topologyDiscoverySourcesAskedOfTheModelSchema, isObject, isArray, isOptional, isNullable, isDefault, isEffects, aliasesSchema, repositorySchema, additionalRepositorySchema, infrastructureCodeSchema, topologyDiscoveryCloudAccountSchema, topologyCoreInfrastructureDeclarationSchema, coreInfrastructureSignalSchema, declaredResourceInstanceSchema, declaredResourceSignalSchema, connectsToTargetSchema, connectsToSchema, applicationSchema, implementedApplicationSchema, logicalServiceSchema, applicationServiceMembershipSchema, deployedFromSchema, environmentSchema, serviceInstanceRunsOnSchema, serviceInstanceTemplateSchema, serviceInstanceCoreInfrastructureSchema, RUNTIME_AUTHORITY_KINDS, serviceInstanceRunsAsSchema, serviceInstanceObjectSchema, serviceInstanceSchema, AZURE_CLIENT_ID, AZURE_MANAGED_IDENTITY_RESOURCE_ID, ROLE_WITHOUT_ACCOUNT, NOT_AN_IDENTIFIER, runtimeAuthorityKindSchema, pipelineIdentityKindSchema, pipelineIdentitySchema, runtimeAccessSignalSchema, pipelineSchema, pipelineTriggerFarEndSchema, triggerSchema, appliedRootSchema, deploymentTargetSchema, deploymentSchema, DELIVERY_DESTINATION_KINDS, OFFERED_DELIVERY_DESTINATION_KINDS, offeredDeliveryDestinationKindSchema, deliverySchema, deliveryAskedOfTheModelSchema, buildSchema, topologyDiscoveryCandidatesSchema, topologyDiscoverySubmittedCandidatesSchema, topologyDiscoveryCandidatesAskedOfTheModelWithRationaleSchema, discoveryOriginFields, validDiscoveryOrigin, topologyDiscoveryOriginSchema, topologyDiscoveryOriginRequestSchema, discoveryBindingFields, topologyDiscoveryPrepareBindingSchema, topologyDiscoveryPrepareBindingRequestSchema, TOPOLOGY_FETCHED_VARIABLE_SCOPES, fetchedVariableScopeSchema, fetchedVariableFactFields, fetchedVariableReadFields, topologyDiscoveryFetchedVariableSchema, topologyDiscoveryContextFileSchema, topologyDiscoveryContextCategorySchema, topologyDiscoveryContextSectionSchema, topologyDiscoveryContextSchema, topologyDiscoverPrepareReadyValueSchema, topologyDiscoverPrepareReadySchema, topologyDiscoverPrepareUnknownRepoKeyValueSchema, topologyDiscoverPrepareUnknownRepoKeySchema, topologyDiscoverPrepareLocallyUnresolvableValueSchema, topologyDiscoverPrepareLocallyUnresolvableSchema, topologyDiscoverPrepareScanFailedValueSchema, topologyDiscoverPrepareScanFailedSchema, topologyDiscoveryFactReferenceSchema, topologyDiscoverSubmitDroppedFactSchema, topologyDiscoverSubmitParkedFactSchema, topologyDiscoverSubmitPartiallyMappedFactSchema, topologyDiscoverSubmitRefusedVariableSchema, topologyDiscoverSubmitFetchedVariableReportSchema, topologyDiscoverSubmitPublishedValueSchema, topologyDiscoverSubmitPublishedSchema, topologyDiscoverSubmitRepositoryChangedValueSchema, topologyDiscoverSubmitRepositoryChangedSchema, topologyDiscoverSubmitSchemaInvalidValueSchema, topologyDiscoverSubmitSchemaInvalidSchema, topologyDiscoverSubmitEvidenceFailureSchema, topologyDiscoverSubmitEvidenceInvalidValueSchema, topologyDiscoverSubmitEvidenceInvalidSchema, topologyDiscoverLocationValueSchema;
function init_discovery() {
	return (init_discovery = __esmMin((() => {
		init_types(), init_ZodError();
		init_discovery_identity_readiness();
		init_workspace();
		init_response();
		init_nodes();
		init_edges();
		init_candidates();
		init_evidence();
		init_template_segments();
		nonBlankPreservedStringSchema = stringType().refine((value) => value.trim().length > 0, { message: "String must contain a non-whitespace character" });
		topologyDiscoverySourceSchema = objectType({
			sourceFile: nonEmptyStringSchema,
			sourceLine: numberType().int().positive(),
			sourceSnippet: nonBlankPreservedStringSchema,
			rationale: nonEmptyStringSchema.optional()
		}).strict();
		topologyDiscoverySourcesSchema = arrayType(topologyDiscoverySourceSchema).min(1);
		topologyDiscoverySourceAskedOfTheModelSchema = topologyDiscoverySourceSchema.omit({ rationale: true });
		topologyDiscoverySourcesAskedOfTheModelSchema = arrayType(topologyDiscoverySourceAskedOfTheModelSchema).min(1);
		isObject = (schema) => schema instanceof ZodObject;
		isArray = (schema) => schema instanceof ZodArray;
		isOptional = (schema) => schema instanceof ZodOptional;
		isNullable = (schema) => schema instanceof ZodNullable;
		isDefault = (schema) => schema instanceof ZodDefault;
		isEffects = (schema) => schema instanceof ZodEffects;
		aliasesSchema = arrayType(nonEmptyStringSchema).nullable();
		repositorySchema = objectType({
			vcs: literalType("git"),
			provider: nonEmptyStringSchema,
			project: nonEmptyStringSchema,
			localRoot: nonEmptyStringSchema
		}).strict();
		additionalRepositorySchema = objectType({ sources: topologyDiscoverySourcesSchema }).strip();
		infrastructureCodeSchema = objectType({ sources: topologyDiscoverySourcesSchema }).strip();
		topologyDiscoveryCloudAccountSchema = objectType({
			provider: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema
		}).strict();
		topologyCoreInfrastructureDeclarationSchema = objectType({
			sourceKind: cloudResourceSourceKindSchema,
			root: nonEmptyStringSchema,
			address: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable(),
			resourceType: nonEmptyStringSchema,
			module: nonEmptyStringSchema.nullable().optional(),
			account: topologyDiscoveryCloudAccountSchema.nullable().optional(),
			aliases: arrayType(nonEmptyStringSchema).nullable().optional(),
			segments: templateSegmentsSchema.nullable().optional(),
			/** The network a subnet is within, when the declaration names it by reference. */
			withinNetwork: objectType({
				root: nonEmptyStringSchema,
				address: nonEmptyStringSchema,
				appliedWith: nonEmptyStringSchema.nullable()
			}).strict().nullable().optional(),
			/** Whether a load balancer's declaration makes it internet-facing. */
			internetFacing: booleanType().nullable().optional(),
			/**
			* The principal a declared role or service account creates, where a cited
			* line writes its provider identifier out in full: an Identity kind and the
			* identifier as written. Read only on a declared resource of a type that
			* declares that kind; absent and null read alike, as a session from before
			* it sends neither.
			*/
			principal: objectType({
				kind: identityKindSchema,
				value: nonEmptyStringSchema
			}).strict().nullable().optional()
		}).strict();
		coreInfrastructureSignalSchema = objectType({
			name: nonEmptyStringSchema,
			scope: enumType(["shared", "application_scoped"]),
			declaration: topologyCoreInfrastructureDeclarationSchema.nullable().optional(),
			account: topologyDiscoveryCloudAccountSchema.nullable().optional(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		declaredResourceInstanceSchema = objectType({
			applicationName: stringType().nullable().optional(),
			environmentName: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			selector: arrayType(objectType({
				label: nonEmptyStringSchema,
				value: stringType()
			}).strict()).nullable().optional(),
			backends: arrayType(nonEmptyStringSchema).nullable().optional()
		}).strict();
		declaredResourceSignalSchema = coreInfrastructureSignalSchema.extend({ provisionedFor: declaredResourceInstanceSchema.nullable().optional() }).strict();
		connectsToTargetSchema = unionType([
			objectType({ name: nonEmptyStringSchema }).strict(),
			objectType({ declaration: objectType({
				root: nonEmptyStringSchema,
				address: nonEmptyStringSchema,
				appliedWith: nonEmptyStringSchema.nullable()
			}).strict() }).strict(),
			objectType({
				address: nonEmptyStringSchema,
				namespace: nonEmptyStringSchema.nullable()
			}).strict()
		]);
		connectsToSchema = objectType({
			applicationName: stringType().nullable().optional(),
			environmentName: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			target: connectsToTargetSchema,
			reference: nonEmptyStringSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		applicationSchema = objectType({
			name: nonEmptyStringSchema,
			aliases: aliasesSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		implementedApplicationSchema = objectType({
			applicationName: nonEmptyStringSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		logicalServiceSchema = objectType({
			name: nonEmptyStringSchema,
			aliases: aliasesSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		applicationServiceMembershipSchema = objectType({
			applicationName: nonEmptyStringSchema,
			logicalServiceName: nonEmptyStringSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		deployedFromSchema = topologyRepoReferenceSchema.nullable().optional();
		environmentSchema = objectType({
			name: nonEmptyStringSchema,
			applicationName: stringType().nullable(),
			/**
			* Accepted and never read. Sessions released before `runsOn` were asked for
			* "an explicitly associated infrastructure boundary" here, which is as often
			* a resource group or an App Service plan as a cluster, and one name per
			* Environment cannot say where each of its Instances runs. Where an
			* Instance runs is its own `runsOn`. Kept because the wire only grows, and
			* optional because a current session is no longer asked for it; see
			* `topologyDiscoveryCandidatesAskedOfTheModelSchema`.
			*/
			coreInfraName: stringType().nullable().optional(),
			deployedFrom: deployedFromSchema,
			/**
			* Whether the Environment is treated as production, where the repository's
			* files say so (its name, a values file, a deploy job), cited like any
			* fact. Absent or null where they say nothing, which states nothing: it is
			* not a reading that the Environment is not production. Optional because a
			* session predating the field omits it, and nothing requires it.
			*/
			production: objectType({
				value: booleanType(),
				sources: topologyDiscoverySourcesSchema
			}).strict().nullable().optional(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		serviceInstanceRunsOnSchema = unionType([objectType({ name: nonEmptyStringSchema }).strict(), objectType({ declaration: objectType({
			root: nonEmptyStringSchema,
			address: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict() }).strict()]).nullable().optional();
		serviceInstanceTemplateSchema = objectType({
			text: nonEmptyStringSchema,
			unresolvedInputs: arrayType(serviceInstanceTemplateInputSchema)
		}).strict();
		serviceInstanceCoreInfrastructureSchema = objectType({
			root: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		RUNTIME_AUTHORITY_KINDS = {
			"aws-role": {
				provider: "aws",
				standing: "identity",
				declaredAs: "an IAM role name or ARN a practitioner assumes to operate the Environment, as a script or runbook for people names it",
				actedAsBy: "an IAM role name or ARN the job assumes, as role-to-assume or --role-arn names it",
				runAsBy: "a role ARN: eks.amazonaws.com/role-arn on the workload's ServiceAccount, an ECS task definition's task_role_arn (not execution_role_arn, which ECS pulls the image as), or a Lambda function's role"
			},
			"aws-profile": {
				provider: "aws",
				standing: "credential-name",
				declaredAs: "an AWS CLI profile name a practitioner uses for the Environment, as AWS_PROFILE or --profile names it in a script or runbook for people"
			},
			"gcp-service-account": {
				provider: "gcp",
				standing: "identity",
				declaredAs: "a service account email or unique id a practitioner impersonates to operate the Environment, as --impersonate-service-account names it in a script or runbook for people",
				actedAsBy: "a service account email or unique id the job authenticates as, as service_account on google-github-actions/auth or --impersonate-service-account names it",
				runAsBy: "a service account email: iam.gke.io/gcp-service-account on the workload's ServiceAccount, or a Cloud Run service's service_account"
			},
			"gcp-configuration": {
				provider: "gcp",
				standing: "credential-name",
				declaredAs: "a gcloud configuration name a practitioner uses for the Environment, as CLOUDSDK_ACTIVE_CONFIG_NAME or gcloud --configuration names it in a script or runbook for people"
			},
			"azure-service-principal": {
				provider: "azure",
				standing: "identity",
				declaredAs: "a service principal's client id a practitioner logs in as to operate the Environment, as az login --service-principal -u names it in a script or runbook for people",
				actedAsBy: "a service principal's client id the job logs in as, as client-id on azure/login or az login --service-principal -u names it",
				runAsBy: "an application's client id in azure.workload.identity/client-id on the workload's ServiceAccount"
			},
			"azure-managed-identity": {
				provider: "azure",
				standing: "identity",
				declaredAs: "a user-assigned managed identity's client id or resource id a practitioner logs in as to operate the Environment, as az login --identity --username names it in a script or runbook for people",
				actedAsBy: "a user-assigned managed identity's client id or resource id the job logs in as, as az login --identity --username names it",
				runAsBy: "a user-assigned managed identity's client id in azure.workload.identity/client-id on the workload's ServiceAccount, or its resource id in the resource's identity assignment"
			}
		};
		serviceInstanceRunsAsSchema = objectType({
			kind: identityKindSchema.describe(`The kind of identity the workload runs as, which also names its provider. Each kind's value is ${IDENTITY_KINDS.map((kind) => `${kind}: ${RUNTIME_AUTHORITY_KINDS[kind].runAsBy}`).join("; ")}.`),
			value: nonEmptyStringSchema,
			cites: arrayType(templateSegmentCitationSchema).min(1)
		}).strict().nullable().optional();
		serviceInstanceObjectSchema = objectType({
			deployedName: nonEmptyStringSchema,
			logicalServiceName: stringType().nullable(),
			applicationName: stringType().nullable().optional(),
			environmentName: nonEmptyStringSchema.optional(),
			coreInfrastructure: serviceInstanceCoreInfrastructureSchema.optional(),
			deployedFrom: deployedFromSchema,
			runsOn: serviceInstanceRunsOnSchema,
			runsAs: serviceInstanceRunsAsSchema,
			template: serviceInstanceTemplateSchema.nullable().optional(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		serviceInstanceSchema = serviceInstanceObjectSchema.superRefine(refineServiceInstanceEntryScope);
		AZURE_CLIENT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
		AZURE_MANAGED_IDENTITY_RESOURCE_ID = /^\/subscriptions\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/resourcegroups\/[^/]+\/providers\/microsoft\.managedidentity\/userassignedidentities\/[^/]+$/i;
		ROLE_WITHOUT_ACCOUNT = {
			code: "role_without_account",
			reason: "it names a role without its account, so it resolves in whichever account the credentials using it are in, and no identity can be keyed from it"
		};
		NOT_AN_IDENTIFIER = {
			code: "not_an_identifier",
			reason: "it is not an identifier its provider issues, so no identity can be keyed from it"
		};
		runtimeAuthorityKindSchema = enumType(Object.keys(RUNTIME_AUTHORITY_KINDS)).describe(`The kind of authority, which also names its provider. Each kind's value is ${Object.entries(RUNTIME_AUTHORITY_KINDS).map(([kind, entry]) => `${kind}: ${entry.declaredAs}`).join("; ")}.`);
		pipelineIdentityKindSchema = identityKindSchema.describe(`The kind of identity the job acts as, which also names its provider. Each kind's value is ${IDENTITY_KINDS.map((kind) => `${kind}: ${RUNTIME_AUTHORITY_KINDS[kind].actedAsBy}`).join("; ")}.`);
		pipelineIdentitySchema = objectType({
			pipelinePath: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			kind: pipelineIdentityKindSchema,
			value: nonEmptyStringSchema,
			ciEnvironment: nonEmptyStringSchema.optional().describe("The CI system's own deployment environment the job runs under, as the job's environment setting names it, where it has one. Not an OpsCanvas Environment."),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		runtimeAccessSignalSchema = objectType({
			kind: runtimeAuthorityKindSchema.optional(),
			value: nonEmptyStringSchema.optional(),
			account: topologyDiscoveryCloudAccountSchema.optional().describe("The account the credential is used in, where the repository states it: a profile's sso_account_id or role_arn account, a gcloud configuration's project, or the account a runbook signs people in to. Leave kind and value out where only the account is named."),
			applicationName: stringType().nullable(),
			environmentName: stringType().nullable(),
			sources: topologyDiscoverySourcesSchema
		}).strict().superRefine((signal, context) => {
			if (signal.kind === void 0 !== (signal.value === void 0)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A runtime access signal names its kind and value together, or neither."
			});
			if (signal.kind === void 0 && signal.account === void 0) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A runtime access signal names a credential, the account it is used in, or both."
			});
		});
		pipelineSchema = objectType({
			path: nonEmptyStringSchema,
			name: nonEmptyStringSchema.nullable(),
			listensFor: arrayType(pipelineListenEntrySchema),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		pipelineTriggerFarEndSchema = objectType({
			project: topologyRepoReferenceSchema,
			entry: pipelineListenEntrySchema
		}).strict();
		triggerSchema = objectType({
			pipelinePath: nonEmptyStringSchema,
			evidenceSide: enumType(["source", "target"]),
			job: nonEmptyStringSchema,
			farEnd: pipelineTriggerFarEndSchema,
			targetRef: nonEmptyStringSchema.nullable(),
			variables: arrayType(pipelineTriggerVariableSchema).optional(),
			excludedVariables: arrayType(nonEmptyStringSchema).optional(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		appliedRootSchema = objectType({
			root: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		deploymentTargetSchema = discriminatedUnionType("kind", [
			objectType({
				kind: literalType("environment"),
				applicationName: stringType().nullable(),
				environmentName: nonEmptyStringSchema,
				applies: arrayType(appliedRootSchema).optional()
			}).strict(),
			objectType({
				kind: literalType("service_instance"),
				applicationName: stringType().nullable(),
				environmentName: nonEmptyStringSchema,
				deployedName: nonEmptyStringSchema,
				applies: arrayType(appliedRootSchema).optional()
			}).strict(),
			objectType({
				kind: literalType("core_infrastructure"),
				root: nonEmptyStringSchema,
				appliedWith: nonEmptyStringSchema.nullable()
			}).strict()
		]);
		deploymentSchema = objectType({
			pipelinePath: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			target: deploymentTargetSchema,
			writesState: writesStateSchema.nullable(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		DELIVERY_DESTINATION_KINDS = {
			"container-registry": {
				offered: true,
				namedAs: "an image reference a job pushes, such as docker push, a build action's tags, or a Helm chart pushed to an oci:// address, written with the chart's name after the address, since helm push appends it",
				identifiedBy: "the registry host, Docker Hub's docker.io where the reference names none"
			},
			"ecr-repository": {
				offered: false,
				namedAs: "an image reference on an ECR registry host, reported as a container-registry push",
				identifiedBy: "the ECR host and the full repository path, which may hold slashes, without tag or digest"
			},
			"ecr-public-repository": {
				offered: false,
				namedAs: "an image reference on public.ecr.aws, reported as a container-registry push",
				identifiedBy: "public.ecr.aws, the registry alias and the full repository path, which may hold slashes, without tag or digest"
			},
			"artifact-registry-repository": {
				offered: false,
				namedAs: "an image reference on a <location>-docker.pkg.dev or legacy gcr.io host, reported as a container-registry push",
				identifiedBy: "the host, project and repository; for gcr.io, us.gcr.io, eu.gcr.io and asia.gcr.io, the host and project"
			},
			"npm-registry": {
				offered: true,
				namedAs: "the registry npm publish targets, as --registry, publishConfig or an .npmrc names it",
				identifiedBy: "the registry host and the path naming the registry on it, without a scope or an .npmrc setting"
			},
			"python-package-index": {
				offered: true,
				namedAs: "the index a package is uploaded to, as twine's --repository-url, a publish action's repository-url or a .pypirc names it",
				identifiedBy: "the index host and the path naming the index on it, without /legacy, /simple or /upload"
			},
			"maven-repository": {
				offered: true,
				namedAs: "the repository mvn deploy or a Gradle publication targets, as distributionManagement or a publishing repository names it",
				identifiedBy: "the repository host and the path naming the repository on it"
			},
			"nuget-feed": {
				offered: true,
				namedAs: "the feed dotnet nuget push or nuget push targets, as --source names it",
				identifiedBy: "the feed host and the path naming the feed on it, without /v3/index.json or /v2"
			},
			"rubygems-host": {
				offered: true,
				namedAs: "the host gem push targets, as --host or allowed_push_host names it",
				identifiedBy: "the host and the path naming the gem host on it"
			},
			"cargo-registry": {
				offered: true,
				namedAs: "the registry cargo publish targets, as --index or a registry in .cargo/config.toml names it",
				identifiedBy: "the index host and the path naming the index on it, without /index or .git; crates.io however its index is named"
			},
			"helm-repository": {
				offered: true,
				namedAs: "a classic HTTP chart repository a chart is uploaded to, as a helm push plugin or an upload URL names it; a chart pushed to oci:// is a container-registry push",
				identifiedBy: "the repository host and the path naming the repository on it, without an upload endpoint or chart file"
			},
			"s3-bucket": {
				offered: true,
				namedAs: "an S3 address a job copies or syncs to, as an s3:// URL, a bucket ARN, a bucket endpoint host or a bare bucket name",
				identifiedBy: "the bucket name"
			},
			"gcs-bucket": {
				offered: true,
				namedAs: "a Cloud Storage address a job copies or syncs to, as a gs:// URL, a storage.googleapis.com URL or a bare bucket name",
				identifiedBy: "the bucket name"
			},
			"azure-blob-container": {
				offered: true,
				namedAs: "a Blob Storage container a job uploads to, as an https://<account>.blob.core.windows.net/<container> URL",
				identifiedBy: "the storage account's blob host and the container"
			}
		};
		OFFERED_DELIVERY_DESTINATION_KINDS = Object.keys(DELIVERY_DESTINATION_KINDS).filter((kind) => DELIVERY_DESTINATION_KINDS[kind].offered);
		offeredDeliveryDestinationKindSchema = enumType(OFFERED_DELIVERY_DESTINATION_KINDS).describe(`The kind of destination the job publishes to. Each kind is named by ${OFFERED_DELIVERY_DESTINATION_KINDS.map((kind) => `${kind}: ${DELIVERY_DESTINATION_KINDS[kind].namedAs}`).join("; ")}.`);
		deliverySchema = objectType({
			pipelinePath: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			provider: nonEmptyStringSchema.optional(),
			kind: nonEmptyStringSchema,
			name: nonEmptyStringSchema.nullable(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		deliveryAskedOfTheModelSchema = deliverySchema.omit({ provider: true }).extend({
			kind: offeredDeliveryDestinationKindSchema,
			name: nonEmptyStringSchema.describe("The destination's address exactly as the job writes it, variables included: an image reference with its tag, a registry or feed URL, or a bucket address with its path. A Helm chart pushed to an oci:// address is written with the chart's name after that address.")
		});
		buildSchema = objectType({
			pipelinePath: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			serviceName: nonEmptyStringSchema,
			tagScheme: nonEmptyStringSchema,
			sources: topologyDiscoverySourcesSchema
		}).strict();
		topologyDiscoveryCandidatesSchema = objectType({
			repo: repositorySchema,
			additionalReposNeeded: arrayType(additionalRepositorySchema).default([]),
			infrastructureCode: arrayType(infrastructureCodeSchema).optional(),
			coreInfraSignals: arrayType(coreInfrastructureSignalSchema),
			declaredResourceSignals: arrayType(declaredResourceSignalSchema).optional(),
			connectsTo: arrayType(connectsToSchema).optional(),
			applications: arrayType(applicationSchema),
			implementedApplications: arrayType(implementedApplicationSchema),
			logicalServices: arrayType(logicalServiceSchema),
			applicationServiceMemberships: arrayType(applicationServiceMembershipSchema),
			environments: arrayType(environmentSchema),
			serviceInstances: arrayType(serviceInstanceSchema),
			runtimeAccessSignals: arrayType(runtimeAccessSignalSchema),
			pipelineIdentities: arrayType(pipelineIdentitySchema).optional(),
			pipelines: arrayType(pipelineSchema).optional(),
			triggers: arrayType(triggerSchema).optional(),
			deployments: arrayType(deploymentSchema).optional(),
			deliveries: arrayType(deliverySchema).optional(),
			builds: arrayType(buildSchema).optional()
		}).strict();
		topologyDiscoverySubmittedCandidatesSchema = topologyDiscoveryCandidatesSchema.omit({ repo: true });
		topologyDiscoveryCandidatesAskedOfTheModelWithRationaleSchema = topologyDiscoverySubmittedCandidatesSchema.omit({ additionalReposNeeded: true }).extend({
			environments: arrayType(environmentSchema.omit({ coreInfraName: true })),
			serviceInstances: arrayType(serviceInstanceObjectSchema.extend({
				runsOn: serviceInstanceRunsOnSchema.unwrap(),
				runsAs: serviceInstanceRunsAsSchema.unwrap()
			}).superRefine(refineServiceInstanceEntryScope)),
			coreInfraSignals: arrayType(coreInfrastructureSignalSchema.extend({ declaration: topologyCoreInfrastructureDeclarationSchema.omit({ module: true }).nullable().optional() })),
			declaredResourceSignals: arrayType(declaredResourceSignalSchema.extend({ declaration: topologyCoreInfrastructureDeclarationSchema.omit({ module: true }).nullable().optional() })),
			connectsTo: arrayType(connectsToSchema),
			triggers: arrayType(triggerSchema.required({
				variables: true,
				excludedVariables: true
			})),
			deliveries: arrayType(deliveryAskedOfTheModelSchema)
		}).required({
			infrastructureCode: true,
			pipelineIdentities: true,
			declaredResourceSignals: true,
			connectsTo: true,
			pipelines: true,
			triggers: true,
			deployments: true,
			deliveries: true,
			builds: true
		});
		askedOfTheModel(topologyDiscoveryCandidatesAskedOfTheModelWithRationaleSchema);
		discoveryOriginFields = {
			workspace: workspaceSchema,
			storeGeneration: numberType().int().positive().nullable()
		};
		validDiscoveryOrigin = (origin) => origin.workspace.kind === "local" === (origin.storeGeneration === null);
		topologyDiscoveryOriginSchema = objectType({
			...discoveryOriginFields,
			workspace: workspaceResponseSchema
		}).refine(validDiscoveryOrigin, "Local has no Team generation; Team origin requires its existing copy generation");
		topologyDiscoveryOriginRequestSchema = objectType(discoveryOriginFields).strict().refine(validDiscoveryOrigin, "Local has no Team generation; Team origin requires its existing copy generation");
		discoveryBindingFields = {
			repoKey: nonEmptyStringSchema,
			commitSha: nonEmptyStringSchema,
			draftGeneration: numberType().int().positive(),
			repoScanId: numberType().int().positive()
		};
		topologyDiscoveryPrepareBindingSchema = objectType({
			...discoveryBindingFields,
			origin: topologyDiscoveryOriginSchema.optional()
		});
		topologyDiscoveryPrepareBindingRequestSchema = objectType({
			...discoveryBindingFields,
			origin: topologyDiscoveryOriginRequestSchema.optional()
		}).strict();
		topologyDiscoveryPrepareBindingRequestSchema.extend({ origin: topologyDiscoveryOriginRequestSchema });
		TOPOLOGY_FETCHED_VARIABLE_SCOPES = [
			"environment",
			"repository",
			"organization",
			"project",
			"group",
			"merged_configuration"
		];
		fetchedVariableScopeSchema = enumType(TOPOLOGY_FETCHED_VARIABLE_SCOPES);
		fetchedVariableFactFields = {
			pipelinePath: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			ciEnvironment: nonEmptyStringSchema.optional(),
			/** The reference as written, which must appear whole in a grounded line of the fact. */
			reference: nonEmptyStringSchema
		};
		fetchedVariableReadFields = {
			...fetchedVariableFactFields,
			variable: nonEmptyStringSchema,
			system: nonEmptyStringSchema
		};
		topologyDiscoveryFetchedVariableSchema = discriminatedUnionType("outcome", [
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("read"),
				scope: fetchedVariableScopeSchema.exclude(["merged_configuration"]),
				scopeName: nonEmptyStringSchema.optional(),
				masked: literalType(true).optional(),
				value: nonEmptyStringSchema,
				capturedAt: isoTimestampSchema
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("set_in_config"),
				value: nonEmptyStringSchema,
				capturedAt: isoTimestampSchema
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("not_set"),
				searched: arrayType(fetchedVariableScopeSchema).min(1)
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("unreadable"),
				reason: enumType([
					"no_approved_identity",
					"permission_refused",
					"call_failed"
				])
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("withheld")
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("not_identifier")
			}).strict(),
			objectType({
				...fetchedVariableReadFields,
				outcome: literalType("ambiguous")
			}).strict(),
			objectType({
				...fetchedVariableFactFields,
				outcome: literalType("not_readable"),
				reason: enumType(["reference_form", "reusable_workflow"])
			}).strict()
		]);
		objectType({
			path: nonEmptyStringSchema,
			binding: topologyDiscoveryPrepareBindingRequestSchema,
			candidates: topologyDiscoverySubmittedCandidatesSchema,
			fetchedVariables: arrayType(topologyDiscoveryFetchedVariableSchema).optional()
		}).strict();
		unionType([objectType({ path: nonEmptyStringSchema }).strict(), objectType({ repoKey: nonEmptyStringSchema }).strict()]);
		topologyDiscoveryContextFileSchema = objectType({
			path: nonEmptyStringSchema,
			snippet: nonEmptyStringSchema,
			category: nonEmptyStringSchema
		}).strip();
		topologyDiscoveryContextCategorySchema = objectType({
			category: nonEmptyStringSchema,
			count: numberType().int().nonnegative()
		}).strip();
		topologyDiscoveryContextSectionSchema = objectType({
			name: nonEmptyStringSchema,
			file: nonEmptyStringSchema
		}).strip();
		topologyDiscoveryContextSchema = objectType({
			sections: arrayType(topologyDiscoveryContextSectionSchema).min(1),
			files: arrayType(topologyDiscoveryContextFileSchema),
			filesLeftOut: arrayType(nonEmptyStringSchema),
			categoryComposition: arrayType(topologyDiscoveryContextCategorySchema)
		}).strip();
		topologyDiscoverPrepareReadyValueSchema = objectType({
			code: literalType("ready"),
			/**
			* What to do with this result, in words: read the sections, analyze under `path`, submit once
			* with the binding unchanged, and hand all of it on unchanged to a child agent. The text of the
			* result opens with the same words. Both harnesses OpsCanvas runs in show a model the
			* structured content in place of the text, so an instruction the text alone carried would not
			* reach it.
			*/
			instructions: nonEmptyStringSchema,
			/**
			* What the model reads: a clone of the repository's default branch, as its
			* remote has it, at the bound commit, kept by the daemon for one pass and
			* removed once a submission from it is published (a removal that fails is
			* logged, and the next prepare replaces it), so it is not a path to keep.
			* Never the checkout, which may be on another branch. The field kept its
			* name when what it points at changed, so a session that predates the clone
			* hands its model the right tree without knowing why.
			*/
			path: nonEmptyStringSchema,
			/**
			* The checkout the scan was resolved from, so a caller that wanted another
			* one can prepare again with that one's path. Absent from a daemon that
			* predates the clone, where `path` is the checkout.
			*/
			checkout: nonEmptyStringSchema.optional(),
			binding: topologyDiscoveryPrepareBindingSchema,
			context: topologyDiscoveryContextSchema,
			/**
			* Whether an approved identity covers the host the repository's CI
			* variables are read at, per provider. Absent from a daemon before
			* `discovery-asks-for-the-identities-it-needs`.
			*/
			identityReadiness: arrayType(topologyDiscoveryIdentityReadinessSchema).optional()
		}).strip();
		topologyDiscoverPrepareReadySchema = responseSchema(topologyDiscoverPrepareReadyValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverPrepareUnknownRepoKeyValueSchema = objectType({
			code: literalType("unknown_repo_key"),
			message: nonEmptyStringSchema,
			repoKey: nonEmptyStringSchema,
			searchedScope: literalType("pending_discovery_drafts_by_repo_key_v1")
		}).strip();
		topologyDiscoverPrepareUnknownRepoKeySchema = responseSchema(topologyDiscoverPrepareUnknownRepoKeyValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverPrepareLocallyUnresolvableValueSchema = objectType({
			code: literalType("locally_unresolvable"),
			message: nonEmptyStringSchema,
			binding: topologyDiscoveryPrepareBindingSchema,
			searchedScope: literalType("producing_checkout_resolution_and_repository_identity_v1")
		}).strip();
		topologyDiscoverPrepareLocallyUnresolvableSchema = responseSchema(topologyDiscoverPrepareLocallyUnresolvableValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverPrepareScanFailedValueSchema = objectType({
			code: literalType("scan_failed"),
			message: nonEmptyStringSchema,
			cause: nonEmptyStringSchema,
			retryable: literalType(true)
		}).strip();
		topologyDiscoverPrepareScanFailedSchema = responseSchema(topologyDiscoverPrepareScanFailedValueSchema).extend({ source: literalType("daemon") });
		unionType([
			topologyDiscoverPrepareReadySchema,
			topologyDiscoverPrepareUnknownRepoKeySchema,
			topologyDiscoverPrepareLocallyUnresolvableSchema,
			topologyDiscoverPrepareScanFailedSchema
		]);
		topologyDiscoveryFactReferenceSchema = unionType([objectType({ collection: literalType("repo") }).strip(), objectType({
			collection: enumType([
				"additionalReposNeeded",
				"infrastructureCode",
				"coreInfraSignals",
				"declaredResourceSignals",
				"connectsTo",
				"applications",
				"implementedApplications",
				"logicalServices",
				"applicationServiceMemberships",
				"environments",
				"serviceInstances",
				"runtimeAccessSignals",
				"pipelineIdentities",
				"pipelines",
				"triggers",
				"deployments",
				"deliveries",
				"builds"
			]),
			index: numberType().int().nonnegative()
		}).strip()]);
		topologyDiscoverSubmitDroppedFactSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			reason: enumType([
				"ungrounded",
				"unmappable",
				"secret_like"
			]),
			message: nonEmptyStringSchema
		}).strip();
		topologyDiscoverSubmitParkedFactSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			reference: topologyParkedReferenceSchema,
			/** One of `TOPOLOGY_PARKED_REASONS`, or a newer daemon's. Absent from an older daemon, and for a kind that gives none. */
			reason: nonEmptyStringSchema.optional()
		}).strip();
		topologyDiscoverSubmitPartiallyMappedFactSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			message: nonEmptyStringSchema
		}).strip();
		topologyDiscoverSubmitRefusedVariableSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			variable: nonEmptyStringSchema
		}).strip();
		topologyDiscoverSubmitFetchedVariableReportSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			reference: nonEmptyStringSchema,
			outcome: nonEmptyStringSchema,
			carried: booleanType(),
			readAt: isoTimestampSchema.optional(),
			message: nonEmptyStringSchema
		}).strip();
		topologyDiscoverSubmitPublishedValueSchema = objectType({
			code: literalType("submitted"),
			binding: topologyDiscoveryPrepareBindingSchema,
			candidatesStaged: numberType().int().nonnegative(),
			droppedFacts: arrayType(topologyDiscoverSubmitDroppedFactSchema),
			parkedFacts: arrayType(topologyDiscoverSubmitParkedFactSchema),
			refusedVariables: arrayType(topologyDiscoverSubmitRefusedVariableSchema).default([]),
			partiallyMappedFacts: arrayType(topologyDiscoverSubmitPartiallyMappedFactSchema).default([]),
			candidatesStagedByKind: recordType(stringType(), numberType().int().nonnegative()).default({}),
			fetchedVariables: arrayType(topologyDiscoverSubmitFetchedVariableReportSchema).default([])
		}).strip();
		topologyDiscoverSubmitPublishedSchema = responseSchema(topologyDiscoverSubmitPublishedValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverSubmitRepositoryChangedValueSchema = objectType({
			code: literalType("repository_changed"),
			binding: topologyDiscoveryPrepareBindingSchema,
			message: nonEmptyStringSchema,
			candidatesStaged: literalType(0),
			rejectedFact: literalType("submission")
		}).strip();
		topologyDiscoverSubmitRepositoryChangedSchema = responseSchema(topologyDiscoverSubmitRepositoryChangedValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverSubmitSchemaInvalidValueSchema = objectType({
			code: literalType("schema_invalid"),
			binding: topologyDiscoveryPrepareBindingSchema,
			message: nonEmptyStringSchema,
			candidatesStaged: literalType(0),
			rejectedFact: literalType("submission")
		}).strip();
		topologyDiscoverSubmitSchemaInvalidSchema = responseSchema(topologyDiscoverSubmitSchemaInvalidValueSchema).extend({ source: literalType("daemon") });
		topologyDiscoverSubmitEvidenceFailureSchema = objectType({
			fact: topologyDiscoveryFactReferenceSchema,
			sourceIndex: numberType().int().nonnegative(),
			code: enumType([
				"invalid_source_path",
				"source_not_committed",
				"source_not_blob",
				"source_blob_unavailable",
				"invalid_source_line",
				"source_line_unavailable",
				"source_snippet_mismatch"
			]),
			sourceFile: nonEmptyStringSchema,
			sourceLine: numberType().int().positive(),
			message: nonEmptyStringSchema
		}).strip();
		topologyDiscoverSubmitEvidenceInvalidValueSchema = objectType({
			code: literalType("evidence_invalid"),
			binding: topologyDiscoveryPrepareBindingSchema,
			message: nonEmptyStringSchema,
			candidatesStaged: literalType(0),
			failures: arrayType(topologyDiscoverSubmitEvidenceFailureSchema).min(1),
			retryable: literalType(true)
		}).strip();
		topologyDiscoverSubmitEvidenceInvalidSchema = responseSchema(topologyDiscoverSubmitEvidenceInvalidValueSchema).extend({ source: literalType("daemon") });
		unionType([
			topologyDiscoverSubmitPublishedSchema,
			topologyDiscoverSubmitRepositoryChangedSchema,
			topologyDiscoverSubmitSchemaInvalidSchema,
			topologyDiscoverSubmitEvidenceInvalidSchema
		]);
		topologyDiscoverLocationValueSchema = objectType({
			repoKey: nonEmptyStringSchema,
			location: objectType({
				host: nonEmptyStringSchema,
				path: nonEmptyStringSchema
			}).strip().nullable()
		}).strip();
		responseSchema(topologyDiscoverLocationValueSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/discovery-trigger.ts
var topologyDiscoveryTriggerEventSchema, TOPOLOGY_DISCOVERY_ELIGIBILITY_SCOPE, topologyDiscoveryEligibilityScopeSchema, topologyDiscoveryEligibilityValueBaseSchema, emptyPendingNudgeSetSchema, nonEmptyPendingNudgeSetSchema, topologyDiscoveryEligibilityValueSchema, TOPOLOGY_DISCOVER_LIST_SCOPE, topologyDiscoverListScopeSchema, topologyDiscoverListRepositorySchema, topologyDiscoverListValueSchema;
function init_discovery_trigger() {
	return (init_discovery_trigger = __esmMin((() => {
		init_types();
		init_discovery_identity_readiness();
		init_response();
		init_nodes();
		topologyDiscoveryTriggerEventSchema = enumType(["prompt_submit", "session_start"]);
		TOPOLOGY_DISCOVERY_ELIGIBILITY_SCOPE = "current_repository_and_session_unattempted_pending_scanned_drafts_v1";
		topologyDiscoveryEligibilityScopeSchema = literalType(TOPOLOGY_DISCOVERY_ELIGIBILITY_SCOPE);
		objectType({
			sessionId: nonEmptyStringSchema,
			cwd: nonEmptyStringSchema,
			triggerEvent: topologyDiscoveryTriggerEventSchema
		}).strict();
		unionType([objectType({
			totalCount: literalType(0),
			nextRepoKey: nullType(),
			nextRepoName: nullType()
		}).strip(), objectType({
			totalCount: numberType().int().positive().max(Number.MAX_SAFE_INTEGER),
			nextRepoKey: nonEmptyStringSchema,
			nextRepoName: nonEmptyStringSchema
		}).strip()]);
		topologyDiscoveryEligibilityValueBaseSchema = objectType({
			/** Which caller's throttle transition the daemon applied. */
			triggerEvent: topologyDiscoveryTriggerEventSchema,
			/** The exact set of repositories counted for this result. */
			scope: topologyDiscoveryEligibilityScopeSchema,
			/**
			* Always `false`, and retained only so an already-shipped session can parse
			* this response at all.
			*
			* It used to mean "the requesting working directory needs a deterministic
			* scan". Nothing computes that now: the check reads a count, and a session's
			* own repository is recorded by the MCP server at its start. Removing the
			* field would make every shipped session reject the response, so it stays and
			* says the only thing that is still true of it.
			*/
			currentRepositoryEligible: literalType(false),
			/**
			* At session start, what to tell the session about an installation that is
			* not registered and has committed topology a model cannot read yet. Its own
			* field rather than part of `nudgeText`, which every shipped hook requires to
			* be null when nothing is pending. Absent from an older daemon, and null
			* whenever there is nothing to say.
			*/
			registrationNotice: nonEmptyStringSchema.nullable().optional()
		});
		emptyPendingNudgeSetSchema = objectType({
			totalCount: literalType(0),
			nextRepoKey: nullType(),
			nextRepoName: nullType()
		}).strip();
		nonEmptyPendingNudgeSetSchema = objectType({
			totalCount: numberType().int().positive().max(Number.MAX_SAFE_INTEGER),
			nextRepoKey: nonEmptyStringSchema,
			nextRepoName: nonEmptyStringSchema
		}).strip();
		topologyDiscoveryEligibilityValueSchema = unionType([topologyDiscoveryEligibilityValueBaseSchema.extend({
			pendingNudgeSet: emptyPendingNudgeSetSchema,
			nudgeText: nullType()
		}).strip(), topologyDiscoveryEligibilityValueBaseSchema.extend({
			pendingNudgeSet: nonEmptyPendingNudgeSetSchema,
			nudgeText: nonEmptyStringSchema
		}).strip()]);
		responseSchema(topologyDiscoveryEligibilityValueSchema).extend({ source: literalType("daemon") });
		TOPOLOGY_DISCOVER_LIST_SCOPE = "durable_scanned_drafts_awaiting_submission_v1";
		topologyDiscoverListScopeSchema = literalType(TOPOLOGY_DISCOVER_LIST_SCOPE);
		topologyDiscoverListRepositorySchema = objectType({
			repoKey: nonEmptyStringSchema,
			repoName: nonEmptyStringSchema,
			/** As on a prepare result, from what is known before a scan. Absent from an older daemon. */
			identityReadiness: arrayType(topologyDiscoveryIdentityReadinessSchema).optional()
		}).strip();
		topologyDiscoverListValueSchema = objectType({
			repositories: arrayType(topologyDiscoverListRepositorySchema),
			scope: topologyDiscoverListScopeSchema
		}).strip();
		responseSchema(topologyDiscoverListValueSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/discovery-guidance.ts
function isBlank(entry) {
	return entry === BLANK;
}
function say(key, text) {
	return {
		key,
		text
	};
}
/** Joins paragraphs as the model reads them: one line each, a blank line where the passage has one. */
function renderGuidance(entries) {
	return entries.map((entry) => isBlank(entry) ? "" : entry.text).join("\n");
}
var BLANK, DISCOVERY_GUIDANCE_PASSAGES, startsAt, DISCOVERY_GUIDANCE_SECTIONS;
function init_discovery_guidance() {
	return (init_discovery_guidance = __esmMin((() => {
		init_staged_job_name();
		BLANK = { blank: true };
		DISCOVERY_GUIDANCE_PASSAGES = [
			{
				id: "preamble",
				paragraphs: [
					say("preamble.role", "You analyze one repository for OpsCanvas topology discovery."),
					BLANK,
					say("preamble.oneReading", "Build one independent, evidence-backed structured topology reading matching topology_discover_submit's candidates argument, and submit all of it: never leave a fact out to make the reading fit."),
					BLANK
				]
			},
			{
				id: "evidence-boundary",
				paragraphs: [
					say("evidence.heading", "1. Evidence boundary"),
					say("evidence.excerptsAndClone", "The bounded excerpts in this prepare result are starting evidence from the repository's observed commit. The prepare result's path is a clone of the repository's default branch at that bound commit, taken from its remote at prepare, for you to read but not change; it is not the practitioner's checkout, which may be on another branch. Inspect additional files under that path with harness tools. Every submitted citation is validated directly against the bound commit, so cite only repository content you inspect there and do not rely on another branch or on working-tree-only changes."),
					say("evidence.pathAndBindingUnchanged", "Use the prepare result's path and binding unchanged when calling topology_discover_submit."),
					say("evidence.everySupportedFact", "Report every supported fact, regardless of whether the repository contains application source, deployment automation, shared infrastructure, or a mixture of these concerns. Do not classify the repository or use a presumed classification to control extraction."),
					say("evidence.executableOverProse", "Prefer executable CI/CD, deploy, build, package, and runtime configuration over documentation, README prose, comments, examples, and migration notes. Do not use docs or comments alone to establish Applications, logical Services, Environments, Service Instances, coreInfra, or runtime access."),
					BLANK
				]
			},
			{
				id: "implementation-evidence",
				paragraphs: [
					say("implementationEvidence.heading", "Implementation evidence"),
					say("implementationEvidence.whatEstablishesIt", "Use executable source, package and workspace declarations, build definitions, and explicit monorepo structure to establish software implemented by this repository."),
					say("implementationEvidence.mayInclude", "Implementation evidence may include: executable source defining an Application; package or workspace manifests defining local components this repository owns; build definitions packaging source owned by this repository; and explicit structure connecting locally implemented packages to an Application. This establishes what this repository owns and implements. It does not by itself establish that an owned component is a logical Service: see Logical Services below for the additional evidence a Service requires. Use the identity declared by the strongest implementation evidence as the logical name."),
					BLANK
				]
			},
			{
				id: "deployment-evidence",
				paragraphs: [
					say("deploymentEvidence.heading", "Deployment evidence"),
					say("deploymentEvidence.whatEstablishesIt", "Use concrete infrastructure declarations, deployment and runtime configuration, and CI/CD automation to establish what this repository deploys and where."),
					say("deploymentEvidence.mayInclude", "Deployment evidence may include: Terraform, OpenTofu, CloudFormation, Pulumi, Helm, Kubernetes, or equivalent declarations; environment-specific values, overlays, or deployment configuration; workflows with concrete deployment targets and components; scripts that perform concrete deployments; and runtime configuration explicitly connecting a component to an Environment. Preserve deployment names, targets, identifiers, and values exactly as declared."),
					BLANK
				]
			},
			{
				id: "facts-to-extract",
				paragraphs: [
					say("facts.heading", "2. Facts to extract"),
					say("facts.threeHierarchies", "OpsCanvas maintains a logical hierarchy, a deployed hierarchy, and supporting operational context. Return an entry only when the inspected evidence establishes the corresponding fact."),
					BLANK
				]
			},
			{
				id: "logical-topology",
				paragraphs: [say("logical.heading", "Logical topology"), BLANK]
			},
			{
				id: "applications",
				paragraphs: [
					say("applications.heading", "Applications"),
					say("applications.whatOneIs", "An Application is a logical software product or system. Use applications when this repository establishes an Application identity that it implements or instantiates for Environments / Service Instances. This is an identity claim, not an implementation-ownership claim."),
					say("applications.namedByDeployment", "If deployment evidence assigns Environments or Service Instances to an Application, also return that Application in applications[] with the same identity. Do not leave the Application only as applicationName bindings."),
					say("applications.notFromProse", "Do not create an Application from package descriptions, API titles, telemetry labels, README prose, dependencies, local-dev config, or nested template/customer code."),
					say("applications.readReleaseAutomation", "Before settling an Application's name, read this repository's release automation and find every identity it publishes this artifact under. A root manifest states one of them and is not authoritative about which one a user installs. Where the identities differ, the Application's name is the one published to the registry a practitioner installs from, and every other published identity goes in aliases. One artifact under several identities is one Application, never several."),
					say("applications.keepTheScope", "Do not strip a scope to shorten a name. The bare name left behind is a different Application from whatever else in the estate is called that, and merging two Applications under one name is the same mistake as splitting one across two, arriving from the other side."),
					say("applications.aliasOnlyWhenDeclared", "Use an Application alias only when the repository explicitly declares that the two names are equivalent. A second published identity for one artifact, established as above, is such a declaration, and so is a repository that builds both identities from one declared name. A resemblance is not: do not derive an alias from spelling or case variation, a slug, a chart value, or a name token two packages happen to share."),
					BLANK
				]
			},
			{
				id: "implemented-applications",
				paragraphs: [
					say("implementedApplications.heading", "Implemented Applications"),
					say("implementedApplications.narrowerClaim", "implementedApplications records the narrower claim that this repository implements the whole Application. Each applicationName must exactly match an entry in applications."),
					say("implementedApplications.whenToUse", "Use implementedApplications only when executable source, package or workspace declarations, build definitions packaging source owned by this repository, or explicit application-level monorepo structure establishes that this repository implements the whole Application, such as a monolith or application-level monorepo."),
					say("implementedApplications.componentWhenUndistinguished", "Where this repository's own evidence does not distinguish an Application it implements from a component it implements, it reports the component and reports no Application. A workspace of independently deployable parts is the case this covers: whether those parts are one product or one component of another repository's product is settled by what deploys them, and that is not in this repository. Release automation publishing this artifact to a registry a user installs from does distinguish it, and is the evidence the naming rule above already asks for. Report the logical Service, and leave the Application to the repository that names it in deployment: an Application reported from here that another repository also names arrives under a different key, and the estate then holds two for one thing with nothing able to merge them."),
					say("implementedApplications.ownSources", "Give the implementation claim its own sources. Do not reuse identity-only or deployment-only citations as implementation evidence."),
					say("implementedApplications.neverFromDeployment", "Deployment, infrastructure, CI/CD, Helm, Kubernetes, Terraform, OpenTofu, or other deployment evidence alone never establishes implementedApplications. A repository can establish an Application identity and deploy its Environment or Service Instances while implementedApplications remains empty."),
					BLANK
				]
			},
			{
				id: "logical-services",
				paragraphs: [
					say("services.heading", "Logical Services"),
					say("services.whatOneIs", "A logical Service is a deployable runtime unit (a container, a function, a managed service, or equivalent) that implements part of an Application. Report a logicalServices entry only for a component this repository itself implements. Deployment alone never qualifies a component, however plainly this repository deploys it."),
					say("services.onlyWhatThisRepositoryBuilds", "Ask of every candidate: does this repository contain the source, manifest, or build that produces this component? If it does not, there is no logicalServices entry to make. Report the deployment under serviceInstances where the Service Instances section below lets you report it at all, name the component exactly as the deployment names it, and move on. A logicalServices entry records this repository as the implementer, so one submitted for a component implemented elsewhere creates a second Service for a thing that already has one."),
					say("services.bothHalves", "Both halves are required of an entry you do make: this repository implements the component, and this repository's own evidence deploys it into an Environment, whether it performs that deployment itself or delegates it to another repository's pipeline. A component this repository implements that no deployment evidence deploys is something it owns, and not a Service."),
					say("services.deploymentNotExecutability", "The test is deployment, not executability. Implementation evidence establishes a component this repository owns; it does not by itself establish that the component is a Service. A long-running process this repository ships as an installable package for others to run is not deployed into an Environment merely by being executable, and is not a logical Service on that ground alone. An explicit monorepo or workspace structure is the strongest available evidence for the wrong reading here, so apply the deployment test to it exactly as to anything else: a workspace of libraries, none of which any deployment evidence in this repository deploys, establishes no logical Service, however clearly the workspace composes them."),
					say("services.notFromNameTokens", "Do not promote a package name, chart name, deployment value, or a repeated name token into a logical Service by itself. The evidence must identify a distinct component this repository owns and its own evidence deploys, not merely repeat the Application or deployment name, and not merely repeat a manifest's declared name."),
					BLANK
				]
			},
			{
				id: "service-aliases",
				paragraphs: [
					say("aliases.heading", "Service aliases"),
					say("aliases.whenDeployedUnderAnotherName", "Where this repository's own deployment evidence names the Service it implements under a name different from the identity its implementation evidence declares, report that deployed name in the Service's aliases. This is the fact that lets a deploying repository's own name for a component resolve to the Service this repository implements, whichever repository is scanned first: OpsCanvas matches a Service Instance's asserted name by exact Service name first and by alias second, and a deploying repository that never sees the implementation has no other route to it."),
					say("aliases.needEvidence", "An alias requires evidence, from this repository, that the two names name the same component: a deploy job that sends this implementation's identity under a different string, a Helm value or CI variable that pins this package's deployed name, or equivalent. Do not derive an alias from spelling, case, an abbreviation, or a name token the two happen to share; a resemblance is not evidence that they are the same thing."),
					BLANK
				]
			},
			{
				id: "application-service-memberships",
				paragraphs: [
					say("memberships.heading", "Application-to-Service memberships"),
					say("memberships.whatOneIs", "An Application-to-Service membership states that an Application contains or owns a logical Service. Use applicationServiceMemberships when the evidence establishes that relationship."),
					BLANK
				]
			},
			{
				id: "deployed-topology",
				paragraphs: [say("deployed.heading", "Deployed topology"), BLANK]
			},
			{
				id: "environments",
				paragraphs: [
					say("environments.heading", "Environments"),
					say("environments.whatOneIs", "An Environment is a named running instance of an Application, such as a development, staging, production, regional, tenant, or other concrete deployment. Use environments when deployment evidence establishes that an Environment is deployed from this repository. Where this repository's own evidence also establishes which Application it instantiates, report that Application; where it does not, report the Environment without one, as the identity paragraph below says."),
					say("environments.configurationByWhatItIs", "A configuration file is deployment evidence by what it is, not by where it sits, and a name the deployment consumes is a declared name rather than a path token. Where this repository holds per-Environment configuration, one file per Environment (a values file, an overlay, a settings file), each file establishes the Environment it configures where this repository's own evidence establishes that the file configures a deployment: its own content declares concrete deployment configuration (a deployment target, a cluster or namespace, an image or version pin, an endpoint), or deployment evidence here selects among those files by name, whether by a literal name, a variable, or a matrix. The name that selects the file is then the Environment's own name, read under the composed-name rule below. Where neither holds, the file's name and the directory it sits in establish nothing, which is what the path-token rule refuses; that rule does not refuse an Environment whose only declaration is the configuration that configures it. Everything else in this section still applies to an Environment established this way, the Application it instantiates first of all."),
					say("environments.keyedByApplication", "An Environment's identity derives from the Application it instantiates together with its own name. Where this repository's own evidence establishes an Environment (a deploy job that deploys into it, the per-Environment configuration that configures it) but nothing in this repository establishes which Application it instantiates, still report it, with applicationName set to null: never guess an Application, and never take one from the repository's name. A practitioner names its Application when they confirm it. Report the Environment once, under the name the evidence gives it, and nothing about which Application it might be."),
					say("environments.fields", "For each Environment: set applicationName to the instantiated Application. Set deployedFrom to the repository another repository's pipeline deploys this Environment from, when the deployment is delegated there; leave it out when this repository deploys it."),
					say("environments.production", "Set production on an Environment only where this repository's files say whether it is treated as production: a values or settings file that configures it says so (a tier, stage, or environment-class setting), or a deploy job that deploys it marks it so (a protected or production deployment environment). Set production to {\"value\": true or false, \"sources\": [...]}, citing the line that says it. Never read it from the Environment's name: a name such as prod or production is a name, not a reading, and neither is one such as qa, blue, or eu-west. Where the files say nothing about it, leave production out: no reading is not a reading of false."),
					say("environments.nameTheEnvironmentItself", "Set name to the Environment itself, never the deployment target, stack, namespace, or cluster tag that contains it. Where a deployment target's own name composes the Application name with the Environment name (a stack tag, a values-file name, a namespace directory, such as shop-dev for the Application shop), report the Environment's own name with that composed prefix or suffix removed (dev), not the composed target string itself. An Environment's key is derived from the Application name plus the Environment name: keeping the Application name inside the Environment name as well double-counts it and produces a key nothing else deploying into the same Environment will ever derive."),
					say("environments.deployedFromAsNamed", "deployedFrom reports how the evidence names that repository, and it is the one thing about the reference nothing downstream can recover. Where the evidence names a project or path with no host, write {\"kind\": \"repo\", \"match\": \"project\", \"project\": \"<the project exactly as written>\"}. Where the evidence itself carries the host, in a clone URL, a provider host field, or a full repository key, write {\"kind\": \"repo\", \"match\": \"key\", \"repoKey\": \"<canonical host>/<project>\"} using only the host that evidence gives; repoKey must already be a canonical Repo key, not a URL, SCP spelling, local path, or name with dot-path segments. Where untyped text genuinely does not establish whether its first segment is a host or part of the project, write {\"kind\": \"repo\", \"match\": \"ambiguous\", \"reference\": \"<the text exactly as written>\"}; never omit deployedFrom, because omission means the scanned Repo. Never add a host, never strip one, and never decide from the shape of a name whether its first segment is a host: a dotted first segment is a host on one provider and a group on another."),
					BLANK
				]
			},
			{
				id: "service-instances",
				paragraphs: [
					say("instances.heading", "Service Instances"),
					say("instances.whatOneIs", "A Service Instance is a deployed occurrence of a logical Service inside an Environment, or inside the Core Infrastructure whose declaration installs it (see the paragraph on platform software below). Its deployed name may differ from the logical Service's implementation name. Use serviceInstances when deployment evidence establishes that a named component is deployed from this repository into a concrete Environment."),
					say("instances.notFromNameTokens", "Do not create a Service Instance from a chart name, package name, Application name, or shared name token alone. The deployment evidence must establish a component occurrence in that Environment."),
					say("instances.fields", "For each Service Instance: set deployedName to the exact name used by the deployment; set logicalServiceName to the logical Service this deployment refers to (this repository's own declared implementation identity when this repository implements the deployed component, and the deployment's own name for it otherwise); set applicationName when the containing Application is established; and set environmentName to the concrete containing Environment. Naming a logical Service here is a reference, not a claim to implement it: only logicalServices asserts implementation, and naming one here never requires a matching logicalServices entry. Use null for logicalServiceName only where the deployment names no component at all. A Service Instance's Environment resolution is Application-scoped: where nothing in this repository establishes the containing Application, do not report the Instance at all, since an Instance's identity needs its Environment's, which needs an Application; report its Environment as above, with applicationName set to null. An Instance in a Core Infrastructure, below, has no Environment and needs no Application. Set deployedFrom to the repository another repository's pipeline deploys this Instance from, in the same shape the Environment rules above describe, when the deployment is delegated there; leave it out when this repository deploys it."),
					say("instances.templatedName", "Where an Instance's deployed name is built from a template and an input it needs is set outside this repository, such as a variable a triggering project's job sends, a CI or project variable, or a secret, do not guess the name, strip the input, or report a base name: set deployedName to the name with every input this repository sets filled in and each unresolved one left exactly as the template writes it (\"ledger-${var.service}-dev\"), and set template to {\"text\": the template exactly as the deploy step writes it, \"unresolvedInputs\": [{\"expression\": the unresolved input as the template writes it (\"${var.service}\"), \"variable\": the CI variable the deploying pipeline receives it as, which is the name a triggering job sends it under (\"SERVICE\")}]}, citing the lines that build the name and the line that reads each unresolved input. Set logicalServiceName to the logical Service the deployed artifact is a build of, never to the templated deployed name. Where this repository builds the artifact it deploys, that is this repository's own declared implementation identity, as above. Where the artifact is built elsewhere, name it as the artifact names it (\"replay\" for \"${var.service}/replay.zip\"), even when nothing you can read builds it: a Service nothing in the estate implements is still a Service. Write an unresolved input there only where the artifact is that input's own build, as when a shared deploy job deploys \"${var.service}/<version>.zip\" for whichever service triggered it (\"${var.service}\"): completing the Instance fills it in with each trigger's value. An input that only tells deployments of one artifact apart, such as an environment, a region, or the service a shared tool is deployed for, stays out of the name. The Instance is held until a trigger into this repository's pipeline supplies the values. Where this repository sets every input, report the rendered name and no template."),
					say("instances.runsOn", "Set runsOn for each Instance from the step that deploys it: the command or action that puts this Instance's release onto an Execution Surface (a Helm release or kubectl apply, an aws ecs update-service or the cluster input of an ECS deploy action, an aws lambda update-function-code, a gcloud run deploy, an Amplify or Static Web Apps deploy, a CloudFront invalidation, or an apply of the root that declares it), and the lines that say which surface that step targets. A deploy step usually reaches its target through variables, a kube context, or an update-kubeconfig; those establish the target when this Instance's own deploy step uses them, so follow each variable this repository sets to its value, citing the line that uses it and the line that sets it. Where this repository declares that surface (see Core infrastructure below), set runsOn to {\"declaration\": {\"root\": ..., \"address\": ..., \"appliedWith\": ...}}, exactly as that coreInfraSignals entry's declaration reports them, with the appliedWith this Instance's deploy job selects; this places an Instance on a surface whose declared name is a template, which Core infrastructure below asks for one declaration per Environment, with the segments of any value this repository does not set. Otherwise set runsOn to {\"name\": ...}, the surface's name as the step's resolved values give it, never a template or an unresolved variable. Set runsOn to null where no step deploying this Instance targets a surface, or where its target is set only outside this repository. A context switch with no deploy step of this Instance behind it does not place it, and neither does a place in a shared job's list of services: where a shared deploy job branches by service, cite the branch this Instance takes, since that branch can deploy somewhere the others do not. Syncing built files to a bucket is a delivery (see Deliveries), never a runsOn; the distribution serving that bucket is, when the same job invalidates it. A resource group or an account is not an Execution Surface, and neither is a name read from documentation or from a shared file nothing in this Instance's deploy selects. Where an Environment's Instances run on different targets, each Instance reports its own: never give an Instance the Execution Surface another Instance in the same Environment deploys to."),
					say("instances.runsAs", "Set runsAs for each Instance to the identity its workload acts as once running, read from the declarations that already place it, in the form topology_discover_submit's runsAs.kind gives for each kind; add the lines naming it to the Instance's sources and list them in runsAs.cites. Follow variables and report references as for a job's identity (see Runtime access). Set it to null where those declarations name no cloud identity, a Kubernetes ServiceAccount with no cloud identity annotation included: never a node's or a default service account's identity, or the identity of the job that deploys the Instance."),
					say("instances.softwareASharedRootInstalls", "Software a shared root installs onto the infrastructure that root declares is a Service Instance in that root's Core Infrastructure, never in an Environment: a helm_release, a kubernetes_manifest, or the equivalent declared in a root whose Execution Surface you report as a shared coreInfraSignals declaration, installing onto what that root declares, such as an ingress controller or a certificate manager installed onto the cluster declared beside it. A provider-managed add-on of that cluster (an EKS add-on in cluster_addons or aws_eks_addon, a GKE or AKS built-in add-on) is part of the cluster the provider operates, not software installed onto it, and is no Service Instance; the same component installed by its own helm_release is. Report it as a serviceInstances entry with coreInfrastructure: {\"root\": ..., \"appliedWith\": ...}, the root and configuration exactly as that declaration reports them, in place of applicationName and environmentName, which it leaves out entirely; one entry per configuration the root is applied with. Set deployedName to the release's own name as the declaration gives it, logicalServiceName to the software it installs as the declaration names it (the chart, say), and runsOn to the surface it installs onto, and cite the declaring block. Its deploy is the job that applies the root, already a deployments entry naming that Core Infrastructure; report no deployments entry for the Instance itself. The test is where the declaration lives. A helm_release in infra-live's shared root terraform/clusters, applied with prod.tfvars, installing an ingress controller onto the cluster ops-prod declared beside it, is in that Core Infrastructure. What an application_scoped root declares, such as storefront's own infra directory declaring the distribution its site is served from, is never in a Core Infrastructure: the job that applies that root deploys an Instance in an Environment, reported as above. Never invent a platform Application or Environment to hold software a shared root installs, and never name both an Environment and a root for one Instance."),
					BLANK
				]
			},
			{
				id: "cicd-topology",
				paragraphs: [
					say("cicd.heading", "CI/CD topology"),
					say("cicd.connectionsNotRules", "OpsCanvas models CI/CD as connections a model can walk, never as interpreted rules. Report every job that triggers, deploys, builds, or delivers exactly as its own file states it, and cite the file rather than deciding what it means: whether a job is manual, which branch fires it, or which variable selects a shape are readings of the cited rule, left for whoever asks the question later to read themselves."),
					BLANK
				]
			},
			{
				id: "pipelines",
				paragraphs: [
					say("pipelines.heading", "Pipelines"),
					say("pipelines.whatOneIs", "A Pipeline is one CI/CD definition file: a GitHub Actions workflow file, a GitLab `.gitlab-ci.yml`, or equivalent. Use pipelines for every CI/CD definition file this repository contains, whether or not any of its jobs trigger, deploy, build, or deliver anything: a repository whose CI does none of these is still known to have that CI. Set path to the definition file's repository-relative path exactly, name to a declared pipeline name when the file states one and null otherwise, and listensFor to the entries this Pipeline can be triggered by, or [] when none apply."),
					say("pipelines.githubListenEntries", "A GitHub Actions Pipeline has no unconditional listen entry: report `{\"kind\": \"named\", ...}`, `{\"kind\": \"dispatch\", ...}`, or `{\"kind\": \"workflow_call\", ...}` only when this repository's own evidence establishes one - a `workflow_run` elsewhere in the same repository naming this Pipeline (see Triggers below), a `repository_dispatch` type this file itself reads, or an `on: workflow_call:` this file itself declares."),
					say("pipelines.onlyTopologyJobs", "Only a job that triggers another Pipeline, deploys, builds, or delivers produces an edge below; a lint, test, or format job is not topology and produces no entry anywhere."),
					say("jobs.howToName", "Wherever an entry below names a job (job in triggers, deployments, builds, deliveries and pipelineIdentities), " + stagedJobNamingGuidance()),
					BLANK
				]
			},
			{
				id: "triggers",
				paragraphs: [
					say("triggers.heading", "Triggers"),
					say("triggers.whatOneIs", "A triggers entry connects one job in this repository's Pipeline to the Pipeline it starts, in another repository or this one. Use triggers for: a GitLab `trigger: project:` job; a GitHub job whose own `uses:` calls a reusable workflow in another repository, or in this one - not an ordinary step's `uses:` inside `steps:`, which invokes an action and is never a trigger by itself; a GitHub workflow declaring `workflow_run` against another workflow's completion; and a step that itself fires a `repository_dispatch` event, such as a call to the GitHub API's `dispatches` endpoint or an action wrapping it - never a file's own `on: repository_dispatch:` declaration, which makes that file the listener addressed by such an event, not the one sending it (see listensFor above)."),
					say("triggers.reusableWorkflow", "A reusable workflow called with a job's own `uses:` is a triggers edge exactly like a GitLab cross-project trigger: entry is `{\"kind\": \"workflow_call\", \"path\": \"<the uses: path>\"}`, the `with:` inputs are the sent variables, and the `@ref` suffix, when present, is targetRef."),
					say("triggers.evidenceSide", "Set pipelinePath to this repository's own Pipeline the job belongs to. Set evidenceSide to \"source\" when this file declares the trigger (GitLab's `trigger:`, a job's own `uses:`, a step firing `repository_dispatch`) and to \"target\" when this file declares it by naming the other Pipeline's completion (GitHub's `workflow_run`); in that case job is this file's own job that reads the completion, and variables/excludedVariables are empty because the receiving file never states what the triggering side sent. Set farEnd to the other Pipeline's project and the entry it must list under listensFor. farEnd.project is an object, never a string, and takes the same three forms deployedFrom takes, written out here because the name project is a plain string elsewhere in this submission and guessing from that spelling refuses the whole reading: {\"kind\": \"repo\", \"match\": \"project\", \"project\": \"<the project exactly as written>\"} where the evidence names a project or path with no host; {\"kind\": \"repo\", \"match\": \"key\", \"repoKey\": \"<canonical host>/<project>\"} where the evidence itself carries the host; {\"kind\": \"repo\", \"match\": \"ambiguous\", \"reference\": \"<the text exactly as written>\"} where untyped text does not establish which. farEnd is required: unlike deployedFrom, omitting it does not mean this repository, it rejects the whole submission. Never omit it."),
					say("triggers.listensFor", "listensFor always belongs to whichever Pipeline is the one being addressed by a reference, never the one declaring the reference. A GitHub `workflow_run` names the Pipeline whose completion it awaits - that named Pipeline is what farEnd points at, and its own `name` is the `{\"kind\": \"named\", \"name\": ...}` entry that belongs under THAT Pipeline's own listensFor in pipelines[], not under the listensFor of the file that declares the `workflow_run:` block. A Pipeline scanned in the same repository as a `workflow_run` naming it needs that entry added to its own listensFor even though its own file says nothing about being watched; a Pipeline that only declares `workflow_run` against another one, with nothing else in the repository addressing it the same way, reports its own listensFor as []."),
					say("triggers.variables", "Carry every variable the triggering side sends in variables as declared name/value pairs, exactly as written, and cite the lines that send them (a GitLab trigger job's variables block, a reusable workflow call's with: inputs, a dispatch call's payload) among the trigger's sources. A value that references another variable ($VAR, ${VAR}, ${{ ... }}) is not a secret: it names where the value comes from and never carries it, so carry it exactly as written. Exclude a variable whose value is itself a literal credential, a token, or an obvious secret shape, and list its name only, never its value, in excludedVariables. Do not guess whether a value is a secret from its name alone; exclude it when the file itself marks the literal as a secret, or the value is plainly a token or credential."),
					BLANK
				]
			},
			{
				id: "deployments",
				paragraphs: [
					say("deployments.heading", "Deployments"),
					say("deployments.whatOneIs", "A deployments entry connects a deploy job in this repository's Pipeline to the Environment or Service Instance it deploys. Set pipelinePath to this repository's own Pipeline, job to the deploying job's name, and target to the Environment or Service Instance it deploys, named exactly as environments/serviceInstances above name theirs. Set writesState to the path and field the job writes the running version into, when the job's own script or declaration names one, and null otherwise; this is never the version value itself, only where a later reader would find it."),
					say("deployments.eachNamedInstance", "A job that deploys Service Instances it names, one by one (a loop over services, a matrix, or a step for each), is one deployments entry per Instance it names, each targeting that Service Instance; never one entry targeting their Environment. Target the Environment only where the job deploys it without naming its Instances, such as applying a root that declares the Environment's resources."),
					say("deployments.applyingASharedRoot", "A job that applies a shared infrastructure root this repository declares an Execution Surface in (a terraform apply in that root with one var file or one set of job variables, a CloudFormation or Pulumi stack, a Kubernetes overlay) is a deployments entry with target {\"kind\": \"core_infrastructure\", \"root\": ..., \"appliedWith\": ...}, naming the root and the configuration exactly as that declaration in coreInfraSignals names them. A job that applies an Application's own root (a declaration whose scope is application_scoped), alone or before it publishes the Application, is a deployments entry for the Service Instance it deploys, never a core_infrastructure one."),
					say("deployments.rootsADeployApplies", "Where a deploy job targeting an Environment or a Service Instance applies a root this repository declares resources in (a terraform apply in that root with one var file or one set of job variables, a CloudFormation or Pulumi stack, a Kubernetes overlay), set applies on its target to a list with one {\"root\": ..., \"appliedWith\": ...} per root the job applies, naming the root and the configuration exactly as that root's declarations in coreInfraSignals or declaredResourceSignals name them, and cite the line that applies it. This is how a resource declared once per configuration is offered with the Environment that applies it: fleet-deploy's deploy-service-dev deploying shop/dev with terraform apply -var-file=infra/env/dev.tfvars in root infra sets applies to [{\"root\": \"infra\", \"appliedWith\": \"infra/env/dev.tfvars\"}]. Leave applies out where the job applies no root."),
					say("deployments.triggerOnlyIsNoDeploy", "A job that only triggers another project's Pipeline to perform a deployment is a triggers entry and nothing else: never a deployments entry, and never the evidence for an environments or serviceInstances entry. The Pipeline that actually deploys is the one downstream, on the far end of the trigger, and its repository reports the Environments and Service Instances it deploys, under the names its own files use, once that repository is scanned; names guessed here from the trigger job would be a second identity for each of them. Report an Environment or Service Instance from this repository only where this repository's own files outside the trigger job establish it, such as the deployment configuration a delegated deploy reads, and set deployedFrom on it then as above. A trigger job here still shows that a component this repository implements is deployed, for the logicalServices entry it implements."),
					BLANK
				]
			},
			{
				id: "builds",
				paragraphs: [
					say("builds.heading", "Builds"),
					say("builds.ofALogicalService", "A builds entry connects a build job in this repository's Pipeline to the logical Service its artifact is of. Set pipelinePath and job as above, serviceName to the Service the artifact implements exactly as logicalServices above names it, and tagScheme to how the job tags the artifact it produces, such as the commit SHA variable or a version convention it declares."),
					BLANK
				]
			},
			{
				id: "deliveries",
				paragraphs: [
					say("deliveries.heading", "Deliveries"),
					say("deliveries.wholeAddress", "A deliveries entry connects a delivery job in this repository's Pipeline to the Connected System it publishes an artifact to: a package registry, a container registry, or a storage destination. Set pipelinePath and job as above, kind to the one kind in topology_discover_submit's list that the job publishes to, and name to the destination's address exactly as the job writes it: the whole image reference with its tag (ghcr.io/acme/orders-api:1.2), the registry or feed URL, or the bucket address with its path (s3://shop-storefront-prod/site/). Never cut the address down to a host or a bucket name, since OpsCanvas derives the destination from the whole address by the kind's own rule. Where the address uses a variable this repository sets, write the value it sets in its place and cite the line that sets it; leave a variable set outside this repository as written, never guessed or left out. A Helm chart pushed to an oci:// address is a container-registry delivery whose address is the push target with the chart's name after it, as Chart.yaml or the package file names the chart: helm push orders-1.2.0.tgz oci://registry.example.com/charts publishes to oci://registry.example.com/charts/orders. A job that syncs a built site or bundle to a bucket, such as aws s3 sync dist/ s3://<bucket>, is a deliveries entry to that bucket."),
					BLANK
				]
			},
			{
				id: "operational-context",
				paragraphs: [say("operational.heading", "Operational context")]
			},
			{
				id: "infrastructure-as-code",
				paragraphs: [
					say("infrastructureCode.heading", "Infrastructure as code"),
					say("infrastructureCode.whatMakesARepositoryOne", "Report under infrastructureCode what makes this repository one that holds infrastructure as code: the declarations that provision or configure infrastructure, cited. Terraform, OpenTofu, CloudFormation, Pulumi, CDK, Helm charts, Kubernetes manifests, Ansible, and equivalents count. Report one entry per distinct body of such declarations, with the sources that establish it."),
					say("infrastructureCode.aJudgmentAboutTheRepository", "This is a judgment about the repository itself, and reporting it is the only way this repository is read as one that holds infrastructure code. No other collection establishes that, so an empty infrastructureCode is the answer that this repository holds none, and it is the right answer for a repository that only builds and publishes software. Report it empty rather than reaching for something that resembles infrastructure. The Environments and Service Instances a repository declares say where it deploys, not that it holds infrastructure code, so they are reported where they belong and never stand in for an infrastructureCode entry."),
					say("infrastructureCode.deployingIsNotHolding", "Deploying into infrastructure is not holding infrastructure code. A repository whose pipeline calls another repository's deployment, or names a cluster or account it deploys into, reports those facts where they belong and reports no infrastructureCode of its own for them. A repository that holds Terraform naming no boundary worth reporting still reports infrastructureCode, because the declarations are there.")
				]
			},
			{
				id: "core-infrastructure",
				paragraphs: [
					say("coreInfra.heading", "Core infrastructure"),
					say("coreInfra.whatToReport", "Use coreInfraSignals for an Execution Surface this repository declares. Report the cloud account a declaration's root applies in as that declaration's account: {\"provider\": ..., \"accountId\": ...}, where provider is aws, gcp, azure, or the provider's own lowercase name for another cloud, and accountId is the provider's own id for it (an AWS account id, a GCP project id, an Azure subscription id). An account is recorded only as where a declared resource sits, so never report one as a signal of its own. An account qualifies only where a line you cite establishes that a root here applies in it: the provider configuration the root applies with (an AWS provider's allowed_account_ids or assume_role role_arn, a Google provider's project, an azurerm provider's subscription_id), or the variable or var file value that feeds one of them. An id that only appears in a line, such as an ARN or resource id for something in another account or project, a policy principal or IAM member, an image repository, an import or migration script, or documentation, is not an account this repository applies in; leave it out."),
					say("coreInfra.executionSurface", "An Execution Surface is a declared resource a workload runs on or is served from. For each platform report only the one type an Instance is placed on, its host where the platform has one and the workload's own resource where nothing separately declared hosts it: a Kubernetes cluster (aws_eks_cluster, google_container_cluster, Autopilot included, azurerm_kubernetes_cluster, or a Cluster API or controller-managed cluster object); an ECS cluster (aws_ecs_cluster), never the ECS service or task definition in it; a Lambda function (aws_lambda_function, or a SAM AWS::Serverless::Function); an App Runner service; an Elastic Beanstalk environment, never its application; a CloudFront distribution, never its origin bucket; an Amplify app, never its branches; a Cloud Run service or Cloud Run function; an Azure App Service plan (azurerm_service_plan), never the web or function app on it; an Azure Container Apps environment, never the container app; and an Azure Static Web App. Each is declared the same way in Terraform, CloudFormation, CDK, or Pulumi. A platform's own environment, such as an Elastic Beanstalk or Container Apps environment, is an Execution Surface and never an Environment by that name."),
					say("coreInfra.declarationFields", "An Execution Surface this repository declares is reported with its declaration, read from the declaring block itself: sourceKind (terraform, cloudformation, cdk, pulumi, or kubernetes, and compose for a Compose service, which has a paragraph of its own below); root, the directory or template the block lives in; address, the resource address (aws_eks_cluster.production, google_container_cluster.primary, azurerm_kubernetes_cluster.main) or, for one declared through a module whose source is a registry or another repository, the module call's address (module.eks, module.gke, module.aks), and for one declared in a module this repository holds, its address within the call (see below); appliedWith, the var file (its path from the repository root, such as infra/clusters/prod.tfvars), workspace, stack, or overlay the root is applied with, or null when it is applied once; resourceType, the declared type (aws_eks_cluster, aws_ecs_cluster, aws_lambda_function, aws_cloudfront_distribution, AWS::Serverless::Function; for a Kubernetes object, its API group and kind, such as cluster.x-k8s.io/Cluster or container.cnrm.cloud.google.com/ContainerCluster), and for one declared through a module, the type of the resource that module declares, never the module's source: a call whose source is terraform-aws-modules/eks/aws declares an aws_eks_cluster; and account, the cloud account the root's provider applies in, reported as {provider, accountId} as above, only where a line you cite establishes it (the provider configuration the root applies with, or the variable or var file value that feeds it), and otherwise omitted; and aliases, the further names the declaration itself states the resource answers to, such as a CloudFront distribution's aliases (the domains it serves), citing the line that lists them, and otherwise omitted. An ARN or id that only mentions an account, such as an administrator role, a policy principal or IAM member, or an image repository, does not establish where the root applies; leave account out rather than report it. Set name to its declared name (a cluster's or function's name); a CloudFront distribution declares none, so set its name to the first of its aliases, or to its address where it lists none. Cite the block's own header line, and the line that gives its type where that is a line of its own (a CloudFormation or Pulumi YAML resource's type, a Kubernetes object's apiVersion and kind), and where the name is computed (\"${var.team}-${var.stage}\"), cite every line it is computed from: the locals and the var file values. One root applied with two configurations declares one Execution Surface per configuration; report each with its own appliedWith. Wherever this repository deploys a root to more than one Environment, report one declaration per Environment's configuration, whether the job applying it runs on a rule or is started by hand. A configuration is a var file, workspace, stack, or overlay; or, where a deploy job applies the root with values of its own (TF_VAR_ variables, -var flags, or job variables its commands pass in), those values as NAME=value pairs separated by spaces, such as \"ENVIRONMENT=dev REGION=us-east-1\"; or, where a deploy step in this repository lays a per-Environment directory over the root before applying it (a script that copies infra/prod/ over infra/, say), that directory's path from the repository root, such as infra/prod, citing the line that lays it over. Report each configuration's name and aliases as its values resolve them, citing the lines that set those values."),
					say("coreInfra.templateSegments", "Where the name or an alias is a template and this repository does not set every value it is built from for that configuration, report it with its segments rather than a guess: segments goes inside the declaration, beside aliases, and is an object keyed by the name or alias exactly as you report it, each holding, in order, the literal text ({\"literal\": \"shop.\"}) and the expressions exactly as the template writes them ({\"expression\": \"${var.domain}\", \"status\": ..., \"value\": ..., \"cites\": [{\"sourceFile\": ..., \"sourceLine\": ...}]}), so that together they are the template a cited line carries. An expression's status is set, with its value, where a line you cite sets it for this configuration; missing, with value null, where this repository sets no value for it (a CI/CD project variable, a secret, or anything passed in from outside), citing the line that reads it; and inferred, with its value, only where the tool that applies the root is not in this repository and a file in a directory named for a value the deploy job sets sits beside a file of the same name in the root (infra/production/dns.tf beside infra/dns.tf, where the job sets PLATFORM to production), citing that file's line and the job line that sets the value. A directory no value a deploy job sets names gives no value. Never give a value no line you cite carries: a missing value is the answer where this repository does not set one. Each cites entry is one of this entry's own sources. A name or alias whose every part is literal carries no segments."),
					say("coreInfra.onlyDeployedOnto", "An Execution Surface this repository only deploys onto, and does not declare, is not a coreInfraSignals entry: name it as the runsOn of each Service Instance whose own deploy step targets it."),
					say("coreInfra.declaredResources", "Report any resource this repository declares in declaredResourceSignals when it is not an Execution Surface and not Terraform state tooling (backend state buckets, lock tables, remote-state data sources). Give each the same declaration fields as an Execution Surface in coreInfraSignals: sourceKind, root, address, appliedWith, resourceType, optional account, aliases, segments, withinNetwork when a subnet names its network, and internetFacing when a load balancer's declaration states whether it is internet-facing. Exclude Terraform backend state buckets, lock tables, and remote-state references, and settings that only configure or attach to another declared resource (a bucket's policy, versioning, encryption or lifecycle, an object upload, a secret version, a policy attachment, a cluster's member instance, a generated random value, a wait): report the resource they belong to. A service account, role, managed identity or service principal a declaration creates (google_service_account, aws_iam_role or AWS::IAM::Role, azurerm_user_assigned_identity, azuread_service_principal) is a declared resource like any other: report each one, each instance of a for_each or count block as its own entry, named as the declaration names it. Reporting the declaration does not replace reporting the identity where something acts as it, as Service Instances and Runtime access ask: report both. Where a file writes that principal's own identifier out in full, a role's ARN with its account id (arn:aws:iam::111122223333:role/deployer), a service account's email with its project (orders@shop-prod.iam.gserviceaccount.com), a managed identity's resource id or a service principal's client id, set principal inside the declaration to {\"kind\": ..., \"value\": ...}, with kind as topology_discover_submit's runsAs.kind names it and value exactly as written, and cite the line that holds it. Never build the identifier yourself and never report one in which any part is a variable, a reference to another resource or a value set outside this repository: leave principal out, which is the usual case and loses nothing. Leave out an account a declaration creates (a GCP project, an AWS member account, an Azure subscription): it is not a resource, and an account is reported only where the account rule above lets you."),
					say("coreInfra.localModules", "Where a module's source is a directory in this repository (source = \"./modules/project\" or \"../modules/project\"), the resources it declares are this repository's own declarations: report each one the sections ask for, in the root that makes the call and with that root's appliedWith, by its address within the call, module.<call>.<type>.<name> (module.storefront_dev.google_logging_project_sink.central). Cite the call's header line in the root (module \"storefront_dev\" {) and the resource's header line in the module's source (resource \"google_logging_project_sink\" \"central\" {); OpsCanvas records such a declaration only with both. A module called inside another module of this repository adds its call to the address (module.app.module.db.google_sql_database_instance.main), citing each call's header. A module called twice declares each of its resources twice, once within each call: report both. Where the module's source is a registry or another repository, its resources are not in this repository; report the call's address as above."),
					say("coreInfra.everyInstance", "A block with for_each or count declares one resource per instance, and each instance is an entry of its own, in coreInfraSignals or declaredResourceSignals alike: its address is the block's address with the instance's key, google_secret_manager_secret.workload[\"orders-db\"] for a for_each key, google_storage_bucket.orders_exports[0] for a count index, module.storefront_dev.google_logging_project_sink.central[0] inside a module call. Give each instance its own name as that instance's values resolve it, and cite the block's header line and the lines that give the instance its key and values: the map entry or list element in a local, a variable default, or a var file. A count of 0 in a configuration declares nothing in it, and a count of 1 declares one instance, [0]. Never report a for_each or count block once for all its instances, or report only some of them."),
					say("coreInfra.connectsTo", "Report connects_to in connectsTo[] from the cited lines that together establish it, each one cited, in the order the value travels: an application setting, connection string field, environment variable, or output reference that points at a declared resource for that Service Instance, whether this repository declares that resource or another one does. No one line has to name both ends. Join hops only by an identifier that is exactly the same in both lines, never by similar names, and only inside this repository: every line you cite is one of its own, even where the resource is declared elsewhere. Carry reference with the setting or host name only, never a secret value, and make it a name that appears in one of the cited lines. Do not infer connects_to from similar names alone."),
					say("coreInfra.connectsToDeclaredElsewhere", "Where this repository does not declare the resource, such as a service repository whose setting names a database or topic a platform repository declares, report the connection all the same, with target {\"name\": ...} and never a declaration, and do not guess which repository declares it: OpsCanvas finds the resource by its name, or keeps the connection waiting until a repository declaring it is added. Give the name the resource is declared with, as a cited line carries it, and not the provider's full resource path or connection name around it: for ORDER_PLACED_TOPIC: projects/nw-fulfilment-dev/topics/order-placed the target is order-placed, and for a Cloud SQL connection name nw-fulfilment-dev:us-central1:orders-db it is orders-db. Where the name is a template, give it as this Environment's values resolve it, citing the line that carries the resolved name. Leave the connection out where no line you cite carries the name, as when the setting reads a variable or secret set outside this repository, or where the name appears only inside a hostname, which does not say what the resource is called."),
					say("coreInfra.connectsToAlongAChain", "A chain, such as a database host: an output in the infrastructure code exposes the resource (output \"service_db_host\" { value = aws_rds_cluster.service.endpoint }), the deploy script maps it into a variable and passes it to the chart (SERVICE_DB_HOST=service_db_host, then --set app.dbHost=\"$SERVICE_DB_HOST\"), and the template sets the setting the workload reads (DATABASE_HOST: \"{{ .Values.app.dbHost }}\"). Cite all of those lines, report the setting DATABASE_HOST as reference, and target the declared cluster. The same holds for a secret: a declared secret's name reaching an ExternalSecret remoteRef.key and from there a DATABASE_PASSWORD, or a Kubernetes secretKeyRef, configMapKeyRef or envFrom, an Azure @Microsoft.KeyVault(SecretUri=...) app setting, a Cloud Run secret_key_ref, a Lambda or ECS environment or secrets entry, or a terraform_remote_state output, each followed to the resource it names."),
					say("coreInfra.connectsToWhereConditional", "Where a chain is conditional, as when the script passes the database host only if the variable is set and the cluster is declared only under production, report the connection for the Environment the declaration applies to and not for the others. An IAM policy that grants access to a resource is not a connection: report none for it."),
					say("coreInfra.addressGivers", "A Kubernetes Service, Ingress, route (an HTTPRoute, a Route) or Gateway gives a workload its address, and each one a manifest in this repository declares is a declaredResourceSignals entry: sourceKind kubernetes; root, the directory the manifest is in; resourceType, v1/Service for a Service and the API group and kind for the others (networking.k8s.io/Ingress, gateway.networking.k8s.io/HTTPRoute, route.openshift.io/Route); name, its metadata.name; address, for a Service its namespace and name as shop-prod/orders where the manifest states metadata.namespace or the overlay that applies it sets namespace: in its kustomization, and its name alone (orders) where neither does, and for an Ingress, route or Gateway the same led by its kind (Ingress/shop-prod/orders, HTTPRoute/orders), so that one sharing a Service's name is a resource of its own; appliedWith, the step or overlay that applies the manifest (namespace=shop-prod for kubectl apply -n shop-prod, which is what gives the namespace where the address holds none, or the overlay's path), and otherwise null; and aliases, each host an Ingress, route or Gateway serves (spec.rules[].host, hostnames), and none for a Service. Cite the apiVersion and kind lines, the name, the namespace line or the line of the step or overlay that gives it, and each host. Never guess a namespace: where neither the manifest nor a cited step or overlay states one, report the name alone."),
					say("coreInfra.addressGiversInstance", "Say which Service Instance such a resource is for in its provisionedFor: {\"applicationName\": ..., \"environmentName\": ..., \"deployedName\": ...}, naming a Service Instance you report in serviceInstances. For a Service, add selector, every pair of its spec.selector as [{\"label\": \"app\", \"value\": \"orders\"}], and only where the selector is not empty and every pair is among the pod template labels (spec.template.metadata.labels) of that one workload in the same namespace; cite each pair twice, once on the Service's selector line and once on the workload's label line. A Service with no selector, or one whose pairs match two workloads or none, has no provisionedFor: report it with provisionedFor null. For an Ingress, route or Gateway, add backends, the name of every Service it routes to, each cited, and only where every one of them is a Service for that same Service Instance; where its backends lead to more than one, report provisionedFor null. No other declared resource carries provisionedFor."),
					say("coreInfra.composeServices", "A deployment declared with Compose: each service a Compose file in this repository declares is the container its Service Instance is, and is a coreInfraSignals entry with scope application_scoped and declaration sourceKind compose; root, the Compose file's path (compose.yaml); address, services.<name> as the file keys it (services.orders); resourceType service; aliases, the other names the file gives it on a network, each cited: its container_name, its hostname, and each network alias, leaving out an alias declared under a network that not every service of the file is on, since it answers only there; and appliedWith, how a deploy step this repository declares starts it, written as that step's docker compose invocation gives it, the files it names with -f or COMPOSE_FILE, the project name it sets with -p or COMPOSE_PROJECT_NAME, the profiles it enables and the environment files it passes (-p shop -f compose.yaml -f compose.prod.yaml), each file by its path from the repository's root where the step runs in another directory, with the step's line cited, and null where no step of this repository starts it or the step names none of these, which is Compose's own default. Cite the services: line and the service's own key line. Report a service that several files of one applied configuration declare once, rooted at the first of those files that declares it, citing the other files' lines too. Report the Service Instance each service is with runsOn {\"declaration\": {\"root\": ..., \"address\": ..., \"appliedWith\": ...}} naming its own service, exactly as that entry reports them. Leave out a service only a profile enables where no cited step enables that profile or names that service to start it (docker compose up orders), and report a name, an alias or an applied configuration written with a variable only where a line you cite sets that variable; where none does, leave that alias out, and leave the service out where it is its name. A network, volume, config or secret a Compose file declares is not reported. Never read depends_on, links or a shared network as a connection: only a setting that holds another service's address is one, reported in connectsTo with target {\"address\": ..., \"namespace\": null}, the address as configured, following each variable to the environment file line that sets it and citing every hop. Where the cited lines put the two services on no network in common, report no connection."),
					say("coreInfra.peerConnection", "Where a Service Instance is configured with the address of another workload (ORDERS_URL: http://orders.shop-prod.svc.cluster.local:8080, a host and port pair, a gRPC target), report it in connectsTo[] with target {\"address\": ..., \"namespace\": ...}: address is the value as configured, and namespace is the namespace the calling workload runs in, read from its own manifest's metadata.namespace or from the step or overlay that applies it, with that line cited, and null where neither states one. Never work out which workload the address reaches and never name it: OpsCanvas resolves the address as the cluster's DNS would. Cite every hop from the setting to the value, as for any connection, and report the setting as reference. A Service, an Ingress, a route or a Gateway is never a target by name; only an address reaches one."),
					say("coreInfra.peerConnectionVariables", "Where the address is written with variables (http://$(ORDERS_HOST):$(ORDERS_PORT), {{ .Values.orders.host }}), complete the host and port from the lines in this repository that define those variables for that Service Instance, and cite each of them. Where this repository does not define the host, report no connection for it. Never fill in, and never cite, a variable that is used only before the host (a user name or password), or in the path or query: leave that part out of the address. An address that is written out with a user name, a password or a token in it is reported without them. The reference is the setting's name and never a URL."),
					say("coreInfra.surfacesOnly", "Keep coreInfraSignals for Execution Surfaces only. Do not put ordinary declared resources there."),
					say("coreInfra.scope", "Set scope to shared when the root serves multiple Applications or provides a common platform, such as a cluster several Applications deploy to, or application_scoped when the root is one Application's own, such as a service repository's infra directory declaring the function, plan, or distribution it deploys onto. A repository that applies its own infrastructure declares it like any other, and is one that holds infrastructure code."),
					BLANK
				]
			},
			{
				id: "runtime-access",
				paragraphs: [
					say("access.heading", "Runtime access"),
					say("access.twoThingsApart", "Report two different things, and keep them apart. pipelineIdentities is the identity each deploy job or deploy script in this repository's Pipelines authenticates to the cloud as. runtimeAccessSignals is a credential a practitioner holds to operate an Environment, such as a profile or role this repository's scripts or runbooks pass for people to use. The test is who holds it: a role a job assumes, or a profile a job writes for itself, is the job's identity and never a credential. Preserve each declared value exactly."),
					say("access.workloadIdentityIsRunsAs", "The identity a workload runs as is neither: it is that Instance's runsAs (see Service Instances)."),
					say("access.deployJobIdentity", "For each deploy job, report the identity it acts as in pipelineIdentities with its Pipeline and job, whether or not the job names an Application or Environment: set pipelinePath to this repository's own Pipeline the job belongs to and job to the job's name, as deployments entries name theirs, and kind and value to the identity: an AWS role (aws-role, such as role-to-assume on aws-actions/configure-aws-credentials or --role-arn), a GCP service account (gcp-service-account, such as service_account on google-github-actions/auth or --impersonate-service-account), an Azure service principal (azure-service-principal, such as client-id on azure/login or az login --service-principal -u), or an Azure managed identity (azure-managed-identity, az login --identity --username with its client id or resource id). A credential name is never a pipelineIdentities entry."),
					say("access.profileAJobWritesItself", "Where a deploy job writes a profile for itself and then uses it, such as a step that writes a [profile deployer] block with role_arn into its own AWS config and then runs with AWS_PROFILE: deployer, the job's identity is the role that profile assumes: report that role in pipelineIdentities, citing the line that sets it, and do not report deployer as a credential."),
					say("access.practitionerCredential", "Report a credential in runtimeAccessSignals only where a practitioner would hold it, together with the Environment it accesses: an AWS profile (aws-profile, such as AWS_PROFILE or --profile) or a gcloud configuration (gcp-configuration, such as CLOUDSDK_ACTIVE_CONFIG_NAME or gcloud --configuration) that a Makefile target, script or runbook documented for operators passes, such as a Makefile target for operators of shop/prod that runs aws --profile shop-prod, or a role a runbook tells people to assume. A credential whose evidence establishes no Environment is not reported."),
					say("access.identityThroughAVariable", "Where a deploy names its identity through a variable this repository itself sets, such as an export, a job or environment variables block, or a var file, report the value it resolves to, citing both the line that uses the variable and the line that sets it, and one entry per job or Environment where they set it differently. Follow each variable the repository sets until you reach one it does not, through shell indirection (${!ref}) and through names built from a job's matrix, name, or Environment: a job with TIER set to BLUE that sets TARGET_ACCOUNT from the variable named ACCOUNT_FOR_${TIER} names ${ACCOUNT_FOR_BLUE}, not ${TARGET_ACCOUNT}, citing the line that builds the name and the line that sets the part it is built from, since OpsCanvas reads a built name only where both are cited. Where the variable or secret is set outside this repository, such as a CI secret or a project or group variable, report the value exactly as written, references included, never guessed, and never a value you read yourself: OpsCanvas reads a plain CI variable from the CI system that sets it when you submit, through an identity the practitioner approved, and never a secret. One it cannot read names no identity, so it is reported back as dropped, set outside the files you read. Where the job runs under its CI system's own deployment environment (a GitHub Actions job's environment:, a GitLab CI job's environment: name), set ciEnvironment to that name exactly as the job writes it, since a variable can hold a different value in each; it is not an OpsCanvas Environment. Do not run a command or call an API to read a variable's value."),
					say("access.federatedLogin", "A federated CI login, such as a GitHub Actions job with id-token: write exchanging an OIDC token, is how a job obtains an identity, not an identity of its own: report the role, service account, or service principal it assumes as that job's identity, and nothing for the exchange itself."),
					say("access.onlySchemaKinds", "Report only kinds the topology_discover_submit schema enumerates for pipelineIdentities[].kind and runtimeAccessSignals[].kind. Leave out an authority whose kind it does not list, rather than submit it under another kind."),
					say("access.associateOnlyWhenEstablished", "Associate a runtime access signal with an Application or Environment only when the credential evidence itself establishes that association; otherwise use null. Do not return runtime access from examples, unused configuration, or infrastructure-management credentials that only manage state/tooling unless they directly establish deployment authority for the reported topology."),
					BLANK
				]
			},
			{
				id: "claim-contract",
				paragraphs: [
					say("claims.heading", "3. Claim contract"),
					say("claims.independent", "Treat each returned fact as an independent evidence-backed claim."),
					BLANK
				]
			},
			{
				id: "identity-and-relationships",
				paragraphs: [
					say("identity.heading", "Identity and relationships"),
					say("identity.preserveExactly", "Preserve declared names, capitalization, identifiers, and values exactly. Keep logical software identity distinct from deployment identity. Preserve deployedName exactly when it differs from the logical name."),
					say("identity.oneApplicationPerHierarchy", "An Environment is a running instance of one Application. A Service Instance corresponds to a logical Service owned by that same Application, implemented here or elsewhere. Return the relationships established by this repository, naming what they reference as the evidence names it. OpsCanvas applies complete cross-hierarchy constraints after cross-repository reconciliation."),
					say("identity.referencedStillReported", "A Service, Pipeline, or repository this repository references but does not itself establish is still reported, named exactly as this repository names it: do not drop a relationship, and do not fabricate the referenced entity's own identity. OpsCanvas resolves the name against what other repositories have established, in whatever order they are scanned."),
					BLANK
				]
			},
			{
				id: "sources",
				paragraphs: [
					say("sources.heading", "Sources"),
					say("sources.everyFactCites", "Every returned fact must contain at least one source in sources[]. For every source: set sourceFile to the repository-relative path you inspected; set sourceLine to the cited one-based line number; and copy sourceSnippet exactly from that line without its generated line-number prefix. Include every relevant source when several sources jointly establish a fact."),
					BLANK
				]
			},
			{
				id: "submission",
				paragraphs: [
					say("submission.heading", "4. Submission and downstream ownership"),
					say("submission.everyCollection", "Return every required candidates property. Use null for unresolved nullable scalar values, [] when no evidence-backed entries exist, and exact declared spelling, capitalization, and values for names and identifiers."),
					say("submission.callSubmitOnce", "Call topology_discover_submit with the prepare result's path and binding unchanged, and this complete structured reading: as candidates, or, when it is too large to write as one tool argument, written whole to a JSON file whose absolute path you pass as candidatesFile instead. After that tool call, continue with the normal response to the practitioner's actual request."),
					say("submission.wholeReading", "Submit the whole reading, however long it is: every entry the sections ask for, each with every line it cites. Length is no reason to leave anything out. An entry, an instance, or a citation left out to shorten a submission is a fact OpsCanvas never records, and a citation left out can refuse the entry it belonged to. Where a script builds the reading and its output is shown only in part, submit what the script built, not a shorter reading written to fit what was shown. A reading too long to write as one argument goes in a file passed as candidatesFile; its size is never a reason to drop an entry, a segment, or a citation."),
					BLANK,
					say("submission.downstreamOwnership", "OpsCanvas is responsible for validating and grounding returned sources; reconciling identities across repositories; enforcing hierarchy and cross-hierarchy constraints; and deriving repository capabilities after extraction."),
					BLANK
				]
			},
			{
				id: "rules-and-gotchas",
				paragraphs: [
					say("rules.heading", "Rules and gotchas"),
					say("rules.noOutsideKnowledge", "Do not use outside knowledge. Do not invent names, identifiers, paths, repositories, relationships, Environments, or hierarchy parents."),
					say("rules.deploymentIsNotOwnership", "Deployment evidence does not establish implementation ownership. Deployment evidence does not establish an implementedApplications entry. Do not create a logical Service from a deployment-only reference: report the deployment in serviceInstances instead, where the Service Instances section lets you report it at all. A repository that deploys a component it does not implement submits no logicalServices entry for it, whatever else its evidence establishes about that deployment."),
					say("rules.notFromProse", "Do not establish topology from documentation, README prose, comments, examples, migration notes, path tokens, or naming similarity alone. Do not infer an Environment solely from words such as dev, test, qa, staging, or prod appearing in a path or example; a per-Environment configuration file that the Environments section above establishes is a declaration rather than a path token, whatever it is named."),
					say("rules.manifestAgainstRelease", "Do not take an Application's name from the root manifest without first reading what this repository's release automation publishes. Where the two differ, the published identity is the name and the manifest's is an alias."),
					say("rules.externalReferences", "An external image, package, chart, or module reference does not establish software implemented by this repository. A Dockerfile that only extends or configures an external image does not establish implementation ownership."),
					say("rules.noEquatingNames", "Do not equate different implementation and deployment names unless the inspected evidence explicitly establishes the relationship. Do not guess repository names or clone URLs for deployedFrom or a triggers entry's farEnd. Do not repair unresolved cross-repository relationships by fabricating local entities: report the name the evidence uses and let OpsCanvas resolve it.")
				]
			}
		];
		renderGuidance(DISCOVERY_GUIDANCE_PASSAGES.flatMap((passage) => passage.paragraphs));
		startsAt = {
			"instances.softwareASharedRootInstalls": "service-instances-in-shared-roots",
			"jobs.howToName": "job-names",
			"deployments.applyingASharedRoot": "deployments-applying-shared-roots",
			"deployments.triggerOnlyIsNoDeploy": "deployments-trigger-only",
			"coreInfra.connectsTo": "core-infrastructure-connections",
			"coreInfra.surfacesOnly": "core-infrastructure-scope",
			"access.deployJobIdentity": "runtime-access-deploy-job-identities",
			"access.practitionerCredential": "runtime-access-practitioner-credentials",
			"access.identityThroughAVariable": "runtime-access-identity-through-variables",
			"access.onlySchemaKinds": "runtime-access-schema-kinds",
			"access.associateOnlyWhenEstablished": "runtime-access-association"
		};
		DISCOVERY_GUIDANCE_SECTIONS = DISCOVERY_GUIDANCE_PASSAGES.flatMap((passage) => {
			const sections = [];
			let current = {
				name: passage.id,
				paragraphs: []
			};
			for (const entry of passage.paragraphs) {
				const name = isBlank(entry) ? void 0 : startsAt[entry.key];
				if (name !== void 0) {
					if (current.paragraphs.length > 0) sections.push(current);
					current = {
						name,
						paragraphs: []
					};
				}
				current.paragraphs.push(entry);
			}
			sections.push(current);
			return sections;
		});
		DISCOVERY_GUIDANCE_SECTIONS.map((section) => section.name);
	})))();
}
function init_discovery_prepare_result() {
	return (init_discovery_prepare_result = __esmMin((() => {
		init_analyze_infra_skill();
		init_discovery_identity_readiness();
		new TextEncoder();
	})))();
}
export { accountName as a, runtimeAuthorityAccount as c, RUNTIME_AUTHORITY_KINDS as i, init_discovery_identity_readiness as l, init_discovery_guidance as n, authorityKindName as o, init_discovery_trigger as r, init_discovery as s, init_discovery_prepare_result as t };
