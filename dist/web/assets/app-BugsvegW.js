import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, _ as recordType, b as unionType, c as booleanType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, m as numberType, s as arrayType, u as enumType, v as stringType, x as unknownType } from "./vendor-Ddo2xeVo.js";
import { U as init_response, W as responseSchema } from "./app-D7jE5tcr.js";
import { H as cdkSpellings, J as pulumiSpellings, Q as storedTopologyEvidenceArraySchema, Y as init_evidence, Z as stagedTopologyEvidenceSchema, lt as nonEmptyStringSchema, pt as repoScanPayloadSchema, q as init_execution_surfaces, rt as cloudResourceSourceKindSchema, st as init_nodes, ut as pipelineListenEntrySchema } from "./app-73oIsIiR.js";
import { c as topologyCandidatePayloadSchema, f as topologyReviewScopeSchema, n as init_candidates, t as cloudResourceCandidatePayloadSchema, u as topologyRepoReferenceSchema } from "./app-C6L78lt1.js";
import { c as init_edges, u as pipelineTriggerVariableSchema } from "./app-C16GYULC.js";
// ../contract/src/topology/declared-resource-kinds.ts
/**
* A row's spellings as one source kind writes them. A CDK app may also name
* the CloudFormation type it synthesizes, so CDK reads both.
*/
function spellingsFor(sourceKind, row) {
	switch (sourceKind) {
		case "terraform": return row.terraform ?? [];
		case "cloudformation": return row.cloudformation ?? [];
		case "cdk": return [...(row.cdk ?? []).flatMap(cdkSpellings), ...row.cloudformation ?? []];
		case "pulumi": return (row.pulumi ?? []).flatMap(pulumiSpellings);
		case "kubernetes":
		case "compose": return [];
	}
}
/** A source kind and a type as one map key. */
function principalKey(sourceKind, resourceType) {
	return `${sourceKind}\u0000${resourceType}`;
}
/** Refuses a connects_to reference that carries a secret value rather than a name. */
function refusesConnectsToReference(reference) {
	const trimmed = reference.trim();
	if (trimmed.length === 0) return true;
	if (/password\s*=\s*[^;\s&]+/i.test(trimmed) && !/password\s*=\s*\$\{/i.test(trimmed)) return true;
	if (/AccountKey\s*=\s*[A-Za-z0-9+/=]{20,}/i.test(trimmed)) return true;
	if (/DefaultEndpointsProtocol=https;AccountName=[^;]+;AccountKey=[^;]+/i.test(trimmed)) return true;
	return CONNECTS_TO_CREDENTIAL_PATTERNS.some((pattern) => pattern.test(trimmed));
}
var PRINCIPAL_ROWS, CONNECTS_TO_CREDENTIAL_PATTERNS;
function init_declared_resource_kinds() {
	return (init_declared_resource_kinds = __esmMin((() => {
		init_nodes();
		init_execution_surfaces();
		new Map([
			{
				label: "RDS instance",
				kind: "data store",
				terraform: ["aws_db_instance"],
				cloudformation: ["AWS::RDS::DBInstance"],
				pulumi: ["aws:rds/instance:Instance"]
			},
			{
				label: "RDS cluster",
				kind: "data store",
				terraform: ["aws_rds_cluster"],
				cloudformation: ["AWS::RDS::DBCluster"],
				pulumi: ["aws:rds/cluster:Cluster"]
			},
			{
				label: "DynamoDB table",
				kind: "data store",
				terraform: ["aws_dynamodb_table"],
				cloudformation: ["AWS::DynamoDB::Table"],
				pulumi: ["aws:dynamodb/table:Table"]
			},
			{
				label: "ElastiCache cluster",
				kind: "data store",
				terraform: ["aws_elasticache_cluster", "aws_elasticache_replication_group"],
				pulumi: ["aws:elasticache/cluster:Cluster", "aws:elasticache/replicationGroup:ReplicationGroup"]
			},
			{
				label: "Timescale service",
				kind: "data store",
				terraform: ["timescale_service"]
			},
			{
				label: "Cloud SQL instance",
				kind: "data store",
				terraform: ["google_sql_database_instance"],
				pulumi: ["gcp:sql/databaseInstance:DatabaseInstance"]
			},
			{
				label: "Memorystore instance",
				kind: "data store",
				terraform: ["google_redis_instance"],
				pulumi: ["gcp:redis/instance:Instance"]
			},
			{
				label: "Cosmos DB account",
				kind: "data store",
				terraform: ["azurerm_cosmosdb_account"],
				pulumi: ["azure:cosmosdb/account:Account"]
			},
			{
				label: "Azure Cache for Redis",
				kind: "data store",
				terraform: ["azurerm_redis_cache"],
				pulumi: ["azure:redis/cache:Cache"]
			},
			{
				label: "OpenSearch domain",
				kind: "data store",
				terraform: ["aws_opensearch_domain", "aws_elasticsearch_domain"],
				cloudformation: ["AWS::OpenSearchService::Domain"]
			},
			{
				label: "DocumentDB cluster",
				kind: "data store",
				terraform: ["aws_docdb_cluster"],
				cloudformation: ["AWS::DocDB::DBCluster"]
			},
			{
				label: "Redshift cluster",
				kind: "data store",
				terraform: ["aws_redshift_cluster"],
				cloudformation: ["AWS::Redshift::Cluster"]
			},
			{
				label: "Neptune cluster",
				kind: "data store",
				terraform: ["aws_neptune_cluster"],
				cloudformation: ["AWS::Neptune::DBCluster"]
			},
			{
				label: "MemoryDB cluster",
				kind: "data store",
				terraform: ["aws_memorydb_cluster"],
				cloudformation: ["AWS::MemoryDB::Cluster"]
			},
			{
				label: "SQL database",
				kind: "data store",
				terraform: [
					"azurerm_mssql_database",
					"azurerm_postgresql_flexible_server",
					"azurerm_mysql_flexible_server"
				],
				pulumi: ["azure:mssql/database:Database", "azure:dbforpostgresql/flexibleServer:FlexibleServer"]
			},
			{
				label: "Key vault",
				kind: "secret store",
				terraform: ["azurerm_key_vault"],
				pulumi: ["azure:keyvault/vault:Vault"]
			},
			{
				label: "Secrets Manager secret",
				kind: "secret store",
				terraform: ["aws_secretsmanager_secret"],
				cloudformation: ["AWS::SecretsManager::Secret"],
				pulumi: ["aws:secretsmanager/secret:Secret"]
			},
			{
				label: "SSM parameter",
				kind: "secret store",
				terraform: ["aws_ssm_parameter"],
				cloudformation: ["AWS::SSM::Parameter"],
				pulumi: ["aws:ssm/parameter:Parameter"]
			},
			{
				label: "Secret Manager secret",
				kind: "secret store",
				terraform: ["google_secret_manager_secret"],
				pulumi: ["gcp:secretmanager/secret:Secret"]
			},
			{
				label: "Key vault secret",
				kind: "secret store",
				terraform: ["azurerm_key_vault_secret"],
				pulumi: ["azure:keyvault/secret:Secret"]
			},
			{
				label: "S3 bucket",
				kind: "object storage",
				terraform: ["aws_s3_bucket"],
				cloudformation: ["AWS::S3::Bucket"],
				pulumi: ["aws:s3/bucket:Bucket"]
			},
			{
				label: "Storage bucket",
				kind: "object storage",
				terraform: [
					"google_storage_bucket",
					"azurerm_storage_account",
					"azurerm_storage_container"
				],
				pulumi: ["gcp:storage/bucket:Bucket", "azure:storage/account:Account"]
			},
			{
				label: "SQS queue",
				kind: "messaging",
				terraform: ["aws_sqs_queue"],
				cloudformation: ["AWS::SQS::Queue"],
				pulumi: ["aws:sqs/queue:Queue"]
			},
			{
				label: "SNS topic",
				kind: "messaging",
				terraform: ["aws_sns_topic"],
				cloudformation: ["AWS::SNS::Topic"],
				pulumi: ["aws:sns/topic:Topic"]
			},
			{
				label: "Service Bus queue",
				kind: "messaging",
				terraform: ["azurerm_servicebus_queue", "azurerm_servicebus_topic"],
				pulumi: ["azure:servicebus/queue:Queue", "azure:servicebus/topic:Topic"]
			},
			{
				label: "Kinesis stream",
				kind: "messaging",
				terraform: ["aws_kinesis_stream"],
				cloudformation: ["AWS::Kinesis::Stream"],
				pulumi: ["aws:kinesis/stream:Stream"]
			},
			{
				label: "MSK cluster",
				kind: "messaging",
				terraform: ["aws_msk_cluster"],
				cloudformation: ["AWS::MSK::Cluster"]
			},
			{
				label: "MQ broker",
				kind: "messaging",
				terraform: ["aws_mq_broker"],
				cloudformation: ["AWS::AmazonMQ::Broker"]
			},
			{
				label: "Pub/Sub topic",
				kind: "messaging",
				terraform: ["google_pubsub_topic"],
				pulumi: ["gcp:pubsub/topic:Topic"]
			},
			{
				label: "Event Hub",
				kind: "messaging",
				terraform: ["azurerm_eventhub", "azurerm_eventhub_namespace"],
				pulumi: ["azure:eventhub/eventHub:EventHub"]
			},
			{
				label: "Service Bus namespace",
				kind: "messaging",
				terraform: ["azurerm_servicebus_namespace"],
				pulumi: ["azure:servicebus/namespace:Namespace"]
			},
			{
				label: "VPC",
				kind: "network",
				networkRole: "network",
				terraform: [
					"aws_vpc",
					"google_compute_network",
					"azurerm_virtual_network"
				],
				cloudformation: ["AWS::EC2::VPC"],
				pulumi: [
					"aws:ec2/vpc:Vpc",
					"gcp:compute/network:Network",
					"azure:network/virtualNetwork:VirtualNetwork"
				]
			},
			{
				label: "Subnet",
				kind: "network",
				networkRole: "subnet",
				terraform: [
					"aws_subnet",
					"google_compute_subnetwork",
					"azurerm_subnet"
				],
				cloudformation: ["AWS::EC2::Subnet"],
				pulumi: [
					"aws:ec2/subnet:Subnet",
					"gcp:compute/subnetwork:Subnetwork",
					"azure:network/subnet:Subnet"
				]
			},
			{
				label: "Load balancer",
				kind: "network",
				networkRole: "entry where internet-facing",
				terraform: [
					"aws_lb",
					"aws_alb",
					"azurerm_lb",
					"google_compute_forwarding_rule"
				],
				cloudformation: ["AWS::ElasticLoadBalancingV2::LoadBalancer"],
				pulumi: ["aws:lb/loadBalancer:LoadBalancer", "azure:lb/lb:Lb"]
			},
			{
				label: "ECS service",
				kind: "compute",
				terraform: ["aws_ecs_service"],
				cloudformation: ["AWS::ECS::Service"],
				pulumi: ["aws:ecs/service:Service"]
			},
			{
				label: "Target group",
				kind: "network",
				terraform: ["aws_lb_target_group", "aws_alb_target_group"],
				cloudformation: ["AWS::ElasticLoadBalancingV2::TargetGroup"],
				pulumi: ["aws:lb/targetGroup:TargetGroup"]
			},
			{
				label: "Security group",
				kind: "network",
				terraform: [
					"aws_security_group",
					"azurerm_network_security_group",
					"google_compute_firewall"
				],
				cloudformation: ["AWS::EC2::SecurityGroup"],
				pulumi: ["aws:ec2/securityGroup:SecurityGroup"]
			},
			{
				label: "Database subnet group",
				kind: "network",
				terraform: ["aws_db_subnet_group", "aws_elasticache_subnet_group"],
				cloudformation: ["AWS::RDS::DBSubnetGroup"]
			},
			{
				label: "Transit gateway",
				kind: "network",
				networkRole: "connector",
				terraform: ["aws_ec2_transit_gateway"],
				cloudformation: ["AWS::EC2::TransitGateway"]
			},
			{
				label: "Transit gateway peering",
				kind: "network",
				networkRole: "connector",
				terraform: [
					"aws_ec2_transit_gateway_peering_attachment",
					"aws_ec2_transit_gateway_peering_attachment_accepter",
					"aws_ec2_transit_gateway_vpc_attachment"
				]
			},
			{
				label: "Internet gateway",
				kind: "network",
				networkRole: "exit",
				terraform: ["aws_internet_gateway"],
				cloudformation: ["AWS::EC2::InternetGateway"]
			},
			{
				label: "VPC endpoint",
				kind: "network",
				networkRole: "connector",
				terraform: ["aws_vpc_endpoint"],
				cloudformation: ["AWS::EC2::VPCEndpoint"]
			},
			{
				label: "NAT gateway",
				kind: "network",
				networkRole: "exit",
				terraform: [
					"aws_nat_gateway",
					"google_compute_router_nat",
					"azurerm_nat_gateway"
				],
				pulumi: ["aws:ec2/natGateway:NatGateway"]
			}
		].flatMap((row) => [
			...row.terraform ?? [],
			...row.cloudformation ?? [],
			...row.pulumi ?? []
		].map((type) => [type, row])));
		PRINCIPAL_ROWS = [
			{
				identityKind: "gcp-service-account",
				label: "GCP service account",
				terraform: ["google_service_account"],
				pulumi: ["gcp:serviceaccount/account:Account"]
			},
			{
				identityKind: "aws-role",
				label: "IAM role",
				terraform: ["aws_iam_role"],
				cloudformation: ["AWS::IAM::Role"],
				cdk: [{
					module: "aws_iam",
					dotnet: "IAM",
					type: "Role"
				}, {
					module: "aws_iam",
					dotnet: "IAM",
					type: "CfnRole"
				}],
				pulumi: ["aws:iam/role:Role"]
			},
			{
				identityKind: "azure-managed-identity",
				label: "Azure managed identity",
				terraform: ["azurerm_user_assigned_identity"],
				pulumi: ["azure:authorization/userAssignedIdentity:UserAssignedIdentity", "azure-native:managedidentity:UserAssignedIdentity"]
			},
			{
				identityKind: "azure-service-principal",
				label: "Azure service principal",
				terraform: ["azuread_service_principal"],
				pulumi: ["azuread:index/servicePrincipal:ServicePrincipal"]
			}
		];
		new Map(PRINCIPAL_ROWS.flatMap((row) => cloudResourceSourceKindSchema.options.flatMap((sourceKind) => spellingsFor(sourceKind, row).map((type) => [principalKey(sourceKind, type), {
			label: row.label,
			identityKind: row.identityKind
		}]))));
		new Map([
			{
				entity: "Cloud Account",
				label: "GCP project",
				terraform: ["google_project"],
				pulumi: ["gcp:organizations/project:Project"]
			},
			{
				entity: "Cloud Account",
				label: "AWS account",
				terraform: ["aws_organizations_account"],
				cloudformation: ["AWS::Organizations::Account"],
				cdk: [{
					module: "aws_organizations",
					dotnet: "Organizations",
					type: "CfnAccount"
				}],
				pulumi: ["aws:organizations/account:Account"]
			},
			{
				entity: "Cloud Account",
				label: "Azure subscription",
				terraform: ["azurerm_subscription"],
				pulumi: ["azure:core/subscription:Subscription", "azure-native:subscription:Alias"]
			}
		].flatMap((row) => cloudResourceSourceKindSchema.options.flatMap((sourceKind) => spellingsFor(sourceKind, row).map((type) => [principalKey(sourceKind, type), {
			entity: row.entity,
			label: row.label
		}]))));
		CONNECTS_TO_CREDENTIAL_PATTERNS = [
			/(?<![A-Za-z0-9])[a-z][a-z0-9+.-]*:\/\/[^/\s:#?]+:[^/\s@#?]+@/i,
			/(?<![A-Za-z0-9])gh[pousr]_[A-Za-z0-9]{20,}/,
			/(?<![A-Za-z0-9])github_pat_[A-Za-z0-9_]{20,}/,
			/(?<![A-Za-z0-9])gl(?:pat|dt|ptt|rt)-[A-Za-z0-9_-]{20,}/,
			/(?<![A-Za-z0-9])sk_(?:live|test)_[A-Za-z0-9]{16,}/,
			/(?<![A-Za-z0-9])(?:AKIA|ASIA)[0-9A-Z]{16}(?![0-9A-Z])/,
			/(?<![A-Za-z0-9])xox[abprs]-[A-Za-z0-9-]{10,}/,
			/-----BEGIN [A-Z ]*PRIVATE KEY-----/,
			/(?<![A-Za-z0-9])eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/
		];
	})))();
}
// ../contract/src/topology/credential-shape.ts
/**
* Whether a value contains a credential: one of `CREDENTIAL_PATTERNS`.
* Deliberately an explicit list rather than a length or entropy rule, which
* matches commit SHAs, image paths and version strings that are ordinary
* deploy values, and a false positive withholds an ordinary cited line's
* text. This is the write-boundary backstop the standing rule requires.
*
* A reference to another variable (`$VAR`, `${VAR}`, `${{ ... }}`) contains
* no credential: it names where a value comes from and never carries it.
*/
function isCredentialShaped(value) {
	return CREDENTIAL_PATTERNS.some((pattern) => pattern.test(value));
}
var CREDENTIAL_PATTERNS, REFERENCED;
function init_credential_shape() {
	return (init_credential_shape = __esmMin((() => {
		CREDENTIAL_PATTERNS = [
			/(?<![A-Za-z0-9])gh[pousr]_[A-Za-z0-9]{20,}/,
			/(?<![A-Za-z0-9])github_pat_[A-Za-z0-9_]{20,}/,
			/(?<![A-Za-z0-9])gl(?:pat|dt|ptt|rt)-[A-Za-z0-9_-]{20,}/,
			/(?<![A-Za-z0-9])sk_(?:live|test)_[A-Za-z0-9]{16,}/,
			/(?<![A-Za-z0-9])(?:AKIA|ASIA)[0-9A-Z]{16}(?![0-9A-Z])/,
			/(?<![A-Za-z0-9])xox[abprs]-[A-Za-z0-9-]{10,}/,
			/-----BEGIN [A-Z ]*PRIVATE KEY-----/,
			/(?<![A-Za-z0-9])eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/
		];
		REFERENCED = "\0";
		new RegExp(`(?:(?<![A-Za-z0-9+.${REFERENCED}-])[A-Za-z${REFERENCED}][A-Za-z0-9+.${REFERENCED}-]*:)?//(?=[^\\s/<>])`, "g");
	})))();
}
// ../contract/src/topology/confirmation.ts
/**
* The steps a Repository entry shows for its answers as confirmed: What it
* holds, then Pipelines unless Pipelines is no, Infrastructure only where
* infrastructure as code is yes, Instances where it has any group, and Confirm; set aside (all three
* no), What it holds and Confirm alone. A row on a step not shown is not
* written, so the browser drawing the steps and the daemon checking what an
* add writes read this one rule.
*/
function repositoryStepsShown(entry, answers) {
	if (answers.code === false && answers.iac === false && answers.pipelines === false) return ["whatItHolds", "confirm"];
	return [
		"whatItHolds",
		...entry.steps.pipelines !== null && answers.pipelines !== false ? ["pipelines"] : [],
		...entry.steps.infrastructure !== null && answers.iac === true ? ["infrastructure"] : [],
		...entry.steps.instances !== null ? ["instances"] : [],
		"confirm"
	];
}
/**
* Where a pick starts, as chosen: its start, or, where that is null, None
* (no choice) where a source states the empty set, as the Team's does where a
* teammate removed the last relationship, and nothing chosen (null) only where
* no source states one.
*/
function pickStartChosen(value) {
	return value.start ?? (value.startsAt === "none" ? null : []);
}
/** Exactly one of `environmentKey` and `coreInfrastructureKey`, said where the entry gives both or neither. */
function namedForOne(value, context) {
	const given = (value.environmentKey === void 0 ? 0 : 1) + (value.coreInfrastructureKey === void 0 ? 0 : 1);
	if (given === 1) return;
	context.addIssue({
		code: ZodIssueCode.custom,
		message: given === 0 ? "a surface is named for an Environment or a Core Infrastructure: give environmentKey or coreInfrastructureKey" : "a surface is named for an Environment or a Core Infrastructure, not both: give environmentKey or coreInfrastructureKey",
		path: ["environmentKey"]
	});
}
/** An add confirms something: an entry the projection holds, or an Application added from the rail. */
function confirmsSomething(request) {
	return request.entries.length > 0 || request.createdApplications.length > 0;
}
var topologyReviewUnitStatusSchema, topologyAutomaticPlacementReasonSchema, topologyReviewCandidateSchema, topologyRepoAnswerStartSchema, topologyRepoAnswerCellsSchema, topologyRepoAnswersSchema, topologyRepoImplementedSchema, topologyRepoRemovalSchema, topologyRepoRowSchema, topologyRepoRowsSchema, topologyReviewRepoHoldsSchema, topologyReviewRepoSchema, topologyReviewUnitDeploysEnvironmentSchema, topologyReviewUnitDeploysServiceInstanceSchema, topologyReviewUnitDeploysSchema, topologyReviewUnitParkedSchema, topologyReviewUnitTriggerSchema, topologyReviewUnitDeliverySchema, topologyReviewUnitParkedTargetSchema, topologyReviewUnitBuildSchema, topologyReviewUnitRunsAsSchema, topologyReviewUnitPipelineJobSchema, topologyReviewUnitPipelineSchema, topologyReviewUnitParkedTriggerSchema, topologyReviewUnitParkedInstanceSchema, topologyReviewUnitWaitingPlacementSchema, topologyReviewUnitReplacedPlacementSchema, topologyReviewUnitReplacedSurfaceSchema, topologyReviewUnitParkedPlacementSchema, topologyReviewUnitParkedConnectionSchema, topologyReviewUnitConnectionToScanAgainSchema, topologyReviewUnitNewDeployerSchema, topologyJobKindSchema, topologyJobTargetSchema, topologyJobEdgeSchema, topologyJobNoLongerReadSchema, topologyCommittedApplicationOptionSchema, topologyCommittedServiceOptionSchema, topologyCommittedRepoOptionSchema, topologyCommittedEnvironmentOptionSchema, topologyReviewPlacementOptionsSchema, topologyReviewSourceSchema, topologyReviewStartSchema, topologyReviewFactValueSchema, topologyReviewYesNoValueSchema, topologyReviewNameValueSchema, topologyReviewPickChoiceSchema, topologyReviewPickValueSchema, topologyReviewDependencySchema, topologyReviewDiscoveredNameSchema, topologyReviewSameAsOptionSchema, topologyReviewSameAsSchema, nameRowFields, resourceNameRowFields, factRowFields, topologyReviewIdentitySchema, topologyReviewAccountSchema, topologyReviewRepoRefSchema, topologyReviewJobFactSchema, topologyReviewParkedDeploySchema, topologyReviewJobSchema, topologyReviewPipelineHeldElsewhereSchema, topologyReviewPipelineSchema, topologyReviewAccountFactSchema, topologyReviewSurfaceSchema, topologyReviewDeclaredResourceSchema, topologyReviewDeclaredLineSchema, topologyReviewRootSchema, topologyReviewInfrastructureGroupSchema, topologyReviewEnvironmentFactSchema, topologyReviewRunsOnSchema, topologyReviewInstanceSchema, topologyReviewInstanceGroupSchema, topologyReviewBuiltFromSchema, toDecideSchema, topologyReviewRepositoryEntrySchema, topologyReviewEnvironmentRowSchema, topologyReviewApplicationEntrySchema, topologyReviewEntrySchema, topologyReviewProjectionSchema, topologyReviewResponseSchema, editedCandidatePayloadSchema, topologyCommitUnitTokenSchema, topologyCommitEditSchema, topologyCommitDismissalSchema, topologyCreatedApplicationSchema, topologyAssertedApplicationSchema, topologyCreatedServiceSchema, topologyServicePlacementSchema, topologyEnvironmentPlacementSchema, topologyServiceInstancePlacementSchema, topologyCommittedChosenSurfaceSchema, namingScopeFields, topologyNamedChosenSurfaceSchema, topologyStagedChosenSurfaceSchema, topologyAddedChosenSurfaceSchema, topologyChosenSurfaceSchema, topologyNamedSurfaceSchema, topologySetAsidePlacementSchema, topologyRunsNowhereSchema, topologyRunsOnChosenOnSchema, topologyPlacementSchema, topologyRepoIdentityDecisionSchema, topologyRepoHoldsSchema, topologyRepoDecisionSchema, topologySameAsKindSchema, topologySameAsSchema, topologyAlternateNameRemovalSchema, topologySuppliedJobSchema, topologyEntrySameAsSchema, topologyCommitPreviewRequestSchema, topologyEntryTokenSchema, topologyEntryDropSchema, topologyEntryKeepSchema, topologyApplicationPickSchema, topologyPlaceholderNameSchema, topologyProductionAnswerSchema, topologyAddedEnvironmentSchema, topologyEntryNameSchema, entriesCommitRequestFields, CONFIRMS_NOTHING, previewAnswerSourceSchema, topologyPreviewNodeKindSchema, topologyPreviewNodeSchema, topologyPreviewVerbSchema, topologyPreviewRelationshipSchema, topologyCommitPreviewItemSchema, topologyRestingConnectionSchema, topologyCommitPreviewSchema, topologyPlacementNotMovedSchema, topologyCommitSummarySchema, topologyCommitRefusalCodeSchema, topologyCommitOutcomeSchema, topologyCommitResponseSchema, topologyCommitPreviewOutcomeSchema, topologyCommitPreviewResponseSchema;
function init_confirmation() {
	return (init_confirmation = __esmMin((() => {
		init_types(), init_ZodError();
		init_response();
		init_candidates();
		init_edges();
		init_evidence();
		init_nodes();
		topologyReviewUnitStatusSchema = enumType(["active", "needs_attention"]);
		topologyAutomaticPlacementReasonSchema = enumType([
			"matched_exact",
			"matched_alias",
			"retained_operator",
			"retained_team",
			"retained_name_clash"
		]);
		topologyReviewCandidateSchema = objectType({
			/** Run-local, and the handle a commit request's edits and dismissals name. */
			candidateId: nonEmptyStringSchema,
			candidate: topologyCandidatePayloadSchema,
			/** Durable cross-run identity, carried so a client can correlate across reloads. */
			candidateIdentity: nonEmptyStringSchema,
			payloadFingerprint: nonEmptyStringSchema,
			discoveryRunFingerprint: nonEmptyStringSchema,
			discoveredAt: nonEmptyStringSchema,
			evidence: stagedTopologyEvidenceSchema,
			evidenceCount: numberType().int().positive(),
			/**
			* The target an Environment or Service Instance would match or retain, or
			* null when it would have no placement. Absent on every other candidate kind.
			* Read from the same resolution a commit applies, without writing.
			*/
			automaticPlacement: objectType({
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** Older daemons omit the reason; new producers identify matching and retention explicitly. */
				reason: topologyAutomaticPlacementReasonSchema.optional()
			}).strip().nullable().optional()
		}).strict();
		topologyRepoAnswerStartSchema = enumType([
			"team",
			"local",
			"discovered"
		]);
		topologyRepoAnswerCellsSchema = objectType({
			/** The kept Team record's value; null where none is kept or it states nothing. */
			team: booleanType().nullable(),
			/**
			* What this workstation holds: what is recorded here, or, where nothing is
			* and the Team states nothing, yes where rows of its kind are committed in
			* the Repo. Null where it states nothing.
			*/
			local: booleanType().nullable(),
			/**
			* Whether the Local value equals the value last agreed with the Team and the
			* Team's has moved since, so it reads as history rather than a position.
			*/
			localLags: booleanType(),
			/** The reviewable proposal's value; null where none is offered or it states nothing. */
			discovered: booleanType().nullable(),
			/** The value as published (`repositoryValueAsPublished`), which a confirm is compared with. */
			published: booleanType().nullable(),
			/** Where the answer to confirm starts, and its value; both null where it starts not answered. */
			startsAt: topologyRepoAnswerStartSchema.nullable(),
			start: booleanType().nullable()
		}).strict();
		topologyRepoAnswersSchema = objectType({
			code: topologyRepoAnswerCellsSchema,
			iac: topologyRepoAnswerCellsSchema,
			pipelines: topologyRepoAnswerCellsSchema
		}).strict();
		topologyRepoImplementedSchema = objectType({
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		topologyRepoRemovalSchema = discriminatedUnionType("kind", [objectType({
			kind: enumType([
				"application",
				"service",
				"pipeline",
				"core_infrastructure",
				"cloud_resource"
			]),
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** The Service Instances deleted with it, because their key includes it. */
			instances: numberType().int().nonnegative()
		}).strict(), objectType({
			kind: literalType("implemented_in"),
			source: objectType({
				kind: enumType(["application", "service"]),
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict()
		}).strict()]);
		topologyRepoRowSchema = objectType({
			/** What confirming its answer as no does to it, which the commit then does. */
			removal: topologyRepoRemovalSchema,
			/** Its kind in a practitioner's words: "Service", "Pipeline", "Kubernetes cluster", "S3 bucket". */
			kindName: nonEmptyStringSchema,
			/** What goes with it, each in a practitioner's words: "2 Service Instances deleted with it". */
			goesWith: arrayType(nonEmptyStringSchema)
		}).strict();
		topologyRepoRowsSchema = objectType({
			code: arrayType(topologyRepoRowSchema),
			iac: arrayType(topologyRepoRowSchema),
			pipelines: arrayType(topologyRepoRowSchema)
		}).strict();
		topologyReviewRepoHoldsSchema = objectType({
			applications: arrayType(topologyRepoImplementedSchema),
			services: arrayType(topologyRepoImplementedSchema),
			/**
			* Code: each Service and Application implemented in it. Pipelines: each
			* Pipeline in it. Infrastructure as code: each Core Infrastructure and
			* Cloud Resource it declares.
			*/
			rows: topologyRepoRowsSchema,
			/** When the Repo's row last changed, which a confirm writing nothing for it does not move. */
			confirmedAt: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewRepoSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			remoteUrl: nonEmptyStringSchema.nullable(),
			/** What a committed Repo holds; null for one not yet confirmed. */
			holds: topologyReviewRepoHoldsSchema.nullable(),
			/** Its three answers as each source states them, for every card. */
			answers: topologyRepoAnswersSchema,
			committed: booleanType(),
			requiresIdentityResolution: booleanType(),
			ignored: booleanType()
		}).strict();
		topologyReviewUnitDeploysEnvironmentSchema = objectType({
			kind: literalType("environment"),
			candidateId: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			/** The asserted name remains present whether or not it currently resolves. */
			applicationName: nonEmptyStringSchema,
			/** Derived from current committed topology at review-read time. */
			applicationKey: nonEmptyStringSchema.nullable(),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitDeploysServiceInstanceSchema = objectType({
			kind: literalType("service_instance"),
			candidateId: nonEmptyStringSchema,
			serviceInstanceKey: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			applicationName: nonEmptyStringSchema,
			/** Derived through the Environment's current Application match. */
			applicationKey: nonEmptyStringSchema.nullable(),
			logicalServiceName: nonEmptyStringSchema,
			/** Derived from current committed topology in the resolved Application scope. */
			serviceKey: nonEmptyStringSchema.nullable(),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitDeploysSchema = discriminatedUnionType("kind", [topologyReviewUnitDeploysEnvironmentSchema, topologyReviewUnitDeploysServiceInstanceSchema]);
		topologyReviewUnitParkedSchema = objectType({
			candidateId: nonEmptyStringSchema,
			kind: literalType("deployed_from"),
			applicationName: nonEmptyStringSchema.nullable(),
			environmentKey: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			/** The Instance's deployed name when the parked edge is sourced from one; null for an Environment source. */
			deployedName: nonEmptyStringSchema.nullable(),
			reference: topologyRepoReferenceSchema,
			ambiguousMatches: arrayType(objectType({
				kind: literalType("repo"),
				key: nonEmptyStringSchema,
				displayName: nonEmptyStringSchema
			}).strict()),
			knownCheckouts: arrayType(nonEmptyStringSchema),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitTriggerSchema = objectType({
			candidateId: nonEmptyStringSchema,
			direction: enumType(["triggers", "triggered_by"]),
			farEndPipelineKey: nonEmptyStringSchema,
			farEndPipelineName: nonEmptyStringSchema,
			targetRef: nonEmptyStringSchema.nullable(),
			variables: arrayType(pipelineTriggerVariableSchema),
			excludedVariables: arrayType(nonEmptyStringSchema),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitDeliverySchema = objectType({
			candidateId: nonEmptyStringSchema,
			systemKey: nonEmptyStringSchema,
			/** Null where nothing about the destination proves who runs it. */
			provider: nonEmptyStringSchema.nullable(),
			kind: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitParkedTargetSchema = objectType({
			unitKey: nonEmptyStringSchema,
			candidateId: nonEmptyStringSchema
		}).strict();
		topologyReviewUnitBuildSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceKey: nonEmptyStringSchema,
			/** Derived from current committed or co-staged topology at review-read time. */
			serviceName: nonEmptyStringSchema,
			tagScheme: nonEmptyStringSchema,
			evidence: stagedTopologyEvidenceSchema,
			inReview: topologyReviewUnitParkedTargetSchema.nullable().optional()
		}).strict();
		topologyReviewUnitRunsAsSchema = objectType({
			candidateId: nonEmptyStringSchema,
			identityKey: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			authorityKind: nonEmptyStringSchema,
			identifier: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema.nullable(),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitPipelineJobSchema = objectType({
			job: nonEmptyStringSchema,
			triggers: arrayType(topologyReviewUnitTriggerSchema),
			delivers: arrayType(topologyReviewUnitDeliverySchema),
			builds: arrayType(topologyReviewUnitBuildSchema),
			runsAs: arrayType(topologyReviewUnitRunsAsSchema)
		}).strict();
		topologyReviewUnitPipelineSchema = objectType({
			candidateId: nonEmptyStringSchema.nullable(),
			pipelineKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			path: nonEmptyStringSchema,
			/** Present exactly when `candidateId` is: an already-committed Pipeline row has nothing staged to cite. */
			evidence: stagedTopologyEvidenceSchema.nullable(),
			jobs: arrayType(topologyReviewUnitPipelineJobSchema)
		}).strict();
		topologyReviewUnitParkedTriggerSchema = objectType({
			candidateId: nonEmptyStringSchema,
			direction: enumType(["triggers", "triggered_by"]),
			knownPipelineKey: nonEmptyStringSchema,
			knownPipelineName: nonEmptyStringSchema,
			job: nonEmptyStringSchema,
			/** What the job sends, and names withheld as a likely secret, which accepting the row commits. */
			variables: arrayType(pipelineTriggerVariableSchema),
			excludedVariables: arrayType(nonEmptyStringSchema),
			reference: topologyRepoReferenceSchema,
			entry: pipelineListenEntrySchema,
			ambiguousMatches: arrayType(objectType({
				kind: literalType("repo"),
				key: nonEmptyStringSchema,
				displayName: nonEmptyStringSchema
			}).strict()),
			knownCheckouts: arrayType(nonEmptyStringSchema),
			evidence: stagedTopologyEvidenceSchema,
			/** Every Pipeline candidate this review stages for the reference, by key; empty where it stages none. */
			targetsInReview: arrayType(topologyReviewUnitParkedTargetSchema)
		}).strict();
		topologyReviewUnitParkedInstanceSchema = objectType({
			candidateId: nonEmptyStringSchema,
			environmentKey: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			applicationName: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			template: nonEmptyStringSchema,
			inputs: arrayType(objectType({
				expression: nonEmptyStringSchema,
				variable: nonEmptyStringSchema
			}).strict()).min(1),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitWaitingPlacementSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceInstanceKey: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			cloudResourceKey: nonEmptyStringSchema,
			clusterName: nonEmptyStringSchema,
			/** What kind of Execution Surface it is, as a practitioner names it ("CloudFront distribution"); see `executionSurfaceLabel`. */
			surfaceLabel: nonEmptyStringSchema,
			/** The repository whose hierarchy review the cluster waits on. */
			repoKey: nonEmptyStringSchema,
			repoName: nonEmptyStringSchema
		}).strict();
		topologyReviewUnitReplacedPlacementSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceInstanceKey: nonEmptyStringSchema,
			cloudResourceKey: nonEmptyStringSchema,
			clusterName: nonEmptyStringSchema,
			surfaceLabel: nonEmptyStringSchema,
			/**
			* Whether a practitioner chose what it replaces, rather than discovery
			* finding it: the offered placement then starts excluded, so a rescan does
			* not undo a choice the next time a card is confirmed unread. Optional, as
			* a daemon from before choices sends none.
			*/
			chosenByOperator: booleanType().optional()
		}).strict();
		topologyReviewUnitReplacedSurfaceSchema = objectType({
			candidateId: nonEmptyStringSchema,
			/** The practitioner's committed Cloud Resource. */
			cloudResourceKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema),
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewUnitParkedPlacementSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceInstanceKey: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			clusterName: nonEmptyStringSchema,
			ambiguousMatches: arrayType(objectType({
				cloudResourceKey: nonEmptyStringSchema,
				repoKey: nonEmptyStringSchema,
				root: nonEmptyStringSchema,
				address: nonEmptyStringSchema,
				resourceType: nonEmptyStringSchema
			}).strict()),
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewUnitParkedConnectionSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceInstanceKey: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			resourceName: nonEmptyStringSchema.optional(),
			/** The address it waits on, as reduced to its scheme, host and port, and the namespace it is resolved in where one was cited. */
			address: nonEmptyStringSchema.optional(),
			namespace: nonEmptyStringSchema.nullable().optional(),
			/** The setting or settings the Instance is configured through. */
			reference: nonEmptyStringSchema,
			matches: arrayType(objectType({
				cloudResourceKey: nonEmptyStringSchema,
				repoKey: nonEmptyStringSchema,
				root: nonEmptyStringSchema,
				address: nonEmptyStringSchema,
				appliedWith: nonEmptyStringSchema.nullable(),
				resourceType: nonEmptyStringSchema
			}).strict()),
			evidence: stagedTopologyEvidenceSchema
		}).strict().refine((row) => row.resourceName === void 0 !== (row.address === void 0), { message: "a parked connection waits on a resource name or on an address, and only one" });
		topologyReviewUnitConnectionToScanAgainSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			cloudResourceKey: nonEmptyStringSchema,
			resourceName: nonEmptyStringSchema,
			/** The Instance the resource is now provisioned for. */
			provisionedFor: nonEmptyStringSchema,
			repoKeys: arrayType(nonEmptyStringSchema)
		}).strict();
		topologyReviewUnitNewDeployerSchema = objectType({
			candidateId: nonEmptyStringSchema,
			pipelineRepoKey: nonEmptyStringSchema,
			/** The target's `deployed_from` Repos, committed or offered in this review, sorted. */
			targetRepoKeys: arrayType(nonEmptyStringSchema).min(1),
			note: nonEmptyStringSchema
		}).strict();
		topologyJobKindSchema = enumType([
			"builds",
			"deploys",
			"triggers",
			"delivers_to",
			"runs_as"
		]);
		topologyJobTargetSchema = objectType({
			kind: enumType([
				"service",
				"environment",
				"service_instance",
				"core_infrastructure",
				"pipeline",
				"system_ref",
				"identity"
			]),
			key: nonEmptyStringSchema
		}).strict();
		topologyJobEdgeSchema = objectType({
			kind: topologyJobKindSchema,
			pipelineKey: nonEmptyStringSchema,
			target: topologyJobTargetSchema,
			job: nonEmptyStringSchema
		}).strict();
		topologyJobNoLongerReadSchema = topologyJobEdgeSchema.extend({
			pipelineName: nonEmptyStringSchema,
			targetName: nonEmptyStringSchema,
			/** The staged names the code reads in its place. */
			stagedAs: arrayType(nonEmptyStringSchema).min(2)
		}).strict();
		objectType({
			/** The Repo key for hierarchy review, the Environment key for environment review. */
			unitKey: nonEmptyStringSchema,
			label: nonEmptyStringSchema,
			/** A hash over this unit's reviewable candidates. A commit carrying a stale one is rejected. */
			projectionToken: nonEmptyStringSchema,
			status: topologyReviewUnitStatusSchema,
			candidates: arrayType(topologyReviewCandidateSchema),
			/**
			* Which checkout each of this unit's facts was read from. More than one for
			* an Environment, whose candidates can come from several repositories' runs.
			*/
			scans: arrayType(repoScanPayloadSchema),
			repo: topologyReviewRepoSchema.nullable(),
			/**
			* Absent where nothing awaiting a later stage names this repository.
			* Optional on a strict object because the only reader is the page the same
			* daemon serves, so no cross-version reader exists to tolerate it.
			*/
			deploys: arrayType(topologyReviewUnitDeploysSchema).optional(),
			/** Absent where this repository's scan parked nothing. Optional for the same reason `deploys` is. */
			parked: arrayType(topologyReviewUnitParkedSchema).optional(),
			/** Absent where this repository defines no Pipeline, staged or already committed with a new job. Optional for the same reason `deploys` is. */
			pipelines: arrayType(topologyReviewUnitPipelineSchema).optional(),
			/** Absent where this repository's scan parked no `triggers` candidate. Optional for the same reason `deploys` is. */
			parkedTriggers: arrayType(topologyReviewUnitParkedTriggerSchema).optional(),
			/**
			* Parked `triggers` and `builds` rows of other repositories whose target
			* this repository's scan stages: each by the run that parked it and its id
			* there, and the target it follows. A trigger is listed once for each of its
			* targets staged here, a build for its one. Absent where there are none.
			* Optional for the same reason `deploys` is.
			*/
			incomingParked: arrayType(objectType({
				kind: enumType(["triggers", "builds"]),
				candidateId: nonEmptyStringSchema,
				discoveryRunFingerprint: nonEmptyStringSchema,
				inReview: topologyReviewUnitParkedTargetSchema
			}).strict()).optional(),
			/** Absent where this repository's scan parked no Service Instance on its template. Optional for the same reason `deploys` is. */
			parkedInstances: arrayType(topologyReviewUnitParkedInstanceSchema).optional(),
			/** Absent where no placement of this Environment's Instances waits on a cluster still staged. Optional for the same reason `deploys` is. */
			waitingPlacements: arrayType(topologyReviewUnitWaitingPlacementSchema).optional(),
			/** Absent where no placement of this Environment's Instances is parked. Optional for the same reason `deploys` is. */
			parkedPlacements: arrayType(topologyReviewUnitParkedPlacementSchema).optional(),
			/** Absent where every offered `deploys` is from one of its target's Repos. Optional for the same reason `deploys` is. */
			newDeployers: arrayType(topologyReviewUnitNewDeployerSchema).optional(),
			/** Absent where no connection of this Environment's Instances is parked. Optional for the same reason `deploys` is. */
			parkedConnections: arrayType(topologyReviewUnitParkedConnectionSchema).optional(),
			/** Absent where no committed connection of this Environment's Instances needs its caller scanned again. Optional for the same reason `deploys` is. */
			connectionsToScanAgain: arrayType(topologyReviewUnitConnectionToScanAgainSchema).optional(),
			/** Absent where no offered placement replaces one already committed. Optional for the same reason `deploys` is. */
			replacedPlacements: arrayType(topologyReviewUnitReplacedPlacementSchema).optional(),
			/** Absent where no Cloud Resource this repository's scan proposes replaces one a practitioner named. Optional for the same reason `deploys` is. */
			replacedSurfaces: arrayType(topologyReviewUnitReplacedSurfaceSchema).optional(),
			/**
			* Staged job edges a confirm renames a committed edge onto, by the name that
			* edge has now: a job committed before stages, matched to its one staged twin.
			* Absent where none; optional for the same reason `deploys` is.
			*/
			renamedJobs: arrayType(objectType({
				candidateId: nonEmptyStringSchema,
				from: nonEmptyStringSchema
			}).strict()).optional(),
			/**
			* Committed job edges named before stages that several of this unit's staged
			* edges now carry, one per stage. Absent where none; optional for the same
			* reason `deploys` is.
			*/
			jobsNoLongerRead: arrayType(topologyJobNoLongerReadSchema).optional()
		}).strict();
		topologyCommittedApplicationOptionSchema = objectType({
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** The other names it answers to. Defaulted so a projection from before Same as still parses. */
			aliases: arrayType(nonEmptyStringSchema).default([]),
			serviceKeys: arrayType(nonEmptyStringSchema)
		}).strict();
		topologyCommittedServiceOptionSchema = objectType({
			serviceKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			owningRepoKeys: arrayType(nonEmptyStringSchema),
			aliases: arrayType(nonEmptyStringSchema).default([]),
			/** Added by hand with no repository, then given one through Same as. Defaulted so a projection from before Same as still parses. */
			gainedRepository: booleanType().default(false)
		}).strict();
		topologyCommittedRepoOptionSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			remoteUrl: nonEmptyStringSchema.nullable()
		}).strict();
		topologyCommittedEnvironmentOptionSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema.nullable(),
			applicationName: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema).default([]),
			/**
			* Repositories whose scan read this Environment: a `deployed_from` edge, or
			* a file its own evidence cites. Empty when none is recorded, which includes
			* one added by hand. Defaulted so a projection from before this field still
			* parses, and an absent list is read as none rather than as every scan.
			*/
			readByRepoKeys: arrayType(nonEmptyStringSchema).default([]),
			/**
			* Whether it is treated as production, as its tier records; absent where no
			* tier is recorded. What a row merged into it starts from where the review
			* draws no row of its own for it.
			*/
			production: booleanType().optional()
		}).strict();
		topologyReviewPlacementOptionsSchema = objectType({
			applications: arrayType(topologyCommittedApplicationOptionSchema),
			services: arrayType(topologyCommittedServiceOptionSchema),
			repos: arrayType(topologyCommittedRepoOptionSchema),
			environments: arrayType(topologyCommittedEnvironmentOptionSchema),
			/**
			* Keys only: nothing places a candidate under a Service Instance, so unlike
			* the rows above these are not options. They are the withdrawal cascade's
			* keepers, and without them the browser could not know that an unticked
			* restaged duplicate leaves the committed instance, and every deployment
			* naming it, standing. Defaulted rather than optional, the way
			* `ignoredRepoKeys` is, so consumers get the field unconditionally and a
			* construction site that forgets it cannot silently disable the keepers.
			*/
			serviceInstanceKeys: arrayType(nonEmptyStringSchema).default([]),
			/**
			* Committed Service Instances by key and deployed name: the name a row
			* shows for an Instance its own review no longer carries, such as a
			* placement whose Instance was committed before its cluster, or a `deploys`
			* whose Instance was committed before the Pipeline that deploys it.
			*/
			serviceInstances: arrayType(objectType({
				serviceInstanceKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** The Environment it is in, where it is in one; what an Instance's Same as is scoped by. */
				environmentKey: nonEmptyStringSchema.optional(),
				aliases: arrayType(nonEmptyStringSchema).default([]),
				/**
				* Repositories whose scan read this Instance: a `deployed_from` edge, or a
				* file its own evidence cites. Empty when none is recorded. Defaulted so a
				* projection from before this field still parses.
				*/
				readByRepoKeys: arrayType(nonEmptyStringSchema).default([])
			})).default([]),
			/** Committed Connected Systems and Identities, which a job added by hand can deliver to or act as. */
			systemRefs: arrayType(objectType({
				systemRefKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			})).default([]),
			identities: arrayType(objectType({
				identityKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			})).default([]),
			/** The same keepers as `serviceInstanceKeys`, for a committed Pipeline. */
			pipelineKeys: arrayType(nonEmptyStringSchema).default([]),
			/**
			* The same keepers, for a committed `deployed_from`: each Repo an
			* Environment or Instance is deployed from. A Team download commits one
			* without a discovery decision, so a later scan offers the same pair again,
			* and unticking that copy leaves the committed row, and the `deploys` into
			* the target from that Repo's Pipelines, standing.
			*/
			deployedFrom: arrayType(objectType({
				source: objectType({
					kind: enumType(["environment", "service_instance"]),
					key: nonEmptyStringSchema
				}),
				repoKey: nonEmptyStringSchema
			})).default([]),
			/**
			* Committed clusters by key and declared name: the keepers for a restaged
			* duplicate, and the name a `within` or `provisioned_for` row shows for a
			* cluster its own review does not carry.
			*/
			cloudResources: arrayType(objectType({
				cloudResourceKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				surfaceLabel: nonEmptyStringSchema.optional(),
				executionSurface: booleanType().optional(),
				instanceCount: numberType().int().nonnegative().optional(),
				hostsOne: booleanType().optional(),
				instanceKeys: arrayType(nonEmptyStringSchema).optional(),
				repoKey: nonEmptyStringSchema.optional(),
				repoName: nonEmptyStringSchema.optional(),
				root: nonEmptyStringSchema.optional(),
				appliedWith: nonEmptyStringSchema.optional(),
				/** Whether a practitioner added it, which is what a Cloud Resource's Same as reaches. */
				handAdded: booleanType().optional(),
				/** The other keys it answers to. */
				keyAliases: arrayType(nonEmptyStringSchema).optional()
			})).default([]),
			/**
			* Committed Core Infrastructure by key, root and applied configuration: the
			* keepers for a restaged duplicate, and the name a `deploys` or
			* `provisioned_for` row shows for a root its own review does not carry.
			* `appliedWith` is empty where the root is applied once.
			*/
			coreInfrastructure: arrayType(objectType({
				coreInfrastructureKey: nonEmptyStringSchema,
				root: nonEmptyStringSchema,
				appliedWith: stringType()
			})).default([])
		});
		topologyReviewSourceSchema = enumType([
			"team",
			"local",
			"discovered"
		]);
		topologyReviewStartSchema = enumType([
			"team",
			"local",
			"discovered",
			"none"
		]);
		topologyReviewFactValueSchema = objectType({
			team: booleanType().optional(),
			local: booleanType().optional(),
			discovered: unionType([booleanType(), literalType("not_rescanned")]).optional(),
			startsAt: topologyReviewStartSchema,
			start: enumType(["keep", "drop"])
		}).strict();
		topologyReviewYesNoValueSchema = objectType({
			team: booleanType().optional(),
			local: booleanType().optional(),
			discovered: booleanType().optional(),
			startsAt: topologyReviewStartSchema,
			start: booleanType()
		}).strict();
		topologyReviewNameValueSchema = objectType({
			team: nonEmptyStringSchema.optional(),
			local: nonEmptyStringSchema.optional(),
			discovered: nonEmptyStringSchema.optional(),
			startsAt: topologyReviewStartSchema,
			start: nonEmptyStringSchema
		}).strict();
		topologyReviewPickChoiceSchema = objectType({
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** What kind of thing it is, in a practitioner's words, with where it is declared: "EKS cluster, infra-live". */
			detail: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewPickValueSchema = objectType({
			team: arrayType(nonEmptyStringSchema).optional(),
			local: arrayType(nonEmptyStringSchema).optional(),
			discovered: arrayType(nonEmptyStringSchema).optional(),
			startsAt: topologyReviewStartSchema,
			start: arrayType(nonEmptyStringSchema).nullable(),
			choices: arrayType(topologyReviewPickChoiceSchema),
			/** Whether None (an Application pick) or Nowhere (Runs on) is offered. */
			offersNone: booleanType(),
			/**
			* The citations behind the choices the sources name, which are the pick's
			* own: a placement cites the line that names its surface, not the manifest
			* its Instance is declared in. Empty where no source names a choice.
			*/
			evidence: storedTopologyEvidenceArraySchema,
			/**
			* Set where discovery's choice would replace one a practitioner made: the
			* pick starts at theirs, and offers discovery's tagged, not chosen.
			*/
			discoveredReplacesChoice: booleanType().optional()
		}).strict();
		topologyReviewDependencySchema = objectType({
			kind: enumType([
				"application",
				"environment",
				"execution_surface",
				"core_infrastructure"
			]),
			key: nonEmptyStringSchema
		}).strict();
		topologyReviewDiscoveredNameSchema = objectType({
			name: nonEmptyStringSchema,
			/** Whether a repository's latest scan reads the node under this name. */
			read: booleanType(),
			/** Whether Remove is offered: a recorded alternate name, which Remove takes off the node when the entry is added. */
			removable: booleanType(),
			/**
			* On a Repository entry, for an Instance's or Cloud Resource's recorded
			* name: the other repositories that read the node under it, so a Remove
			* here takes only this repository's reading off and the name stays while
			* any of them is listed. Absent where none does.
			*/
			keptBy: arrayType(objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict()).optional()
		}).strict();
		topologyReviewSameAsOptionSchema = objectType({
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/**
			* Read before by a repository this review rescanned, and not read now: the
			* likelier answer, listed first and labeled "not found in this scan". Never
			* set for a node no scan reads.
			*/
			noLongerRead: booleanType(),
			/** No scan reads it: added by hand. */
			handAdded: booleanType()
		}).strict();
		topologyReviewSameAsSchema = objectType({ options: arrayType(topologyReviewSameAsOptionSchema).min(1) }).strict();
		nameRowFields = {
			discoveredAs: arrayType(topologyReviewDiscoveredNameSchema).default([]),
			sameAs: topologyReviewSameAsSchema.nullable().default(null)
		};
		resourceNameRowFields = { discoveredAs: arrayType(topologyReviewDiscoveredNameSchema).default([]) };
		factRowFields = {
			rowId: nonEmptyStringSchema,
			candidateId: nonEmptyStringSchema.nullable(),
			committed: booleanType(),
			evidence: storedTopologyEvidenceArraySchema,
			kept: topologyReviewFactValueSchema,
			dependsOn: arrayType(topologyReviewDependencySchema)
		};
		topologyReviewIdentitySchema = objectType({
			key: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			authorityKind: nonEmptyStringSchema,
			identifier: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewAccountSchema = objectType({
			key: nonEmptyStringSchema,
			provider: nonEmptyStringSchema,
			accountId: nonEmptyStringSchema
		}).strict();
		topologyReviewRepoRefSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			host: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewJobFactSchema = discriminatedUnionType("kind", [
			objectType({
				...factRowFields,
				kind: literalType("triggers"),
				direction: enumType(["triggers", "triggered_by"]),
				farEnd: objectType({
					pipelineKey: nonEmptyStringSchema,
					name: nonEmptyStringSchema
				}).strict(),
				targetRef: nonEmptyStringSchema.nullable(),
				/**
				* For a parked trigger another repository's scan completed, where the
				* Pipeline that scan staged is not committed yet: that repository's
				* entry, which the row waits on.
				*/
				waitsOn: objectType({
					repoKey: nonEmptyStringSchema,
					name: nonEmptyStringSchema
				}).strict().optional()
			}).strict(),
			objectType({
				...factRowFields,
				kind: literalType("delivers_to"),
				system: objectType({
					key: nonEmptyStringSchema,
					provider: nonEmptyStringSchema.nullable(),
					kind: nonEmptyStringSchema,
					name: nonEmptyStringSchema
				}).strict()
			}).strict(),
			objectType({
				...factRowFields,
				kind: literalType("deploys"),
				/** Shown read-only: decided on its Application's entry, or the Instances step of the repository declaring it. */
				target: objectType({
					kind: enumType(["environment", "service_instance"]),
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema
				}).strict()
			}).strict(),
			objectType({
				...factRowFields,
				kind: literalType("runs_as"),
				identity: topologyReviewIdentitySchema
			}).strict()
		]);
		topologyReviewParkedDeploySchema = objectType({
			candidateId: nonEmptyStringSchema,
			targetName: nonEmptyStringSchema,
			evidence: stagedTopologyEvidenceSchema
		}).strict();
		topologyReviewJobSchema = objectType({
			job: nonEmptyStringSchema,
			facts: arrayType(topologyReviewJobFactSchema),
			parkedDeploys: arrayType(topologyReviewParkedDeploySchema)
		}).strict();
		topologyReviewPipelineHeldElsewhereSchema = objectType({
			kind: enumType([
				"triggers",
				"triggered_by",
				"deploys"
			]),
			/** The repository whose entry decides it. */
			repo: objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict(),
			job: nonEmptyStringSchema,
			/** The other end: a Pipeline's name, or a Core Infrastructure's. */
			farEndName: nonEmptyStringSchema,
			/** A parked trigger linking up with this add, which follows the Pipeline rather than keeping it. */
			linking: booleanType().default(false)
		}).strict();
		topologyReviewPipelineSchema = objectType({
			...factRowFields,
			pipelineKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			path: nonEmptyStringSchema,
			jobs: arrayType(topologyReviewJobSchema),
			heldElsewhere: arrayType(topologyReviewPipelineHeldElsewhereSchema).default([])
		}).strict();
		topologyReviewAccountFactSchema = objectType({
			...factRowFields,
			account: topologyReviewAccountSchema
		}).strict();
		topologyReviewSurfaceSchema = objectType({
			...factRowFields,
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** Its type in a practitioner's words: "Kubernetes cluster (EKS)", "CloudFront distribution". */
			typeName: nonEmptyStringSchema,
			aliases: arrayType(nonEmptyStringSchema),
			...resourceNameRowFields,
			/**
			* The Cloud Resource added by hand this declaration is read as, where its
			* literal provider, type, name and account equal that resource's: the row
			* shows that resource's name, and its Discovered as lists the declaration's
			* key. Null for any other declaration, which is a resource of its own.
			*/
			handAddedKey: nonEmptyStringSchema.nullable().default(null),
			/**
			* Its `within` facts, one row per account. Usually one; a rescan that reads
			* it in another account yields two, the account no longer read and the new
			* one, each kept or dropped on its own.
			*/
			accounts: arrayType(topologyReviewAccountFactSchema)
		}).strict();
		topologyReviewDeclaredResourceSchema = objectType({
			...factRowFields,
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** Its kind in a practitioner's words: "S3 bucket", "RDS instance". */
			typeName: nonEmptyStringSchema,
			/** The provider identifier a declared role or service account states, where its file writes one out: confirming the row records it. */
			stated: nonEmptyStringSchema.optional(),
			accounts: arrayType(topologyReviewAccountFactSchema),
			...resourceNameRowFields
		}).strict();
		topologyReviewDeclaredLineSchema = objectType({
			lineId: nonEmptyStringSchema,
			agreement: enumType([
				"no_longer_read",
				"removed_by_teammate",
				"new",
				"unchanged"
			]),
			resources: arrayType(topologyReviewDeclaredResourceSchema).min(1)
		}).strict();
		topologyReviewRootSchema = objectType({
			path: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict();
		topologyReviewInfrastructureGroupSchema = objectType({
			root: topologyReviewRootSchema,
			coreInfrastructure: objectType({
				...factRowFields,
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict().nullable(),
			deployingJobs: arrayType(objectType({
				...factRowFields,
				pipelineKey: nonEmptyStringSchema,
				pipelineName: nonEmptyStringSchema,
				/** The Pipeline's path in its repository, which its Pipelines step labels it by. */
				pipelinePath: nonEmptyStringSchema,
				job: nonEmptyStringSchema
			}).strict()),
			surfaces: arrayType(topologyReviewSurfaceSchema),
			/** What the root declares that is not an Execution Surface, by line; absent where it declares none. */
			declared: arrayType(topologyReviewDeclaredLineSchema).optional()
		}).strict();
		topologyReviewEnvironmentFactSchema = discriminatedUnionType("kind", [objectType({
			...factRowFields,
			kind: literalType("deployed_from"),
			repo: topologyReviewRepoRefSchema,
			/**
			* Where this repository's own jobs deploy into the Environment: those
			* `deploys` rows on this entry's Pipelines step, which decide this row as
			* an Instance's `decidedBy` does. Absent where it is decided on its own.
			*/
			decidedBy: arrayType(nonEmptyStringSchema).min(1).optional()
		}).strict(), objectType({
			...factRowFields,
			kind: literalType("accessed_as"),
			credentialName: nonEmptyStringSchema.nullable(),
			/** What kind of credential the name is, which tells two same-named ones apart; null exactly where the name is. */
			credentialKind: enumType(["aws-profile", "gcp-configuration"]).nullable(),
			identity: topologyReviewIdentitySchema.nullable(),
			account: topologyReviewAccountSchema.nullable()
		}).strict()]);
		topologyReviewRunsOnSchema = topologyReviewPickValueSchema.extend({
			needsName: objectType({
				candidateId: nonEmptyStringSchema,
				found: nonEmptyStringSchema,
				inferred: booleanType(),
				cloudResourceKey: nonEmptyStringSchema,
				/**
				* The staged declaration as discovery staged it, its `segments` included,
				* which split a templated name into fixed text and asked parts. A
				* response shape, so it is not strict: a field added later is dropped.
				*/
				surface: cloudResourceCandidatePayloadSchema.strip(),
				/** The other Environments, by key, whose Instances an offered placement puts on this surface. */
				sharedWith: arrayType(nonEmptyStringSchema)
			}).strict().optional(),
			/**
			* The surface, `cloudResourceKey` named `surfaceName`, is what the Instance
			* runs on: what the waiting entry declares, so a draft that drops it there
			* leaves the placement where the add finds it.
			*/
			waitsOn: objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				surfaceName: nonEmptyStringSchema,
				cloudResourceKey: nonEmptyStringSchema
			}).strict().optional(),
			/**
			* On a Core Infrastructure's Instance placed on a surface that needs a
			* name, where an Environment's Instance is placed on it too: the surface is
			* named on that Environment's screen (`environmentKey`, `environmentName`),
			* `found` being its name with the part still missing, so this placement
			* waits on it. Not a row to decide here, and no `needsName`.
			*/
			waitsOnNaming: objectType({
				environmentKey: nonEmptyStringSchema,
				environmentName: nonEmptyStringSchema,
				found: nonEmptyStringSchema
			}).optional(),
			parked: topologyReviewUnitParkedPlacementSchema.optional(),
			/**
			* Set where this repository read no placement for the Instance, neither
			* staged by its scan, parked by it, nor committed from its earlier reading,
			* and another repository did: where the Instance runs is that repository's
			* reading, confirmed on its entry. The pick is not shown on this entry, not
			* counted as a row to decide, and nothing is said here about where the
			* Instance runs.
			*/
			readElsewhere: literalType(true).optional()
		}).strict();
		topologyReviewInstanceSchema = objectType({
			...factRowFields,
			key: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			runsAs: arrayType(objectType({
				...factRowFields,
				identity: topologyReviewIdentitySchema
			}).strict()),
			deployedFrom: arrayType(objectType({
				...factRowFields,
				repo: topologyReviewRepoRefSchema,
				/**
				* Where this repository's own jobs deploy the Instance: the rows of those
				* `deploys` on this entry's Pipelines step, which decide this one, kept
				* while any is kept and dropped once every one is. Such a row is not drawn
				* and is not a row to decide. Absent where it is decided on its own: from
				* another repository, or from this one with no job of it deploying the
				* Instance.
				*/
				decidedBy: arrayType(nonEmptyStringSchema).min(1).optional()
			}).strict()),
			/**
			* Each other Service Instance this one connects to, a row per callee: the
			* reference the caller reads the address through, each address as
			* configured, and `through`, the resources whose link to the callee the
			* address was resolved by. Where such a link is not committed and is not
			* kept in the same add, the connection stays staged. Absent from a daemon
			* from before it.
			*/
			connectsTo: arrayType(objectType({
				...factRowFields,
				target: objectType({
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema,
					environmentName: nonEmptyStringSchema.nullable()
				}).strict(),
				reference: nonEmptyStringSchema,
				addresses: arrayType(nonEmptyStringSchema),
				through: arrayType(objectType({
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema,
					label: nonEmptyStringSchema,
					committed: booleanType()
				}).strict())
			}).strict()).optional(),
			/**
			* Each resource that gives this Instance an address, such as a Kubernetes
			* Service whose selector names its workload: the link a connection to this
			* Instance is resolved through. Absent from a daemon from before it.
			*/
			reachedThrough: arrayType(objectType({
				...factRowFields,
				resource: objectType({
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema,
					label: nonEmptyStringSchema
				}).strict()
			}).strict()).optional(),
			runsOn: topologyReviewRunsOnSchema,
			/**
			* On a new Instance whose Same as offers committed Instances: the one Runs
			* on a pair with each would have, by that Instance's key, read as one
			* Instance rescanned is: Local the committed Instance's placements, Discovered
			* this Instance's staged ones, starting by the same rule. A pair shows this
			* pick on the row shown for both, the folded row none, and the add judges
			* the pair's placements by it. Absent where Same as offers nothing.
			*/
			sameAsRunsOn: recordType(nonEmptyStringSchema, topologyReviewRunsOnSchema).optional(),
			alsoDeclaredBy: arrayType(objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict()),
			...nameRowFields
		}).strict();
		topologyReviewInstanceGroupSchema = discriminatedUnionType("scope", [objectType({
			scope: literalType("environment"),
			environment: objectType({
				key: nonEmptyStringSchema,
				name: nonEmptyStringSchema,
				/** The Application it is under, which the step groups its Environments by. */
				applicationKey: nonEmptyStringSchema,
				applicationName: nonEmptyStringSchema,
				/** The connected account, drawn beside the name with its provider's mark. */
				account: topologyReviewAccountSchema.nullable()
			}).strict(),
			facts: arrayType(topologyReviewEnvironmentFactSchema),
			instances: arrayType(topologyReviewInstanceSchema),
			/** Instances whose deployed name is a template, listed with it and not asked. */
			parked: arrayType(topologyReviewUnitParkedInstanceSchema)
		}).strict(), objectType({
			scope: literalType("core_infrastructure"),
			coreInfrastructureKey: nonEmptyStringSchema,
			root: topologyReviewRootSchema,
			instances: arrayType(topologyReviewInstanceSchema)
		}).strict()]);
		topologyReviewBuiltFromSchema = objectType({
			key: nonEmptyStringSchema,
			deployedName: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			runsOnName: nonEmptyStringSchema.nullable(),
			declaredBy: objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict()
		}).strict();
		toDecideSchema = numberType().int().nonnegative();
		topologyReviewRepositoryEntrySchema = objectType({
			kind: literalType("repository"),
			/** The Repo's key. */
			entryKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** A hash over what the entry presents. A commit carrying a stale one is rejected. */
			projectionToken: nonEmptyStringSchema,
			/** The sources with something for this entry, in drawing order; Confirm as is always drawn. */
			columns: arrayType(topologyReviewSourceSchema),
			scans: arrayType(repoScanPayloadSchema),
			/** Its holds answers, as group 12's card shows them. */
			repo: topologyReviewRepoSchema,
			steps: objectType({
				whatItHolds: objectType({
					toDecide: toDecideSchema,
					/** The Application it belongs to; null while code is confirmed no, where it would write nothing. */
					application: topologyReviewPickValueSchema.nullable(),
					/** Instances built from this repository and declared by others, which give it no Instances step of its own. */
					builtFrom: arrayType(topologyReviewBuiltFromSchema)
				}).strict(),
				pipelines: objectType({
					toDecide: toDecideSchema,
					pipelines: arrayType(topologyReviewPipelineSchema)
				}).strict().nullable(),
				infrastructure: objectType({
					toDecide: toDecideSchema,
					groups: arrayType(topologyReviewInfrastructureGroupSchema),
					/**
					* Always empty: a Cloud Account is shown only on the row of what sits in
					* it, and one nothing sits in is neither shown nor committed. Kept so a
					* reader of the earlier shape still parses.
					*/
					accounts: arrayType(topologyReviewAccountFactSchema)
				}).strict().nullable(),
				/** Null where the repository declares no Instance and reads no Environment fact: no group to show. */
				instances: objectType({
					toDecide: toDecideSchema,
					/**
					* The rows to decide among the `deployed_from` rows this repository's
					* jobs decide (`decidedBy`), which `toDecide` leaves out: they count
					* again where the entry leaves its Pipelines step out, answered as
					* holding no Pipelines, and their rows are drawn. Absent where none.
					*/
					toDecideByJobs: toDecideSchema.optional(),
					groups: arrayType(topologyReviewInstanceGroupSchema).min(1),
					/** Always empty: Instances built from this repository are listed on What it holds (`whatItHolds.builtFrom`). */
					builtFrom: arrayType(topologyReviewBuiltFromSchema)
				}).strict().nullable()
			}).strict()
		}).strict();
		topologyReviewEnvironmentRowSchema = objectType({
			...factRowFields,
			key: nonEmptyStringSchema,
			name: topologyReviewNameValueSchema,
			production: topologyReviewYesNoValueSchema,
			readBy: arrayType(objectType({
				repoKey: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict()),
			...nameRowFields
		}).strict();
		topologyReviewApplicationEntrySchema = objectType({
			kind: literalType("application"),
			/** The Application's key. */
			entryKey: nonEmptyStringSchema,
			projectionToken: nonEmptyStringSchema,
			columns: arrayType(topologyReviewSourceSchema),
			steps: objectType({ nameAndEnvironments: objectType({
				toDecide: toDecideSchema,
				/**
				* The Application itself, kept or dropped as a node. Its name is null
				* exactly on a placeholder, which has none until a practitioner gives one.
				*/
				application: objectType({
					...factRowFields,
					name: topologyReviewNameValueSchema.nullable(),
					...nameRowFields
				}).strict(),
				environments: arrayType(topologyReviewEnvironmentRowSchema)
			}).strict() }).strict(),
			/**
			* Set on the placeholder Application a repository's Environments are listed
			* under where its files do not say which Application they belong to. Its
			* name is required: naming it after one of `choices`, every committed
			* Application, lists its Environments under that one; any other name adds
			* an Application.
			*/
			placeholder: objectType({
				repoKey: nonEmptyStringSchema,
				repoName: nonEmptyStringSchema,
				choices: arrayType(topologyReviewPickChoiceSchema)
			}).strict().optional()
		}).strict();
		topologyReviewEntrySchema = discriminatedUnionType("kind", [topologyReviewApplicationEntrySchema, topologyReviewRepositoryEntrySchema]);
		topologyReviewProjectionSchema = objectType({
			committed: topologyReviewPlacementOptionsSchema,
			/** The confirmation surface's rail: Application entries, then Repository entries. */
			entries: arrayType(topologyReviewEntrySchema)
		}).strict();
		topologyReviewResponseSchema = responseSchema(topologyReviewProjectionSchema).extend({ source: literalType("daemon") });
		editedCandidatePayloadSchema = recordType(unknownType());
		topologyCommitUnitTokenSchema = objectType({
			unitKey: nonEmptyStringSchema,
			projectionToken: nonEmptyStringSchema
		}).strict();
		topologyCommitEditSchema = objectType({
			candidateId: nonEmptyStringSchema,
			payload: editedCandidatePayloadSchema
		}).strict();
		topologyCommitDismissalSchema = objectType({ candidateId: nonEmptyStringSchema }).strict();
		topologyCreatedApplicationSchema = objectType({
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		topologyAssertedApplicationSchema = objectType({ applicationKey: nonEmptyStringSchema }).strict();
		topologyCreatedServiceSchema = objectType({
			repoKey: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		topologyServicePlacementSchema = objectType({
			/** A logical Service candidate this commit draws from. */
			candidateId: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema
		}).strict();
		topologyEnvironmentPlacementSchema = objectType({
			candidateId: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema,
			relationship: literalType("placed_under")
		}).strict();
		topologyServiceInstancePlacementSchema = objectType({
			candidateId: nonEmptyStringSchema,
			serviceKey: nonEmptyStringSchema,
			relationship: literalType("instantiated_from")
		}).strict();
		topologyCommittedChosenSurfaceSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			cloudResourceKey: nonEmptyStringSchema
		}).strict();
		namingScopeFields = {
			environmentKey: nonEmptyStringSchema.optional(),
			coreInfrastructureKey: nonEmptyStringSchema.optional()
		};
		topologyNamedChosenSurfaceSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			namedSurface: objectType({
				...namingScopeFields,
				cloudResourceKey: nonEmptyStringSchema
			}).strict().superRefine(namedForOne)
		}).strict();
		topologyStagedChosenSurfaceSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			stagedSurface: objectType({ cloudResourceKey: nonEmptyStringSchema }).strict()
		}).strict();
		topologyAddedChosenSurfaceSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			addedSurface: objectType({
				name: nonEmptyStringSchema,
				provider: nonEmptyStringSchema,
				resourceType: nonEmptyStringSchema,
				/** The provider's own account id, where known. It is part of the key. */
				accountId: nonEmptyStringSchema.optional(),
				...namingScopeFields
			}).strict().superRefine(namedForOne)
		}).strict();
		topologyChosenSurfaceSchema = unionType([
			topologyCommittedChosenSurfaceSchema,
			topologyNamedChosenSurfaceSchema,
			topologyStagedChosenSurfaceSchema,
			topologyAddedChosenSurfaceSchema
		]);
		topologyNamedSurfaceSchema = objectType({
			...namingScopeFields,
			cloudResourceKey: nonEmptyStringSchema,
			values: arrayType(objectType({
				expression: nonEmptyStringSchema,
				value: stringType()
			}).strict())
		}).strict().superRefine(namedForOne);
		topologySetAsidePlacementSchema = objectType({ candidateId: nonEmptyStringSchema }).strict();
		topologyRunsNowhereSchema = objectType({ serviceInstanceKey: nonEmptyStringSchema }).strict();
		topologyRunsOnChosenOnSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			entryKey: nonEmptyStringSchema
		}).strict();
		topologyPlacementSchema = unionType([
			topologyServicePlacementSchema,
			topologyEnvironmentPlacementSchema,
			topologyServiceInstancePlacementSchema
		]);
		topologyRepoIdentityDecisionSchema = objectType({
			mode: enumType(["new", "reuse"]),
			repoKey: nonEmptyStringSchema
		}).strict();
		topologyRepoHoldsSchema = objectType({
			/**
			* Whether it holds code: software written to run and do work, such as a
			* service, a library, a script or tooling. Code needs nothing implemented in
			* the Repo. Omitted is never "holds none".
			*/
			code: booleanType().optional(),
			/**
			* Whether it holds infrastructure as code. Optional so an answer can leave
			* it not answered rather than invent it: a change to Pipelines alone on a
			* Repo whose infrastructure as code is the Team's value, or not known,
			* omits it. Omitted is never "holds none".
			*/
			iac: booleanType().optional(),
			/**
			* Whether it holds Pipelines. Optional for the same reason, and so a request
			* written before it still parses; omitted is recorded as not answered.
			*/
			pipelines: booleanType().optional()
		}).strict();
		topologyRepoDecisionSchema = objectType({
			/** The review unit's Repo, named as the projection named it. */
			unitKey: nonEmptyStringSchema,
			ignored: booleanType().optional(),
			/**
			* Each answer's Confirm as, the state the card confirms: an answer left out
			* is not answered, and writes nothing. For a committed Repo the commit
			* compares each with the value as published and writes only where they
			* differ; for one not yet committed it records them. Absent where the unit
			* was left as discovery proposed it. A Repo has no role, so a request
			* carrying one is refused rather than read.
			*/
			holds: topologyRepoHoldsSchema.optional(),
			/** Refused where present; see `topologyRepoIdentityDecisionSchema`. */
			identity: topologyRepoIdentityDecisionSchema.optional()
		}).strict();
		topologySameAsKindSchema = enumType([
			"application",
			"service",
			"environment",
			"service_instance",
			"cloud_resource"
		]);
		topologySameAsSchema = objectType({
			candidateId: nonEmptyStringSchema,
			/** The committed node's key, of the candidate's own kind. */
			key: nonEmptyStringSchema
		}).strict();
		topologyAlternateNameRemovalSchema = objectType({
			kind: topologySameAsKindSchema,
			key: nonEmptyStringSchema,
			alias: nonEmptyStringSchema,
			/**
			* The repository whose reading of an Instance's or Cloud Resource's name is
			* taken off, on that repository's entry: the name stays while another
			* repository still reads it. Absent, the name is taken off whoever reads it.
			*/
			repository: nonEmptyStringSchema.optional()
		}).strict();
		topologySuppliedJobSchema = objectType({
			/** The Pipeline the job belongs to, committed or in this review. */
			pipelineKey: nonEmptyStringSchema,
			kind: topologyJobKindSchema,
			/** The job's own name; with `stage` it is stored as `<stage> / <job>`. */
			job: nonEmptyStringSchema,
			stage: nonEmptyStringSchema.optional(),
			/** What the job connects, committed or in this review. The kind must be one `kind` connects. */
			target: topologyJobTargetSchema,
			/** How a build job tags what it produces; required for `builds`, not read otherwise. */
			tagScheme: nonEmptyStringSchema.optional()
		}).strict();
		topologyEntrySameAsSchema = topologySameAsSchema.extend({ takesName: booleanType().optional() }).strict();
		topologyCommitPreviewRequestSchema = objectType({
			reviewScope: topologyReviewScopeSchema,
			units: arrayType(topologyCommitUnitTokenSchema),
			edits: arrayType(topologyCommitEditSchema),
			dismissals: arrayType(topologyCommitDismissalSchema),
			createdApplications: arrayType(topologyCreatedApplicationSchema),
			createdServices: arrayType(topologyCreatedServiceSchema),
			/**
			* Defaulted rather than required: the browser that sends this ships with the
			* daemon that reads it, but a request written before the field existed is
			* still a coherent request with no placements in it.
			*/
			placements: arrayType(topologyPlacementSchema).default([]),
			/**
			* Defaulted rather than required, the same reason `placements` is: a
			* request written before the field existed is still coherent with none in
			* it, and a practitioner who never selected a proposed-but-uncommitted
			* Application from elsewhere has nothing to assert.
			*/
			assertedApplications: arrayType(topologyAssertedApplicationSchema).default([]),
			/** Defaulted, the same reason `placements` is: a request with no choice of where an Instance runs is coherent without it. */
			chosenSurfaces: arrayType(topologyChosenSurfaceSchema).default([]),
			/** Defaulted, the same reason `placements` is: a request that names no surface is coherent without it. */
			namedSurfaces: arrayType(topologyNamedSurfaceSchema).default([]),
			/** Defaulted, the same reason `placements` is. */
			setAsidePlacements: arrayType(topologySetAsidePlacementSchema).default([]),
			/** Defaulted, the same reason `placements` is. */
			sameAs: arrayType(topologySameAsSchema).default([]),
			/** Defaulted, the same reason `placements` is. */
			removedAliases: arrayType(topologyAlternateNameRemovalSchema).default([]),
			/** Defaulted, the same reason `placements` is. */
			suppliedJobs: arrayType(topologySuppliedJobSchema).default([]),
			/** Committed job edges a unit offered as no longer read, deleted. Defaulted, the same reason `placements` is. */
			deletedJobs: arrayType(topologyJobEdgeSchema).default([]),
			repoDecisions: arrayType(topologyRepoDecisionSchema)
		}).strict();
		topologyCommitPreviewRequestSchema.extend({ fingerprint: nonEmptyStringSchema }).strict();
		topologyEntryTokenSchema = objectType({
			kind: enumType(["application", "repository"]),
			entryKey: nonEmptyStringSchema,
			projectionToken: nonEmptyStringSchema
		}).strict();
		topologyEntryDropSchema = objectType({
			entryKey: nonEmptyStringSchema,
			rowId: nonEmptyStringSchema
		}).strict();
		topologyEntryKeepSchema = topologyEntryDropSchema;
		topologyApplicationPickSchema = objectType({
			repoKey: nonEmptyStringSchema,
			applicationKeys: arrayType(nonEmptyStringSchema)
		}).strict();
		topologyPlaceholderNameSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		topologyProductionAnswerSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			production: booleanType()
		}).strict();
		topologyAddedEnvironmentSchema = objectType({
			/**
			* The key of the entry it was added on, and never the Application it lands
			* under, which owns it in the preview; the daemon resolves it to the
			* Application it lands under, as that entry's
			* Application is written (a Same as, a rename, a placeholder's name).
			*/
			applicationKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			production: booleanType()
		}).strict();
		topologyEntryNameSchema = objectType({
			entryKey: nonEmptyStringSchema,
			rowId: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		entriesCommitRequestFields = objectType({
			entries: arrayType(topologyEntryTokenSchema).default([]),
			drops: arrayType(topologyEntryDropSchema).default([]),
			keeps: arrayType(topologyEntryKeepSchema).default([]),
			/** Each Repository entry's holds answers, keyed by its repository as `unitKey`. */
			repoDecisions: arrayType(topologyRepoDecisionSchema).default([]),
			applicationPicks: arrayType(topologyApplicationPickSchema).default([]),
			placeholderNames: arrayType(topologyPlaceholderNameSchema).default([]),
			production: arrayType(topologyProductionAnswerSchema).default([]),
			addedEnvironments: arrayType(topologyAddedEnvironmentSchema).default([]),
			/** Applications added from the rail, each confirmed on its own entry. */
			createdApplications: arrayType(topologyCreatedApplicationSchema).default([]),
			/** A name of a practitioner's own, on an Application or Environment candidate. */
			edits: arrayType(topologyCommitEditSchema).default([]),
			/** The name chosen on an Application entry's Application or Environment row, where it differs from where the row starts. */
			names: arrayType(topologyEntryNameSchema).default([]),
			chosenSurfaces: arrayType(topologyChosenSurfaceSchema).default([]),
			namedSurfaces: arrayType(topologyNamedSurfaceSchema).default([]),
			setAsidePlacements: arrayType(topologySetAsidePlacementSchema).default([]),
			runsNowhere: arrayType(topologyRunsNowhereSchema).default([]),
			chosenOn: arrayType(topologyRunsOnChosenOnSchema).default([]),
			sameAs: arrayType(topologyEntrySameAsSchema).default([]),
			removedAliases: arrayType(topologyAlternateNameRemovalSchema).default([])
		}).strict();
		CONFIRMS_NOTHING = {
			message: "an add carries at least one confirmed entry or one Application added from the rail",
			path: ["entries"]
		};
		entriesCommitRequestFields.refine(confirmsSomething, CONFIRMS_NOTHING);
		entriesCommitRequestFields.extend({ fingerprint: nonEmptyStringSchema }).strict().refine(confirmsSomething, CONFIRMS_NOTHING);
		previewAnswerSourceSchema = enumType(["team", "local"]);
		topologyPreviewNodeKindSchema = enumType([
			"application",
			"service",
			"environment",
			"service_instance",
			"cloud_resource",
			"repo",
			"pipeline",
			"system_ref",
			"identity",
			"cloud_account",
			"core_infrastructure"
		]);
		topologyPreviewNodeSchema = objectType({
			kind: topologyPreviewNodeKindSchema,
			key: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		}).strict();
		topologyPreviewVerbSchema = enumType([
			"member_of",
			"implemented_in",
			"deployed_from",
			"observed_by",
			"provided_as",
			"placed_under",
			"instance_of",
			"triggers",
			"deploys_into",
			"deploys",
			"delivers_to",
			"builds",
			"acts_as",
			"within",
			"defined_in",
			"provisioned_for",
			"runs_on",
			"runs_as",
			"connects_to",
			"accessed"
		]);
		topologyPreviewRelationshipSchema = objectType({
			verb: topologyPreviewVerbSchema,
			/** The node it names; null only for an access made with a credential or in an account and as no Identity. */
			names: topologyPreviewNodeSchema.nullable(),
			/** The CI job it is made by, where the relationship carries one. */
			job: nonEmptyStringSchema.optional(),
			/** For an access: the credential it is made with, where it names one. */
			credential: objectType({
				kind: nonEmptyStringSchema,
				name: nonEmptyStringSchema
			}).strict().optional(),
			/** For an access: the account it is made in, where it names one. */
			account: objectType({
				provider: nonEmptyStringSchema,
				id: nonEmptyStringSchema
			}).strict().optional()
		}).strict();
		topologyCommitPreviewItemSchema = discriminatedUnionType("kind", [
			objectType({
				kind: literalType("answer"),
				repoKey: nonEmptyStringSchema,
				repoName: nonEmptyStringSchema,
				answer: enumType([
					"code",
					"iac",
					"pipelines"
				]),
				before: booleanType().nullable(),
				beforeSource: previewAnswerSourceSchema.nullable(),
				after: booleanType(),
				afterSource: previewAnswerSourceSchema
			}).strict(),
			objectType({
				kind: literalType("removed"),
				repoKey: nonEmptyStringSchema,
				repoName: nonEmptyStringSchema,
				answer: enumType([
					"code",
					"iac",
					"pipelines"
				]),
				row: topologyRepoRowSchema
			}).strict(),
			objectType({
				kind: literalType("set_aside"),
				repoKey: nonEmptyStringSchema,
				repoName: nonEmptyStringSchema
			}).strict(),
			objectType({
				kind: literalType("written"),
				change: enumType([
					"added",
					"changed",
					"removed"
				]),
				/**
				* The node it is, or the node a relationship or an alternate name starts
				* from. No item carries wording: the browser words it.
				*/
				node: topologyPreviewNodeSchema,
				/** Set where it is a relationship: its verb, the node it names, and the job it carries where it has one. */
				relationship: topologyPreviewRelationshipSchema.optional(),
				/** Set where it is an alternate name of `node`. */
				alternateName: nonEmptyStringSchema.optional(),
				/** Set where it is `node` renamed: the name it answered to, `node.name` being the one it takes. */
				renamedFrom: nonEmptyStringSchema.optional(),
				/**
				* Set where it is an Environment's production answer: whether it is
				* treated as production, and whether that only stays so here, the
				* Environment's tier unchanged, until it is published to the Team.
				*/
				production: objectType({
					treated: booleanType(),
					staysLocal: booleanType()
				}).strict().optional(),
				/** The row's table and its stable identity, for the fingerprint. */
				table: nonEmptyStringSchema,
				identity: nonEmptyStringSchema,
				/** For an add of confirmed entries, the entry whose act wrote it, so each entry's Confirm step lists its own; absent where no one entry did. */
				entryKey: nonEmptyStringSchema.optional()
			}).strict(),
			objectType({
				kind: literalType("application_pick"),
				repoKey: nonEmptyStringSchema,
				repoName: nonEmptyStringSchema,
				before: arrayType(nonEmptyStringSchema),
				after: arrayType(nonEmptyStringSchema)
			}).strict(),
			objectType({
				kind: literalType("decisions"),
				accepted: numberType().int().nonnegative(),
				dismissed: numberType().int().nonnegative(),
				setAside: numberType().int().nonnegative()
			}).strict()
		]);
		topologyRestingConnectionSchema = objectType({
			sourceKey: nonEmptyStringSchema,
			sourceName: nonEmptyStringSchema,
			targetKey: nonEmptyStringSchema,
			targetName: nonEmptyStringSchema,
			/** The configured address whose host the resource answered to. */
			address: nonEmptyStringSchema,
			/** The resource the address named. */
			restsOnKey: nonEmptyStringSchema,
			restsOnName: nonEmptyStringSchema
		}).strict();
		topologyCommitPreviewSchema = objectType({
			items: arrayType(topologyCommitPreviewItemSchema),
			/** Of the items, which a commit carries back and is refused without. */
			fingerprint: nonEmptyStringSchema,
			/**
			* Connections that stay although the commit takes what they were resolved
			* through: a resource tied to the callee, that tie, the callee's placement,
			* or the name or alias the address used. Present only when there are any.
			*/
			restingConnections: arrayType(topologyRestingConnectionSchema).min(1).optional()
		});
		topologyPlacementNotMovedSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			environmentName: nonEmptyStringSchema,
			applicationKey: nonEmptyStringSchema,
			applicationName: nonEmptyStringSchema,
			name: nonEmptyStringSchema
		});
		topologyCommitSummarySchema = objectType({
			reposConfirmed: numberType().int().nonnegative(),
			reposIgnored: numberType().int().nonnegative(),
			applicationsCommitted: numberType().int().nonnegative(),
			servicesCommitted: numberType().int().nonnegative(),
			membershipsCommitted: numberType().int().nonnegative(),
			environmentsCommitted: numberType().int().nonnegative(),
			serviceInstancesCommitted: numberType().int().nonnegative(),
			edgesCommitted: numberType().int().nonnegative(),
			pipelinesCommitted: numberType().int().nonnegative(),
			/** Defaulted, as a daemon from before clusters counts none. */
			cloudResourcesCommitted: numberType().int().nonnegative().default(0),
			coreInfrastructureCommitted: numberType().int().nonnegative().default(0),
			/** Accounts the store did not hold before this commit, not every account a link names. */
			cloudAccountsCommitted: numberType().int().nonnegative().default(0),
			aliasesRecorded: numberType().int().nonnegative(),
			/** Defaulted, as a daemon from before Also known as removes none. */
			aliasesRemoved: numberType().int().nonnegative().default(0),
			/** Defaulted, as a daemon from before Jobs no longer read deletes none. */
			jobsDeleted: numberType().int().nonnegative().default(0),
			/** Committed jobs renamed onto their one staged twin. Defaulted, as a daemon from before reports none. */
			jobsRenamed: numberType().int().nonnegative().default(0),
			decisionsRecorded: numberType().int().nonnegative(),
			/** Committed rows an add of confirmed entries removed itself: what its entries dropped, set aside, or a pick replaced. Defaulted, as a daemon from before the add counts none. */
			removedByEntries: numberType().int().nonnegative().default(0),
			/** Environments whose production answer an add changed. Defaulted, as a daemon from before the add counts none. */
			tiersChanged: numberType().int().nonnegative().default(0),
			/** Committed repositories whose Application pick an add moved. Defaulted, as a daemon from before the add counts none. */
			picksMoved: numberType().int().nonnegative().default(0),
			/**
			* What committed Repos' withdrawn answers removed, each as its card listed
			* it, so the practitioner is told what went. Defaulted, as a daemon from
			* before withdrawals removes none.
			*/
			removedByAnswers: arrayType(objectType({
				repoKey: nonEmptyStringSchema,
				repoLabel: nonEmptyStringSchema,
				answer: enumType([
					"code",
					"iac",
					"pipelines"
				]),
				removal: topologyRepoRemovalSchema
			})).default([]),
			/**
			* Placements this commit made confirmable in environment review, by
			* committing their cluster or filling a parked placement, one entry per
			* cluster. Defaulted, as a daemon from before placements makes none.
			*/
			placementsConfirmable: arrayType(objectType({
				cloudResourceKey: nonEmptyStringSchema,
				clusterName: nonEmptyStringSchema,
				/** What kind of Execution Surface it is, as a practitioner names it; absent from a daemon from before labels. */
				surfaceLabel: nonEmptyStringSchema.optional(),
				count: numberType().int().positive(),
				environments: arrayType(objectType({
					environmentKey: nonEmptyStringSchema,
					name: nonEmptyStringSchema
				}))
			})).default([]),
			/** Present only when there are any, and absent from a daemon from before they were reported. */
			placementsNotMoved: arrayType(topologyPlacementNotMovedSchema).min(1).optional()
		});
		topologyCommitRefusalCodeSchema = enumType([
			"invalid_request",
			"invalid_edit",
			"unresolvable_endpoint",
			"identity_required",
			"identity_conflict",
			"service_cardinality_change",
			"team_assertion_protected"
		]);
		topologyCommitOutcomeSchema = discriminatedUnionType("outcome", [
			objectType({
				outcome: literalType("committed"),
				summary: topologyCommitSummarySchema
			}).strict(),
			objectType({
				outcome: literalType("stale"),
				staleUnitKeys: arrayType(nonEmptyStringSchema)
			}).strict(),
			objectType({
				outcome: literalType("changed"),
				preview: topologyCommitPreviewSchema
			}).strict(),
			objectType({
				outcome: literalType("refused"),
				code: topologyCommitRefusalCodeSchema,
				message: stringType().min(1),
				/**
				* Where a name was refused because a committed node already answers to it:
				* that node, so the page can offer Same as onto it beside the refusal.
				*/
				holder: objectType({
					kind: topologySameAsKindSchema,
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema,
					/** The candidate refused for taking the name, where one is named. */
					candidateId: nonEmptyStringSchema.optional()
				}).strict().optional()
			}).strict()
		]);
		topologyCommitResponseSchema = responseSchema(topologyCommitOutcomeSchema).extend({ source: literalType("daemon") });
		topologyCommitPreviewOutcomeSchema = discriminatedUnionType("outcome", [
			objectType({
				outcome: literalType("previewed"),
				preview: topologyCommitPreviewSchema
			}).strict(),
			objectType({
				outcome: literalType("stale"),
				staleUnitKeys: arrayType(nonEmptyStringSchema)
			}).strict(),
			objectType({
				outcome: literalType("refused"),
				code: topologyCommitRefusalCodeSchema,
				message: stringType().min(1),
				holder: objectType({
					kind: topologySameAsKindSchema,
					key: nonEmptyStringSchema,
					name: nonEmptyStringSchema,
					candidateId: nonEmptyStringSchema.optional()
				}).strict().optional()
			}).strict()
		]);
		topologyCommitPreviewResponseSchema = responseSchema(topologyCommitPreviewOutcomeSchema).extend({ source: literalType("daemon") });
	})))();
}
export { topologyCommitResponseSchema as a, topologyReviewResponseSchema as c, init_declared_resource_kinds as d, refusesConnectsToReference as f, topologyCommitPreviewResponseSchema as i, init_credential_shape as l, pickStartChosen as n, topologyPlacementNotMovedSchema as o, repositoryStepsShown as r, topologyRestingConnectionSchema as s, init_confirmation as t, isCredentialShaped as u };
