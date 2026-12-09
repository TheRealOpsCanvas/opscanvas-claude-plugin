import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { _ as init_ZodError, a as init_types, c as numberType, d as recordType, f as stringType, g as ZodIssueCode, h as unknownType, i as enumType, l as objectType, m as unionType, n as booleanType, o as literalType, r as discriminatedUnionType, s as nullType, t as arrayType } from "./vendor-CEhkXK6P.js";
import { U as init_response, W as responseSchema, ct as ok, ot as err } from "./app-C6y1M7Wy.js";
import { b as workspaceSchema, f as init_workspace, y as workspaceResponseSchema } from "./app-DKePT_qn.js";
import { B as cloudResourceSourceKindSchema, G as isIdentityKind, H as credentialNameKindSchema, I as IDENTITY_KINDS, K as nonEmptyStringSchema, M as init_template_segments, N as templateSegmentCitationSchema, P as templateSegmentsSchema, U as identityKindSchema, W as init_nodes, X as repoRoleSchema, Z as repoScanPayloadSchema, q as pipelineListenEntrySchema } from "./app-CVlao_QW.js";
import { f as init_execution_surfaces, g as stagedTopologyEvidenceSchema, h as isoTimestampSchema, m as init_evidence } from "./app-E6RuD0a8.js";
import { _ as recordedAccountSchema, d as topologyRepoReferenceSchema, g as init_access, l as topologyCandidatePayloadSchema, m as topologyReviewScopeSchema, n as init_candidates, o as serviceInstanceTemplateInputSchema, u as topologyParkedReferenceSchema } from "./app-D6NEfp9x.js";
// ../contract/src/topology/declared-resource-kinds.ts
function rowFor(sourceKind, resourceType) {
	if (sourceKind === "kubernetes") return void 0;
	return DECLARED_RESOURCE_ROWS.get(resourceType);
}
/** The practitioner-facing label for a declared type, or the type itself when unlisted. */
function declaredResourceLabel(sourceKind, resourceType) {
	return rowFor(sourceKind, resourceType)?.label ?? resourceType;
}
/** The broad kind for a declared type; unlisted types are `other`. */
function declaredResourceKind(sourceKind, resourceType) {
	return rowFor(sourceKind, resourceType)?.kind ?? "other";
}
/**
* The ontology network role derived from type. Load balancers are `entry` only
* where `internetFacing` is true; otherwise they carry no entry role.
*/
function declaredResourceNetworkRole(sourceKind, resourceType, internetFacing) {
	const row = rowFor(sourceKind, resourceType);
	if (row?.networkRole === void 0) return null;
	if (row.networkRole === "entry where internet-facing") return internetFacing === true ? "entry" : null;
	return row.networkRole;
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
var DECLARED_RESOURCE_ROWS, CONNECTS_TO_CREDENTIAL_PATTERNS;
function init_declared_resource_kinds() {
	return (init_declared_resource_kinds = __esmMin((() => {
		init_execution_surfaces();
		DECLARED_RESOURCE_ROWS = new Map([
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
var endpointSchema, environmentRefSchema, serviceRefSchema, serviceInstanceRefSchema, systemRefSchema, identityRefSchema, repoRefSchema, applicationRefSchema, pipelineRefSchema, cloudResourceRefSchema, cloudAccountRefSchema, coreInfrastructureRefSchema, accessedAsEdgePayloadSchema, observedByEdgePayloadSchema, implementedInEdgePayloadSchema, deployedFromEdgePayloadSchema, providedAsEdgePayloadSchema, placementOriginSchema, placedUnderEdgePayloadSchema, instantiatedFromEdgePayloadSchema, pipelineTriggerVariableSchema, triggersEdgePayloadSchema, writesStateSchema, appliedRootSchema$1, deploysEdgePayloadSchema, deliversToEdgePayloadSchema, buildsEdgePayloadSchema, pipelineRunsAsEdgePayloadSchema, serviceInstanceRunsAsEdgePayloadSchema, runsAsEdgePayloadSchema, withinEdgePayloadSchema, connectsToReferenceSchema, connectsToEdgePayloadSchema, provisionedForEdgePayloadSchema, runsOnEdgePayloadSchema, topologyEdgeKindSchema;
function init_edges() {
	return (init_edges = __esmMin((() => {
		init_types(), init_ZodError();
		init_access();
		init_declared_resource_kinds();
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
		appliedRootSchema$1 = objectType({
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
			applies: arrayType(appliedRootSchema$1).optional()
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
		connectsToReferenceSchema = objectType({ reference: nonEmptyStringSchema }).strict().superRefine((payload, context) => {
			if (refusesConnectsToReference(payload.reference)) context.addIssue({
				code: ZodIssueCode.custom,
				message: "A connects_to reference must not carry a secret value."
			});
		});
		connectsToEdgePayloadSchema = objectType({
			source: serviceInstanceRefSchema,
			target: cloudResourceRefSchema,
			detail: connectsToReferenceSchema
		}).strict();
		provisionedForEdgePayloadSchema = objectType({
			source: cloudResourceRefSchema,
			target: coreInfrastructureRefSchema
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
// ../contract/src/topology/confirmation.ts
/**
* The Applications this review offered content, read from the units as
* projected. Stated once for the browser's preview and the daemon's plan,
* which each read it to decide whether a proposed Application left with
* nothing beneath it was emptied by a decision or never had content to lose.
*
* Memberships are the offer. An `implemented_in` withdrawn by the answer to
* what the repository implements is this model's own distinction between the
* entity and the relationship: saying "this repository does not implement it"
* is not saying the Application does not exist, and a candidate the
* practitioner left ticked is still theirs to commit.
*/
function applicationsOfferedContent(units) {
	const offered = /* @__PURE__ */ new Set();
	for (const unit of units) for (const candidate of unit.candidates) if (candidate.candidate.kind === "application_service_membership") offered.add(candidate.candidate.payload.applicationKey);
	return offered;
}
var topologyReviewUnitStatusSchema, topologyAutomaticPlacementReasonSchema, topologyReviewCandidateSchema, topologyReviewRepoSchema, topologyReviewUnitDeploysEnvironmentSchema, topologyReviewUnitDeploysServiceInstanceSchema, topologyReviewUnitDeploysSchema, topologyReviewUnitParkedSchema, topologyReviewUnitTriggerSchema, topologyReviewUnitDeliverySchema, topologyReviewUnitParkedTargetSchema, topologyReviewUnitBuildSchema, topologyReviewUnitRunsAsSchema, topologyReviewUnitPipelineJobSchema, topologyReviewUnitPipelineSchema, topologyReviewUnitParkedTriggerSchema, topologyReviewUnitParkedInstanceSchema, topologyReviewUnitWaitingPlacementSchema, topologyReviewUnitReplacedPlacementSchema, topologyReviewUnitReplacedSurfaceSchema, topologyReviewUnitParkedPlacementSchema, topologyJobKindSchema, topologyJobTargetSchema, topologyJobEdgeSchema, topologyJobNoLongerReadSchema, topologyReviewUnitSchema, topologyCommittedApplicationOptionSchema, topologyCommittedServiceOptionSchema, topologyCommittedRepoOptionSchema, topologyCommittedEnvironmentOptionSchema, topologyReviewPlacementOptionsSchema, topologyReviewProjectionSchema, topologyReviewResponseSchema, editedCandidatePayloadSchema, topologyCommitUnitTokenSchema, topologyCommitEditSchema, topologyCommitDismissalSchema, topologyCreatedApplicationSchema, topologyAssertedApplicationSchema, topologyCreatedServiceSchema, topologyServicePlacementSchema, topologyEnvironmentPlacementSchema, topologyServiceInstancePlacementSchema, topologyCommittedChosenSurfaceSchema, topologyNamedChosenSurfaceSchema, topologyChosenSurfaceSchema, topologyNamedSurfaceSchema, topologySetAsidePlacementSchema, topologyPlacementSchema, topologyRepoIdentityDecisionSchema, topologyRepoHoldsSchema, topologyRepoDecisionSchema, topologySameAsKindSchema, topologySameAsSchema, topologyAlternateNameRemovalSchema, topologySuppliedJobSchema, topologyPlacementNotMovedSchema, topologyCommitSummarySchema, topologyCommitRefusalCodeSchema, topologyCommitOutcomeSchema, topologyCommitResponseSchema, topologyReviewStageSchema, topologyReviewStageValueSchema, topologyReviewStageResponseSchema;
function init_confirmation() {
	return (init_confirmation = __esmMin((() => {
		init_types();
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
		topologyReviewRepoSchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			remoteUrl: nonEmptyStringSchema.nullable(),
			role: repoRoleSchema.nullable(),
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
			ambiguousPipelines: arrayType(objectType({
				key: nonEmptyStringSchema,
				displayName: nonEmptyStringSchema
			}).strict()),
			knownCheckouts: arrayType(nonEmptyStringSchema),
			evidence: stagedTopologyEvidenceSchema,
			/** The one Pipeline candidate this review stages for the reference, when there is exactly one. */
			inReview: topologyReviewUnitParkedTargetSchema.nullable().optional()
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
		topologyReviewUnitSchema = objectType({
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
			/** Absent where this repository's scan parked no Service Instance on its template. Optional for the same reason `deploys` is. */
			parkedInstances: arrayType(topologyReviewUnitParkedInstanceSchema).optional(),
			/** Absent where no placement of this Environment's Instances waits on a cluster still staged. Optional for the same reason `deploys` is. */
			waitingPlacements: arrayType(topologyReviewUnitWaitingPlacementSchema).optional(),
			/** Absent where no placement of this Environment's Instances is parked. Optional for the same reason `deploys` is. */
			parkedPlacements: arrayType(topologyReviewUnitParkedPlacementSchema).optional(),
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
			remoteUrl: nonEmptyStringSchema.nullable(),
			role: repoRoleSchema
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
			readByRepoKeys: arrayType(nonEmptyStringSchema).default([])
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
		topologyReviewProjectionSchema = objectType({
			reviewScope: topologyReviewScopeSchema,
			units: arrayType(topologyReviewUnitSchema),
			committed: topologyReviewPlacementOptionsSchema,
			/**
			* Repos the estate is not modelling, so a citation into one can be marked as
			* such.
			*
			* Their own candidates never reach review, so they form no unit and the page
			* has no other way to learn of them. Marking rather than withholding: a file
			* in a repository nobody is modelling still says what it says, and dropping
			* the citation left a fact somewhere else looking like one nothing was ever
			* found for.
			*/
			ignoredRepoKeys: arrayType(nonEmptyStringSchema).default([])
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
		topologyNamedChosenSurfaceSchema = objectType({
			serviceInstanceKey: nonEmptyStringSchema,
			namedSurface: objectType({
				environmentKey: nonEmptyStringSchema,
				cloudResourceKey: nonEmptyStringSchema
			}).strict()
		}).strict();
		topologyChosenSurfaceSchema = unionType([topologyCommittedChosenSurfaceSchema, topologyNamedChosenSurfaceSchema]);
		topologyNamedSurfaceSchema = objectType({
			environmentKey: nonEmptyStringSchema,
			cloudResourceKey: nonEmptyStringSchema,
			values: arrayType(objectType({
				expression: nonEmptyStringSchema,
				value: stringType()
			}).strict())
		}).strict();
		topologySetAsidePlacementSchema = objectType({ candidateId: nonEmptyStringSchema }).strict();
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
			application: booleanType(),
			service: booleanType(),
			iac: booleanType(),
			/**
			* Whether it holds Pipelines. Optional so a request written before it still
			* parses, and read as false there.
			*/
			pipelines: booleanType().optional()
		}).strict();
		topologyRepoDecisionSchema = objectType({
			/** The review unit's Repo, named as the projection named it. */
			unitKey: nonEmptyStringSchema,
			ignored: booleanType().optional(),
			/**
			* Optional so a request made before this field existed still parses. Where it
			* is present the role is derived from it, and a role sent alongside it is not
			* read: two fields that can disagree about one answer would leave the commit
			* choosing which to believe.
			*/
			holds: topologyRepoHoldsSchema.optional(),
			role: repoRoleSchema.optional(),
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
			alias: nonEmptyStringSchema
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
		objectType({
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
			decisionsRecorded: numberType().int().nonnegative(),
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
		topologyReviewStageSchema = enumType([
			"hierarchy",
			"environment",
			"nothing_to_review"
		]);
		topologyReviewStageValueSchema = objectType({
			stage: topologyReviewStageSchema,
			hierarchyCount: numberType().int().nonnegative(),
			environmentCount: numberType().int().nonnegative(),
			/** Review units the hierarchy stage will show, not the candidates inside them. */
			hierarchyUnitCount: numberType().int().nonnegative(),
			/** Review units the environment stage will show, not the candidates inside them. */
			environmentUnitCount: numberType().int().nonnegative()
		}).strict();
		topologyReviewStageResponseSchema = responseSchema(topologyReviewStageValueSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/topology/discovery.ts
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
function runtimeAuthorityAccount(kind, value) {
	if (!isIdentityKind(kind)) return null;
	const form = identityForm(kind, value);
	return form.ok ? form.value.account : null;
}
var nonBlankPreservedStringSchema, topologyDiscoverySourceSchema, topologyDiscoverySourcesSchema, aliasesSchema, repositorySchema, additionalRepositorySchema, infrastructureCodeSchema, topologyDiscoveryCloudAccountSchema, topologyCoreInfrastructureDeclarationSchema, coreInfrastructureSignalSchema, declaredResourceSignalSchema, connectsToTargetSchema, connectsToSchema, applicationSchema, implementedApplicationSchema, logicalServiceSchema, applicationServiceMembershipSchema, deployedFromSchema, environmentSchema, serviceInstanceRunsOnSchema, serviceInstanceTemplateSchema, serviceInstanceCoreInfrastructureSchema, RUNTIME_AUTHORITY_KINDS, serviceInstanceRunsAsSchema, serviceInstanceObjectSchema, serviceInstanceSchema, AZURE_CLIENT_ID, AZURE_MANAGED_IDENTITY_RESOURCE_ID, ROLE_WITHOUT_ACCOUNT, NOT_AN_IDENTIFIER, runtimeAuthorityKindSchema, pipelineIdentityKindSchema, pipelineIdentitySchema, runtimeAccessSignalSchema, pipelineSchema, pipelineTriggerFarEndSchema, triggerSchema, appliedRootSchema, deploymentTargetSchema, deploymentSchema, DELIVERY_DESTINATION_KINDS, OFFERED_DELIVERY_DESTINATION_KINDS, offeredDeliveryDestinationKindSchema, deliverySchema, deliveryAskedOfTheModelSchema, buildSchema, topologyDiscoveryCandidatesSchema, topologyDiscoverySubmittedCandidatesSchema, discoveryOriginFields, validDiscoveryOrigin, topologyDiscoveryOriginSchema, topologyDiscoveryOriginRequestSchema, discoveryBindingFields, topologyDiscoveryPrepareBindingSchema, topologyDiscoveryPrepareBindingRequestSchema, TOPOLOGY_FETCHED_VARIABLE_SCOPES, fetchedVariableScopeSchema, fetchedVariableFactFields, fetchedVariableReadFields, topologyDiscoveryFetchedVariableSchema, topologyDiscoveryContextFileSchema, topologyDiscoveryContextCategorySchema, topologyDiscoveryContextSchema, topologyDiscoverPrepareReadyValueSchema, topologyDiscoverPrepareReadySchema, topologyDiscoverPrepareUnknownRepoKeyValueSchema, topologyDiscoverPrepareUnknownRepoKeySchema, topologyDiscoverPrepareLocallyUnresolvableValueSchema, topologyDiscoverPrepareLocallyUnresolvableSchema, topologyDiscoverPrepareScanFailedValueSchema, topologyDiscoverPrepareScanFailedSchema, topologyDiscoveryFactReferenceSchema, topologyDiscoverSubmitDroppedFactSchema, topologyDiscoverSubmitParkedFactSchema, topologyDiscoverSubmitPartiallyMappedFactSchema, topologyDiscoverSubmitRefusedVariableSchema, topologyDiscoverSubmitFetchedVariableReportSchema, topologyDiscoverSubmitPublishedValueSchema, topologyDiscoverSubmitPublishedSchema, topologyDiscoverSubmitRepositoryChangedValueSchema, topologyDiscoverSubmitRepositoryChangedSchema, topologyDiscoverSubmitSchemaInvalidValueSchema, topologyDiscoverSubmitSchemaInvalidSchema, topologyDiscoverSubmitEvidenceFailureSchema, topologyDiscoverSubmitEvidenceInvalidValueSchema, topologyDiscoverSubmitEvidenceInvalidSchema, topologyDiscoverLocationValueSchema;
function init_discovery() {
	return (init_discovery = __esmMin((() => {
		init_types(), init_ZodError();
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
			rationale: nonEmptyStringSchema
		}).strict();
		topologyDiscoverySourcesSchema = arrayType(topologyDiscoverySourceSchema).min(1);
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
			internetFacing: booleanType().nullable().optional()
		}).strict();
		coreInfrastructureSignalSchema = objectType({
			name: nonEmptyStringSchema,
			scope: enumType(["shared", "application_scoped"]),
			declaration: topologyCoreInfrastructureDeclarationSchema.nullable().optional(),
			account: topologyDiscoveryCloudAccountSchema.nullable().optional(),
			sources: topologyDiscoverySourcesSchema
		}).strict();
		declaredResourceSignalSchema = coreInfrastructureSignalSchema;
		connectsToTargetSchema = unionType([objectType({ name: nonEmptyStringSchema }).strict(), objectType({ declaration: objectType({
			root: nonEmptyStringSchema,
			address: nonEmptyStringSchema,
			appliedWith: nonEmptyStringSchema.nullable()
		}).strict() }).strict()]);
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
		topologyDiscoverySubmittedCandidatesSchema.omit({ additionalReposNeeded: true }).extend({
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
		topologyDiscoveryContextSchema = objectType({
			guidance: nonEmptyStringSchema,
			files: arrayType(topologyDiscoveryContextFileSchema),
			categoryComposition: arrayType(topologyDiscoveryContextCategorySchema)
		}).strip();
		topologyDiscoverPrepareReadyValueSchema = objectType({
			code: literalType("ready"),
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
			context: topologyDiscoveryContextSchema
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
			reference: topologyParkedReferenceSchema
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
var topologyDiscoveryTriggerEventSchema, TOPOLOGY_DISCOVERY_ELIGIBILITY_SCOPE, topologyDiscoveryEligibilityScopeSchema, topologyDiscoveryEligibilityValueBaseSchema, emptyPendingNudgeSetSchema, nonEmptyPendingNudgeSetSchema, topologyDiscoveryEligibilityValueSchema, TOPOLOGY_ENSURE_SCANNED_SCOPE, topologyEnsureScannedScopeSchema, TOPOLOGY_DISCOVER_LIST_SCOPE, topologyDiscoverListScopeSchema, topologyDiscoverListRepositorySchema, topologyDiscoverListValueSchema;
function init_discovery_trigger() {
	return (init_discovery_trigger = __esmMin((() => {
		init_types();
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
		objectType({ path: nonEmptyStringSchema }).strict();
		TOPOLOGY_ENSURE_SCANNED_SCOPE = "requested_repository_path_scan_dispatch_v1";
		topologyEnsureScannedScopeSchema = literalType(TOPOLOGY_ENSURE_SCANNED_SCOPE);
		responseSchema(objectType({
			/** The daemon took the path. It says nothing about a scan, and never did. */
			acknowledged: literalType(true),
			scope: topologyEnsureScannedScopeSchema
		}).strip()).extend({ source: literalType("daemon") });
		TOPOLOGY_DISCOVER_LIST_SCOPE = "durable_scanned_drafts_awaiting_submission_v1";
		topologyDiscoverListScopeSchema = literalType(TOPOLOGY_DISCOVER_LIST_SCOPE);
		topologyDiscoverListRepositorySchema = objectType({
			repoKey: nonEmptyStringSchema,
			repoName: nonEmptyStringSchema
		}).strip();
		topologyDiscoverListValueSchema = objectType({
			repositories: arrayType(topologyDiscoverListRepositorySchema),
			scope: topologyDiscoverListScopeSchema
		}).strip();
		responseSchema(topologyDiscoverListValueSchema).extend({ source: literalType("daemon") });
	})))();
}
export { topologyEdgeKindSchema as C, declaredResourceLabel as D, declaredResourceKind as E, declaredResourceNetworkRole as O, serviceInstanceRunsAsEdgePayloadSchema as S, withinEdgePayloadSchema as T, init_edges as _, applicationsOfferedContent as a, provisionedForEdgePayloadSchema as b, topologyPlacementNotMovedSchema as c, buildsEdgePayloadSchema as d, connectsToEdgePayloadSchema as f, implementedInEdgePayloadSchema as g, deploysEdgePayloadSchema as h, runtimeAuthorityAccount as i, init_declared_resource_kinds as k, topologyReviewResponseSchema as l, deployedFromEdgePayloadSchema as m, RUNTIME_AUTHORITY_KINDS as n, init_confirmation as o, deliversToEdgePayloadSchema as p, init_discovery as r, topologyCommitResponseSchema as s, init_discovery_trigger as t, topologyReviewStageResponseSchema as u, pipelineRunsAsEdgePayloadSchema as v, triggersEdgePayloadSchema as w, runsOnEdgePayloadSchema as x, pipelineTriggerVariableSchema as y };
