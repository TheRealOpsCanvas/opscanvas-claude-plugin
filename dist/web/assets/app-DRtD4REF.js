import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as init_ZodError, S as ZodIssueCode, _ as recordType, b as unionType, c as booleanType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, m as numberType, p as nullType, s as arrayType, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { $ as teamDepartureSchema, B as init_identity, L as identityRefSchema, U as init_response, W as responseSchema, Y as accountContextSchema, Z as init_team_entry, ot as err } from "./app-D7jE5tcr.js";
import { _ as teamIdSchema, p as init_workspace } from "./app-CY_S9dRq.js";
import { lt as nonEmptyStringSchema, st as init_nodes } from "./app-73oIsIiR.js";
// ../contract/src/errors.ts
function operatorError(code, attempted, message, cause) {
	const error = {
		code,
		attempted,
		message
	};
	if (cause !== void 0) Object.defineProperty(error, "cause", { value: cause });
	return error;
}
/**
* A failed `Result`, in one call.
*
* `err(operatorError(...))` is these same three values inside two levels of
* parentheses, and it is what nearly every failure here returns. `err` stays
* generic, because a `Result` may carry any error type; this is the shorthand
* for the one that is almost always meant.
*/
function failure(code, attempted, message, cause) {
	return err(operatorError(code, attempted, message, cause));
}
/** A delivery failure cannot prove that an already dispatched mutation rolled back. */
function unknownMutationOutcome(error, attempted = error.attempted, recovery) {
	const outcome = {
		...error,
		attempted,
		requestOutcome: "unknown",
		message: recovery === void 0 ? `The request may already have committed. Do not repeat it automatically; reconnect to the same Team and inspect its current state before retrying. ${error.message}` : `${recovery} ${error.message}`
	};
	if ("cause" in error) Object.defineProperty(outcome, "cause", { value: error.cause });
	return outcome;
}
var OPERATOR_ERROR_CODES, operatorErrorSchema;
function init_errors() {
	return (init_errors = __esmMin((() => {
		init_types();
		OPERATOR_ERROR_CODES = [
			"invalid_shape",
			"config_root_unresolvable",
			"daemon_unreachable",
			"unauthorized",
			"report_failed",
			"service_unregistrable",
			"durable_store_unusable",
			"storage_fault",
			"account_unavailable",
			"workspace_unavailable",
			"missing_installed_baseline",
			"stale_review_token",
			"selection_refused",
			"publication_changed",
			"review_expired",
			"review_too_large",
			"name_collision",
			"dependency_missing",
			"relationship_replacement_unsupported",
			"untranslatable",
			"stopped",
			"invalid_stored_record",
			"baseline_download_required",
			"ontology_version_not_accepted",
			"ontology_upgrade_unconfirmed",
			"unknown_subcommand",
			"login_failed",
			"identity_not_found",
			"cost_busy",
			"cost_unavailable",
			"cost_source_not_found",
			"cost_operation_not_found",
			"cost_preparation_stale",
			"file_open_failed",
			"daemon_still_running",
			"elevated_for_another_user",
			"client_outdated",
			"package_behind_plugin",
			"outcome_unknown"
		];
		operatorErrorSchema = objectType({
			code: enumType(OPERATOR_ERROR_CODES),
			attempted: stringType(),
			message: stringType(),
			requestOutcome: literalType("unknown").optional()
		});
	})))();
}
// ../contract/src/account.ts
var ACCOUNT_PATH, ACCOUNT_SIGN_IN_PATH, ACCOUNT_SIGN_OUT_PATH, ACCOUNT_TEAM_COPIES_PATH, teamCopyStatusSchema, teamCopyListSchema, teamLeaveOutcomeSchema, connectedTeamSchema, profileValueSchema, operatorProfileSchema, accountStateSchema;
function init_account() {
	return (init_account = __esmMin((() => {
		init_types();
		init_workspace();
		init_team_entry();
		ACCOUNT_PATH = "/api/account";
		ACCOUNT_SIGN_IN_PATH = "/api/account/sign-in";
		ACCOUNT_SIGN_OUT_PATH = "/api/account/sign-out";
		ACCOUNT_TEAM_COPIES_PATH = "/api/account/team-copies";
		objectType({
			expectedStoreGeneration: numberType().int().positive().safe().nullable(),
			accountContext: accountContextSchema.optional(),
			departureId: stringType().uuid().optional()
		}).strict();
		teamCopyStatusSchema = objectType({
			teamId: teamIdSchema,
			storeGeneration: numberType().int().positive().safe(),
			state: enumType([
				"absent",
				"provisioning",
				"ready",
				"cleanup_pending"
			]),
			cleanupFailure: stringType().nullable(),
			serverDepartureConfirmed: booleanType().optional(),
			name: stringType().nullable().optional()
		});
		teamCopyListSchema = objectType({
			copies: arrayType(teamCopyStatusSchema),
			nameRefreshError: stringType().nullable().optional()
		});
		teamLeaveOutcomeSchema = objectType({
			teamId: teamIdSchema,
			departure: enumType(["confirmed", "unknown"]),
			cleanup: enumType([
				"complete",
				"pending",
				"not_applicable",
				"skipped",
				"failed_to_record"
			]),
			cleanupFailure: stringType().nullable(),
			message: stringType().nullable(),
			checkBarrier: teamDepartureSchema.optional()
		});
		connectedTeamSchema = objectType({ name: stringType().min(1).max(256) }).nullable();
		profileValueSchema = stringType().trim().min(1).refine((value) => Array.from(value).length <= 256, "Profile fields must be at most 256 characters");
		operatorProfileSchema = objectType({
			first_name: profileValueSchema.optional(),
			last_name: profileValueSchema.optional(),
			company: profileValueSchema.optional(),
			title: profileValueSchema.optional()
		});
		objectType({
			version: literalType(1),
			activation_id: stringType().regex(/^[A-Za-z0-9_-]{32,256}$/),
			profile_revision: numberType().int().positive().max(Number.MAX_SAFE_INTEGER),
			profile: operatorProfileSchema
		});
		accountStateSchema = objectType({
			/** Bound presentation identity can remain available while data admission is closed. */
			accountContext: accountContextSchema.nullable().optional(),
			status: enumType([
				"signed_out",
				"signed_in",
				"reauthentication_required",
				"storage_unavailable",
				"configuration_unavailable"
			]),
			account: objectType({
				userId: stringType().regex(/^[1-9][0-9]*$/),
				email: stringType().email()
			}).nullable(),
			/** No local Team is selected in account-only v1. This is not remote membership evidence. */
			connectedTeam: connectedTeamSchema.optional(),
			pending: objectType({
				operationId: stringType(),
				expiresAt: stringType().datetime()
			}).nullable(),
			message: stringType().nullable(),
			/** Admitted browser only. This profile never belongs in MCP or shared data. */
			registration: objectType({
				registered: booleanType(),
				contact: objectType({
					email: stringType().email(),
					collectedAt: stringType().datetime({ offset: true }),
					source: enumType(["authenticated", "legacy"]),
					current: booleanType(),
					profile: objectType({
						first_name: stringType().optional(),
						last_name: stringType().optional(),
						company: stringType().optional(),
						title: stringType().optional()
					})
				}).nullable()
			}).optional()
		});
	})))();
}
// ../contract/src/cost/query.ts
var COST_QUERY_PATH, COST_QUERY_MAX_ROWS, exactInteger, costQueryParameterSchema, costQueryCellSchema, costQueryErrorCodeSchema, costQueryErrorSchema, costQueryResponseSchema, costQueryFailureSchema, COST_QUERY_ENCODED_BUDGET_MESSAGE;
function init_query() {
	return (init_query = __esmMin((() => {
		init_types();
		init_response();
		COST_QUERY_PATH = "/api/cost/query";
		COST_QUERY_MAX_ROWS = 1e3;
		exactInteger = objectType({ integer: stringType().regex(/^-?(?:0|[1-9]\d*)$/) }).strict();
		costQueryParameterSchema = unionType([
			nullType(),
			stringType(),
			numberType().finite(),
			exactInteger
		]);
		objectType({
			sql: stringType().min(1),
			parameters: arrayType(costQueryParameterSchema).optional(),
			limit: numberType().int().min(1).max(COST_QUERY_MAX_ROWS).optional()
		}).strict();
		costQueryCellSchema = unionType([
			nullType(),
			stringType(),
			numberType().finite(),
			objectType({ integer: stringType().regex(/^-?(?:0|[1-9]\d*)$/) })
		]);
		costQueryErrorCodeSchema = enumType([
			"invalid_request",
			"registration_required",
			"cost_unavailable",
			"attribution_not_ready",
			"busy",
			"deadline_exceeded",
			"data_changed",
			"query_failed",
			"unsupported_result_type",
			"worker_failed"
		]);
		costQueryErrorSchema = objectType({
			code: costQueryErrorCodeSchema,
			message: stringType(),
			retryable: booleanType(),
			/** Where this installation registers, on a `registration_required` error from a daemon that sends it. */
			registerAt: stringType().url().optional()
		});
		costQueryResponseSchema = responseSchema(objectType({
			columns: arrayType(stringType()),
			rows: arrayType(arrayType(costQueryCellSchema)),
			attribution: enumType(["not_analyzed", "complete"]),
			coverage: arrayType(objectType({
				sourceId: stringType().nullable(),
				provider: stringType(),
				accountId: stringType(),
				revisionId: stringType(),
				billingPeriod: stringType(),
				capturedAt: stringType(),
				completeThrough: stringType().nullable()
			})),
			scope: stringType(),
			truncated: booleanType(),
			truncationReason: enumType(["row_limit", "byte_limit"]).optional()
		}));
		costQueryFailureSchema = responseSchema(objectType({ error: costQueryErrorSchema }));
		unionType([costQueryResponseSchema, costQueryFailureSchema]);
		COST_QUERY_ENCODED_BUDGET_MESSAGE = "The encoded cost query request exceeds 64 KiB plus bounded workspace selector overhead.";
	})))();
}
// ../contract/src/cost/common.ts
var costDailyTimeSchema, costDailyTimeResponseSchema, costCheckTriggerSchema, costTimeGranularitySchema, costFocusVersionSchema, costCatchUpBehaviorSchema, costFingerprintSchema, COST_FAILURE_MESSAGE_MAX_LENGTH, costFailureCodeSchema, costFailureSchema, costOutcomeMessageSchema;
function init_common() {
	return (init_common = __esmMin((() => {
		init_types(), init_ZodError();
		init_nodes();
		costDailyTimeSchema = objectType({
			hour: numberType().int().min(0).max(23),
			minute: numberType().int().min(0).max(59)
		}).strict();
		costDailyTimeResponseSchema = costDailyTimeSchema.strip();
		costCheckTriggerSchema = enumType(["manual", "scheduled"]);
		costTimeGranularitySchema = enumType([
			"HOURLY",
			"DAILY",
			"MONTHLY"
		]);
		costFocusVersionSchema = enumType(["1.0", "1.2"]);
		costCatchUpBehaviorSchema = enumType([
			"supported",
			"unsupported",
			"unknown"
		]);
		costFingerprintSchema = nonEmptyStringSchema;
		COST_FAILURE_MESSAGE_MAX_LENGTH = 2048;
		costFailureCodeSchema = enumType([
			"azure_deployment_failed",
			"canceled",
			"timeout",
			"authentication_failed",
			"account_mismatch",
			"discovery_failed",
			"unsupported_export",
			"cloudformation_failed",
			"schedule_failed",
			"storage_failed",
			"access_denied",
			"insufficient_space",
			"manifest_too_large",
			"archived_object",
			"download_failed",
			"persistence_failed",
			"setup_required"
		]);
		costFailureSchema = objectType({
			code: costFailureCodeSchema,
			message: stringType().min(1).max(COST_FAILURE_MESSAGE_MAX_LENGTH),
			/** Safe setup diagnostics, separate from the primary recovery message. Never includes credentials. */
			azureSetup: objectType({
				subscriptionId: stringType().min(1),
				scope: stringType().min(1),
				permission: stringType().min(1).optional(),
				/** The Azure or Entra request that failed. Absent for a local failure. */
				step: stringType().min(1).max(200).optional(),
				httpStatus: numberType().int().min(100).max(599).optional(),
				azureCode: stringType().min(1).max(200).optional(),
				azureMessage: stringType().min(1).max(500).optional(),
				applicationId: stringType().min(1).optional(),
				servicePrincipalId: stringType().min(1).optional(),
				stackName: stringType().min(1).optional(),
				stackId: stringType().min(1).optional(),
				cleanup: objectType({
					application: enumType(["removed", "failed"]),
					roleAssignment: enumType([
						"not_created",
						"removed",
						"unknown"
					]),
					stack: enumType([
						"not_created",
						"removed",
						"unknown"
					]).optional(),
					localCertificates: enumType(["removed", "unknown"]).optional(),
					export: enumType([
						"not_created",
						"removed",
						"left",
						"unknown"
					]).optional()
				}).optional()
			}).optional(),
			recovery: enumType(["aws-sso-device-code", "declare-export-encryption"]).optional(),
			encryptionInspectionReason: enumType([
				"empty",
				"denied",
				"bounded"
			]).optional()
		}).superRefine((value, context) => {
			if (value.recovery === "declare-export-encryption" !== (value.encryptionInspectionReason !== void 0)) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["encryptionInspectionReason"],
				message: "declare-export-encryption recovery requires an inspection reason"
			});
		});
		costOutcomeMessageSchema = stringType().min(1).max(COST_FAILURE_MESSAGE_MAX_LENGTH);
	})))();
}
// ../contract/src/cost/paths.ts
function pathSegment(value) {
	return encodeURIComponent(value);
}
function topologyAnalyzeOperationPath(operationId) {
	return `${TOPOLOGY_ANALYZE_OPERATIONS_PATH}/${pathSegment(operationId)}`;
}
function topologyAnalyzeSubjectPath(kind, key) {
	return `${TOPOLOGY_ANALYZE_SUBJECTS_PATH}/${pathSegment(kind)}/${pathSegment(key)}`;
}
function topologyAnalyzeResourcePath(bindingId, address, discriminator) {
	return `${TOPOLOGY_ANALYZE_RESOURCES_PATH}/${pathSegment(bindingId)}?address=${pathSegment(address)}&discriminator=${pathSegment(discriminator)}`;
}
function topologyAnalyzeSubjectRevisionPath(kind, key, current) {
	return `${topologyAnalyzeSubjectPath(kind, key)}/revision?current=${encodeURIComponent(current)}`;
}
function costOperationPath(operationId) {
	return `/api/cost/operations/${pathSegment(operationId)}`;
}
function costOperationCancelPath(operationId) {
	return `${costOperationPath(operationId)}/cancel`;
}
function costSourceCheckPath(sourceId) {
	return `/api/cost/sources/${pathSegment(sourceId)}/check`;
}
function costSourceDisablePath(sourceId) {
	return `/api/cost/sources/${pathSegment(sourceId)}/disable`;
}
function costSourceSchedulePath(sourceId) {
	return `/api/cost/sources/${pathSegment(sourceId)}/schedule`;
}
function costPreparationTemplatePath(preparationToken) {
	return `/api/cost/setup/preparations/${pathSegment(preparationToken)}/template`;
}
var COST_SOURCES_PATH, COST_SOURCES_REQUEST_TIMEOUT_MS, COST_SETUP_PREPARE_PATH, COST_SETUP_DISCOVER_PATH, COST_SETUP_AZURE_DISCOVER_PATH, COST_SETUP_GCP_DISCOVER_PATH, COST_SETUP_GCP_ACCESS_PATH, COST_SETUP_GCP_CONFIRM_PATH, COST_SETUP_AZURE_CONFIRM_PATH, COST_SETUP_AZURE_TEMPLATE_PATH, COST_SETUP_LOGIN_PATH, COST_SETUP_CONFIRM_PATH, TOPOLOGY_ANALYZE_PATH, TOPOLOGY_ANALYZE_OPERATIONS_PATH, TOPOLOGY_ANALYZE_SUBJECTS_PATH, TOPOLOGY_ANALYZE_RESOURCES_PATH;
function init_paths() {
	return (init_paths = __esmMin((() => {
		COST_SOURCES_PATH = "/api/cost/sources";
		COST_SOURCES_REQUEST_TIMEOUT_MS = 15e3;
		COST_SETUP_PREPARE_PATH = "/api/cost/setup/prepare";
		COST_SETUP_DISCOVER_PATH = "/api/cost/setup/discover";
		COST_SETUP_AZURE_DISCOVER_PATH = "/api/cost/setup/azure/discover";
		COST_SETUP_GCP_DISCOVER_PATH = "/api/cost/setup/gcp/discover";
		COST_SETUP_GCP_ACCESS_PATH = "/api/cost/setup/gcp/access";
		COST_SETUP_GCP_CONFIRM_PATH = "/api/cost/setup/gcp/confirm";
		COST_SETUP_AZURE_CONFIRM_PATH = "/api/cost/setup/azure/confirm";
		COST_SETUP_AZURE_TEMPLATE_PATH = "/api/cost/setup/azure/template";
		COST_SETUP_LOGIN_PATH = "/api/cost/setup/login";
		COST_SETUP_CONFIRM_PATH = "/api/cost/setup/confirm";
		TOPOLOGY_ANALYZE_PATH = "/api/topology/analyze";
		TOPOLOGY_ANALYZE_OPERATIONS_PATH = "/api/topology/analyze/operations";
		TOPOLOGY_ANALYZE_SUBJECTS_PATH = "/api/topology/analyze/subjects";
		TOPOLOGY_ANALYZE_RESOURCES_PATH = "/api/topology/analyze/resources";
	})))();
}
// ../contract/src/cost/analyze.ts
var ANALYZE_MAX_FILE_BYTES, ANALYZE_MAX_STATE_BYTES, ANALYZE_MAX_ENCODED_BYTES, environmentSubjectFields, serviceInstanceSubjectFields, analyzeSubjectSchema, analyzeResponseSubjectSchema, analyzeBindingChangeSchema, ANALYZE_NON_CONFLICT_DIAGNOSTIC_CODES, ANALYZE_DIAGNOSTIC_CODES, analyzeDiagnosticObservationSchema, analyzeDiagnosticBase, analyzeDiagnosticSchema, ANALYZE_OPERATION_FAILURE_CODES, analyzeOperationFailureCodeSchema, analyzeOperationFailureSchema, analyzeAttributionFailureSchema, analyzeObservationCountsSchema, analyzeAttributionCountsSchema, analyzeMoneySchema, analyzePeriodResultSchema, analyzeSavedSourceSchema, analyzeKeyRefreshSchema, analyzeResultStatusSchema, analyzeResultSchema, analyzeSubjectSummarySchema, analyzeSubjectSummaryResponseSchema, analyzeResourceSummarySchema, analyzeResourceSummaryResponseSchema, analyzeSubjectRevisionResponseSchema, analyzeOperationAcceptedSchema, analyzeProgressSchema, analyzeOperationResponseSchema;
function init_analyze() {
	return (init_analyze = __esmMin((() => {
		init_types(), init_ZodError();
		init_response();
		init_nodes();
		ANALYZE_MAX_FILE_BYTES = 8388608;
		ANALYZE_MAX_STATE_BYTES = 16777216;
		ANALYZE_MAX_ENCODED_BYTES = 33554432;
		environmentSubjectFields = {
			kind: literalType("environment"),
			key: nonEmptyStringSchema
		};
		serviceInstanceSubjectFields = {
			kind: literalType("service_instance"),
			key: nonEmptyStringSchema
		};
		analyzeSubjectSchema = discriminatedUnionType("kind", [objectType(environmentSubjectFields).strict(), objectType(serviceInstanceSubjectFields).strict()]);
		analyzeResponseSubjectSchema = discriminatedUnionType("kind", [objectType(environmentSubjectFields), objectType(serviceInstanceSubjectFields)]);
		analyzeBindingChangeSchema = unionType([objectType({
			kind: literalType("add_or_replace"),
			bindingId: stringType().uuid(),
			stateText: stringType().min(1),
			resultingLabel: nonEmptyStringSchema,
			resultingSubject: analyzeSubjectSchema
		}).strict(), objectType({
			kind: literalType("remove"),
			bindingId: stringType().uuid()
		}).strict()]);
		objectType({ changes: arrayType(analyzeBindingChangeSchema) }).strict().superRefine((request, context) => {
			if (request.changes.filter((change) => change.kind === "add_or_replace").length > 16) context.addIssue({
				code: ZodIssueCode.too_big,
				maximum: 16,
				inclusive: true,
				type: "array",
				path: ["changes"],
				message: `at most ${String(16)} state files may be submitted`
			});
			const ids = /* @__PURE__ */ new Set();
			for (const change of request.changes) {
				if (ids.has(change.bindingId)) context.addIssue({
					code: ZodIssueCode.custom,
					path: ["changes"],
					message: "binding IDs must be unique within a submission"
				});
				ids.add(change.bindingId);
			}
		});
		ANALYZE_NON_CONFLICT_DIAGNOSTIC_CODES = [
			"unsupported_resource_type",
			"unsupported_provider",
			"missing_primary_identity",
			"invalid_primary_identity",
			"insufficient_identity_context",
			"contradictory_identity_context",
			"unmatched_cost"
		];
		ANALYZE_DIAGNOSTIC_CODES = [...ANALYZE_NON_CONFLICT_DIAGNOSTIC_CODES, "conflicting_subjects"];
		enumType(ANALYZE_DIAGNOSTIC_CODES);
		analyzeDiagnosticObservationSchema = objectType({
			bindingId: stringType().uuid(),
			sourceAddress: nonEmptyStringSchema,
			discriminator: nonEmptyStringSchema,
			resourceType: nonEmptyStringSchema,
			subject: analyzeResponseSubjectSchema
		});
		analyzeDiagnosticBase = {
			disposition: enumType(["needs_attention", "expected_exclusion"]),
			bindingId: stringType().uuid().nullable(),
			sourceAddress: nonEmptyStringSchema.nullable(),
			resourceType: nonEmptyStringSchema.nullable(),
			count: numberType().int().nonnegative(),
			/** Claim-level diagnostics keep one count per identity and list its safe observation evidence separately. */
			observations: arrayType(analyzeDiagnosticObservationSchema).optional()
		};
		analyzeDiagnosticSchema = discriminatedUnionType("code", [objectType({
			code: enumType(ANALYZE_NON_CONFLICT_DIAGNOSTIC_CODES),
			...analyzeDiagnosticBase
		}), objectType({
			code: literalType("conflicting_subjects"),
			...analyzeDiagnosticBase,
			subjects: arrayType(analyzeResponseSubjectSchema).min(2)
		})]);
		ANALYZE_OPERATION_FAILURE_CODES = [
			"blank_state",
			"malformed_json",
			"invalid_state_shape",
			"unsupported_state_version",
			"plan_or_show_json",
			"malformed_managed_resource",
			"malformed_managed_instance",
			"state_read_failed",
			"worker_unavailable",
			"worker_failed",
			"source_configuration_unavailable",
			"unexpected_failure",
			"deadline_exceeded",
			"persistence_failed",
			"publication_failed",
			"cost_store_unavailable",
			"operator_store_unavailable",
			"retained_delivery_unreadable",
			"resource_key_rebuild_failed",
			"attribution_input_unavailable"
		];
		analyzeOperationFailureCodeSchema = enumType(ANALYZE_OPERATION_FAILURE_CODES);
		analyzeOperationFailureSchema = objectType({
			code: analyzeOperationFailureCodeSchema,
			bindingId: stringType().uuid().nullable(),
			phase: enumType([
				"validating",
				"extracting",
				"persisting",
				"opening_operator_store",
				"opening_cost_store",
				"rebuilding_keys",
				"attributing",
				"publishing"
			])
		});
		analyzeAttributionFailureSchema = objectType({
			code: analyzeOperationFailureCodeSchema.or(enumType([
				"automatic_refresh_failed",
				"result_unreadable",
				"unknown_failure"
			])),
			phase: analyzeOperationFailureSchema.shape.phase.nullable(),
			origin: enumType([
				"submission",
				"automatic_refresh",
				"unknown"
			]),
			occurredAt: stringType().datetime()
		});
		analyzeObservationCountsSchema = objectType({
			managed: numberType().int().nonnegative(),
			matchable: numberType().int().nonnegative(),
			unresolved: numberType().int().nonnegative(),
			excludedData: numberType().int().nonnegative(),
			excludedUtility: numberType().int().nonnegative()
		});
		analyzeAttributionCountsSchema = objectType({
			observed: numberType().int().nonnegative(),
			matchable: numberType().int().nonnegative(),
			unresolved: numberType().int().nonnegative(),
			matched: numberType().int().nonnegative(),
			unmatched: numberType().int().nonnegative(),
			conflicting: numberType().int().nonnegative()
		});
		analyzeMoneySchema = objectType({
			currency: nonEmptyStringSchema,
			billed: stringType(),
			effective: stringType()
		});
		analyzePeriodResultSchema = objectType({
			sourceId: stringType().uuid(),
			billingPeriod: nonEmptyStringSchema,
			revisionId: nonEmptyStringSchema,
			completeThrough: nonEmptyStringSchema.nullable(),
			accounts: arrayType(objectType({
				provider: nonEmptyStringSchema,
				accountId: nonEmptyStringSchema,
				completeThrough: nonEmptyStringSchema.nullable()
			})),
			amounts: arrayType(analyzeMoneySchema)
		});
		analyzeSavedSourceSchema = objectType({
			bindingId: stringType().uuid(),
			label: nonEmptyStringSchema,
			subject: analyzeResponseSubjectSchema,
			confirmedAt: stringType().datetime(),
			observedAt: stringType().datetime().nullable(),
			format: literalType("terraform-state"),
			formatVersion: literalType(4),
			counts: analyzeObservationCountsSchema,
			extractionKeyVersion: nonEmptyStringSchema.optional()
		});
		analyzeKeyRefreshSchema = objectType({
			required: booleanType(),
			bindingIds: arrayType(stringType().uuid()),
			otherBindingsRequired: booleanType().optional(),
			costPeriods: arrayType(objectType({
				revisionId: nonEmptyStringSchema,
				accountId: nonEmptyStringSchema,
				billingPeriod: nonEmptyStringSchema,
				retainedDelivery: booleanType()
			}))
		});
		analyzeResultStatusSchema = enumType([
			"not_analyzed",
			"pending",
			"complete",
			"failed",
			"needs_recomputation"
		]);
		analyzeResultSchema = objectType({
			status: analyzeResultStatusSchema,
			failure: analyzeAttributionFailureSchema.optional(),
			completedAt: stringType().datetime().nullable(),
			algorithmVersion: nonEmptyStringSchema.nullable(),
			resourceKeyVersion: nonEmptyStringSchema.nullable(),
			counts: analyzeAttributionCountsSchema,
			diagnostics: arrayType(analyzeDiagnosticSchema),
			periods: arrayType(analyzePeriodResultSchema),
			observationTimes: arrayType(objectType({
				bindingId: stringType().uuid(),
				observedAt: stringType().datetime()
			}))
		});
		responseSchema(objectType({
			sources: arrayType(analyzeSavedSourceSchema),
			result: analyzeResultSchema,
			keyRefresh: analyzeKeyRefreshSchema.optional()
		})).extend({ source: literalType("daemon") });
		analyzeSubjectSummarySchema = objectType({
			subject: analyzeResponseSubjectSchema,
			revision: nonEmptyStringSchema.optional(),
			sources: arrayType(analyzeSavedSourceSchema).optional(),
			keyRefresh: analyzeKeyRefreshSchema.optional(),
			status: analyzeResultStatusSchema,
			failure: analyzeAttributionFailureSchema.optional(),
			completedAt: stringType().datetime().nullable(),
			observationTimes: arrayType(objectType({
				bindingId: stringType().uuid(),
				observedAt: stringType().datetime()
			})),
			periods: arrayType(objectType({
				billingPeriod: nonEmptyStringSchema,
				completeThrough: nonEmptyStringSchema.nullable(),
				accounts: arrayType(objectType({
					provider: nonEmptyStringSchema,
					accountId: nonEmptyStringSchema
				})),
				amounts: arrayType(analyzeMoneySchema)
			})),
			unresolved: numberType().int().nonnegative(),
			matched: numberType().int().nonnegative(),
			unmatched: numberType().int().nonnegative(),
			conflicting: numberType().int().nonnegative(),
			diagnostics: arrayType(analyzeDiagnosticSchema)
		});
		analyzeSubjectSummaryResponseSchema = responseSchema(analyzeSubjectSummarySchema).extend({ source: literalType("daemon") });
		analyzeResourceSummarySchema = objectType({
			status: analyzeResultStatusSchema,
			periods: arrayType(objectType({
				billingPeriod: nonEmptyStringSchema,
				completeThrough: nonEmptyStringSchema.nullable(),
				amounts: arrayType(analyzeMoneySchema)
			}))
		});
		analyzeResourceSummaryResponseSchema = responseSchema(analyzeResourceSummarySchema).extend({ source: literalType("daemon") });
		analyzeSubjectRevisionResponseSchema = responseSchema(objectType({
			subject: analyzeResponseSubjectSchema,
			revision: nonEmptyStringSchema,
			unchanged: booleanType()
		})).extend({ source: literalType("daemon") });
		analyzeOperationAcceptedSchema = responseSchema(objectType({ operationId: stringType().uuid() })).extend({ source: literalType("daemon") });
		analyzeProgressSchema = discriminatedUnionType("state", [
			objectType({
				id: stringType().uuid(),
				state: literalType("running"),
				phase: enumType([
					"validating",
					"extracting",
					"persisting",
					"attributing",
					"publishing"
				]),
				filesCompleted: numberType().int().nonnegative(),
				filesTotal: numberType().int().nonnegative(),
				startedAt: stringType().datetime(),
				updatedAt: stringType().datetime(),
				deadlineAt: stringType().datetime()
			}),
			objectType({
				id: stringType().uuid(),
				state: literalType("succeeded"),
				startedAt: stringType().datetime(),
				updatedAt: stringType().datetime(),
				result: analyzeResultSchema
			}),
			objectType({
				id: stringType().uuid(),
				state: literalType("failed"),
				startedAt: stringType().datetime(),
				updatedAt: stringType().datetime(),
				failures: arrayType(analyzeOperationFailureSchema).min(1)
			})
		]);
		analyzeOperationResponseSchema = responseSchema(analyzeProgressSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/cost/setup.ts
/**
* The service account a GCP source creates. The random `suffix` (4 hex chars, generated at
* plan time) lets multiple operators each own their own SA for the same billing account
* without colliding in GCP. The stored source record is the authority for the SA name after
* setup; repair and removal read it from there.
*/
function gcpServiceAccountId(billingAccountId, suffix) {
	return `oc-${billingAccountId.replaceAll("-", "").toLowerCase().slice(0, 15)}-${suffix}`;
}
function refineGcpPlan(value, context) {
	if (!value.coveredProjectIds.includes(value.executionProjectId)) context.addIssue({
		code: ZodIssueCode.custom,
		path: ["coveredProjectIds"],
		message: "covered project IDs must include the export project"
	});
	const billingPart = value.billingAccountId.replaceAll("-", "").toLowerCase().slice(0, 15);
	if (!value.serviceAccountId.startsWith(`oc-${billingPart}-`)) context.addIssue({
		code: ZodIssueCode.custom,
		path: ["serviceAccountId"],
		message: "service account ID must start with the billing account prefix"
	});
	const expected = Math.max(value.estimatedBytes, GCP_EMPTY_READ_BYTE_CAP);
	if (value.byteCap !== expected) context.addIssue({
		code: ZodIssueCode.custom,
		path: ["byteCap"],
		message: "byte cap must equal the estimate with BigQuery's 10 MiB minimum billed scan"
	});
}
/** Stable before confirmation, so Review and crash recovery refer to the same stack. */
function azureCostStackName(subscriptionId) {
	return `opscanvas-cost-${subscriptionId.toLowerCase()}`;
}
/** Names for the FOCUS export this subscription gets when none exists yet. Stable for one subscription. */
function azureCostResourceNames(subscriptionId) {
	return {
		resourceGroup: "opscanvas-cost",
		storageAccount: `oc${subscriptionId.toLowerCase().replace(/-/g, "").slice(0, 22)}`,
		container: "focus",
		directory: "focus",
		exportName: "opscanvas-focus"
	};
}
function azureSetupActions(createExport) {
	return createExport ? azureSetupActionSchema.options : ["Microsoft.Authorization/roleAssignments/write"];
}
function isCostKmsKeyArn(value, region, partition) {
	const match = /^(arn:(aws|aws-us-gov|aws-cn)):kms:([a-z]{2}(?:-gov)?-[a-z]+-\d):(\d{12}):key\/([A-Za-z0-9-]+)$/u.exec(value);
	return match !== null && match[1] === partition && match[3] === region;
}
var costAwsIdentityRefSchema, costAzureIdentityRefSchema, costGcpIdentityRefSchema, GCP_EMPTY_READ_BYTE_CAP, GCP_DATASET_GRANT, GCP_PROJECT_GRANT, GCP_KEY_POLICY_MESSAGE, gcpBillingAccountIdSchema, gcpProjectIdSchema, gcpResourceIdSchema, gcpServiceAccountIdSchema, gcpPlanFields, costGcpBillingAccountSchema, costGcpDiscoveredExportSchema, gcpSetupStateSchema, costGcpDiscoveryResultSchema, costGcpDiscoveryResponseSchema, costGcpAccessResultSchema, costGcpAccessResponseSchema, costGcpCheckSuccessSchema, costGcpCheckOutcomeSchema, costGcpSourceViewSchema, awsRoleArnSchema, costExplicitCredentialProviderSchema, costExistingExportSelectionSchema, costNewExportSelectionSchema, costExportSelectionSchema, costSetupSelectionSchema, AZURE_NEW_EXPORT, costAzureDiscoveredExportSchema, costAzureUnsupportedExportSchema, azureSetupActionSchema, costAzureDiscoveryResultSchema, costDiscoveredExportSchema, costUnsupportedExportSchema, costDiscoveryResultSchema, costReviewedExportSchema, costSetupPreviewBaseSchema, costSetupPreviewSchema, costScheduleEditRequestSchema, costScheduleEditResultSchema, costOperationAcceptedSchema, costSetupTemplateSchema, costSetupTemplateResponseSchema;
function init_setup() {
	return (init_setup = __esmMin((() => {
		init_types(), init_ZodError();
		init_identity();
		init_response();
		init_nodes();
		init_common();
		costAwsIdentityRefSchema = identityRefSchema.extend({ provider: literalType("aws") });
		costAzureIdentityRefSchema = identityRefSchema.extend({ provider: literalType("azure") });
		costGcpIdentityRefSchema = identityRefSchema.extend({ provider: literalType("gcp") });
		GCP_EMPTY_READ_BYTE_CAP = 10485760;
		GCP_DATASET_GRANT = "roles/bigquery.dataViewer";
		GCP_PROJECT_GRANT = "roles/bigquery.jobUser";
		GCP_KEY_POLICY_MESSAGE = "An organization policy blocks service-account key creation. A billing administrator must allow key creation for this project, or create the key for the OpsCanvas cost service account.";
		gcpBillingAccountIdSchema = stringType().regex(/^[0-9A-F]{6}-[0-9A-F]{6}-[0-9A-F]{6}$/u, "billing account ID must be a Cloud Billing account ID");
		gcpProjectIdSchema = stringType().regex(/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/u, "project ID must be a GCP project ID");
		gcpResourceIdSchema = stringType().regex(/^[A-Za-z_][A-Za-z0-9_]{0,1023}$/u, "dataset and table IDs must be BigQuery identifiers");
		gcpServiceAccountIdSchema = stringType().regex(/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/u, "service account ID must be a GCP service account ID");
		gcpPlanFields = {
			identity: costGcpIdentityRefSchema,
			billingAccountId: gcpBillingAccountIdSchema,
			executionProjectId: gcpProjectIdSchema,
			/** Projects the approved identity proved belong to the selected billing account. */
			coveredProjectIds: arrayType(gcpProjectIdSchema).min(1),
			datasetId: gcpResourceIdSchema,
			tableId: gcpResourceIdSchema,
			serviceAccountId: gcpServiceAccountIdSchema,
			grants: objectType({
				dataset: literalType(GCP_DATASET_GRANT),
				project: literalType(GCP_PROJECT_GRANT)
			}).strict(),
			estimatedBytes: numberType().int().nonnegative(),
			byteCap: numberType().int().positive(),
			dailyTime: costDailyTimeSchema
		};
		objectType(gcpPlanFields).strict().superRefine(refineGcpPlan);
		objectType({
			...gcpPlanFields,
			sourceId: stringType().uuid().optional()
		}).strict().superRefine(refineGcpPlan);
		costGcpBillingAccountSchema = objectType({
			id: gcpBillingAccountIdSchema,
			displayName: stringType().min(1)
		}).strict();
		costGcpDiscoveredExportSchema = objectType({
			/** The billing account this table exports, read from the table's own name. */
			billingAccountId: gcpBillingAccountIdSchema,
			/** Projects linked to that billing account through the approved identity. */
			coveredProjectIds: arrayType(gcpProjectIdSchema).min(1),
			projectId: gcpProjectIdSchema,
			datasetId: gcpResourceIdSchema,
			tableId: gcpResourceIdSchema,
			estimatedBytes: numberType().int().nonnegative(),
			/** When BigQuery last changed the table, or null when `bq show` did not say. */
			lastModifiedTime: stringType().datetime().nullable()
		}).strict();
		gcpSetupStateSchema = enumType([
			"waiting",
			"armed",
			"setup-required",
			"repair",
			"removal"
		]);
		objectType({
			identity: costGcpIdentityRefSchema,
			/** Limits the search to one billing account. Absent, every reachable billing account is searched. */
			billingAccountId: gcpBillingAccountIdSchema.optional()
		}).strict();
		costGcpDiscoveryResultSchema = objectType({
			/** The billing accounts the identity can reach, which are the ones searched. */
			billingAccounts: arrayType(costGcpBillingAccountSchema),
			/** Every Detailed Usage Cost table found, across every billing account searched, newest first. */
			exports: arrayType(costGcpDiscoveredExportSchema),
			/**
			* The table Export starts with. Set only when `exports` has one table, so a
			* second copy is never chosen on the practitioner's behalf.
			*/
			export: costGcpDiscoveredExportSchema.nullable(),
			/** Linked projects, of any billing account searched, whose datasets could not be listed. */
			uncheckedProjects: arrayType(gcpProjectIdSchema),
			absentMessage: stringType().min(1).nullable(),
			blockedMessage: stringType().min(1).nullable()
		}).strict();
		costGcpDiscoveryResponseSchema = responseSchema(costGcpDiscoveryResultSchema);
		objectType({
			identity: costGcpIdentityRefSchema,
			projectId: gcpProjectIdSchema
		}).strict();
		costGcpAccessResultSchema = objectType({
			projectId: gcpProjectIdSchema,
			/** Setup roles the identity lacks on the project, by any permission of the role it does not hold. */
			missingRoles: arrayType(objectType({
				role: stringType().min(1),
				name: stringType().min(1)
			}).strict()),
			/** Whether an organization policy blocks key creation there, or null when it could not be read. */
			keyCreationBlocked: booleanType().nullable()
		}).strict();
		costGcpAccessResponseSchema = responseSchema(costGcpAccessResultSchema);
		costGcpCheckSuccessSchema = objectType({
			checkedAt: stringType().datetime(),
			trigger: costCheckTriggerSchema,
			bindingFingerprint: costFingerprintSchema,
			retainedPath: nullType(),
			byteCount: numberType().int().nonnegative().safe(),
			gcpRead: literalType(true),
			/** False when BigQuery returned no rows for the queried range; the export may be disabled. */
			noNewData: literalType(true).optional(),
			/**
			* Invoice months this acquisition reached only part of, as `YYYYMM`.
			*
			* The read is bounded to the newest partitions, so a month that began before
			* the oldest one read cannot be shown whole. Such a month keeps the revision
			* it already has rather than being republished as its own tail, and it is
			* named here so a succeeded check does not read as having refreshed it.
			*/
			incompletePeriods: arrayType(stringType().regex(/^\d{6}$/u)).max(24).optional()
		});
		costGcpCheckOutcomeSchema = discriminatedUnionType("outcome", [objectType({
			outcome: literalType("succeeded"),
			success: costGcpCheckSuccessSchema
		}), objectType({
			outcome: enumType([
				"action_required",
				"uncertain",
				"failed"
			]),
			checkedAt: stringType().datetime(),
			trigger: costCheckTriggerSchema,
			bindingFingerprint: costFingerprintSchema,
			failure: costFailureSchema
		})]);
		costGcpSourceViewSchema = objectType({
			id: stringType().uuid(),
			billingAccountId: gcpBillingAccountIdSchema,
			projectId: gcpProjectIdSchema,
			coveredProjectIds: arrayType(gcpProjectIdSchema).optional(),
			datasetId: gcpResourceIdSchema,
			tableId: gcpResourceIdSchema,
			serviceAccountId: gcpServiceAccountIdSchema.optional(),
			byteCap: numberType().int().positive(),
			dailyTime: costDailyTimeSchema.optional(),
			configuration: stringType().min(1).max(200).optional(),
			state: gcpSetupStateSchema,
			latestOutcome: costGcpCheckOutcomeSchema.nullable().optional(),
			latestSuccess: costGcpCheckSuccessSchema.nullable().optional(),
			latestScheduledSuccess: costGcpCheckSuccessSchema.extend({ trigger: literalType("scheduled") }).nullable().optional(),
			scheduleProblem: stringType().min(1).max(500).optional()
		});
		responseSchema(objectType({ sources: arrayType(costGcpSourceViewSchema) }));
		awsRoleArnSchema = stringType().regex(/^arn:(aws|aws-us-gov|aws-cn):iam::\d{12}:role\/[A-Za-z0-9+=,.@_/-]+$/, "read role must be a complete IAM role ARN");
		costExplicitCredentialProviderSchema = objectType({
			kind: literalType("aws-profile"),
			profile: nonEmptyStringSchema,
			mechanism: enumType([
				"static-keys",
				"credential-process",
				"assume-role"
			])
		}).strict();
		discriminatedUnionType("mode", [objectType({
			mode: literalType("selected-identity"),
			roleArn: nullType(),
			credentialProvider: costExplicitCredentialProviderSchema
		}).strict(), objectType({
			mode: literalType("read-role"),
			roleArn: awsRoleArnSchema,
			credentialProvider: costExplicitCredentialProviderSchema
		}).strict()]);
		costExistingExportSelectionSchema = objectType({
			kind: literalType("existing"),
			exportArn: nonEmptyStringSchema,
			destinationAccount: nonEmptyStringSchema,
			kmsKeyArn: nonEmptyStringSchema.nullish()
		}).strict();
		costNewExportSelectionSchema = objectType({
			kind: literalType("new"),
			name: nonEmptyStringSchema,
			timeGranularity: costTimeGranularitySchema.default("DAILY")
		}).strict();
		costExportSelectionSchema = discriminatedUnionType("kind", [costExistingExportSelectionSchema, costNewExportSelectionSchema]);
		costSetupSelectionSchema = objectType({
			identity: costAwsIdentityRefSchema,
			region: nonEmptyStringSchema,
			sourceId: stringType().uuid().optional(),
			export: costExportSelectionSchema,
			dailyTime: costDailyTimeSchema,
			replaceCredentials: booleanType()
		}).strict();
		objectType({
			identity: costAwsIdentityRefSchema,
			region: nonEmptyStringSchema,
			sourceId: stringType().uuid().optional()
		}).strict();
		objectType({ identity: costAzureIdentityRefSchema }).strict();
		objectType({
			identity: costAzureIdentityRefSchema,
			region: nonEmptyStringSchema.optional()
		}).strict();
		AZURE_NEW_EXPORT = "azure-new-export";
		objectType({
			identity: costAzureIdentityRefSchema,
			sourceId: stringType().uuid().optional(),
			createExport: booleanType(),
			exportName: nonEmptyStringSchema.optional(),
			storageAccount: nonEmptyStringSchema.optional(),
			storageAccountId: nonEmptyStringSchema.optional(),
			container: nonEmptyStringSchema.optional(),
			directory: stringType().nullable().optional(),
			datasetVersion: stringType().nullable().optional(),
			region: nonEmptyStringSchema.optional(),
			dailyTime: costDailyTimeSchema
		}).strict().superRefine((value, context) => {
			if (value.createExport) return;
			for (const key of [
				"exportName",
				"storageAccount",
				"storageAccountId",
				"container"
			]) if (value[key] === void 0) context.addIssue({
				code: ZodIssueCode.custom,
				path: [key],
				message: "an existing Azure export must name its storage"
			});
		});
		costAzureDiscoveredExportSchema = objectType({
			name: nonEmptyStringSchema,
			storageAccount: nonEmptyStringSchema,
			storageAccountId: nonEmptyStringSchema,
			container: nonEmptyStringSchema,
			directory: stringType().nullable(),
			format: nonEmptyStringSchema,
			datasetVersion: stringType().nullable()
		});
		costAzureUnsupportedExportSchema = objectType({
			name: nonEmptyStringSchema,
			reason: nonEmptyStringSchema
		});
		azureSetupActionSchema = enumType([
			"Microsoft.Authorization/roleAssignments/write",
			"Microsoft.Resources/deploymentStacks/write",
			"Microsoft.Resources/subscriptions/resourceGroups/write",
			"Microsoft.Storage/storageAccounts/write",
			"Microsoft.CostManagement/exports/write"
		]);
		costAzureDiscoveryResultSchema = objectType({
			subscriptionId: nonEmptyStringSchema,
			exports: arrayType(costAzureDiscoveredExportSchema),
			unsupportedExports: arrayType(costAzureUnsupportedExportSchema),
			/** Actions from `azureSetupActions(true)` that this sign-in cannot perform. Empty when every new-export action is allowed. */
			missingActions: arrayType(azureSetupActionSchema)
		});
		costDiscoveredExportSchema = objectType({
			name: nonEmptyStringSchema,
			arn: nonEmptyStringSchema,
			focusVersion: costFocusVersionSchema,
			timeGranularity: costTimeGranularitySchema,
			format: enumType(["PARQUET", "TEXT_OR_CSV"]),
			bucket: nonEmptyStringSchema,
			prefix: nonEmptyStringSchema,
			region: nonEmptyStringSchema,
			destinationAccount: nonEmptyStringSchema.nullable(),
			kmsKeyArn: nonEmptyStringSchema.nullable(),
			deliveryHealth: enumType(["healthy", "unhealthy"]),
			deliveryMessage: nonEmptyStringSchema.nullable()
		}).superRefine((value, context) => {
			if (value.focusVersion === "1.0" && value.timeGranularity !== "HOURLY") context.addIssue({
				code: ZodIssueCode.custom,
				path: ["timeGranularity"],
				message: "FOCUS 1.0 exports are hourly-only"
			});
			if (value.deliveryHealth === "unhealthy" && value.deliveryMessage === null) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["deliveryMessage"],
				message: "an unhealthy delivery requires a diagnostic"
			});
		});
		costUnsupportedExportSchema = objectType({
			name: nonEmptyStringSchema,
			arn: nonEmptyStringSchema,
			schema: nonEmptyStringSchema,
			format: nonEmptyStringSchema.optional(),
			reason: nonEmptyStringSchema
		});
		costDiscoveryResultSchema = objectType({
			account: nonEmptyStringSchema,
			exports: arrayType(costDiscoveredExportSchema),
			unsupportedExports: arrayType(costUnsupportedExportSchema)
		});
		costReviewedExportSchema = objectType({
			kind: enumType(["existing", "new"]),
			name: nonEmptyStringSchema,
			arn: nonEmptyStringSchema.nullable(),
			focusVersion: costFocusVersionSchema,
			timeGranularity: costTimeGranularitySchema,
			bucket: nonEmptyStringSchema,
			prefix: nonEmptyStringSchema,
			region: nonEmptyStringSchema,
			destinationAccount: nonEmptyStringSchema,
			kmsKeyArn: nonEmptyStringSchema.nullable()
		});
		costSetupPreviewBaseSchema = objectType({
			sourceId: stringType().uuid(),
			account: nonEmptyStringSchema,
			export: costReviewedExportSchema,
			dailyTime: costDailyTimeSchema.strip(),
			permissions: arrayType(nonEmptyStringSchema),
			localSteps: arrayType(nonEmptyStringSchema),
			encryptionEvidence: objectType({
				basis: enumType(["detected", "declared"]),
				source: enumType(["object", "bucket-default"]).optional(),
				inspectionReason: enumType([
					"empty",
					"denied",
					"bounded"
				]).optional()
			}).optional(),
			replacesCredentials: booleanType(),
			replacementDowntime: nonEmptyStringSchema.nullable()
		});
		costSetupPreviewSchema = costSetupPreviewBaseSchema.extend({
			mode: enumType(["create-export", "reuse-export"]).optional(),
			stackName: nonEmptyStringSchema.nullable(),
			stackRegion: nonEmptyStringSchema.nullable().optional(),
			templateParameters: recordType(nonEmptyStringSchema)
		}).superRefine((value, context) => {
			if (value.stackName === null) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["stackName"],
				message: "every setup preview requires a CloudFormation stack"
			});
			if (value.replacesCredentials && value.replacementDowntime === null) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["replacementDowntime"],
				message: "credential replacement must preview its downtime"
			});
		});
		objectType({ identity: costAwsIdentityRefSchema }).strict();
		objectType({ preparationToken: nonEmptyStringSchema }).strict();
		objectType({}).strict();
		objectType({}).strict();
		objectType({ sourceId: stringType().uuid() }).strict();
		costScheduleEditRequestSchema = objectType({ dailyTime: costDailyTimeSchema }).strict();
		costScheduleEditResultSchema = objectType({
			sourceId: stringType().uuid(),
			schedule: objectType({
				identifier: nonEmptyStringSchema,
				dailyTime: costDailyTimeSchema.strip(),
				enabled: booleanType(),
				catchUp: enumType([
					"supported",
					"unsupported",
					"unknown"
				]),
				nextRunAt: stringType().datetime().nullable(),
				inspectedAt: stringType().datetime()
			}).strip()
		}).strip();
		costOperationAcceptedSchema = responseSchema(objectType({ operationId: stringType().uuid() })).extend({ source: literalType("daemon") });
		costSetupTemplateSchema = objectType({
			format: enumType(["yaml", "json"]),
			text: stringType()
		});
		costSetupTemplateResponseSchema = responseSchema(costSetupTemplateSchema);
	})))();
}
// ../contract/src/cost/source.ts
var costSourceStageSchema, costExportReferenceSchema, costCertificateAccessReferenceSchema, costExplicitAccessReferenceSchema, costAccessReferenceSchema, costStackReferenceSchema, costScheduleObservationSchema, costObjectLocatorSchema, costCheckSuccessSchema, costCheckOperationSuccessSchema, costScheduledCheckSuccessSchema, costCheckFailureRecordSchema, costCheckOutcomeSchema, costReadinessSchema, costSourceSchema, costSourcesResponseSchema;
function init_source() {
	return (init_source = __esmMin((() => {
		init_types(), init_ZodError();
		init_identity();
		init_response();
		init_nodes();
		init_setup();
		init_common();
		costSourceStageSchema = enumType([
			"configuring",
			"configured",
			"disabled"
		]);
		costExportReferenceSchema = objectType({
			name: nonEmptyStringSchema,
			arn: nonEmptyStringSchema.nullable(),
			focusVersion: costFocusVersionSchema.nullable(),
			timeGranularity: costTimeGranularitySchema.nullable(),
			bucket: nonEmptyStringSchema.nullable(),
			prefix: nonEmptyStringSchema.nullable(),
			region: nonEmptyStringSchema.nullable(),
			destinationAccount: nonEmptyStringSchema.nullable(),
			kmsKeyArn: nonEmptyStringSchema.nullable()
		});
		costCertificateAccessReferenceSchema = objectType({
			roleArn: nonEmptyStringSchema,
			profileArn: nonEmptyStringSchema,
			trustAnchorArn: nonEmptyStringSchema,
			clientCertificateExpiresAt: stringType().datetime()
		});
		costExplicitAccessReferenceSchema = objectType({
			kind: literalType("explicit-reader"),
			mode: enumType(["selected-identity", "read-role"]),
			roleArn: nonEmptyStringSchema.nullable(),
			credentialProvider: objectType({
				kind: literalType("aws-profile"),
				profile: nonEmptyStringSchema,
				mechanism: enumType([
					"static-keys",
					"credential-process",
					"assume-role"
				])
			})
		}).superRefine((value, context) => {
			if (value.mode === "selected-identity" !== (value.roleArn === null)) context.addIssue({
				code: ZodIssueCode.custom,
				path: ["roleArn"],
				message: "reader mode and role ARN disagree"
			});
		});
		costAccessReferenceSchema = unionType([costCertificateAccessReferenceSchema, costExplicitAccessReferenceSchema]);
		costStackReferenceSchema = objectType({
			name: nonEmptyStringSchema,
			id: nonEmptyStringSchema.nullable()
		});
		costScheduleObservationSchema = objectType({
			identifier: nonEmptyStringSchema,
			executable: nonEmptyStringSchema.optional(),
			dailyTime: costDailyTimeResponseSchema,
			enabled: booleanType(),
			catchUp: costCatchUpBehaviorSchema,
			nextRunAt: stringType().datetime().nullable(),
			inspectedAt: stringType().datetime()
		});
		costObjectLocatorSchema = objectType({
			bucket: nonEmptyStringSchema,
			key: nonEmptyStringSchema,
			versionId: nonEmptyStringSchema.nullable(),
			etag: nonEmptyStringSchema
		});
		costCheckSuccessSchema = objectType({
			checkedAt: stringType().datetime(),
			trigger: costCheckTriggerSchema,
			bindingFingerprint: costFingerprintSchema,
			locator: costObjectLocatorSchema,
			retainedPath: nonEmptyStringSchema.nullable(),
			byteCount: numberType().int().positive().safe()
		});
		costCheckOperationSuccessSchema = unionType([costCheckSuccessSchema, costGcpCheckSuccessSchema]);
		costScheduledCheckSuccessSchema = costCheckSuccessSchema.extend({ trigger: literalType("scheduled") });
		costCheckFailureRecordSchema = objectType({
			checkedAt: stringType().datetime(),
			trigger: costCheckTriggerSchema,
			bindingFingerprint: costFingerprintSchema.nullable(),
			failure: costFailureSchema
		});
		costCheckOutcomeSchema = discriminatedUnionType("outcome", [
			objectType({
				outcome: literalType("succeeded"),
				success: costCheckSuccessSchema
			}),
			objectType({
				outcome: literalType("waiting_for_delivery"),
				checkedAt: stringType().datetime(),
				trigger: costCheckTriggerSchema,
				bindingFingerprint: costFingerprintSchema.nullable(),
				message: stringType().min(1).max(2048)
			}),
			costCheckFailureRecordSchema.extend({ outcome: enumType([
				"action_required",
				"uncertain",
				"failed"
			]) })
		]);
		costReadinessSchema = objectType({
			state: enumType([
				"armed",
				"setup_required",
				"disabled"
			]),
			reasons: arrayType(nonEmptyStringSchema)
		});
		costSourceSchema = objectType({
			id: stringType().uuid(),
			provider: literalType("aws"),
			cloud: literalType("azure").optional(),
			stage: costSourceStageSchema,
			identity: identityRefSchema.strip(),
			setupAccount: nonEmptyStringSchema,
			consoleUrl: stringType().url().nullable().optional(),
			setupInputFingerprint: costFingerprintSchema,
			bindingFingerprint: costFingerprintSchema.nullable(),
			export: costExportReferenceSchema,
			stack: costStackReferenceSchema.nullable(),
			access: costAccessReferenceSchema.nullable(),
			dailyTime: costDailyTimeResponseSchema.optional(),
			schedule: costScheduleObservationSchema.nullable(),
			readiness: costReadinessSchema,
			latestOutcome: costCheckOutcomeSchema.nullable(),
			latestFailure: costCheckFailureRecordSchema.nullable().optional(),
			latestSuccess: costCheckSuccessSchema.nullable(),
			latestScheduledSuccess: costScheduledCheckSuccessSchema.nullable()
		});
		costSourcesResponseSchema = responseSchema(objectType({
			sources: arrayType(costSourceSchema),
			restartCommand: nonEmptyStringSchema.optional(),
			gcpSources: arrayType(costGcpSourceViewSchema).optional()
		})).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/cost/operation.ts
function terminalFailure(kind, state) {
	return objectType({
		...base,
		kind: literalType(kind),
		state: literalType(state),
		failure: costFailureSchema
	});
}
function checkTerminalFailure(state) {
	return objectType({
		...base,
		kind: literalType("check"),
		state: literalType(state),
		result: objectType({
			checkedAt: stringType().datetime(),
			trigger: enumType(["manual", "scheduled"]),
			bindingFingerprint: nonEmptyStringSchema.nullable(),
			failure: costFailureSchema
		})
	});
}
var base, running, costPrepareOperationSchema, costAzureDiscoverOperationSchema, costDiscoverOperationSchema, costLoginOperationSchema, costConfirmOperationSchema, costDisableOperationSchema, costScheduleOperationSchema, costCheckOperationSchema, costOperationSchema, costOperationResponseSchema;
function init_operation() {
	return (init_operation = __esmMin((() => {
		init_types();
		init_response();
		init_nodes();
		init_common();
		init_source();
		init_setup();
		enumType([
			"discover",
			"azure-discover",
			"prepare",
			"login",
			"confirm",
			"disable",
			"schedule",
			"check"
		]);
		enumType([
			"running",
			"succeeded",
			"waiting_for_delivery",
			"action_required",
			"uncertain",
			"failed",
			"canceled"
		]);
		base = {
			id: stringType().uuid(),
			startedAt: stringType().datetime(),
			updatedAt: stringType().datetime()
		};
		running = {
			...base,
			state: literalType("running"),
			deadlineAt: stringType().datetime().optional()
		};
		costPrepareOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("prepare"),
				phase: enumType([
					"identity",
					"discovery",
					"certificate"
				])
			}),
			objectType({
				...base,
				kind: literalType("prepare"),
				state: literalType("succeeded"),
				result: objectType({
					preparationToken: nonEmptyStringSchema,
					preview: costSetupPreviewSchema
				})
			}),
			terminalFailure("prepare", "action_required"),
			terminalFailure("prepare", "uncertain"),
			terminalFailure("prepare", "failed")
		]);
		costAzureDiscoverOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("azure-discover"),
				phase: enumType(["identity", "discovery"])
			}),
			objectType({
				...base,
				kind: literalType("azure-discover"),
				state: literalType("succeeded"),
				result: costAzureDiscoveryResultSchema
			}),
			terminalFailure("azure-discover", "action_required"),
			terminalFailure("azure-discover", "uncertain"),
			terminalFailure("azure-discover", "failed")
		]);
		costDiscoverOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("discover"),
				phase: enumType(["identity", "discovery"])
			}),
			objectType({
				...base,
				kind: literalType("discover"),
				state: literalType("succeeded"),
				result: costDiscoveryResultSchema
			}),
			terminalFailure("discover", "action_required"),
			terminalFailure("discover", "uncertain"),
			terminalFailure("discover", "failed")
		]);
		costLoginOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("login"),
				phase: enumType([
					"starting",
					"waiting_for_user",
					"verifying"
				]),
				verificationUri: stringType().url().optional(),
				userCode: nonEmptyStringSchema.optional()
			}),
			objectType({
				...base,
				kind: literalType("login"),
				state: literalType("succeeded"),
				result: objectType({ account: nonEmptyStringSchema })
			}),
			terminalFailure("login", "action_required"),
			terminalFailure("login", "uncertain"),
			terminalFailure("login", "failed"),
			terminalFailure("login", "canceled")
		]);
		costConfirmOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("confirm"),
				phase: enumType([
					"local_state",
					"cloudformation",
					"schedule"
				])
			}),
			objectType({
				...base,
				kind: literalType("confirm"),
				state: literalType("succeeded"),
				result: objectType({ sourceId: stringType().uuid() })
			}),
			terminalFailure("confirm", "action_required"),
			terminalFailure("confirm", "uncertain"),
			terminalFailure("confirm", "failed")
		]);
		costDisableOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("disable"),
				phase: enumType(["schedule", "record"])
			}),
			objectType({
				...base,
				kind: literalType("disable"),
				state: literalType("succeeded"),
				result: objectType({ sourceId: stringType().uuid() })
			}),
			terminalFailure("disable", "action_required"),
			terminalFailure("disable", "uncertain"),
			terminalFailure("disable", "failed")
		]);
		costScheduleOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("schedule"),
				phase: enumType(["schedule", "record"])
			}),
			objectType({
				...base,
				kind: literalType("schedule"),
				state: literalType("succeeded"),
				result: costScheduleEditResultSchema
			}),
			terminalFailure("schedule", "action_required"),
			terminalFailure("schedule", "uncertain"),
			terminalFailure("schedule", "failed")
		]);
		costCheckOperationSchema = discriminatedUnionType("state", [
			objectType({
				...running,
				kind: literalType("check"),
				phase: enumType([
					"credentials",
					"manifest",
					"body_read",
					"cleanup",
					"record"
				]),
				bytesRead: numberType().int().nonnegative()
			}),
			objectType({
				...base,
				kind: literalType("check"),
				state: literalType("succeeded"),
				result: costCheckOperationSuccessSchema
			}),
			objectType({
				...base,
				kind: literalType("check"),
				state: literalType("waiting_for_delivery"),
				result: objectType({
					checkedAt: stringType().datetime(),
					trigger: enumType(["manual", "scheduled"]),
					bindingFingerprint: nonEmptyStringSchema,
					message: costOutcomeMessageSchema
				})
			}),
			checkTerminalFailure("action_required"),
			checkTerminalFailure("uncertain"),
			checkTerminalFailure("failed")
		]);
		costOperationSchema = unionType([
			costDiscoverOperationSchema,
			costAzureDiscoverOperationSchema,
			costPrepareOperationSchema,
			costLoginOperationSchema,
			costConfirmOperationSchema,
			costDisableOperationSchema,
			costScheduleOperationSchema,
			costCheckOperationSchema
		]);
		costOperationResponseSchema = responseSchema(costOperationSchema).extend({ source: literalType("daemon") });
	})))();
}
// ../contract/src/contract-version.ts
var STATUS_PATH, IDENTITY_PATH, COST_COVERAGE_PATH, FEEDBACK_PATH, UPDATE_POLL_PATH, TOPOLOGY_PENDING_REVIEW_PATH, TOPOLOGY_HIERARCHY_REVIEW_PATH, TOPOLOGY_ENTRIES_COMMIT_PATH, TOPOLOGY_ENTRIES_COMMIT_PREVIEW_PATH, TOPOLOGY_ADD_PATH, TOPOLOGY_DELETE_PATH, TOPOLOGY_EDIT_PATH, TOPOLOGY_TAKEN_OUT_PATH, TOPOLOGY_UNDO_PATH, TOPOLOGY_PATH, IDENTITY_ENUMERATE_PATH, IDENTITY_APPROVE_PATH, IDENTITY_TRUST_PATH, IDENTITY_VERIFY_PATH, IDENTITY_REMOVE_PATH, AUTH_HEADER, BUILD_HEADER, TOKEN_META_NAME, BUILD_META_NAME;
function init_contract_version() {
	return (init_contract_version = __esmMin((() => {
		STATUS_PATH = "/api/status";
		IDENTITY_PATH = "/api/health";
		COST_COVERAGE_PATH = "/api/cost/coverage";
		FEEDBACK_PATH = "/api/feedback";
		UPDATE_POLL_PATH = "/api/update";
		TOPOLOGY_PENDING_REVIEW_PATH = "/api/topology/pending-review";
		TOPOLOGY_HIERARCHY_REVIEW_PATH = "/api/topology/review/hierarchy";
		TOPOLOGY_ENTRIES_COMMIT_PATH = "/api/topology/review/entries/commit";
		TOPOLOGY_ENTRIES_COMMIT_PREVIEW_PATH = "/api/topology/review/entries/commit/preview";
		TOPOLOGY_ADD_PATH = "/api/topology/add";
		TOPOLOGY_DELETE_PATH = "/api/topology/delete";
		TOPOLOGY_EDIT_PATH = "/api/topology/edit";
		TOPOLOGY_TAKEN_OUT_PATH = "/api/topology/taken-out";
		TOPOLOGY_UNDO_PATH = "/api/topology/undo";
		TOPOLOGY_PATH = "/api/topology";
		IDENTITY_ENUMERATE_PATH = "/api/identity/enumerate";
		IDENTITY_APPROVE_PATH = "/api/identity";
		IDENTITY_TRUST_PATH = "/api/identity/trust";
		IDENTITY_VERIFY_PATH = "/api/identity/verify";
		IDENTITY_REMOVE_PATH = "/api/identity";
		AUTH_HEADER = "x-operator-token";
		BUILD_HEADER = "x-opscanvas-build";
		TOKEN_META_NAME = "operator-token";
		BUILD_META_NAME = "opscanvas-build";
	})))();
}
// ../contract/src/candidate.ts
var knownRepositorySchema;
function init_candidate() {
	return (init_candidate = __esmMin((() => {
		init_types();
		init_nodes();
		init_response();
		objectType({ 
		/**
		* An absolute filesystem path, normalized by the daemon before it is
		* stored.
		*
		* Absoluteness is checked there too, not here: this package is
		* browser-safe and platform-agnostic by its own rule, and "is this
		* absolute" has no correct answer without knowing whether the path is
		* POSIX or Windows.
		*/
path: stringType().trim().min(1, "path is required") });
		knownRepositorySchema = objectType({
			repoKey: nonEmptyStringSchema,
			name: nonEmptyStringSchema,
			/** Git's own repository root, which may be an ancestor of the path sent. */
			rootPath: nonEmptyStringSchema
		}).strip();
		responseSchema(unionType([objectType({
			recorded: literalType(true),
			repository: knownRepositorySchema
		}).strip(), objectType({
			recorded: literalType(false),
			reason: literalType("not_repository")
		}).strip()]));
	})))();
}
// ../contract/src/cost-schedule.ts
function init_cost_schedule() {
	return (init_cost_schedule = __esmMin((() => {
		init_workspace();
	})))();
}
// ../contract/src/claude-plugin.ts
var PLUGIN_NAME;
function init_claude_plugin() {
	return (init_claude_plugin = __esmMin((() => {
		PLUGIN_NAME = "opscanvas";
	})))();
}
// ../contract/src/analyze-infra-skill.ts
var ANALYZE_INFRA_SKILL_NAME, PLUGIN_ANALYZE_INFRA_SKILL_NAME, PLUGIN_ANALYZE_INFRA_SKILL;
function init_analyze_infra_skill() {
	return (init_analyze_infra_skill = __esmMin((() => {
		init_claude_plugin();
		ANALYZE_INFRA_SKILL_NAME = "opscanvas-analyze-infra";
		PLUGIN_ANALYZE_INFRA_SKILL_NAME = "analyze-infra";
		PLUGIN_ANALYZE_INFRA_SKILL = `${PLUGIN_NAME}:${PLUGIN_ANALYZE_INFRA_SKILL_NAME}`;
		`${PLUGIN_ANALYZE_INFRA_SKILL}${ANALYZE_INFRA_SKILL_NAME}`;
	})))();
}
export { ANALYZE_MAX_FILE_BYTES as $, init_contract_version as A, topologyAnalyzeSubjectRevisionPath as At, azureCostResourceNames as B, accountStateSchema as Bt, TOPOLOGY_ENTRIES_COMMIT_PREVIEW_PATH as C, costSourceCheckPath as Ct, TOPOLOGY_TAKEN_OUT_PATH as D, topologyAnalyzeOperationPath as Dt, TOPOLOGY_PENDING_REVIEW_PATH as E, init_paths as Et, AZURE_NEW_EXPORT as F, init_query as Ft, costOperationAcceptedSchema as G, failure as Gt, azureSetupActions as H, init_account as Ht, GCP_DATASET_GRANT as I, ACCOUNT_PATH as It, costSetupTemplateResponseSchema as J, operatorErrorSchema as Jt, costScheduleEditRequestSchema as K, init_errors as Kt, GCP_EMPTY_READ_BYTE_CAP as L, ACCOUNT_SIGN_IN_PATH as Lt, init_operation as M, COST_QUERY_ENCODED_BUDGET_MESSAGE as Mt, costSourcesResponseSchema as N, COST_QUERY_PATH as Nt, TOPOLOGY_UNDO_PATH as O, topologyAnalyzeResourcePath as Ot, init_source as P, costQueryFailureSchema as Pt, ANALYZE_MAX_ENCODED_BYTES as Q, GCP_KEY_POLICY_MESSAGE as R, ACCOUNT_SIGN_OUT_PATH as Rt, TOPOLOGY_ENTRIES_COMMIT_PATH as S, costPreparationTemplatePath as St, TOPOLOGY_PATH as T, costSourceSchedulePath as Tt, costGcpAccessResponseSchema as U, teamCopyListSchema as Ut, azureCostStackName as V, connectedTeamSchema as Vt, costGcpDiscoveryResponseSchema as W, teamLeaveOutcomeSchema as Wt, init_setup as X, gcpServiceAccountId as Y, unknownMutationOutcome as Yt, isCostKmsKeyArn as Z, STATUS_PATH as _, COST_SOURCES_PATH as _t, init_candidate as a, analyzeSubjectSummaryResponseSchema as at, TOPOLOGY_DELETE_PATH as b, costOperationCancelPath as bt, BUILD_META_NAME as c, COST_SETUP_AZURE_DISCOVER_PATH as ct, IDENTITY_APPROVE_PATH as d, COST_SETUP_DISCOVER_PATH as dt, ANALYZE_MAX_STATE_BYTES as et, IDENTITY_ENUMERATE_PATH as f, COST_SETUP_GCP_ACCESS_PATH as ft, IDENTITY_VERIFY_PATH as g, COST_SETUP_PREPARE_PATH as gt, IDENTITY_TRUST_PATH as h, COST_SETUP_LOGIN_PATH as ht, init_cost_schedule as i, analyzeSubjectRevisionResponseSchema as it, costOperationResponseSchema as j, init_common as jt, UPDATE_POLL_PATH as k, topologyAnalyzeSubjectPath as kt, COST_COVERAGE_PATH as l, COST_SETUP_AZURE_TEMPLATE_PATH as lt, IDENTITY_REMOVE_PATH as m, COST_SETUP_GCP_DISCOVER_PATH as mt, PLUGIN_NAME as n, analyzeOperationResponseSchema as nt, AUTH_HEADER as o, init_analyze as ot, IDENTITY_PATH as p, COST_SETUP_GCP_CONFIRM_PATH as pt, costSetupSelectionSchema as q, operatorError as qt, init_claude_plugin as r, analyzeResourceSummaryResponseSchema as rt, BUILD_HEADER as s, COST_SETUP_AZURE_CONFIRM_PATH as st, init_analyze_infra_skill as t, analyzeOperationAcceptedSchema as tt, FEEDBACK_PATH as u, COST_SETUP_CONFIRM_PATH as ut, TOKEN_META_NAME as v, COST_SOURCES_REQUEST_TIMEOUT_MS as vt, TOPOLOGY_HIERARCHY_REVIEW_PATH as w, costSourceDisablePath as wt, TOPOLOGY_EDIT_PATH as x, costOperationPath as xt, TOPOLOGY_ADD_PATH as y, TOPOLOGY_ANALYZE_PATH as yt, GCP_PROJECT_GRANT as z, ACCOUNT_TEAM_COPIES_PATH as zt };
