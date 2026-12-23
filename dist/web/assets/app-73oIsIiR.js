import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, _ as recordType, b as unionType, c as booleanType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, m as numberType, s as arrayType, u as enumType, v as stringType, x as unknownType, y as tupleType } from "./vendor-Ddo2xeVo.js";
import { B as init_identity, P as identityEntrySchema, U as init_response, W as responseSchema, ct as ok, ot as err } from "./app-D7jE5tcr.js";
import { _ as teamIdSchema, p as init_workspace } from "./app-CY_S9dRq.js";
import { a as parkedServiceReferenceSchema, d as topologyResolvableRepoReferenceSchema, i as parkedPipelineReferenceSchema, n as init_candidates, p as init_access, r as parkedDeclaredResourceReferenceSchema, s as topologyAmbiguousRepoReferenceSchema } from "./app-C6L78lt1.js";
import { o as topologyPlacementNotMovedSchema, s as topologyRestingConnectionSchema, t as init_confirmation } from "./app-BugsvegW.js";
import { s as init_discovery } from "./app-aT91OYUh.js";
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
var nonEmptyStringSchema, committedTopologyNodeKindSchema, applicationPayloadSchema, environmentPayloadSchema, servicePayloadSchema, serviceInstancePayloadSchema, systemRefPayloadSchema, IDENTITY_KINDS, identityKindSchema, CREDENTIAL_NAME_KINDS, credentialNameKindSchema, identityPayloadSchema, repoPayloadSchema, repoScanPayloadSchema, pipelineListenEntrySchema, pipelinePayloadSchema, cloudResourceSourceKindSchema, declaredPrincipalStatementSchema, cloudResourcePayloadSchema, cloudAccountPayloadSchema, coreInfrastructurePayloadSchema, cloudResourceFingerprintV1Projection;
function init_nodes() {
	return (init_nodes = __esmMin((() => {
		init_types(), init_ZodError();
		nonEmptyStringSchema = stringType().trim().min(1);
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
			holdsCode: booleanType().nullable(),
			holdsIac: booleanType().nullable(),
			holdsPipelines: booleanType().nullable(),
			remoteUrl: nonEmptyStringSchema.nullish()
		}).strict();
		objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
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
			"kubernetes",
			"compose"
		]);
		declaredPrincipalStatementSchema = objectType({
			kind: identityKindSchema,
			identifier: nonEmptyStringSchema,
			identityKey: nonEmptyStringSchema
		}).strict();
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
			internetFacing: booleanType().nullable().optional(),
			principal: declaredPrincipalStatementSchema.optional()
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
			project: ({ cloudResourceKey, repoKey, sourceKind, root, address, appliedWith, resourceType, name, aliases, internetFacing, principal }) => ({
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
				...internetFacing === void 0 ? {} : { internetFacing },
				...principal === void 0 ? {} : { principal }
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
// ../contract/src/topology/evidence.ts
var TOPOLOGY_EVIDENCE_KINDS, topologyEvidenceKindSchema, isoTimestampSchema, fullCommitShaSchema, repoFileEvidenceSchema, apiResponseEvidenceSchema, operatorNoteEvidenceSchema, derivedNoteOriginSchema, derivedNoteEvidenceSchema, topologyEvidenceSchema, storedTopologyEvidenceArraySchema, stagedTopologyEvidenceSchema;
function init_evidence() {
	return (init_evidence = __esmMin((() => {
		init_types();
		init_nodes();
		TOPOLOGY_EVIDENCE_KINDS = [
			"repo_file",
			"api_response",
			"operator_note",
			"derived_note"
		];
		topologyEvidenceKindSchema = enumType(TOPOLOGY_EVIDENCE_KINDS);
		isoTimestampSchema = nonEmptyStringSchema.refine((value) => {
			const timestamp = new Date(value);
			return !Number.isNaN(timestamp.valueOf()) && timestamp.toISOString() === value;
		}, "Expected ISO timestamp.");
		fullCommitShaSchema = stringType().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/, "Expected a full commit hash: 40 or 64 hexadecimal characters.");
		repoFileEvidenceSchema = objectType({
			kind: literalType("repo_file"),
			repoKey: nonEmptyStringSchema,
			scanSourceKey: nonEmptyStringSchema.optional(),
			path: nonEmptyStringSchema,
			line: numberType().int().positive(),
			commitSha: fullCommitShaSchema,
			/**
			* Always false, and structurally so: a repository reading cannot come from a
			* modified working tree.
			*
			* Every citation is validated against the bound commit's Git blob by
			* `createCommittedCitationGrounder`, which reads no working-tree file and
			* replaces the submitted snippet with the committed line. The spec requires
			* it: "Live working-tree content SHALL NOT be used for citation validation"
			* in `topology-signal-extraction`. So untracked, staged and modified content
			* has no path into a grounded result, and the field has never been written
			* true since it was introduced alongside that grounder.
			*
			* `repo_scan.dirty` is a different fact and is genuinely set: it describes
			* the checkout a scan ran against, and is reported on the confirmation
			* surface. It does not describe these bytes, and dating a reading by the
			* scan because the checkout was modified would report commit content as
			* newer than it is. This comment exists because that mistake was made here
			* once, and the always-false value read like a defect rather than a
			* guarantee.
			*
			* Kept rather than removed because a response shape never loses a field.
			*/
			dirty: booleanType(),
			snippet: stringType().refine((value) => value.trim().length > 0, "Expected non-blank snippet.").optional(),
			/**
			* Why a citation carries no snippet, where translation held its text back.
			* `secret_like`: the cited line contains a credential shape, so it is cited
			* by path, line and commit alone. Stated rather than inferred from a missing
			* snippet, which a reading written before snippets, or a seeded one, also
			* lacks. Optional because a citation that kept its text has nothing to say.
			*/
			withheld: literalType("secret_like").optional(),
			repoScanId: numberType().int().positive().optional(),
			/**
			* When the commit these bytes were read at was made.
			*
			* The instant this reading's content was current, which is what `asOf`
			* means and what the commit alone cannot say: a scan run today against a
			* checkout four months behind reads four-month-old content, and reporting
			* when the scan ran would call that current.
			*
			* Optional because readings written before this carry none, and a reading
			* the scan could not date carries none either. A substitute would claim
			* fresher than the truth, which is the defect this exists to remove.
			*/
			committedAt: isoTimestampSchema.optional()
		}).strict();
		apiResponseEvidenceSchema = objectType({
			kind: literalType("api_response"),
			systemKey: nonEmptyStringSchema,
			capturedAt: isoTimestampSchema,
			summary: nonEmptyStringSchema.optional(),
			locator: nonEmptyStringSchema.optional()
		}).strict();
		operatorNoteEvidenceSchema = objectType({
			kind: literalType("operator_note"),
			text: nonEmptyStringSchema,
			createdAt: isoTimestampSchema,
			/**
			* The installation that recorded the act: a workstation, not a person, since
			* the installation is the one identity a store always has. Absent on a note
			* written before this field, which reads as unattributed and is never filled
			* in with the current installation, wrong for any note older than a reinstall.
			*/
			actor: objectType({ installationId: nonEmptyStringSchema }).strict().optional()
		}).strict();
		derivedNoteOriginSchema = enumType([
			"legacy_migration",
			"uncited_observation",
			"name_match"
		]);
		derivedNoteEvidenceSchema = objectType({
			kind: literalType("derived_note"),
			text: nonEmptyStringSchema,
			createdAt: isoTimestampSchema,
			origin: derivedNoteOriginSchema
		}).strict();
		topologyEvidenceSchema = discriminatedUnionType("kind", [
			repoFileEvidenceSchema,
			apiResponseEvidenceSchema,
			operatorNoteEvidenceSchema,
			derivedNoteEvidenceSchema
		]);
		arrayType(topologyEvidenceSchema);
		storedTopologyEvidenceArraySchema = arrayType(discriminatedUnionType("kind", [
			repoFileEvidenceSchema.extend({ commitSha: nonEmptyStringSchema }),
			apiResponseEvidenceSchema,
			operatorNoteEvidenceSchema,
			derivedNoteEvidenceSchema
		]));
		stagedTopologyEvidenceSchema = arrayType(topologyEvidenceSchema).min(1);
	})))();
}
// ../contract/src/topology/execution-surfaces.ts
/**
* A CDK construct in each language's own spelling of its type:
* `aws-cdk-lib.aws_ecs.Cluster`, `aws_cdk.aws_ecs.Cluster`,
* `software.amazon.awscdk.services.ecs.Cluster`, `Amazon.CDK.AWS.ECS.Cluster`,
* and `awsecs.Cluster`.
*/
function cdkSpellings({ module, dotnet, type }) {
	const service = module.replace(/^aws_/, "").split("_");
	return [
		`aws-cdk-lib.${module}.${type}`,
		`aws_cdk.${module}.${type}`,
		`software.amazon.awscdk.services.${service.join(".")}.${type}`,
		`Amazon.CDK.AWS.${dotnet}.${type}`,
		`aws${service.join("")}.${type}`
	];
}
/**
* A Pulumi type token and its short forms: `aws:ecs/cluster:Cluster` and
* `aws:ecs:Cluster`, and for a provider's `index` module also the form with
* no module, `digitalocean:KubernetesCluster`.
*/
function pulumiSpellings(token) {
	const [, pkg, module, type] = /^([^:]+):([^/:]+)\/[^:]+:([^:]+)$/.exec(token) ?? [];
	if (pkg === void 0 || module === void 0 || type === void 0) return [token];
	return [
		token,
		`${pkg}:${module}:${type}`,
		...module === "index" ? [`${pkg}:${type}`] : []
	];
}
/**
* What a practitioner calls a declared type that is an Execution Surface, or
* null for any other type. A spelling is matched whichever source kind
* reports it: each names one platform type in any of them, so a CDK
* `new lambda.Function` reported by its CloudFormation type
* `AWS::Lambda::Function` is still a Lambda function, and no spelling makes a
* type of another kind a surface. Only a Kubernetes object is read by its own
* kind's rule, since `Cluster` alone names other things there.
*/
function executionSurfaceLabel(sourceKind, resourceType) {
	return executionSurfaceRow(sourceKind, resourceType)?.label ?? null;
}
/**
* Whether a declared type hosts one Instance or many, or null for a type
* that is not an Execution Surface; read by spelling as `executionSurfaceLabel` is.
*/
function executionSurfaceHosts(sourceKind, resourceType) {
	return executionSurfaceRow(sourceKind, resourceType)?.hosts ?? null;
}
/**
* Whether the surfaces a practitioner's word for a type names host one
* Instance or many: the label `executionSurfaceLabel` gives ("Lambda
* function"), which a review's surface row carries in place of its declared
* type. Null for a word no row carries.
*/
function executionSurfaceHostsOfLabel(label) {
	return ROWS.find((row) => row.label === label)?.hosts ?? null;
}
function executionSurfaceRow(sourceKind, resourceType) {
	if (sourceKind !== "kubernetes") return EXECUTION_SURFACE_ROWS.get(resourceType);
	return kubernetesManifestKind(resourceType) === null ? void 0 : KUBERNETES_CLUSTER_ROW;
}
/** A Kubernetes declaration's `<group>/<Kind>`, where it is one of the cluster kinds above. */
function kubernetesManifestKind(resourceType) {
	const segments = resourceType.trim().split("/").filter((segment) => segment.length > 0);
	const group = segments[0];
	const kind = segments.at(-1);
	if (segments.length < 2 || segments.length > 3 || group === void 0 || kind === void 0) return null;
	return KUBERNETES_MANIFEST_SURFACE_KINDS.has(`${group}/${kind}`) ? `${group}/${kind}` : null;
}
/**
* The cloud any declared type belongs to, keyed the way a Cloud Account's
* provider is (`aws`, `gcp`, `azure`), read from its spelling: a bucket or a
* database as much as a cluster. Null where the spelling names no one cloud,
* as a Kubernetes object other than a managed cluster, or a Cluster API
* cluster, does.
*/
function declaredTypeCloud(sourceKind, resourceType) {
	if (sourceKind === "kubernetes") {
		const kind = kubernetesManifestKind(resourceType);
		return kind === null ? null : KUBERNETES_MANIFEST_SURFACE_KINDS.get(kind) ?? null;
	}
	return SPELLING_CLOUDS.find(([pattern]) => pattern.test(resourceType))?.[1] ?? null;
}
/**
* The cloud an Execution Surface's declared type belongs to, or null where the
* type is not an Execution Surface or names no one cloud. See
* `declaredTypeCloud`, which answers for every type.
*/
function executionSurfaceCloud(sourceKind, resourceType) {
	if (executionSurfaceLabel(sourceKind, resourceType) === null) return null;
	return declaredTypeCloud(sourceKind, resourceType);
}
/**
* The Execution Surface types that can be added by hand: each Terraform
* spelling of each row, with the cloud its prefix names. A type that runs
* nothing is not here, so it is never offered.
*/
function handAddableSurfaceTypes() {
	return ROWS.flatMap((row) => (row.terraform ?? []).flatMap((resourceType) => {
		const provider = declaredTypeCloud("terraform", resourceType);
		return provider === null ? [] : [{
			provider,
			label: row.label,
			resourceType
		}];
	}));
}
var COMPOSE_SERVICE_TYPE, ROWS, EXECUTION_SURFACE_ROWS, KUBERNETES_CLUSTER_ROW, KUBERNETES_MANIFEST_SURFACE_KINDS, SPELLING_CLOUDS;
function init_execution_surfaces() {
	return (init_execution_surfaces = __esmMin((() => {
		COMPOSE_SERVICE_TYPE = "service";
		ROWS = [
			{
				label: "Kubernetes cluster",
				hosts: "many",
				terraform: [
					"aws_eks_cluster",
					"google_container_cluster",
					"azurerm_kubernetes_cluster",
					"digitalocean_kubernetes_cluster"
				],
				cloudformation: ["AWS::EKS::Cluster"],
				cdk: [{
					module: "aws_eks",
					dotnet: "EKS",
					type: "Cluster"
				}],
				pulumi: [
					"aws:eks/cluster:Cluster",
					"gcp:container/cluster:Cluster",
					"azure:containerservice/kubernetesCluster:KubernetesCluster",
					"azure-native:containerservice:ManagedCluster",
					"digitalocean:index/kubernetesCluster:KubernetesCluster"
				]
			},
			{
				label: "ECS cluster",
				hosts: "many",
				terraform: ["aws_ecs_cluster"],
				cloudformation: ["AWS::ECS::Cluster"],
				cdk: [{
					module: "aws_ecs",
					dotnet: "ECS",
					type: "Cluster"
				}],
				pulumi: ["aws:ecs/cluster:Cluster"]
			},
			{
				label: "Lambda function",
				hosts: "one",
				terraform: ["aws_lambda_function"],
				cloudformation: ["AWS::Lambda::Function", "AWS::Serverless::Function"],
				cdk: [
					{
						module: "aws_lambda",
						dotnet: "Lambda",
						type: "Function"
					},
					{
						module: "aws_lambda",
						dotnet: "Lambda",
						type: "DockerImageFunction"
					},
					{
						module: "aws_lambda",
						dotnet: "Lambda",
						type: "SingletonFunction"
					},
					{
						module: "aws_lambda",
						dotnet: "Lambda",
						type: "CfnFunction"
					},
					{
						module: "aws_lambda_nodejs",
						dotnet: "Lambda.Nodejs",
						type: "NodejsFunction"
					}
				],
				pulumi: ["aws:lambda/function:Function"]
			},
			{
				label: "App Runner service",
				hosts: "one",
				terraform: ["aws_apprunner_service"],
				cloudformation: ["AWS::AppRunner::Service"],
				cdk: [{
					module: "aws_apprunner",
					dotnet: "AppRunner",
					type: "CfnService"
				}],
				pulumi: ["aws:apprunner/service:Service"]
			},
			{
				label: "Elastic Beanstalk environment",
				hosts: "one",
				terraform: ["aws_elastic_beanstalk_environment"],
				cloudformation: ["AWS::ElasticBeanstalk::Environment"],
				cdk: [{
					module: "aws_elasticbeanstalk",
					dotnet: "ElasticBeanstalk",
					type: "CfnEnvironment"
				}],
				pulumi: ["aws:elasticbeanstalk/environment:Environment"]
			},
			{
				label: "CloudFront distribution",
				hosts: "one",
				terraform: ["aws_cloudfront_distribution"],
				cloudformation: ["AWS::CloudFront::Distribution"],
				cdk: [{
					module: "aws_cloudfront",
					dotnet: "CloudFront",
					type: "Distribution"
				}, {
					module: "aws_cloudfront",
					dotnet: "CloudFront",
					type: "CfnDistribution"
				}],
				pulumi: ["aws:cloudfront/distribution:Distribution"]
			},
			{
				label: "Amplify app",
				hosts: "one",
				terraform: ["aws_amplify_app"],
				cloudformation: ["AWS::Amplify::App"],
				cdk: [{
					module: "aws_amplify",
					dotnet: "Amplify",
					type: "CfnApp"
				}],
				pulumi: ["aws:amplify/app:App"]
			},
			{
				label: "Cloud Run service",
				hosts: "one",
				terraform: ["google_cloud_run_v2_service", "google_cloud_run_service"],
				pulumi: ["gcp:cloudrunv2/service:Service", "gcp:cloudrun/service:Service"]
			},
			{
				label: "Cloud Run function",
				hosts: "one",
				terraform: ["google_cloudfunctions2_function", "google_cloudfunctions_function"],
				pulumi: ["gcp:cloudfunctionsv2/function:Function", "gcp:cloudfunctions/function:Function"]
			},
			{
				label: "App Service plan",
				hosts: "many",
				terraform: ["azurerm_service_plan", "azurerm_app_service_plan"],
				pulumi: [
					"azure:appservice/servicePlan:ServicePlan",
					"azure:appservice/plan:Plan",
					"azure-native:web:AppServicePlan"
				]
			},
			{
				label: "Container Apps environment",
				hosts: "many",
				terraform: ["azurerm_container_app_environment"],
				pulumi: ["azure:containerapp/environment:Environment", "azure-native:app:ManagedEnvironment"]
			},
			{
				label: "Static Web App",
				hosts: "one",
				terraform: ["azurerm_static_web_app"],
				pulumi: ["azure:appservice/staticWebApp:StaticWebApp", "azure-native:web:StaticSite"]
			},
			{
				label: "Compose service",
				hosts: "one",
				compose: [COMPOSE_SERVICE_TYPE]
			}
		];
		EXECUTION_SURFACE_ROWS = new Map(ROWS.flatMap((row) => [
			...row.terraform ?? [],
			...row.cloudformation ?? [],
			...(row.cdk ?? []).flatMap(cdkSpellings),
			...(row.pulumi ?? []).flatMap(pulumiSpellings),
			...row.compose ?? []
		].map((type) => [type, row])));
		KUBERNETES_CLUSTER_ROW = ROWS.find((row) => row.label === "Kubernetes cluster");
		KUBERNETES_MANIFEST_SURFACE_KINDS = /* @__PURE__ */ new Map([
			["cluster.x-k8s.io/Cluster", null],
			["eks.services.k8s.aws/Cluster", "aws"],
			["container.cnrm.cloud.google.com/ContainerCluster", "gcp"],
			["containerservice.azure.com/ManagedCluster", "azure"],
			["eks.aws.upbound.io/Cluster", "aws"],
			["container.gcp.upbound.io/Cluster", "gcp"],
			["containerservice.azure.upbound.io/KubernetesCluster", "azure"]
		]);
		SPELLING_CLOUDS = [
			[/^(aws_|AWS::|aws-cdk-lib\.|aws_cdk\.|software\.amazon\.awscdk\.|Amazon\.CDK\.|aws[a-z]*\.|aws:)/, "aws"],
			[/^(google_|gcp:)/, "gcp"],
			[/^(azurerm_|azuread_|azure:|azuread:|azure-native:)/, "azure"],
			[/^(digitalocean_|digitalocean:)/, "digitalocean"]
		];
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
* One length-prefixed component, exact rather than slugged: a root path, an
* address and a var file are case- and punctuation-sensitive identifiers a
* tool already treats as one, so two that differ only in punctuation must
* stay two. Null where the value cannot be encoded (a lone surrogate).
*/
function framedComponent(value) {
	try {
		const encoded = encodeURIComponent(value);
		return `${String(encoded.length)}:${encoded}`;
	} catch {
		return null;
	}
}
function framedKey(protocol, components) {
	const framed = components.map(framedComponent);
	return framed.some((component) => component === null) ? null : `${protocol}/${framed.join("/")}`;
}
/**
* The identity of a Cloud Resource added by hand, which no repository
* declares: its provider, type and name, and the provider's account where one
* is given, each as the canonical segment. The account is part of the key
* because two accounts hold two resources of one name; absent, it is left out
* rather than framed empty, so a key with an account can never equal one
* without.
*/
function handCloudResourceKeyV1(input) {
	const segments = [
		input.provider,
		input.resourceType,
		input.name,
		...input.accountId === void 0 ? [] : [input.accountId]
	].map(canonicalKeySegmentV1);
	if (segments.some((segment) => segment === null)) return null;
	return framedKey(HAND_CLOUD_RESOURCE_KEY_V1, segments);
}
var HAND_CLOUD_RESOURCE_KEY_V1;
function init_keys() {
	return (init_keys = __esmMin((() => {
		HAND_CLOUD_RESOURCE_KEY_V1 = "hand-cloud-resource-key-v1";
	})))();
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
function assertionFields(ontologyVersion) {
	return {
		assertionId: assertionIdSchema,
		ontologyVersion: literalType(ontologyVersion),
		evidence: arrayType(teamGraphEvidenceSchema).min(1),
		confirmation: teamGraphConfirmationSchema
	};
}
function nodeAssertion(ontologyVersion, identity, properties) {
	return objectType({
		recordType: literalType("node"),
		...assertionFields(ontologyVersion),
		identity,
		properties,
		provenance: teamGraphProvenanceSchema
	}).strict();
}
function remoteUrlNamesItsKey(record, context) {
	const remote = validateRemoteUrl(record.properties.remoteUrl, record.identity.key);
	if (!remote.ok) context.addIssue({
		code: ZodIssueCode.custom,
		path: ["properties", "remoteUrl"],
		message: remote.error.message
	});
}
function nodeAssertionUnion(ontologyVersion, repository) {
	return unionType([
		nodeAssertion(ontologyVersion, applicationRefSchema, applicationPropertiesSchema),
		nodeAssertion(ontologyVersion, serviceRefSchema, servicePropertiesSchema),
		nodeAssertion(ontologyVersion, environmentRefSchema, environmentPropertiesSchema),
		nodeAssertion(ontologyVersion, serviceInstanceRefSchema, serviceInstancePropertiesSchema),
		repository,
		nodeAssertion(ontologyVersion, coreInfrastructureRefSchema, coreInfrastructurePropertiesSchema)
	]);
}
function edgeAssertion(ontologyVersion, kind, source, target, provenance) {
	return objectType({
		recordType: literalType("edge"),
		...assertionFields(ontologyVersion),
		identity: objectType({
			kind: literalType(kind),
			source,
			target
		}).strict(),
		properties: objectType({}).strict(),
		provenance
	}).strict();
}
function edgeAssertionUnion(ontologyVersion) {
	return unionType([
		edgeAssertion(ontologyVersion, "memberOf", serviceRefSchema, applicationRefSchema, teamGraphProvenanceSchema),
		edgeAssertion(ontologyVersion, "placedUnder", environmentRefSchema, applicationRefSchema, teamGraphPlacementProvenanceSchema),
		edgeAssertion(ontologyVersion, "instantiatedFrom", serviceInstanceRefSchema, serviceRefSchema, teamGraphPlacementProvenanceSchema),
		edgeAssertion(ontologyVersion, "implementedIn", unionType([applicationRefSchema, serviceRefSchema]), repositoryRefSchema, teamGraphProvenanceSchema),
		edgeAssertion(ontologyVersion, "deployedFrom", unionType([environmentRefSchema, serviceInstanceRefSchema]), repositoryRefSchema, teamGraphProvenanceSchema)
	]);
}
function removeChange(ontologyVersion) {
	return objectType({
		op: literalType("remove"),
		ontologyVersion: literalType(ontologyVersion),
		assertionId: assertionIdSchema,
		expectedAssertionDigest: digestSchema,
		confirmation: teamGraphConfirmationSchema
	}).strict();
}
var TEAM_GRAPH_ONTOLOGY_VERSION, OC_GRAPH_1A_ONTOLOGY_VERSION, textSchema$1, freeTextSchema, practitionerIdSchema, digestSchema, assertionIdSchema, uuidV4Schema, aliasesSchema, applicationKeySchema, environmentKeySchema, serviceKeySchema, appliedKeySchema, scopeRefSchema, serviceInstanceKeySchema, applicationRefSchema, serviceRefSchema, environmentRefSchema, serviceInstanceRefSchema, repositoryRefSchema, coreInfrastructureRefSchema, teamGraphNodeRefSchema, applicationPropertiesSchema, servicePropertiesSchema, environmentTierSchema, environmentPropertiesSchema, serviceInstancePropertiesSchema, coreInfrastructurePropertiesSchema, repositoryContainsSchema, repositoryPropertiesSchema, ocGraph1aRepositoryPropertiesSchema, teamGraphRepoFileEvidenceSchema, teamGraphApiResponseEvidenceSchema, teamGraphOperatorNoteEvidenceSchema, teamGraphDerivedNoteEvidenceSchema, teamGraphEvidenceSchema, teamGraphProvenanceSchema, teamGraphPlacementProvenanceSchema, teamGraphConfirmationSchema, repositoryNodeAssertionSchema, ocGraph1aRepositoryNodeAssertionSchema, teamGraphNodeAssertionSchema, ocGraph1aNodeAssertionSchema, teamGraphEdgeAssertionSchema, ocGraph1aEdgeAssertionSchema, ocGraph1aAssertionSchema, revisionSchema, uuidSchema, cursorSchema, countSchema, positiveIntegerSchema, shortTextSchema, namedOntologyVersionSchema, ocGraph1aUpsertChangeSchema, ocGraph1aRemoveChangeSchema, ocGraph1aGraphChangeSchema, chunkDescriptorSchema, limitsSchema, ocGraph1aCapabilitiesSchema, ocGraph1aServedAssertionSchema, ocGraph1aStoredAssertionSchema, countsSchema, ocGraph1aCommitReceiptSchema, failureSchema;
function init_team_graph() {
	return (init_team_graph = __esmMin((() => {
		init_types(), init_ZodError();
		init_evidence();
		init_workspace();
		init_repository_key();
		TEAM_GRAPH_ONTOLOGY_VERSION = "oc-graph-1";
		OC_GRAPH_1A_ONTOLOGY_VERSION = "oc-graph-1a";
		textSchema$1 = stringType().min(1).max(1024).regex(/\S/, "Expected non-blank text.");
		freeTextSchema = stringType().min(1).refine((value) => new TextEncoder().encode(value).length <= 4096, "Expected at most 4096 UTF-8 bytes.");
		practitionerIdSchema = stringType().regex(/^[1-9][0-9]{0,9}$/).refine((value) => Number(value) <= 2147483647, "Expected a practitioner ID of at most 2147483647.");
		digestSchema = stringType().regex(/^[0-9a-f]{64}$/, "Expected a lowercase SHA-256 hex digest.");
		assertionIdSchema = stringType().regex(/^a1:[0-9a-f]{64}$/, "Expected a1: and a lowercase SHA-256 hex digest.");
		uuidV4Schema = stringType().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
		aliasesSchema = arrayType(textSchema$1).refine((aliases) => new Set(aliases).size === aliases.length, "Expected unique aliases.");
		applicationKeySchema = textSchema$1;
		environmentKeySchema = objectType({
			applicationName: textSchema$1,
			name: textSchema$1
		}).strict();
		serviceKeySchema = objectType({
			repository: repositoryKeySchema,
			name: textSchema$1
		}).strict();
		appliedKeySchema = objectType({
			repository: repositoryKeySchema,
			root: textSchema$1,
			appliedWith: textSchema$1.nullable()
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
			name: textSchema$1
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
			name: textSchema$1,
			aliases: aliasesSchema
		}).strict();
		servicePropertiesSchema = objectType({
			name: textSchema$1,
			aliases: aliasesSchema
		}).strict();
		environmentTierSchema = enumType([
			"production",
			"staging",
			"development",
			"sandbox"
		]);
		environmentPropertiesSchema = objectType({
			name: textSchema$1,
			aliases: aliasesSchema,
			applicationName: textSchema$1,
			environmentTier: environmentTierSchema.optional()
		}).strict();
		serviceInstancePropertiesSchema = objectType({
			name: textSchema$1,
			aliases: aliasesSchema,
			logicalServiceName: textSchema$1
		}).strict();
		coreInfrastructurePropertiesSchema = objectType({
			name: textSchema$1.nullable(),
			root: textSchema$1,
			appliedWith: textSchema$1.nullable()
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
			name: textSchema$1,
			remoteUrl: stringType().min(1).max(2048),
			contains: repositoryContainsSchema
		}).strict();
		ocGraph1aRepositoryPropertiesSchema = objectType({
			name: textSchema$1,
			remoteUrl: stringType().min(1).max(2048),
			hasCode: booleanType().optional(),
			hasIaC: booleanType().optional(),
			hasPipelines: booleanType().optional()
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
			systemKey: textSchema$1.regex(/^[^\u0000-\u001f\u007f]+$/, "Expected no control characters."),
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
		repositoryNodeAssertionSchema = nodeAssertion(TEAM_GRAPH_ONTOLOGY_VERSION, repositoryRefSchema, repositoryPropertiesSchema).superRefine(remoteUrlNamesItsKey);
		ocGraph1aRepositoryNodeAssertionSchema = nodeAssertion(OC_GRAPH_1A_ONTOLOGY_VERSION, repositoryRefSchema, ocGraph1aRepositoryPropertiesSchema).superRefine(remoteUrlNamesItsKey);
		teamGraphNodeAssertionSchema = nodeAssertionUnion(TEAM_GRAPH_ONTOLOGY_VERSION, repositoryNodeAssertionSchema);
		ocGraph1aNodeAssertionSchema = nodeAssertionUnion(OC_GRAPH_1A_ONTOLOGY_VERSION, ocGraph1aRepositoryNodeAssertionSchema);
		teamGraphEdgeAssertionSchema = edgeAssertionUnion(TEAM_GRAPH_ONTOLOGY_VERSION);
		ocGraph1aEdgeAssertionSchema = edgeAssertionUnion(OC_GRAPH_1A_ONTOLOGY_VERSION);
		unionType([teamGraphNodeAssertionSchema, teamGraphEdgeAssertionSchema]);
		ocGraph1aAssertionSchema = unionType([ocGraph1aNodeAssertionSchema, ocGraph1aEdgeAssertionSchema]);
		removeChange(TEAM_GRAPH_ONTOLOGY_VERSION);
		revisionSchema = stringType().regex(/^(0|[1-9][0-9]*)$/).max(19).refine((value) => value.length < 19 || value <= "9223372036854775807", "Expected a revision of at most 9223372036854775807.");
		uuidSchema = stringType().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
		cursorSchema = stringType().min(1).max(2048).regex(/^[A-Za-z0-9_-]+$/);
		countSchema = numberType().int().min(0).max(Number.MAX_SAFE_INTEGER);
		positiveIntegerSchema = numberType().int().positive().max(Number.MAX_SAFE_INTEGER);
		shortTextSchema = stringType().min(1).max(128).refine((value) => new TextEncoder().encode(value).length <= 128, "Expected at most 128 UTF-8 bytes.");
		namedOntologyVersionSchema = shortTextSchema;
		ocGraph1aUpsertChangeSchema = objectType({
			op: literalType("upsert"),
			assertion: ocGraph1aAssertionSchema
		}).strict();
		ocGraph1aRemoveChangeSchema = removeChange(OC_GRAPH_1A_ONTOLOGY_VERSION);
		ocGraph1aGraphChangeSchema = discriminatedUnionType("op", [ocGraph1aUpsertChangeSchema, ocGraph1aRemoveChangeSchema]);
		objectType({
			protocolVersion: literalType(1),
			index: numberType().int().min(0).max(255),
			changes: arrayType(ocGraph1aGraphChangeSchema).min(1).max(1e3)
		}).strict();
		chunkDescriptorSchema = objectType({
			index: numberType().int().min(0).max(255),
			digest: digestSchema,
			decodedBytes: numberType().int().min(1).max(8388608),
			changeCount: numberType().int().min(1).max(1e3)
		}).strict();
		objectType({
			protocolVersion: literalType(1),
			ontologyVersion: literalType(OC_GRAPH_1A_ONTOLOGY_VERSION),
			teamId: teamIdSchema,
			baseRevision: revisionSchema,
			mode: literalType("apply_changes"),
			/** Set only from a practitioner's confirmation that this upload may move the Team to `oc-graph-1a`. */
			upgradesTeamOntologyVersion: booleanType().optional(),
			client: objectType({
				installationId: uuidSchema,
				operatorVersion: shortTextSchema
			}).strict(),
			chunkCount: numberType().int().min(1).max(256),
			changeCount: numberType().int().min(1).max(1e5),
			decodedBytes: numberType().int().min(1).max(268435456),
			chunks: arrayType(chunkDescriptorSchema).min(1).max(256)
		}).strict();
		limitsSchema = objectType({
			assertionBytes: positiveIntegerSchema,
			snapshotPageMaxCount: positiveIntegerSchema,
			snapshotPageMaxDecodedBytes: positiveIntegerSchema,
			snapshotPageMaxEncodedBytes: positiveIntegerSchema
		}).passthrough();
		ocGraph1aCapabilitiesSchema = objectType({
			supportedProtocolVersions: arrayType(positiveIntegerSchema).min(1),
			supportedOntologyVersions: arrayType(namedOntologyVersionSchema).min(1),
			newestOntologyVersion: namedOntologyVersionSchema,
			limits: limitsSchema
		}).strip();
		ocGraph1aServedAssertionSchema = objectType({
			recordType: enumType([
				"node",
				"edge",
				"detail"
			]),
			...assertionFields(OC_GRAPH_1A_ONTOLOGY_VERSION),
			identity: recordType(unknownType()),
			properties: recordType(unknownType()),
			provenance: teamGraphPlacementProvenanceSchema
		}).strict();
		ocGraph1aStoredAssertionSchema = objectType({
			assertion: ocGraph1aServedAssertionSchema,
			assertionDigest: digestSchema,
			publication: objectType({
				publishedRevision: revisionSchema,
				publishedAt: isoTimestampSchema,
				publisherPractitionerId: practitionerIdSchema,
				graphId: uuidSchema
			}).passthrough()
		}).passthrough();
		objectType({
			protocolVersion: literalType(1),
			teamId: teamIdSchema,
			revision: revisionSchema,
			ontologyVersion: literalType(OC_GRAPH_1A_ONTOLOGY_VERSION),
			snapshotId: uuidSchema,
			expiresAt: isoTimestampSchema,
			totalAssertions: countSchema,
			/** The pinned revision's ontology version, converted from where it is older; `null` at revision 0. */
			teamOntologyVersion: namedOntologyVersionSchema.nullable(),
			/** Present only on a converted download: how many of the revision's assertions the conversion left out. */
			omittedAssertions: countSchema.optional(),
			graphDigest: digestSchema,
			records: arrayType(ocGraph1aStoredAssertionSchema).max(1e3),
			pageDigest: digestSchema,
			nextCursor: cursorSchema.nullable(),
			capabilities: ocGraph1aCapabilitiesSchema
		}).strip();
		countsSchema = objectType({
			inserted: countSchema,
			updated: countSchema,
			unchanged: countSchema,
			removed: countSchema
		}).strip();
		ocGraph1aCommitReceiptSchema = objectType({
			protocolVersion: literalType(1),
			teamId: teamIdSchema,
			graphId: uuidSchema,
			manifestDigest: digestSchema,
			outcome: enumType(["committed", "unchanged"]),
			baseRevision: revisionSchema,
			revision: revisionSchema,
			ontologyVersion: literalType(OC_GRAPH_1A_ONTOLOGY_VERSION),
			graphDigest: digestSchema,
			assertionCount: countSchema,
			/** Present only where the commit upgraded the Team: how many of the base revision's assertions it left out. */
			omittedAssertions: countSchema.optional(),
			counts: countsSchema,
			completedAt: isoTimestampSchema,
			publisherPractitionerId: practitionerIdSchema,
			statusRetainUntil: isoTimestampSchema
		}).strip();
		failureSchema = objectType({
			code: stringType().min(1),
			message: stringType().min(1),
			details: unknownType().optional()
		}).strip();
		objectType({
			protocolVersion: literalType(1),
			teamId: teamIdSchema,
			graphId: uuidSchema,
			ownerPractitionerId: practitionerIdSchema,
			state: enumType([
				"open",
				"committed",
				"conflicted",
				"rejected",
				"expired"
			]),
			baseRevision: revisionSchema,
			ontologyVersion: literalType(OC_GRAPH_1A_ONTOLOGY_VERSION),
			manifestDigest: digestSchema,
			createdAt: isoTimestampSchema,
			expiresAt: isoTimestampSchema,
			statusRetainUntil: isoTimestampSchema,
			chunkCount: numberType().int().min(1).max(256),
			changeCount: numberType().int().min(1).max(1e5),
			decodedBytes: numberType().int().min(1).max(268435456),
			receivedChunks: arrayType(chunkDescriptorSchema.strip()).max(256),
			missingChunkIndexes: arrayType(numberType().int().min(0).max(255)).max(256),
			result: ocGraph1aCommitReceiptSchema.nullable(),
			failure: failureSchema.nullable(),
			limits: limitsSchema
		}).strip();
	})))();
}
// ../contract/src/topology/ontology-vocabulary.ts
/** One entry, its kinds and rule kept literal so a reader is typed by the names it reads. */
function entry(stored, source, target, rule, values = {}) {
	return {
		stored,
		source,
		target,
		rule,
		detail: values.detail ?? NONE,
		operator: values.operator ?? NONE,
		...values.second === void 0 ? {} : { second: values.second }
	};
}
var textSchema, pipelineKeySchema, declaredResourceKeySchema, identityKeySchema, cloudAccountKeySchema, externalSystemKeySchema, NONE, rename, JOB, DEPLOYS, deployedFromItsRepository;
function init_ontology_vocabulary() {
	return (init_ontology_vocabulary = __esmMin((() => {
		init_types();
		init_discovery();
		init_execution_surfaces();
		init_repository_key();
		init_team_graph();
		textSchema = stringType().min(1);
		pipelineKeySchema = objectType({
			repository: repositoryKeySchema,
			definitionPath: textSchema
		}).strict();
		declaredResourceKeySchema = objectType({
			repository: repositoryKeySchema,
			sourceKind: textSchema,
			root: textSchema,
			declaredAddress: textSchema,
			appliedWith: textSchema.nullable()
		}).strict();
		identityKeySchema = objectType({
			provider: textSchema,
			providerId: textSchema
		}).strict();
		cloudAccountKeySchema = objectType({
			provider: textSchema,
			providerId: textSchema
		}).strict();
		externalSystemKeySchema = unionType([objectType({
			systemKind: textSchema,
			address: textSchema
		}).strict(), objectType({
			provider: textSchema,
			systemKind: textSchema,
			name: textSchema
		}).strict()]);
		unionType([
			teamGraphNodeRefSchema,
			objectType({
				class: literalType("Pipeline"),
				key: pipelineKeySchema
			}).strict(),
			objectType({
				class: literalType("DeclaredResource"),
				key: declaredResourceKeySchema
			}).strict(),
			objectType({
				class: literalType("Identity"),
				key: identityKeySchema
			}).strict(),
			objectType({
				class: literalType("CloudAccount"),
				key: cloudAccountKeySchema
			}).strict(),
			objectType({
				class: literalType("ExternalSystem"),
				key: externalSystemKeySchema
			}).strict()
		]);
		NONE = {};
		rename = (relation) => ({
			rule: "rename",
			relation
		});
		JOB = { job: "job" };
		DEPLOYS = { detail: {
			job: "job",
			writesPath: "writesState.path",
			writesField: "writesState.field"
		} };
		deployedFromItsRepository = (target) => ({
			...DEPLOYS,
			second: {
				relation: "deployedFrom",
				source: [target],
				target: ["repo"],
				via: JOB
			}
		});
		entry("membership", "application", ["service"], {
			rule: "reverse",
			relation: "memberOf"
		}), entry("placed_under", "environment", ["application"], rename("placedUnder")), entry("instantiated_from", "service_instance", ["service"], rename("instantiatedFrom")), entry("implemented_in", "application", ["repo"], rename("implementedIn")), entry("implemented_in", "service", ["repo"], rename("implementedIn")), entry("deployed_from", "environment", ["repo"], rename("deployedFrom")), entry("deployed_from", "service_instance", ["repo"], rename("deployedFrom")), entry("accessed_as", "environment", ["identity"], {
			rule: "leave_out",
			relation: "accessedAs",
			when: "no_target",
			addition: "accessWithoutIdentity"
		}, {
			detail: {
				credentialName: "credentialName",
				usedIn: {
					path: "account",
					as: "cloud_account"
				}
			},
			operator: { credentialKind: "credentialKind" }
		}), entry("observed_by", "environment", ["system_ref"], rename("observedBy")), entry("observed_by", "service_instance", ["system_ref"], rename("observedBy")), entry("triggers", "pipeline", ["pipeline"], rename("triggers"), {
			detail: {
				job: "job",
				variable: {
					path: "variables",
					as: "name_value"
				}
			},
			operator: {
				targetRef: "targetRef",
				excludedVariables: "excludedVariables"
			}
		}), entry("deploys", "pipeline", ["environment"], rename("deploys"), deployedFromItsRepository("environment")), entry("deploys", "pipeline", ["service_instance"], rename("deploys"), deployedFromItsRepository("service_instance")), entry("deploys", "pipeline", ["core_infrastructure"], rename("deploys"), DEPLOYS), entry("delivers_to", "pipeline", ["system_ref"], rename("deliversTo"), { detail: JOB }), entry("builds", "pipeline", ["service"], rename("builds"), { detail: {
			job: "job",
			tagScheme: "tagScheme"
		} }), entry("runs_as", "pipeline", ["identity"], rename("runsAs"), { detail: JOB }), entry("runs_as", "service_instance", ["identity"], rename("runsAs")), entry("within", "cloud_resource", ["cloud_account"], rename("within")), entry("within", "cloud_resource", ["cloud_resource"], rename("within")), entry("provisioned_for", "cloud_resource", ["core_infrastructure"], rename("provisionedFor")), entry("provisioned_for", "cloud_resource", ["service_instance"], rename("provisionedFor")), entry("runs_on", "service_instance", ["cloud_resource"], {
			rule: "split",
			by: "surface_hosts",
			relations: {
				one: "providedAs",
				many: "runsOn"
			}
		}), entry("connects_to", "service_instance", ["cloud_resource"], rename("connectsTo"), { operator: {
			reference: "detail.reference",
			configuredAddresses: "detail.addresses"
		} }), entry("connects_to", "service_instance", ["service_instance"], rename("connectsTo"), { operator: {
			reference: "detail.reference",
			configuredAddresses: "detail.addresses"
		} }), entry("key", "service_instance", ["environment", "core_infrastructure"], {
			rule: "read_from_key",
			relation: "inScope",
			from: "scope"
		}), entry("key", "service", ["repo"], {
			rule: "read_from_key",
			relation: "declaredIn",
			from: "repository"
		}), entry("key", "pipeline", ["repo"], {
			rule: "read_from_key",
			relation: "declaredIn",
			from: "repository"
		}), entry("key", "core_infrastructure", ["repo"], {
			rule: "read_from_key",
			relation: "declaredIn",
			from: "repository"
		}), entry("key", "cloud_resource", ["repo"], {
			rule: "read_from_key",
			relation: "declaredIn",
			from: "repository"
		});
	})))();
}
// ../contract/src/topology/lookup-answer.ts
var topologyHandleSchema, topologyAnswerEntitySchema, topologyAnswerRelationSchema, topologyDeployedFromViaSchema, topologyGuidanceFactSchema, topologyGuidanceReasonSchema, topologyGuidanceWaitingPlacementSchema, topologyGuidanceWhereToLookSchema, topologyGuidanceParkedSchema, topologyGuidanceUnresolvedSchema, topologyGuidanceInheritedSchema, topologyGuidanceRepositorySchema, topologyGuidanceConnectionsNotCoveredSchema, topologyGuidanceDeclaredPrincipalSchema, topologyGuidanceParkedConnectionSchema, topologyAnswerGuidanceSchema, topologyAccessWithoutIdentitySchema, topologyAnswerOperatorSchema, topologyAnswerSearchedSchema, topologyAnswerFactSchema;
function init_lookup_answer() {
	return (init_lookup_answer = __esmMin((() => {
		init_types();
		init_candidates();
		init_nodes();
		init_ontology_vocabulary();
		init_team_fact_context();
		topologyHandleSchema = nonEmptyStringSchema;
		topologyAnswerEntitySchema = objectType({
			handle: topologyHandleSchema,
			class: nonEmptyStringSchema,
			key: unionType([stringType(), recordType(stringType(), unknownType())]).nullable(),
			name: nonEmptyStringSchema,
			alternateNames: arrayType(nonEmptyStringSchema).optional(),
			properties: recordType(stringType(), unknownType()),
			operator: recordType(stringType(), unknownType()).optional(),
			factKey: nonEmptyStringSchema.optional(),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyAnswerRelationSchema = objectType({
			relation: nonEmptyStringSchema,
			source: topologyHandleSchema,
			target: topologyHandleSchema,
			detail: recordType(stringType(), unknownType()).optional(),
			operator: recordType(stringType(), unknownType()).optional(),
			factKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyDeployedFromViaSchema = objectType({
			pipeline: topologyHandleSchema,
			job: nonEmptyStringSchema,
			factKey: nonEmptyStringSchema
		}).strip();
		topologyGuidanceFactSchema = objectType({
			factKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyGuidanceReasonSchema = objectType({
			kind: nonEmptyStringSchema,
			serviceInstance: topologyHandleSchema.optional(),
			identity: topologyHandleSchema.optional(),
			accountId: nonEmptyStringSchema.optional(),
			factKey: nonEmptyStringSchema,
			supportingFactKeys: arrayType(nonEmptyStringSchema).optional(),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyGuidanceWaitingPlacementSchema = objectType({
			surface: nonEmptyStringSchema,
			cloudResource: topologyHandleSchema.nullable(),
			state: nonEmptyStringSchema,
			confirmed: literalType(false),
			note: nonEmptyStringSchema,
			factKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyGuidanceWhereToLookSchema = objectType({
			serviceInstance: topologyHandleSchema,
			scope: topologyHandleSchema,
			waitingPlacement: topologyGuidanceWaitingPlacementSchema.optional(),
			deployedName: nonEmptyStringSchema,
			deployedBy: arrayType(topologyGuidanceFactSchema),
			candidates: arrayType(objectType({
				cloudResource: topologyHandleSchema,
				executionSurface: nonEmptyStringSchema.nullable(),
				cloudAccount: topologyHandleSchema.nullable(),
				reasons: arrayType(topologyGuidanceReasonSchema),
				access: arrayType(nonEmptyStringSchema),
				accessNote: nonEmptyStringSchema.optional()
			}).strip()),
			note: nonEmptyStringSchema
		}).strip();
		topologyGuidanceParkedSchema = objectType({
			relation: nonEmptyStringSchema,
			source: topologyHandleSchema.nullable(),
			target: topologyHandleSchema.nullable(),
			job: nonEmptyStringSchema,
			waitingOn: unionType([
				parkedPipelineReferenceSchema,
				parkedServiceReferenceSchema,
				recordType(stringType(), unknownType())
			]),
			tagScheme: nonEmptyStringSchema.optional(),
			targetRef: nonEmptyStringSchema.nullable().optional(),
			factKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyGuidanceUnresolvedSchema = objectType({
			cloudResource: topologyHandleSchema,
			templates: arrayType(nonEmptyStringSchema),
			environments: arrayType(topologyHandleSchema),
			appliedWith: nonEmptyStringSchema.nullable(),
			note: nonEmptyStringSchema
		}).strip();
		topologyGuidanceInheritedSchema = objectType({
			environment: topologyHandleSchema,
			/** Each with the `via` its Environment's own answer states it with, where a `deploys` reaches it. */
			deployedFrom: arrayType(topologyGuidanceFactSchema.extend({
				repository: topologyHandleSchema,
				via: arrayType(topologyDeployedFromViaSchema).optional()
			})),
			accessedAs: arrayType(topologyGuidanceFactSchema.extend({ identity: topologyHandleSchema })),
			accessesWithoutIdentity: numberType().int().nonnegative(),
			note: nonEmptyStringSchema
		}).strip();
		topologyGuidanceRepositorySchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strip();
		topologyGuidanceConnectionsNotCoveredSchema = objectType({
			unreviewed: arrayType(topologyGuidanceRepositorySchema),
			needsScan: arrayType(topologyGuidanceRepositorySchema),
			awaitingAnalysis: objectType({
				count: numberType().int().nonnegative(),
				listedBy: nonEmptyStringSchema
			}).strip(),
			note: nonEmptyStringSchema
		}).strip();
		topologyGuidanceDeclaredPrincipalSchema = objectType({
			status: nonEmptyStringSchema,
			identifier: nonEmptyStringSchema.optional(),
			declarations: arrayType(nonEmptyStringSchema).optional(),
			/** The lines of the declarations named, where several state one identifier. */
			citationKeys: arrayType(nonEmptyStringSchema).optional(),
			note: nonEmptyStringSchema
		}).strip();
		topologyGuidanceParkedConnectionSchema = objectType({
			waitingOn: unionType([
				parkedDeclaredResourceReferenceSchema.strip(),
				objectType({
					kind: literalType("address"),
					address: nonEmptyStringSchema,
					namespace: nonEmptyStringSchema.nullable()
				}).strip(),
				recordType(stringType(), unknownType())
			]),
			/** The setting or settings the Instance is configured through. */
			reference: nonEmptyStringSchema,
			confirmed: literalType(false),
			note: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyAnswerGuidanceSchema = objectType({
			whereToLook: arrayType(topologyGuidanceWhereToLookSchema).optional(),
			placementScope: objectType({
				note: nonEmptyStringSchema,
				unplacedServiceInstances: numberType().int().nonnegative()
			}).strip().optional(),
			unresolved: arrayType(topologyGuidanceUnresolvedSchema).optional(),
			parked: arrayType(topologyGuidanceParkedSchema).optional(),
			inherited: topologyGuidanceInheritedSchema.optional(),
			connectionsNotCovered: topologyGuidanceConnectionsNotCoveredSchema.optional(),
			declaredPrincipal: topologyGuidanceDeclaredPrincipalSchema.optional(),
			parkedConnections: arrayType(topologyGuidanceParkedConnectionSchema).optional()
		}).strip();
		topologyAccessWithoutIdentitySchema = objectType({
			environment: topologyHandleSchema,
			credentialName: nonEmptyStringSchema.optional(),
			credentialKind: nonEmptyStringSchema.optional(),
			usedIn: recordType(stringType(), unknownType()).optional(),
			access: arrayType(nonEmptyStringSchema),
			factKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyAnswerOperatorSchema = objectType({ accessesWithoutIdentity: arrayType(topologyAccessWithoutIdentitySchema).optional() }).strip();
		topologyAnswerSearchedSchema = objectType({
			relations: arrayType(stringType()),
			notHeld: arrayType(stringType())
		}).strip();
		topologyAnswerFactSchema = objectType({
			kind: nonEmptyStringSchema,
			canonicalFactKey: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
	})))();
}
// ../contract/src/topology/lookup.ts
var TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS, TOPOLOGY_LOOKUP_INPUT_MAX_BYTES, topologyNeighborhoodEntityKindSchema, topologyDiagnosticIdentitySchema, topologyNeighborhoodEntityReferenceSchema, topologyNeighborhoodCitationSchema, topologyLookupAnswerSchema, topologyLookupSuccessSchema, allSubjectKindsSchema, topologyLookupExtendableSubjectKindsSchema, topologyLookupExtendableAliasesSchema, topologyLookupSearchScopeSchema, topologyLookupRestrictionSchema, topologySubjectNotFoundValueSchema, topologySubjectNotFoundSchema, topologyLookupAmbiguousMatchSchema, topologySubjectAmbiguousValueSchema, topologySubjectAmbiguousSchema, topologyLookupMissingApplicationSchema, topologyLookupMissingServiceSchema, topologyEstateIncompleteApplicationStepSchema, topologyEstateIncompleteServiceStepSchema, topologyEstateIncompleteRepoStepSchema, topologyEstateIncompleteAmbiguousSourceStepSchema, estateIncompleteCommonSchema, topologyEstateMissingServiceSchema, topologyEstateMissingRepoSchema, topologyEstateAmbiguousSourceSchema, topologyEstateMissingApplicationSchema, topologyEstateIncompleteValueSchema, topologyEstateIncompleteSchema, topologyLookupEnvironmentUnresolvedValueSchema, topologyLookupEnvironmentUnresolvedSchema, topologyLookupResponseSchema, topologyRegistrationRequiredSchema, topologyDiscoveryRequiredSchema, topologyLookupInputErrorSchema, topologyLookupOutputErrorSchema, topologyLookupStorageErrorSchema;
function init_lookup() {
	return (init_lookup = __esmMin((() => {
		init_types();
		init_response();
		init_result_document();
		init_candidates();
		init_evidence();
		init_nodes();
		init_team_fact_context();
		init_lookup_answer();
		TOPOLOGY_LOOKUP_INPUT_MAX_CHARACTERS = 1024;
		TOPOLOGY_LOOKUP_INPUT_MAX_BYTES = 2048;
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
		objectType({
			templates: arrayType(nonEmptyStringSchema),
			environments: arrayType(topologyNeighborhoodEntityReferenceSchema),
			appliedWith: nonEmptyStringSchema.nullable(),
			note: nonEmptyStringSchema
		}).strip();
		topologyLookupAnswerSchema = objectType({
			matched: topologyHandleSchema,
			entities: arrayType(topologyAnswerEntitySchema),
			relations: arrayType(topologyAnswerRelationSchema),
			guidance: topologyAnswerGuidanceSchema,
			operator: topologyAnswerOperatorSchema,
			searched: topologyAnswerSearchedSchema,
			facts: arrayType(topologyAnswerFactSchema),
			citations: arrayType(topologyNeighborhoodCitationSchema),
			/**
			* How many entries each collection holds, where every count equals what it
			* carries: `entities`, each relation as
			* `relations.<name>`, each guidance collection as `guidance.<name>`, and
			* `operator.accessesWithoutIdentity`. A reader holding a slice tells a
			* collection the slice omitted from one the estate holds nothing for.
			*/
			counts: recordType(stringType(), numberType().int().nonnegative()).optional()
		}).strip();
		topologyLookupSuccessSchema = responseSchema(topologyLookupAnswerSchema).extend({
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
		topologyLookupRestrictionSchema = objectType({
			kind: nonEmptyStringSchema.optional(),
			environment: topologyHandleSchema.optional()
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
			templatedCloudResourcesNotMatched: numberType().int().positive().optional(),
			restrictedTo: topologyLookupRestrictionSchema.optional()
		}).strip();
		topologySubjectNotFoundSchema = responseSchema(topologySubjectNotFoundValueSchema).extend({ source: literalType("daemon") });
		topologyLookupAmbiguousMatchSchema = topologyNeighborhoodEntityReferenceSchema.extend({
			/** The `<Class>:<key>` handle to retry with, as every answer names an entity. */
			handle: nonEmptyStringSchema.optional(),
			/**
			* A Service Instance's Scope, its Environment or Core Infrastructure, by
			* handle: what a choice between Instances of one name turns on. Absent for
			* every other kind, and from a daemon before 42; a session before 42 strips it.
			*/
			scope: topologyHandleSchema.optional()
		});
		topologySubjectAmbiguousValueSchema = objectType({
			code: literalType("topology_subject_ambiguous"),
			message: nonEmptyStringSchema,
			searchScope: objectType({
				subjectKinds: allSubjectKindsSchema,
				extendableSubjectKinds: topologyLookupExtendableSubjectKindsSchema
			}).strip(),
			matches: arrayType(topologyLookupAmbiguousMatchSchema).min(2).max(25),
			matchesTruncated: booleanType(),
			retryWith: enumType(["handle", "canonical_key"]),
			restrictedTo: topologyLookupRestrictionSchema.optional()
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
		topologyLookupEnvironmentUnresolvedValueSchema = objectType({
			code: literalType("topology_lookup_environment_unresolved"),
			message: nonEmptyStringSchema,
			environment: nonEmptyStringSchema,
			unresolved: unionType([topologySubjectNotFoundValueSchema, topologySubjectAmbiguousValueSchema])
		}).strip();
		topologyLookupEnvironmentUnresolvedSchema = responseSchema(topologyLookupEnvironmentUnresolvedValueSchema).extend({ source: literalType("daemon") });
		topologyLookupResponseSchema = unionType([
			topologyLookupSuccessSchema,
			topologySubjectNotFoundSchema,
			topologySubjectAmbiguousSchema,
			topologyEstateIncompleteSchema,
			topologyLookupEnvironmentUnresolvedSchema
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
// ../contract/src/topology/hand-edit.ts
var sourceSchema, topologyHandEditKindSchema, topologyDeletableKindSchema, topologyDeletedKindSchema, topologyHandEditRefusalCodeSchema, topologyReplacedDeleteSchema, topologyAddOutcomeSchema, topologyAddResponseSchema, deleteEntrySchema, topologyDeleteOutcomeSchema, topologyDeleteResponseSchema, topologyEditableKindSchema, topologyEditRefusalCodeSchema, topologyChangeEntrySchema, topologyEditOutcomeSchema, topologyEditResponseSchema;
function init_hand_edit() {
	return (init_hand_edit = __esmMin((() => {
		init_types();
		init_response();
		init_confirmation();
		init_nodes();
		sourceSchema = nonEmptyStringSchema.optional();
		discriminatedUnionType("kind", [
			objectType({
				kind: literalType("application"),
				name: nonEmptyStringSchema,
				source: sourceSchema
			}).strict(),
			objectType({
				kind: literalType("service"),
				name: nonEmptyStringSchema,
				/** A committed Application the Service belongs under. */
				applicationKey: nonEmptyStringSchema.optional(),
				/** A committed Repo that implements it. Absent, the Service is keyed by its name across the estate. */
				repoKey: nonEmptyStringSchema.optional(),
				source: sourceSchema
			}).strict(),
			objectType({
				kind: literalType("environment"),
				name: nonEmptyStringSchema,
				applicationKey: nonEmptyStringSchema,
				source: sourceSchema
			}).strict(),
			objectType({
				kind: literalType("service_instance"),
				name: nonEmptyStringSchema,
				environmentKey: nonEmptyStringSchema,
				/** The logical Service it deploys, which nothing need have committed. */
				logicalServiceName: nonEmptyStringSchema,
				source: sourceSchema
			}).strict(),
			objectType({
				kind: literalType("cloud_resource"),
				name: nonEmptyStringSchema,
				/** The cloud it is in, and the type it is, as `handAddableSurfaceTypes` offers them. */
				provider: nonEmptyStringSchema,
				resourceType: nonEmptyStringSchema,
				/** The provider's own account id, where known. It is part of the key. */
				accountId: nonEmptyStringSchema.optional(),
				/** Committed Service Instances that run on it. Each one's earlier placement is replaced. */
				instanceKeys: arrayType(nonEmptyStringSchema).default([]),
				source: sourceSchema
			}).strict()
		]);
		topologyHandEditKindSchema = enumType([
			"application",
			"service",
			"environment",
			"service_instance",
			"cloud_resource"
		]);
		topologyDeletableKindSchema = enumType([
			...topologyHandEditKindSchema.options,
			"pipeline",
			"core_infrastructure"
		]);
		topologyDeletedKindSchema = enumType([...topologyDeletableKindSchema.options, "implemented_in"]);
		topologyHandEditRefusalCodeSchema = enumType([
			"invalid_request",
			"invalid_name",
			"name_taken",
			"parent_not_found",
			"unknown_repo",
			"not_found",
			"not_deletable",
			"cost_busy",
			"installation_unknown",
			"storage_refused",
			"team_assertion_protected",
			"publication_pending"
		]);
		topologyReplacedDeleteSchema = objectType({
			entryId: numberType().int().positive(),
			name: nonEmptyStringSchema,
			notRestored: arrayType(objectType({
				kind: topologyHandEditKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			})),
			/** Whether the delete dismissed discovered content, which the next scan now offers for review. */
			offeredAtNextScan: booleanType()
		});
		topologyAddOutcomeSchema = discriminatedUnionType("outcome", [objectType({
			outcome: literalType("added"),
			kind: topologyHandEditKindSchema,
			key: nonEmptyStringSchema,
			replacesDelete: topologyReplacedDeleteSchema.optional(),
			/** Present only when there are any, and absent from a daemon from before they were reported. */
			placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
		}), objectType({
			outcome: literalType("refused"),
			code: topologyHandEditRefusalCodeSchema,
			message: stringType().min(1)
		})]);
		topologyAddResponseSchema = responseSchema(topologyAddOutcomeSchema).extend({ source: literalType("daemon") });
		objectType({
			kind: topologyDeletableKindSchema,
			key: nonEmptyStringSchema,
			confirm: booleanType().default(false),
			/** The `plan` a preview answered. A confirmation naming another plan, or none, is refused. */
			plan: nonEmptyStringSchema.optional()
		}).strict();
		deleteEntrySchema = objectType({
			kind: enumType([...topologyDeletableKindSchema.options, "relationship"]),
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		});
		topologyDeleteOutcomeSchema = discriminatedUnionType("outcome", [objectType({
			outcome: enumType(["preview", "deleted"]),
			/** The node and what is removed with it. */
			removes: arrayType(deleteEntrySchema),
			/** What stays, unlinked, because its own key does not depend on the node. */
			leaves: arrayType(deleteEntrySchema),
			/** Identifies what this answer lists. Present on a preview; the confirmation sends it back. */
			plan: nonEmptyStringSchema.optional(),
			/**
			* Whether the delete also tells discovery not to offer the node back: true
			* for a node discovery produced, false for one a practitioner added, which
			* no code declares.
			*/
			dismisses: booleanType(),
			/** The change-record entry a confirmed delete appended, which Undo names. */
			entryId: numberType().int().positive().optional(),
			/** Present only when there are any, and absent from a daemon from before they were reported. */
			placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional(),
			/** Connections that stay and rested on what goes. Present only when there are any. */
			restingConnections: arrayType(topologyRestingConnectionSchema).min(1).optional()
		}), objectType({
			outcome: literalType("refused"),
			code: topologyHandEditRefusalCodeSchema,
			message: stringType().min(1)
		})]);
		topologyDeleteResponseSchema = responseSchema(topologyDeleteOutcomeSchema).extend({ source: literalType("daemon") });
		topologyEditableKindSchema = enumType([
			"application",
			"service",
			"environment",
			"service_instance",
			"repo"
		]);
		objectType({
			kind: topologyEditableKindSchema,
			key: nonEmptyStringSchema,
			/** Rename the node. */
			name: nonEmptyStringSchema.optional(),
			/** Change a Service's or Environment's Application. */
			applicationKey: nonEmptyStringSchema.nullable().optional(),
			/** Change an Instance's Service. */
			serviceKey: nonEmptyStringSchema.nullable().optional(),
			/** Change an Instance's `runs_on`. */
			runsOnKey: nonEmptyStringSchema.nullable().optional(),
			/** Give a hand-added Service with no repository a committed repository (rekeys the Service). */
			repoKey: nonEmptyStringSchema.optional(),
			/** When the panel was loaded, so a concurrent edit is refused as stale. */
			readAt: nonEmptyStringSchema,
			/** The targets shown when editing each submitted relationship. Null means there was no link. */
			expectedRelationships: objectType({
				applicationKey: nonEmptyStringSchema.nullable().optional(),
				serviceKey: nonEmptyStringSchema.nullable().optional(),
				runsOnKey: nonEmptyStringSchema.nullable().optional()
			}).strict().optional()
		}).strict();
		topologyEditRefusalCodeSchema = enumType([
			"invalid_request",
			"not_found",
			"name_taken",
			"parent_not_found",
			"unknown_repo",
			"key_taken",
			"stale",
			"cost_busy",
			"installation_unknown",
			"storage_refused",
			"team_assertion_protected"
		]);
		topologyChangeEntrySchema = objectType({
			id: numberType().int().positive(),
			act: enumType([
				"add",
				"edit",
				"delete",
				"undo_add",
				"undo_edit",
				"undo_delete",
				"readd"
			]),
			/** Human-readable description of what changed. */
			description: nonEmptyStringSchema,
			at: nonEmptyStringSchema,
			workstation: nonEmptyStringSchema,
			/** Whether this entry can be undone (the newest undoable one). */
			canUndo: booleanType()
		});
		topologyEditOutcomeSchema = discriminatedUnionType("outcome", [objectType({
			outcome: literalType("saved"),
			kind: topologyEditableKindSchema,
			key: nonEmptyStringSchema,
			/** The new name after the edit, if it was a rename. */
			name: nonEmptyStringSchema.optional(),
			/** The new key after a rekey (giving a Service its repository). */
			newKey: nonEmptyStringSchema.optional(),
			/** Alternate names this edit did not keep because, under the Application it moved to, they clash. */
			droppedAlternateNames: arrayType(objectType({
				name: nonEmptyStringSchema,
				reason: nonEmptyStringSchema
			})).optional(),
			/** The change-record entry this edit appended. */
			entryId: numberType().int().positive(),
			/** The node's change history after this edit, newest first. */
			changes: arrayType(topologyChangeEntrySchema)
		}), objectType({
			outcome: literalType("refused"),
			code: topologyEditRefusalCodeSchema,
			message: stringType().min(1),
			/** For a stale refusal, the current values the panel can reload. */
			current: objectType({
				name: nonEmptyStringSchema,
				applicationKey: nonEmptyStringSchema.nullable().optional(),
				serviceKey: nonEmptyStringSchema.nullable().optional(),
				runsOnKey: nonEmptyStringSchema.nullable().optional(),
				repoKey: nonEmptyStringSchema.nullable().optional(),
				readAt: nonEmptyStringSchema
			}).optional()
		})]);
		topologyEditResponseSchema = responseSchema(topologyEditOutcomeSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/taken-out.ts
var isoTimeSchema, takenOutDeleteSchema, takenOutDeletedJobSchema, takenOutRepoConfirmationSchema, takenOutApplicationConfirmationSchema, takenOutDecisionSchema, takenOutIgnoredSchema, takenOutRepositorySchema, takenOutWaitingSchema, takenOutSchema, takenOutResponseSchema, topologyUndoRefusalCodeSchema, topologyUndoOutcomeSchema, topologyUndoResponseSchema;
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
			kind: topologyDeletedKindSchema,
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
		takenOutRepoConfirmationSchema = objectType({
			act: literalType("repo_confirmed"),
			entryId: numberType().int().positive(),
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** Each node or relationship it removed, by name. */
			removes: arrayType(nonEmptyStringSchema),
			publishedRevision: stringType().regex(/^(0|[1-9][0-9]*)$/).optional(),
			at: isoTimeSchema,
			workstation: nonEmptyStringSchema
		});
		takenOutApplicationConfirmationSchema = objectType({
			act: literalType("application_confirmed"),
			entryId: numberType().int().positive(),
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** Each node it removed, by name. */
			removes: arrayType(nonEmptyStringSchema),
			publishedRevision: stringType().regex(/^(0|[1-9][0-9]*)$/).optional(),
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
			deletedJobs: arrayType(takenOutDeletedJobSchema).default([]),
			/** Repo confirmations that removed something. Defaulted so a listing from before they were recorded still parses. */
			confirmations: arrayType(takenOutRepoConfirmationSchema).default([])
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
			waiting: arrayType(takenOutWaitingSchema),
			/**
			* Application confirmations that removed something, which belong to no one
			* repository. Defaulted so a listing from before they were recorded still parses.
			*/
			applicationConfirmations: arrayType(takenOutApplicationConfirmationSchema).default([])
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
			}).strict(),
			objectType({
				kind: literalType("repo_confirmation"),
				entryId: numberType().int().positive()
			}).strict(),
			objectType({
				kind: literalType("application_confirmation"),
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
				kind: topologyDeletedKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** Present only when there are any, and absent from a daemon from before they were reported. */
				placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
			}),
			objectType({
				outcome: literalType("reverted"),
				kind: topologyEditableKindSchema,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** For an Application's rename taken back: Environments placement could not move. Present only when there are any, and absent from a daemon from before they were reported. */
				placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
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
				outcome: literalType("confirmation_undone"),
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
var TOPOLOGY_LIST_KINDS, topologyListKindSchema, scopeSchema, TOPOLOGY_LIST_SCOPE_KINDS, topologyListScopeKindSchema, topologyListRelationSchema, topologyListWaitingPlacementSchema, topologyListUnresolvedNameSchema, topologyListGuidanceSchema, topologyListEntrySchema, topologyListValueSchema, topologyListSuccessSchema, topologyListScopeUnresolvedSchema, topologyListRefusalSchema;
function init_list() {
	return (init_list = __esmMin((() => {
		init_result_document();
		init_types();
		init_response();
		init_lookup_answer();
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
		TOPOLOGY_LIST_SCOPE_KINDS = [
			"application",
			"environment",
			"service",
			"repo",
			"cloud_account",
			"execution_surface",
			"core_infrastructure"
		];
		topologyListScopeKindSchema = enumType(TOPOLOGY_LIST_SCOPE_KINDS);
		objectType({
			kind: topologyListKindSchema,
			scope: scopeSchema.optional(),
			scopeKind: topologyListScopeKindSchema.optional()
		}).strict().refine((request) => request.scopeKind === void 0 || request.scope !== void 0, {
			message: "a scope kind narrows a scope, so it is given only with a scope",
			path: ["scopeKind"]
		});
		topologyListRelationSchema = objectType({
			relation: nonEmptyStringSchema,
			source: topologyHandleSchema,
			target: topologyHandleSchema,
			citationKeys: arrayType(nonEmptyStringSchema),
			factLabel: topologyFactLabelSchema.optional()
		}).strip();
		topologyListWaitingPlacementSchema = objectType({
			surface: nonEmptyStringSchema,
			state: nonEmptyStringSchema,
			confirmed: literalType(false),
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListUnresolvedNameSchema = objectType({
			templates: arrayType(nonEmptyStringSchema),
			environments: arrayType(topologyHandleSchema),
			appliedWith: nonEmptyStringSchema.nullable(),
			note: nonEmptyStringSchema,
			citationKeys: arrayType(nonEmptyStringSchema)
		}).strip();
		topologyListGuidanceSchema = objectType({
			/** A Service Instance with no recorded placement: that none is, and where to look. */
			placement: nonEmptyStringSchema.optional(),
			/** Its placement discovery staged and nobody confirmed, where there is one. */
			waitingPlacement: topologyListWaitingPlacementSchema.optional(),
			/** A Declared Resource whose name or an alias is a template: that it is not resolved, for whom, and the declaration that says so. */
			unresolved: topologyListUnresolvedNameSchema.optional()
		}).strip();
		topologyListEntrySchema = objectType({
			entity: topologyAnswerEntitySchema,
			/** Each path from the scope to it, every relation cited and in its own direction, in the order the walk crossed them; empty with no scope. */
			placedBy: arrayType(arrayType(topologyListRelationSchema)),
			/**
			* Its own facts a list states whatever its scope: a Service Instance's
			* `inScope`, `runsOn` or `providedAs`, `runsAs` and `connectsTo`; a
			* Declared Resource's `within`. Absent for a kind that states none.
			*/
			relations: arrayType(topologyListRelationSchema).optional(),
			guidance: topologyListGuidanceSchema.optional()
		}).strip();
		topologyListValueSchema = objectType({
			/** The kind listed, as requested. */
			kind: stringType().min(1),
			/** The scope's handle, named in `entities`, or null with no scope. */
			scope: topologyHandleSchema.nullable(),
			/** How many entries the whole list holds. */
			count: numberType().int().nonnegative(),
			entries: arrayType(topologyListEntrySchema),
			/**
			* Every other entity a path or an entry's relation names, the scope
			* included, each once: how a relation's handle that is not an entry's is
			* read. Each carries its properties and reach as an entry's does.
			*/
			entities: arrayType(topologyAnswerEntitySchema),
			/** The ontology relations this list read, stated on every entry they hold for, and those Operator holds nowhere. */
			searched: topologyAnswerSearchedSchema,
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
				"topology_list_output_too_large",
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
/** The discovery prompt's rule for naming a job, built from the table so the two cannot disagree. */
function stagedJobNamingGuidance() {
	const staged = CI_STAGE_CONVENTIONS.flatMap((convention) => convention.hasStages ? [convention] : []);
	const unstaged = CI_STAGE_CONVENTIONS.filter((convention) => !convention.hasStages);
	const perSystem = staged.map((convention) => `${convention.system}: the stage is ${convention.stageIs}; the job is ${convention.jobIs}`).join(". ");
	return [
		`A job is named \`<stage> / <job>\` when its CI system groups jobs into stages (${staged.map((c) => c.system).join(", ")}): the stage's name, a space, a slash, a space, then the job's name, each exactly as the file declares it (\`DeployProd / deploy\`). ${perSystem}.`,
		`Use the same string for the same job in every entry that names it. Two stages that each declare a job of the same name are two jobs, reported as two entries.`,
		`A job in a CI system without stages (${unstaged.map((c) => c.system).join(", ")}) is named by ${unstaged.map((c) => c.jobIs).join(" or ")} alone, and its name is never prefixed. A job the file declares no stage for is named by the job alone.`
	].join(" ");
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
export { IDENTITY_KINDS as $, init_repository_key as A, templateSegmentsSchema as B, init_pending_work as C, init_ontology_vocabulary as D, init_lookup_answer as E, init_team_fact_context as F, executionSurfaceLabel as G, cdkSpellings as H, topologyFactLabelSchema as I, pulumiSpellings as J, handAddableSurfaceTypes as K, init_template_segments as L, canonicalKeySegmentV1 as M, handCloudResourceKeyV1 as N, init_team_graph as O, init_keys as P, storedTopologyEvidenceArraySchema as Q, isTemplatedName as R, topologyEditableKindSchema as S, init_lookup as T, executionSurfaceHosts as U, init_result_document as V, executionSurfaceHostsOfLabel as W, isoTimestampSchema as X, init_evidence as Y, stagedTopologyEvidenceSchema as Z, init_hand_edit as _, askedExpressions as a, credentialNameKindSchema as at, topologyDeleteResponseSchema as b, surfaceNamePreview as c, isIdentityKind as ct, init_identity_reach as d, pipelinePayloadSchema as dt, cloudAccountPayloadSchema as et, init_team_graph_evidence_merge as f, refineServiceInstanceScope as ft, topologyUndoResponseSchema as g, takenOutResponseSchema as h, topologyNameCollisionGuidance as i, coreInfrastructurePayloadSchema as it, applicationKeyV1 as j, teamGraphNodeRefSchema as k, templatedSurfaceNames as l, nonEmptyStringSchema as lt, init_taken_out as m, stagedJobNamingGuidance as n, cloudResourcePayloadSchema as nt, init_surface_names as o, identityKindSchema as ot, init_team_graph_hashes as p, repoScanPayloadSchema as pt, init_execution_surfaces as q, init_name_collision as r, cloudResourceSourceKindSchema as rt, resolveSurfaceNames as s, init_nodes as st, init_staged_job_name as t, cloudResourceFingerprintV1Projection as tt, init_list as u, pipelineListenEntrySchema as ut, topologyAddResponseSchema as v, pendingTopologyReviewSchema as w, topologyEditResponseSchema as x, topologyChangeEntrySchema as y, templateSegmentCitationSchema as z };
