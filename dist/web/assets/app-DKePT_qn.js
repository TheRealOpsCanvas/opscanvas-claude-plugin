import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { a as init_types, c as numberType, f as stringType, i as enumType, l as objectType, n as booleanType, o as literalType, r as discriminatedUnionType } from "./vendor-CEhkXK6P.js";
import { U as init_response, W as responseSchema, ct as ok } from "./app-C6y1M7Wy.js";
import { Ft as failure, It as init_errors } from "./app-NWKEtUjW.js";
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
export { workspaceKey as _, workspaceReceiptResponseSchema as a, workspaceSchema as b, init_usage_telemetry as c, WORKSPACE_RESPONSE_HEADER as d, init_workspace as f, teamIdSchema as g, parseWorkspaceQuery as h, workspaceReceiptAcceptedSchema as i, WORKSPACE_CONTRACT_HEADER as l, parseWorkspace as m, WORKSPACE_RECEIPT_PATH as n, init_update_poll as o, isWorkspacePath as p, init_workspace_receipt as r, updatePollSchema as s, WORKSPACE_RECEIPT_HEADER as t, WORKSPACE_REQUEST_HEADER as u, workspaceQuery as v, workspaceResponseSchema as y };
