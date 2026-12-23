import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { c as booleanType, d as init_types, f as literalType, h as objectType, l as discriminatedUnionType, m as numberType, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { B as init_identity, U as init_response, W as responseSchema, ct as ok } from "./app-D7jE5tcr.js";
import { Gt as failure, Kt as init_errors } from "./app-DRtD4REF.js";
// ../contract/src/workspace.ts
function parseWorkspace(value) {
	const parsed = workspaceSchema.safeParse(value);
	return parsed.success ? ok(parsed.data) : failure("invalid_shape", "select a workspace", "Explicit local scope or a Team with a canonical positive decimal serial-integer ID is required.");
}
function workspaceKey(workspace) {
	return workspace.kind === "local" ? "local" : `team:${workspace.teamId}`;
}
/** Installation APIs have one authority regardless of selected data workspace. */
function isWorkspacePath(path) {
	const pathname = path.split("?")[0] ?? path;
	if (!pathname.startsWith("/api/")) return false;
	return ![
		"/api/status",
		"/api/health",
		"/api/registration",
		"/api/feedback",
		"/api/update",
		"/api/usage-telemetry",
		"/api/telemetry/tool-call",
		"/api/telemetry/setup-run",
		"/api/telemetry/native-session"
	].includes(pathname) && !pathname.startsWith("/api/harness/") && pathname !== "/api/account" && !pathname.startsWith("/api/account/");
}
function workspaceQuery(workspace) {
	return new URLSearchParams(workspace.kind === "local" ? { workspace: "local" } : {
		workspace: "team",
		teamId: workspace.teamId
	});
}
function parseWorkspaceQuery(query) {
	if (query.has("team") || query.getAll("workspace").length !== 1 || query.getAll("teamId").length > 1) return failure("invalid_shape", "select a request workspace", "One explicit workspace selector is required.");
	const kind = query.get("workspace");
	const teamId = query.get("teamId");
	return parseWorkspace(kind === "local" && teamId === null ? { kind } : kind === "team" ? {
		kind,
		teamId
	} : null);
}
var teamIdSchema, workspaceSchema, workspaceResponseSchema, WORKSPACE_RESPONSE_HEADER, WORKSPACE_CONTRACT_HEADER, WORKSPACE_REQUEST_HEADER;
function init_workspace() {
	return (init_workspace = __esmMin((() => {
		init_types();
		init_errors();
		teamIdSchema = stringType().regex(/^[1-9][0-9]*$/).refine((value) => value.length <= 10 && Number(value) <= 2147483647, "Team ID must be within the server serial-integer range");
		workspaceSchema = discriminatedUnionType("kind", [objectType({ kind: literalType("local") }).strict(), objectType({
			kind: literalType("team"),
			teamId: teamIdSchema
		}).strict()]);
		workspaceResponseSchema = discriminatedUnionType("kind", [workspaceSchema.options[0].strip(), workspaceSchema.options[1].strip()]);
		WORKSPACE_RESPONSE_HEADER = "x-opscanvas-workspace";
		WORKSPACE_CONTRACT_HEADER = "x-opscanvas-contract";
		WORKSPACE_REQUEST_HEADER = "x-opscanvas-workspace";
	})))();
}
// ../contract/src/usage-telemetry.ts
var shortIdentifierSchema;
function init_usage_telemetry() {
	return (init_usage_telemetry = __esmMin((() => {
		init_types();
		init_response();
		responseSchema(objectType({ enabled: booleanType() }));
		objectType({ enabled: booleanType() }).strict();
		shortIdentifierSchema = stringType().trim().min(1).max(64);
		objectType({
			tool: shortIdentifierSchema,
			provider: shortIdentifierSchema.nullish()
		}).strict();
		responseSchema(objectType({ recorded: booleanType() }));
	})))();
}
// ../contract/src/update-poll.ts
var updatePollStatusSchema, updatePollSchema;
function init_update_poll() {
	return (init_update_poll = __esmMin((() => {
		init_types();
		init_response();
		updatePollStatusSchema = enumType([
			"ineligible",
			"disabled",
			"checking"
		]);
		updatePollSchema = responseSchema(objectType({
			status: updatePollStatusSchema,
			/** Set only when `status` is `"checking"` and a newer version is known. */
			newerVersion: stringType().nullable()
		}));
	})))();
}
// ../contract/src/workspace-receipt.ts
var WORKSPACE_RECEIPT_PATH, WORKSPACE_RECEIPT_HEADER, workspaceReceiptSchema, workspaceReceiptResponseSchema, workspaceReceiptAcceptedSchema;
function init_workspace_receipt() {
	return (init_workspace_receipt = __esmMin((() => {
		init_types();
		init_workspace();
		WORKSPACE_RECEIPT_PATH = "/api/workspace/response-receipt";
		WORKSPACE_RECEIPT_HEADER = "x-opscanvas-workspace-receipt";
		workspaceReceiptSchema = objectType({
			teamId: teamIdSchema,
			storeGeneration: numberType().int().positive(),
			operationId: stringType().uuid(),
			account: objectType({
				userId: stringType().min(1),
				generation: numberType().int().nonnegative()
			}).strict()
		}).strict();
		workspaceReceiptResponseSchema = workspaceReceiptSchema.extend({ account: workspaceReceiptSchema.shape.account.strip() }).strip();
		workspaceReceiptAcceptedSchema = objectType({ valid: literalType(true) }).strip();
	})))();
}
// ../contract/src/vcs-credential.ts
function init_vcs_credential() {
	return (init_vcs_credential = __esmMin((() => {
		init_identity();
	})))();
}
export { teamIdSchema as _, workspaceReceiptAcceptedSchema as a, workspaceResponseSchema as b, updatePollSchema as c, WORKSPACE_REQUEST_HEADER as d, WORKSPACE_RESPONSE_HEADER as f, parseWorkspaceQuery as g, parseWorkspace as h, init_workspace_receipt as i, init_usage_telemetry as l, isWorkspacePath as m, WORKSPACE_RECEIPT_HEADER as n, workspaceReceiptResponseSchema as o, init_workspace as p, WORKSPACE_RECEIPT_PATH as r, init_update_poll as s, init_vcs_credential as t, WORKSPACE_CONTRACT_HEADER as u, workspaceKey as v, workspaceSchema as x, workspaceQuery as y };
