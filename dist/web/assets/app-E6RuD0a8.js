import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { a as init_types, c as numberType, f as stringType, i as enumType, l as objectType, n as booleanType, o as literalType, r as discriminatedUnionType, t as arrayType } from "./vendor-CEhkXK6P.js";
import { U as init_response, W as responseSchema } from "./app-C6y1M7Wy.js";
import { K as nonEmptyStringSchema, W as init_nodes } from "./app-CVlao_QW.js";
import { c as topologyPlacementNotMovedSchema, o as init_confirmation } from "./app-CNLOFAof.js";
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
/** Whether a declared type is an Execution Surface; see `executionSurfaceLabel` for how a spelling is matched. */
function isExecutionSurfaceType(sourceKind, resourceType) {
	return executionSurfaceLabel(sourceKind, resourceType) !== null;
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
var ROWS, EXECUTION_SURFACE_ROWS, KUBERNETES_CLUSTER_ROW, KUBERNETES_MANIFEST_SURFACE_KINDS, SPELLING_CLOUDS;
function init_execution_surfaces() {
	return (init_execution_surfaces = __esmMin((() => {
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
			}
		];
		EXECUTION_SURFACE_ROWS = new Map(ROWS.flatMap((row) => [
			...row.terraform ?? [],
			...row.cloudformation ?? [],
			...(row.cdk ?? []).flatMap(cdkSpellings),
			...(row.pulumi ?? []).flatMap(pulumiSpellings)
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
			[/^(azurerm_|azure:|azure-native:)/, "azure"],
			[/^(digitalocean_|digitalocean:)/, "digitalocean"]
		];
	})))();
}
// ../contract/src/topology/hand-edit.ts
var sourceSchema, topologyHandEditKindSchema, topologyHandEditRefusalCodeSchema, topologyReplacedDeleteSchema, topologyAddOutcomeSchema, topologyAddResponseSchema, deleteEntrySchema, topologyDeleteOutcomeSchema, topologyDeleteResponseSchema, topologyEditableKindSchema, topologyEditRefusalCodeSchema, topologyChangeEntrySchema, topologyEditOutcomeSchema, topologyEditResponseSchema;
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
			kind: topologyHandEditKindSchema,
			key: nonEmptyStringSchema,
			confirm: booleanType().default(false),
			/** The `plan` a preview answered. A confirmation naming another plan, or none, is refused. */
			plan: nonEmptyStringSchema.optional()
		}).strict();
		deleteEntrySchema = objectType({
			kind: enumType([
				"application",
				"service",
				"environment",
				"service_instance",
				"cloud_resource",
				"relationship"
			]),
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
			placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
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
export { storedTopologyEvidenceArraySchema as _, topologyEditResponseSchema as a, executionSurfaceCloud as c, handAddableSurfaceTypes as d, init_execution_surfaces as f, stagedTopologyEvidenceSchema as g, isoTimestampSchema as h, topologyDeleteResponseSchema as i, executionSurfaceHosts as l, init_evidence as m, topologyAddResponseSchema as n, topologyEditableKindSchema as o, isExecutionSurfaceType as p, topologyChangeEntrySchema as r, topologyHandEditKindSchema as s, init_hand_edit as t, executionSurfaceLabel as u, topologyEvidenceKindSchema as v };
