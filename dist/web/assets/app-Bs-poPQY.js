import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, B as untrack, C as createEffect, D as createSignal, M as on, N as onCleanup, P as onMount, S as createContext, T as createRenderEffect, V as useContext, _ as Show, a as init_web, d as template, f as use, i as delegateEvents, l as setAttribute, m as For, o as insert, s as memo, t as Dynamic, w as createMemo, x as createComponent } from "./vendor-D7lNP0Wm.js";
import { A as init_routing, M as useNavigate, j as useLocation } from "./vendor-CalXHP5j.js";
import { a as init_types, f as stringType, l as objectType } from "./vendor-CEhkXK6P.js";
import { J as ACCOUNT_TEAM_OBSERVATIONS_PATH, Q as mergeTeamKnowledge, S as SESSION_WORKSPACE_LATEST_ACTIVE_PATH, X as browserTeamContextSchema, Y as accountContextSchema, at as teamResolutionSchema, ct as ok, et as teamInventorySchema, it as teamObservationsSchema, nt as teamKnowledge, ot as err, q as ACCOUNT_TEAMS_PATH, rt as teamKnowledgeView, t as init_src, w as sessionWorkspaceLatestActiveResponseSchema } from "./app-C6y1M7Wy.js";
import { Ft as failure, Lt as operatorError, zt as unknownMutationOutcome } from "./app-NWKEtUjW.js";
import { _ as workspaceKey, g as teamIdSchema, h as parseWorkspaceQuery, m as parseWorkspace, p as isWorkspacePath, v as workspaceQuery } from "./app-DKePT_qn.js";
import { Bt as verifyBrowserTeamCapability, Dt as init_components, It as init_icons, Mt as ChevronDownIcon, Rt as init_daemon, Vt as workspaceRequests, jt as CheckIcon, yt as Button, zt as sendRequest } from "./app-B-t3wpHq.js";
import { C as createTeamNoticeStore, T as teamReason, a as createTeamReadModel, i as init_team_invitations, o as init_team_read_model, r as createTeamInvitationRead, v as init_navigation_destinations, w as init_team_notices } from "./app-3Im8EZtl.js";
import { d as useAccount, u as init_account_context } from "./app-Bmv4ZaZD.js";
// src/workspace-selection.ts
function readWorkspacePreference(storage) {
	try {
		const raw = storage().getItem(WORKSPACE_MEMORY_KEY);
		if (raw === null) return {
			workspace: null,
			problem: null
		};
		const parsed = parseWorkspace(JSON.parse(raw));
		return parsed.ok ? {
			workspace: parsed.value,
			problem: null
		} : {
			workspace: null,
			problem: "The saved Workspace is invalid. Choose a Workspace again."
		};
	} catch {
		return {
			workspace: null,
			problem: "Remembering your Workspace is unavailable in this browser."
		};
	}
}
function rememberWorkspace(storage, workspace) {
	try {
		storage().setItem(WORKSPACE_MEMORY_KEY, JSON.stringify(workspace));
		return null;
	} catch {
		return "Remembering your Workspace is unavailable in this browser.";
	}
}
/** An unscoped history entry belongs to this tab, not another tab's new preference. */
function resolveWorkspaceTarget(search, preference, tabWorkspace) {
	const query = new URLSearchParams(search);
	const explicit = [
		"workspace",
		"teamId",
		"team"
	].some((key) => query.has(key));
	if (explicit) {
		const parsed = parseWorkspaceQuery(query);
		return parsed.ok ? ok({
			workspace: parsed.value,
			explicit
		}) : parsed;
	}
	return ok({
		workspace: tabWorkspace ?? preference ?? { kind: "local" },
		explicit
	});
}
function workspaceHref(path, workspace) {
	if (!path.startsWith("/") || path.startsWith("//")) throw new TypeError("Workspace links require an internal path");
	const url = new URL(path, "http://workspace.invalid");
	for (const key of [
		"workspace",
		"teamId",
		"team"
	]) url.searchParams.delete(key);
	workspaceQuery(workspace).forEach((value, key) => {
		url.searchParams.set(key, value);
	});
	return `${url.pathname}?${url.searchParams.toString()}${url.hash}`;
}
function joinedTeamOptions(inventory) {
	if (inventory === void 0) return [];
	const labels = inventory.joinedTeams.map((team) => ({
		teamId: team.teamId,
		label: team.name
	}));
	return labels.map((team) => ({
		...team,
		label: labels.some((other) => other.teamId !== team.teamId && other.label === team.label) ? `${team.label} (${team.teamId})` : team.label
	}));
}
/** A different Workspace cannot inherit the old entity or confirmation. */
function neutralWorkspacePath(pathname) {
	return pathname.startsWith("/topology/") ? "/topology/view" : pathname;
}
/** The selection owner canonicalizes legacy Status entries before adding scope. */
function workspaceEntryPath(pathname) {
	return /^\/(?:register|account|health|status)\/?$/i.test(pathname) ? "/status" : pathname;
}
function acknowledgeChatWorkspace(read) {
	return read.workspace === null ? null : {
		workspaceKey: workspaceKey(read.workspace),
		asOf: read.asOf
	};
}
/**
* Whether a tab offers the chat's Workspace, and the acknowledgment that read
* leaves. `asOf` only orders reads, because tabs share the acknowledgment and
* a slow response in one must not undo what another just answered. The chat's
* own activity time is not compared: when the newest chat expires the answer
* moves to an older one, and that is a current read.
*/
function chatWorkspaceOffer(read, tab, acknowledged, inventory) {
	if (acknowledged !== null && Date.parse(read.asOf) < Date.parse(acknowledged.asOf)) return {
		acknowledgment: acknowledged,
		offer: null
	};
	const key = read.workspace === null ? null : workspaceKey(read.workspace);
	const acknowledgment = acknowledged !== null && acknowledged.workspaceKey === key ? {
		workspaceKey: key,
		asOf: read.asOf
	} : null;
	const chat = read.workspace;
	const joined = chat?.kind === "local" || chat?.kind === "team" && inventory?.joinedTeams.some((team) => team.teamId === chat.teamId) === true;
	return {
		acknowledgment,
		offer: read.workspace !== null && acknowledgment === null && joined && tab !== void 0 && workspaceKey(tab) !== key ? read.workspace : null
	};
}
function readChatAcknowledgment(storage) {
	try {
		const raw = storage().getItem(CHAT_ACKNOWLEDGMENT_KEY);
		if (raw === null) return {
			acknowledgment: null,
			problem: null
		};
		const parsed = chatAcknowledgmentSchema.safeParse(JSON.parse(raw));
		return {
			acknowledgment: parsed.success ? parsed.data : null,
			problem: null
		};
	} catch {
		return {
			acknowledgment: null,
			problem: STORAGE_UNAVAILABLE
		};
	}
}
function rememberChatAcknowledgment(storage, acknowledgment) {
	try {
		if (acknowledgment === null) storage().removeItem(CHAT_ACKNOWLEDGMENT_KEY);
		else storage().setItem(CHAT_ACKNOWLEDGMENT_KEY, JSON.stringify(acknowledgment));
		return null;
	} catch {
		return STORAGE_UNAVAILABLE;
	}
}
var WORKSPACE_MEMORY_KEY, CHAT_ACKNOWLEDGMENT_KEY, chatAcknowledgmentSchema, STORAGE_UNAVAILABLE;
function init_workspace_selection() {
	return (init_workspace_selection = __esmMin((() => {
		init_types();
		init_src();
		WORKSPACE_MEMORY_KEY = "opscanvas.workspace";
		CHAT_ACKNOWLEDGMENT_KEY = "opscanvas.chat-workspace-acknowledged";
		chatAcknowledgmentSchema = objectType({
			workspaceKey: stringType().min(1),
			asOf: stringType().datetime()
		});
		STORAGE_UNAVAILABLE = "Remembering your Workspace is unavailable in this browser.";
	})))();
}
// src/workspace-state.ts
/** Selection intent, data capture and historical evidence have distinct lifetimes. */
function transitionWorkspace(state, event) {
	const next = {
		...state,
		ownership: { ...state.ownership }
	};
	const retireSelection = () => {
		next.ownership.scope += 1;
		next.ownership.selection += 1;
		next.ownership.resolution += 1;
	};
	const effects = [];
	switch (event.kind) {
		case "selection_requested":
			if (state.validTarget && workspaceKey(state.target) === workspaceKey(event.workspace)) {
				effects.push({
					kind: "recheck",
					workspace: event.workspace
				});
				break;
			}
			return transitionWorkspace(state, {
				kind: "navigation_requested",
				workspace: event.workspace
			});
		case "navigation_started":
			next.target = event.workspace;
			retireSelection();
			next.scope = void 0;
			next.resolution = void 0;
			next.problem = void 0;
			break;
		case "navigation_requested":
			retireSelection();
			next.scope = void 0;
			effects.push({
				kind: "remember",
				workspace: event.workspace
			}, {
				kind: "navigate",
				workspace: event.workspace,
				replace: false
			});
			break;
		case "fallback": {
			const workspace = { kind: "local" };
			next.target = workspace;
			retireSelection();
			next.scope = void 0;
			effects.push({
				kind: "remember",
				workspace
			}, {
				kind: "navigate",
				workspace,
				replace: true
			});
			break;
		}
		case "scope_retired":
			next.ownership.scope += 1;
			next.scope = void 0;
			next.problem = event.message;
			break;
		case "invalid_selection":
			next.validTarget = false;
			retireSelection();
			next.scope = void 0;
			next.problem = event.message;
			break;
		case "valid_selection":
			next.validTarget = true;
			break;
		case "recheck_started":
			next.ownership.resolution += 1;
			next.problem = void 0;
			break;
		case "scope_installed":
			next.scope = event.scope;
			next.ownership.scope = event.scope.epoch;
			next.problem = void 0;
			break;
		case "check_completed": {
			if (event.freshAccess || event.freshData) next.resolution = event.value;
			if (event.freshAccess && (event.value.access.status === "not_member" || event.value.access.status === "pro_expired")) return transitionWorkspace(next, { kind: "fallback" });
			const captured = state.scope;
			if (captured?.workspace.kind === "team" && captured.workspace.teamId === event.value.teamId && (event.reconciledCopy?.state !== "ready" || event.reconciledCopy.storeGeneration !== captured.storeGeneration) || event.freshAccess && event.value.access.status !== "allowed" || event.freshData && event.value.data !== "usable") {
				next.ownership.scope += 1;
				next.scope = void 0;
				next.problem = event.message;
			}
			break;
		}
		case "leave_confirmed":
			if (event.selectionEpoch === state.ownership.selection && state.target.kind === "team" && state.target.teamId === event.teamId) return transitionWorkspace(state, { kind: "fallback" });
			break;
		case "check_failed":
			next.problem = event.message;
			break;
		case "disposed": retireSelection();
	}
	return {
		state: next,
		effects
	};
}
var initialWorkspaceSelection;
function init_workspace_state() {
	return (init_workspace_state = __esmMin((() => {
		init_src();
		initialWorkspaceSelection = () => ({
			target: { kind: "local" },
			validTarget: true,
			scope: void 0,
			resolution: void 0,
			problem: void 0,
			ownership: {
				scope: 0,
				selection: 0,
				resolution: 0
			}
		});
	})))();
}
// src/workspace-context.tsx
function useWorkspace() {
	const scope = useContext(RequestContext);
	if (scope === void 0) throw new TypeError("A captured Workspace is required for this page");
	return scope;
}
function createSelection() {
	const account = useAccount();
	const location = useLocation();
	const navigate = useNavigate();
	const accountLoaded = createMemo(() => account.state() !== void 0);
	const boundContext = createMemo(() => account.state()?.accountContext ?? null);
	const connected = createMemo(() => account.state()?.status === "signed_in");
	const [selection, setSelection] = createSignal(initialWorkspaceSelection());
	const target = createMemo(() => selection().target);
	const validTarget = createMemo(() => selection().validTarget);
	const scope = createMemo(() => selection().scope);
	const problem = createMemo(() => selection().problem);
	const resolution = createMemo(() => selection().resolution);
	const epoch = () => untrack(selection).ownership.scope;
	const selectionEpoch = () => untrack(selection).ownership.selection;
	let automaticWorkspaceKey;
	function dispatch(event) {
		const transition = transitionWorkspace(untrack(selection), event);
		setSelection(transition.state);
		let checking;
		for (const effect of transition.effects) if (effect.kind === "recheck") checking = resolve(effect.workspace, "recheck");
		else if (effect.kind === "remember") {
			const issue = rememberWorkspace(() => window.localStorage, effect.workspace);
			setMemoryProblem(issue ?? void 0);
		} else {
			if (effect.replace) automaticWorkspaceKey = workspaceKey(effect.workspace);
			navigate(workspaceHref(neutralWorkspacePath(location.pathname), effect.workspace), { replace: effect.replace });
		}
		return checking;
	}
	const setProblem = (message) => {
		dispatch({
			kind: "check_failed",
			message
		});
	};
	const [memoryProblem, setMemoryProblem] = createSignal();
	const [inventory, setInventory] = createSignal();
	const [inventoryProblem, setInventoryProblem] = createSignal();
	const [refreshing, setRefreshing] = createSignal(false);
	const [teamSync, setTeamSync] = createSignal({ context: null });
	const [noticeVersion, setNoticeVersion] = createSignal(0);
	const notices = createTeamNoticeStore(() => window.sessionStorage, () => setNoticeVersion((value) => value + 1));
	const [knowledge, setKnowledge] = createSignal([]);
	const observations = createMemo(() => knowledge().map(teamKnowledgeView));
	const [observationProblem, setObservationProblem] = createSignal();
	const retainedNotices = () => {
		noticeVersion();
		return notices.notices();
	};
	const hiddenTeam = (teamId) => {
		noticeVersion();
		return notices.hidden(teamId);
	};
	const readModel = createTeamReadModel({
		send: sendRequest,
		context: boundContext,
		connected,
		inventory,
		notices: retainedNotices,
		hidden: hiddenTeam
	});
	const invitationRead = createTeamInvitationRead({
		send: sendRequest,
		context: boundContext,
		connected
	});
	const teamName = (teamId) => inventory()?.joinedTeams.find((team) => team.teamId === teamId)?.name ?? notices.notices().find((notice) => notice.teamId === teamId)?.name ?? teamId;
	const copyReplaced = (teamId, generation) => {
		const inventoryCopy = inventory()?.joinedTeams.find((team) => team.teamId === teamId)?.copy;
		const observedCopy = observations().find((item) => item.teamId === teamId)?.copy;
		return [
			inventoryCopy?.storeGeneration,
			observedCopy?.storeGeneration,
			readModel.copy(teamId)?.storeGeneration
		].some((known) => known !== void 0 && (generation === null || known > generation));
	};
	const replacedCopy = (value) => value.copy !== null && copyReplaced(value.teamId, value.copy.storeGeneration);
	const record = (value, ticket) => {
		if (replacedCopy(value) || !notices.current(value.teamId, ticket, value.evidence.access)) return;
		const previous = knowledge();
		const merged = mergeTeamKnowledge(previous.find((item) => item.teamId === value.teamId), teamKnowledge(value));
		setKnowledge([...previous.filter((item) => item.teamId !== value.teamId), merged]);
		notices.observe(teamKnowledgeView(merged), teamName(value.teamId), ticket, merged);
		return merged;
	};
	const ownResponse = (teamId, ticket, value) => {
		const producer = value?.evidence.access ?? knowledge().find((item) => item.teamId === teamId)?.access;
		return { current: () => {
			const latest = knowledge().find((item) => item.teamId === teamId)?.access;
			return (producer === void 0 ? latest === void 0 : latest !== void 0 && producer.revision >= latest.revision) && notices.current(teamId, ticket, producer) && (value === void 0 || !replacedCopy(value));
		} };
	};
	let alive = true;
	let initialized = false;
	let resolvedKey;
	let urlWorkspaceKey;
	let inventoryRevision = 0;
	let observationRevision = 0;
	let inventoryRequest;
	const invalidateInventoryRead = () => {
		inventoryRevision += 1;
		inventoryRequest = void 0;
		setRefreshing(false);
	};
	onCleanup(() => {
		alive = false;
		dispatch({ kind: "disposed" });
	});
	const current = (mine, context, workspace) => alive && epoch() === mine && (workspace.kind === "local" || boundContext() === context && connected());
	const currentResolution = (mine, context, workspace) => {
		const state = untrack(selection);
		return alive && state.ownership.resolution === mine && state.validTarget && workspaceKey(state.target) === workspaceKey(workspace) && (workspace.kind === "local" || boundContext() === context && connected());
	};
	const refresh = () => {
		const context = boundContext();
		if (context === null || !connected()) return Promise.resolve();
		if (inventoryRequest?.context === context && inventoryRequest.revision === inventoryRevision) return inventoryRequest.request;
		const revision = inventoryRevision;
		setRefreshing(true);
		setInventoryProblem(void 0);
		const request = (async () => {
			const result = await sendRequest({
				method: "GET",
				path: `${ACCOUNT_TEAMS_PATH}?accountContext=${context}`,
				schema: teamInventorySchema,
				attempted: "refresh joined Teams"
			});
			if (!alive || boundContext() !== context || !connected() || revision !== inventoryRevision) return;
			if (result.ok && result.value.accountContext === context) setInventory(result.value);
			else setInventoryProblem(result.ok ? "The account changed while Teams were loading." : result.error.message);
		})().finally(() => {
			if (inventoryRequest?.request === request) {
				inventoryRequest = void 0;
				setRefreshing(false);
			}
		});
		inventoryRequest = {
			context,
			revision,
			request
		};
		return request;
	};
	const applySelectedObservation = (value, ticket) => {
		if (!notices.current(value.teamId, ticket, value.evidence.access) || replacedCopy(value)) return {
			freshness: {
				access: false,
				data: false
			},
			responseOwner: { current: () => false },
			usableCopy: null
		};
		const known = knowledge().find((item) => item.teamId === value.teamId);
		const freshAccess = value.source !== "retained" && value.evidence.access.revision >= (known?.access.revision ?? 0);
		const freshData = value.data !== "not_checked" && (value.evidence.data?.revision ?? 0) >= (known?.data?.revision ?? 0);
		const reconciled = record(value, ticket);
		const responseOwner = ownResponse(value.teamId, ticket, value);
		dispatch({
			kind: "check_completed",
			value,
			freshAccess,
			freshData,
			reconciledCopy: reconciled?.copy ?? null,
			message: teamReason(reconciled === void 0 ? value : teamKnowledgeView(reconciled), teamName(value.teamId))
		});
		const usableCopy = freshAccess && freshData && reconciled?.copy?.state === "ready" && reconciled.access.outcome.status === "allowed" && reconciled.data?.outcome === "usable" ? reconciled.copy : null;
		return {
			freshness: {
				access: freshAccess,
				data: freshData
			},
			responseOwner,
			usableCopy
		};
	};
	const readObservations = async () => {
		const context = boundContext();
		if (context === null) return;
		const revision = observationRevision;
		const before = knowledge();
		const result = await sendRequest({
			method: "GET",
			path: `${ACCOUNT_TEAM_OBSERVATIONS_PATH}?accountContext=${context}`,
			schema: teamObservationsSchema,
			attempted: "read last Team checks"
		});
		if (!alive || context !== boundContext() || revision !== observationRevision) return;
		if (result.ok && result.value.accountContext === context) {
			setObservationProblem(void 0);
			const fresh = knowledge().filter((value) => !before.includes(value));
			const merged = new Map(result.value.observations.map((value) => [value.teamId, value]));
			for (const value of fresh) merged.set(value.teamId, mergeTeamKnowledge(merged.get(value.teamId), value));
			setKnowledge([...merged.values()]);
			for (const value of result.value.departures) notices.departure(value);
			for (const value of merged.values()) notices.observeKnowledge(value, teamName(value.teamId));
		} else setObservationProblem("Last Team checks could not be read.");
	};
	const synchronizeTeams = () => {
		const context = boundContext();
		if (context === null || !connected()) return Promise.resolve();
		const previous = untrack(teamSync);
		if (previous.context === context && previous.request !== void 0) return previous.request;
		const ownsSynchronization = () => alive && connected() && boundContext() === context && untrack(teamSync).request === request;
		const request = sendRequest({
			method: "POST",
			path: `${ACCOUNT_TEAMS_PATH}/reconcile`,
			body: { accountContext: context },
			schema: objectType({}).strip(),
			attempted: "reconcile Team access",
			timeoutMs: 3e4
		}).then(async (result) => {
			if (!ownsSynchronization()) return;
			setTeamSync({
				context,
				request,
				reconciliation: result.ok ? ok(void 0) : result
			});
			await Promise.all([
				refresh(),
				readObservations(),
				invitationRead.read()
			]);
			if (ownsSynchronization()) await readModel.readCopies();
		}).finally(() => {
			const latest = untrack(teamSync);
			if (alive && latest.request === request) setTeamSync({
				context,
				...latest.reconciliation === void 0 ? {} : { reconciliation: latest.reconciliation }
			});
		});
		setTeamSync({
			context,
			request
		});
		return request;
	};
	const leaveCompleted = (teamId, name, outcome, ticket, barrier) => {
		if (ticket.context !== boundContext() || copyReplaced(teamId, ticket.storeGeneration)) return;
		notices.leave(teamId, name, outcome, ticket, barrier);
		observationRevision += 1;
		if (outcome === "left") {
			invalidateInventoryRead();
			setInventory((previous) => previous?.accountContext === ticket.context ? {
				...previous,
				joinedTeams: previous.joinedTeams.filter((team) => team.teamId !== teamId)
			} : previous);
			setKnowledge((previous) => previous.filter((item) => item.teamId !== teamId));
			dispatch({
				kind: "leave_confirmed",
				teamId,
				selectionEpoch: ticket.selectionEpoch
			});
		}
	};
	const retireScope = (message) => {
		dispatch({
			kind: "scope_retired",
			message
		});
	};
	const installScope = (workspace, context, mine, generation) => {
		const retained = scope();
		if (retained?.epoch === mine && retained.accountContext === context && retained.storeGeneration === generation && workspaceKey(retained.workspace) === workspaceKey(workspace) && retained.current()) return;
		const capturedEpoch = retained === void 0 ? mine : epoch() + 1;
		const sender = workspaceRequests(workspace);
		const browserContext = workspace.kind === "team" ? browserTeamContextSchema.parse({
			accountContext: context,
			expectedStoreGeneration: generation
		}) : void 0;
		dispatch({
			kind: "scope_installed",
			scope: {
				workspace,
				accountContext: context,
				storeGeneration: generation,
				epoch: capturedEpoch,
				current: () => current(capturedEpoch, context, workspace),
				href: (path) => workspaceHref(path, workspace),
				send: (spec) => untrack(async () => {
					if (!current(capturedEpoch, context, workspace)) return failure("workspace_unavailable", spec.attempted, "This Workspace request belongs to an earlier selection.");
					const ticket = notices.begin();
					let responseOwner = workspace.kind === "team" ? ownResponse(workspace.teamId, ticket) : { current: () => true };
					const result = await sender({
						...spec,
						...workspace.kind === "team" && isWorkspacePath(spec.path) ? {
							...browserContext === void 0 ? {} : { browserTeamContext: browserContext },
							onTeamObservation: (observation, status) => {
								if (!current(capturedEpoch, context, workspace)) return failure("workspace_unavailable", spec.attempted, "This Team response belongs to an earlier selection.");
								if (observation === null) return status >= 200 && status < 300 ? failure("workspace_unavailable", spec.attempted, "This daemon cannot verify the Team response for this browser. Upgrade the daemon and retry.") : ok(void 0);
								if (observation.accountContext !== context || observation.teamId !== workspace.teamId || (observation.copy?.storeGeneration ?? null) !== generation) return failure("workspace_unavailable", spec.attempted, "This Team response belongs to a replaced account or copy.");
								responseOwner = applySelectedObservation(observation, ticket).responseOwner;
								return ok(void 0);
							}
						} : {}
					});
					if (responseOwner.current() && current(capturedEpoch, context, workspace) && !result.ok && result.error.code === "workspace_unavailable") retireScope(result.error.message);
					if (current(capturedEpoch, context, workspace)) return result;
					const stale = operatorError("workspace_unavailable", spec.attempted, "This Workspace result belongs to an earlier selection.", result.ok ? void 0 : result.error);
					return err(workspace.kind === "team" && spec.method !== "GET" && (result.ok || result.error.requestOutcome === "unknown") ? unknownMutationOutcome(stale) : stale);
				})
			}
		});
	};
	const resolve = async (workspace, intent = "navigation") => {
		dispatch(intent === "navigation" ? {
			kind: "navigation_started",
			workspace
		} : { kind: "recheck_started" });
		const mine = untrack(selection).ownership.resolution;
		const ticket = notices.begin();
		const context = workspace.kind === "team" ? boundContext() : null;
		if (workspace.kind === "local") {
			installScope(workspace, null, epoch(), null);
			return;
		}
		if (!accountContextSchema.safeParse(context).success || !connected()) {
			const status = account.state()?.status;
			const localFault = status === "storage_unavailable" || status === "configuration_unavailable";
			if (context !== null && status !== void 0 && !connected()) notices.failed(workspace.teamId, teamName(workspace.teamId), localFault ? "check_failed" : "authentication_required", ticket);
			setProblem(connected() ? "This daemon does not support Team selection. Upgrade the daemon and reload." : status === void 0 ? "Checking the account connection…" : localFault ? "The account's local storage or configuration is unavailable. Open Status for details." : "Log in to check access to this Team.");
			return;
		}
		const synchronizing = untrack(teamSync).request;
		if (synchronizing !== void 0) await synchronizing;
		if (!currentResolution(mine, context, workspace)) return;
		const capability = await verifyBrowserTeamCapability();
		if (!currentResolution(mine, context, workspace)) return;
		if (!capability.ok) {
			setProblem(capability.error.message);
			return;
		}
		const result = await sendRequest({
			method: "POST",
			path: `${ACCOUNT_TEAMS_PATH}/${workspace.teamId}/resolve`,
			body: { accountContext: context },
			schema: teamResolutionSchema,
			attempted: "resolve existing Team data"
		});
		if (!currentResolution(mine, context, workspace)) return;
		if (!result.ok) {
			notices.failed(workspace.teamId, teamName(workspace.teamId), "check_failed", ticket);
			setProblem(result.error.code === "daemon_unreachable" || result.error.code === "invalid_shape" ? "This daemon could not resolve the Team. Upgrade the daemon if it does not support Team selection." : result.error.message);
			return;
		}
		if (result.value.accountContext !== context || result.value.teamId !== workspace.teamId) {
			setProblem("The Team resolution does not match this account and selection.");
			return;
		}
		const applied = applySelectedObservation(result.value, ticket);
		const usable = result.value.access.status === "allowed" && result.value.data === "usable" && result.value.copy?.state === "ready";
		if (!applied.freshness.access || usable && applied.usableCopy === null) {
			if (scope() === void 0) setProblem("A newer Team check is available. Select this Team again to check its current data.");
			return;
		}
		if (!currentResolution(mine, context, workspace)) return;
		if (applied.usableCopy !== null) installScope(workspace, context, epoch(), applied.usableCopy.storeGeneration);
		else setProblem(teamReason(result.value, teamName(workspace.teamId)));
	};
	const [chat, setChat] = createSignal();
	const [acknowledged, setAcknowledged] = createSignal(null);
	let chatReading = false;
	let acknowledgeNextRead = false;
	let unsaved;
	const storedAcknowledgment = () => {
		const stored = readChatAcknowledgment(() => window.localStorage);
		if (stored.problem !== null) {
			setMemoryProblem(stored.problem);
			return untrack(acknowledged);
		}
		if (unsaved === void 0) return stored.acknowledgment;
		return stored.acknowledgment !== null && Date.parse(stored.acknowledgment.asOf) > Date.parse(unsaved.asOf) ? stored.acknowledgment : unsaved.acknowledgment;
	};
	const keepAcknowledgment = (value, asOf) => {
		setAcknowledged(value);
		const issue = rememberChatAcknowledgment(() => window.localStorage, value);
		unsaved = issue === null ? void 0 : {
			acknowledgment: value,
			asOf
		};
		if (issue !== null) setMemoryProblem(issue);
	};
	const acknowledgeRead = (read) => {
		const value = acknowledgeChatWorkspace(read);
		if (value === null) return;
		const stored = storedAcknowledgment();
		if (stored !== null && Date.parse(stored.asOf) > Date.parse(value.asOf)) {
			setAcknowledged(stored);
			return;
		}
		keepAcknowledgment(value, value.asOf);
	};
	const acknowledgeChat = () => {
		const read = untrack(chat);
		if (read === void 0 || read === "failed") acknowledgeNextRead = true;
		else acknowledgeRead(read);
	};
	const readChat = async () => {
		if (chatReading) return;
		chatReading = true;
		try {
			const result = await sendRequest({
				method: "GET",
				path: SESSION_WORKSPACE_LATEST_ACTIVE_PATH,
				schema: sessionWorkspaceLatestActiveResponseSchema,
				attempted: "read the most recently active chat's Workspace"
			});
			if (!alive) return;
			if (!result.ok) {
				setChat("failed");
				return;
			}
			const read = {
				workspace: result.value.latest?.workspace ?? null,
				asOf: result.value.asOf
			};
			if (acknowledgeNextRead) {
				acknowledgeNextRead = false;
				acknowledgeRead(read);
			}
			const stored = storedAcknowledgment();
			const next = chatWorkspaceOffer(read, void 0, stored, void 0).acknowledgment;
			if (JSON.stringify(next) === JSON.stringify(stored)) setAcknowledged(stored);
			else keepAcknowledgment(next, read.asOf);
			setChat(read);
		} finally {
			chatReading = false;
		}
	};
	createEffect(on(account.pollTick, () => {
		if (document.visibilityState !== "hidden") readChat();
	}));
	const chatOffer = createMemo(() => {
		const read = chat();
		return read === void 0 || read === "failed" ? null : chatWorkspaceOffer(read, validTarget() ? target() : void 0, acknowledged(), inventory()).offer;
	}, void 0, { equals: (previous, next) => (previous === null ? null : workspaceKey(previous)) === (next === null ? null : workspaceKey(next)) });
	let chosen = false;
	const choose = (workspace) => {
		chosen = true;
		acknowledgeChat();
		return dispatch({
			kind: "selection_requested",
			workspace
		});
	};
	const guards = /* @__PURE__ */ new Set();
	const registerSwitchGuard = (guard) => {
		guards.add(guard);
		return () => {
			guards.delete(guard);
		};
	};
	const [pendingSwitch, setPendingSwitch] = createSignal();
	const requestSwitch = (workspace) => {
		if ((!untrack(validTarget) || workspaceKey(untrack(target)) !== workspaceKey(workspace)) && [...guards].some((guard) => guard())) {
			setPendingSwitch(workspace);
			return;
		}
		choose(workspace);
	};
	const confirmSwitch = () => {
		const workspace = untrack(pendingSwitch);
		setPendingSwitch(void 0);
		if (workspace !== void 0) choose(workspace);
	};
	const cancelSwitch = () => {
		setPendingSwitch(void 0);
	};
	const workspaceName = (workspace) => workspace.kind === "local" ? "Local" : joinedTeamOptions(inventory()).find((team) => team.teamId === workspace.teamId)?.label ?? teamName(workspace.teamId);
	let entry;
	createEffect(() => {
		const read = chat();
		if (entry !== "unscoped" || read === void 0) return;
		if (read !== "failed" && read.workspace?.kind === "team" && (!accountLoaded() || connected() && inventory() === void 0 && inventoryProblem() === void 0)) return;
		entry = "settled";
		const offer = chatOffer();
		if (offer === null || chosen || location.pathname.startsWith("/topology/confirm")) return;
		untrack(() => {
			choose(offer);
		});
	});
	createEffect(() => {
		const context = boundContext();
		if (!accountLoaded()) return;
		notices.bind(context);
		setKnowledge([]);
		readModel.reset();
		setObservationProblem(void 0);
		setTeamSync({ context });
	});
	createEffect(() => {
		const context = boundContext();
		const signedIn = connected();
		invalidateInventoryRead();
		setInventory(void 0);
		setInventoryProblem(void 0);
		invitationRead.reset();
		setTeamSync({ context });
		if (context !== null && signedIn) untrack(() => {
			synchronizeTeams();
		});
	});
	createEffect(() => {
		const query = location.search;
		const entryPath = workspaceEntryPath(location.pathname);
		if (entryPath !== location.pathname) {
			navigate(`${entryPath}${query}${location.hash}`, {
				replace: true,
				state: location.state
			});
			return;
		}
		const context = boundContext();
		const status = account.state()?.status;
		const preference = initialized ? {
			workspace: null,
			problem: null
		} : readWorkspacePreference(() => window.localStorage);
		if (preference.problem !== null) setMemoryProblem(preference.problem);
		const parsed = resolveWorkspaceTarget(query, preference.workspace, initialized ? target() : void 0);
		if (!initialized && parsed.ok) {
			entry = parsed.value.explicit ? "explicit" : "unscoped";
			if (parsed.value.explicit) acknowledgeNextRead = true;
		}
		initialized = true;
		if (!parsed.ok) {
			dispatch({
				kind: "invalid_selection",
				message: parsed.error.message
			});
			resolvedKey = void 0;
			return;
		}
		dispatch({ kind: "valid_selection" });
		const workspace = parsed.value.workspace;
		if (!parsed.value.explicit) {
			navigate(workspaceHref(`${location.pathname}${query}${location.hash}`, workspace), {
				replace: true,
				state: location.state
			});
			return;
		}
		const urlKey = workspaceKey(workspace);
		if (urlWorkspaceKey !== void 0 && urlWorkspaceKey !== urlKey && automaticWorkspaceKey !== urlKey) {
			chosen = true;
			untrack(acknowledgeChat);
		}
		urlWorkspaceKey = urlKey;
		automaticWorkspaceKey = void 0;
		const key = `${workspaceKey(workspace)}:${workspace.kind === "local" ? "" : `${context ?? ""}:${status ?? "loading"}`}`;
		if (key === resolvedKey) return;
		resolvedKey = key;
		const issue = rememberWorkspace(() => window.localStorage, workspace);
		if (issue !== null) setMemoryProblem(issue);
		resolve(workspace);
	});
	return {
		observations,
		observationProblem,
		readObservations,
		leaveCompleted,
		teamsSynchronizing: () => teamSync().request !== void 0,
		reconciliationProblem: () => {
			const result = teamSync().reconciliation;
			return result?.ok === false ? result.error.message : void 0;
		},
		invitations: invitationRead.invitations,
		invitationProblem: invitationRead.problem,
		teamCards: readModel.cards,
		readCopies: readModel.readCopies,
		copiesProblem: readModel.copiesProblem,
		copiesLoaded: readModel.copiesLoaded,
		beginLeave: (storeGeneration) => ({
			...notices.begin(),
			selectionEpoch: selectionEpoch(),
			storeGeneration,
			departureId: crypto.randomUUID()
		}),
		dismissNotice: (teamId) => {
			notices.dismiss(teamId);
		},
		notices: retainedNotices,
		hiddenTeam,
		retentionProblem: () => {
			noticeVersion();
			return notices.problem();
		},
		boundContext,
		teamName,
		target,
		validTarget,
		scope,
		problem,
		memoryProblem,
		inventory,
		inventoryProblem,
		refreshing,
		resolution,
		refresh,
		choose,
		chatOffer,
		dismissChatOffer: acknowledgeChat,
		requestSwitch,
		pendingSwitch,
		confirmSwitch,
		cancelSwitch,
		registerSwitchGuard,
		workspaceName,
		refreshOnMenuOpen: () => {
			refresh();
			invitationRead.read();
		},
		href: (path) => workspaceHref(path, target())
	};
}
function WorkspaceSelectionProvider(props) {
	const selection = createSelection();
	return createComponent(SelectionContext.Provider, {
		value: selection,
		get children() {
			return [memo(() => props.children), createComponent(Show, {
				get when() {
					return selection.pendingSwitch();
				},
				keyed: true,
				children: (workspace) => createComponent(DiscardReviewConfirmation, {
					get name() {
						return selection.workspaceName(workspace);
					},
					get onCancel() {
						return selection.cancelSwitch;
					},
					get onConfirm() {
						return selection.confirmSwitch;
					}
				})
			})];
		}
	});
}
/** Switching Workspace leaves the confirmation page, and its review with it. */
function DiscardReviewConfirmation(props) {
	let dialog;
	onMount(() => dialog?.showModal());
	onCleanup(() => {
		if (dialog?.open) dialog.close();
	});
	return (() => {
		var _el$ = _tmpl$(), _el$3 = _el$.firstChild.nextSibling, _el$6 = _el$3.firstChild.nextSibling;
		_el$6.nextSibling;
		var _el$7 = _el$3.nextSibling;
		_el$.addEventListener("cancel", (event) => {
			event.preventDefault();
			props.onCancel();
		});
		var _ref$ = dialog;
		typeof _ref$ === "function" ? use(_ref$, _el$) : dialog = _el$;
		insert(_el$3, () => props.name, _el$6);
		insert(_el$7, createComponent(Button, {
			type: "button",
			variant: "subtle",
			get onClick() {
				return props.onCancel;
			},
			children: "Cancel"
		}), null);
		insert(_el$7, createComponent(Button, {
			type: "button",
			variant: "danger",
			get onClick() {
				return props.onConfirm;
			},
			children: "Switch and discard"
		}), null);
		return _el$;
	})();
}
/** The shell's offer of the most recently active chat's Workspace. It never moves the tab itself. */
function ChatWorkspaceOffer() {
	const selection = useWorkspaceSelection();
	return createComponent(Show, {
		get when() {
			return selection.chatOffer();
		},
		keyed: true,
		children: (offer) => (() => {
			var _el$8 = _tmpl$2(), _el$9 = _el$8.firstChild, _el$1 = _el$9.firstChild.nextSibling, _el$10 = _el$9.nextSibling;
			insert(_el$1, () => selection.workspaceName(offer));
			insert(_el$10, createComponent(Button, {
				type: "button",
				variant: "primary",
				onClick: () => {
					selection.requestSwitch(offer);
				},
				children: "Switch"
			}), null);
			insert(_el$10, createComponent(Button, {
				type: "button",
				variant: "subtle",
				get onClick() {
					return selection.dismissChatOffer;
				},
				children: "Dismiss"
			}), null);
			return _el$8;
		})()
	});
}
function useWorkspaceSelection() {
	const selection = useContext(SelectionContext);
	if (selection === void 0) throw new TypeError("WorkspaceSelectionProvider is required");
	return selection;
}
function WorkspacePage(props) {
	const selection = useWorkspaceSelection();
	return createComponent(Show, {
		get when() {
			return selection.scope();
		},
		keyed: true,
		get fallback() {
			return (() => {
				var _el$11 = _tmpl$3();
				insert(_el$11, () => selection.problem() ?? "Checking the selected Workspace…");
				return _el$11;
			})();
		},
		children: (scope) => createComponent(RequestContext.Provider, {
			value: scope,
			get children() {
				return createComponent(Dynamic, { get component() {
					return props.component;
				} });
			}
		})
	});
}
function WorkspacePicker() {
	const selection = useWorkspaceSelection();
	const options = createMemo(() => joinedTeamOptions(selection.inventory()), void 0, { equals: (previous, next) => previous.length === next.length && previous.every((team, index) => team.teamId === next[index]?.teamId && team.label === next[index].label) });
	const selected = () => {
		options();
		return selection.validTarget() ? workspaceKey(selection.target()) : "invalid";
	};
	const choose = (value) => {
		if (value === "local") selection.requestSwitch({ kind: "local" });
		else if (value.startsWith("team:") && teamIdSchema.safeParse(value.slice(5)).success) selection.requestSwitch({
			kind: "team",
			teamId: value.slice(5)
		});
	};
	const unavailable = () => selection.validTarget() && selection.target().kind === "team" && !options().some((team) => `team:${team.teamId}` === selected());
	return (() => {
		var _el$12 = _tmpl$7();
		insert(_el$12, createComponent(Show, {
			get when() {
				return options().length < 6;
			},
			get fallback() {
				return (() => {
					var _el$20 = _tmpl$9(), _el$23 = _el$20.firstChild.nextSibling.firstChild, _el$24 = _el$23.firstChild;
					_el$24.nextSibling;
					var _el$28 = _el$23.nextSibling;
					_el$23.addEventListener("change", (event) => {
						choose(event.currentTarget.value);
						event.currentTarget.value = selected();
					});
					insert(_el$23, createComponent(For, {
						get each() {
							return options();
						},
						children: (team) => (() => {
							var _el$29 = _tmpl$0();
							insert(_el$29, () => team.label);
							createRenderEffect(() => _el$29.value = `team:${team.teamId}`);
							return _el$29;
						})()
					}), null);
					insert(_el$23, createComponent(Show, {
						get when() {
							return unavailable();
						},
						get children() {
							var _el$26 = _tmpl$8();
							_el$26.firstChild;
							insert(_el$26, () => selected().slice(5), null);
							createRenderEffect(() => _el$26.value = selected());
							return _el$26;
						}
					}), null);
					insert(_el$28, createComponent(ChevronDownIcon, {}));
					createRenderEffect(() => _el$24.hidden = selection.validTarget());
					createRenderEffect(() => _el$23.value = selected());
					return _el$20;
				})();
			},
			get children() {
				var _el$13 = _tmpl$6();
				_el$13.firstChild;
				insert(_el$13, createComponent(Show, {
					get when() {
						return !selection.validTarget();
					},
					get children() {
						return _tmpl$4();
					}
				}), null);
				insert(_el$13, createComponent(For, {
					get each() {
						return [{
							teamId: null,
							label: "Local"
						}, ...options()];
					},
					children: (team) => {
						const key = () => team.teamId === null ? "local" : `team:${team.teamId}`;
						return (() => {
							var _el$30 = _tmpl$10(), _el$31 = _el$30.firstChild;
							_el$30.$$click = () => {
								choose(key());
							};
							insert(_el$31, () => team.label);
							insert(_el$30, createComponent(Show, {
								get when() {
									return selected() === key();
								},
								get children() {
									var _el$32 = _tmpl$1();
									insert(_el$32, createComponent(CheckIcon, {}));
									return _el$32;
								}
							}), null);
							createRenderEffect((_p$) => {
								var _v$ = !!(selected() === key()), _v$2 = selected() === key();
								_v$ !== _p$.e && _el$30.classList.toggle("workspace-choice--selected", _p$.e = _v$);
								_v$2 !== _p$.t && setAttribute(_el$30, "aria-pressed", _p$.t = _v$2);
								return _p$;
							}, {
								e: void 0,
								t: void 0
							});
							createRenderEffect(() => _el$30.value = key());
							return _el$30;
						})();
					}
				}), null);
				insert(_el$13, createComponent(Show, {
					get when() {
						return unavailable();
					},
					get children() {
						var _el$16 = _tmpl$5(), _el$19 = _el$16.firstChild.nextSibling;
						_el$19.nextSibling;
						insert(_el$16, () => selected().slice(5), _el$19);
						return _el$16;
					}
				}), null);
				return _el$13;
			}
		}), null);
		insert(_el$12, createComponent(Show, {
			get when() {
				return selection.inventoryProblem();
			},
			children: (message) => (() => {
				var _el$33 = _tmpl$3();
				insert(_el$33, message);
				return _el$33;
			})()
		}), null);
		insert(_el$12, createComponent(Show, {
			get when() {
				return selection.memoryProblem();
			},
			children: (message) => (() => {
				var _el$34 = _tmpl$3();
				insert(_el$34, message);
				return _el$34;
			})()
		}), null);
		return _el$12;
	})();
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, RequestContext, SelectionContext;
function init_workspace_context() {
	return (init_workspace_context = __esmMin((() => {
		init_web();
		init_solid();
		init_routing();
		init_types();
		init_src();
		init_daemon();
		init_team_notices();
		init_account_context();
		init_icons();
		init_workspace_selection();
		init_navigation_destinations();
		init_components();
		init_workspace_state();
		init_team_read_model();
		init_team_invitations();
		_tmpl$ = /*#__PURE__*/ template(`<dialog class=discard-review-dialog aria-labelledby=discard-review-title aria-describedby=discard-review-warning><h3 id=discard-review-title>Discard your review changes?</h3><p id=discard-review-warning>Switching to <!> leaves this review, and the changes you have not added to topology will be lost.</p><div class=discard-review-actions>`);
		_tmpl$2 = /*#__PURE__*/ template(`<div class=chat-offer role=status><p class=chat-offer-message>Your most recent chat is working in <strong></strong>.</p><div class=chat-offer-actions>`);
		_tmpl$3 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$4 = /*#__PURE__*/ template(`<p>Invalid Workspace`);
		_tmpl$5 = /*#__PURE__*/ template(`<p>Selected Team <!> is not in the available Teams.`);
		_tmpl$6 = /*#__PURE__*/ template(`<div class=workspace-choices role=group aria-label="Select your team"><p class=workspace-choices-heading>Select your team`);
		_tmpl$7 = /*#__PURE__*/ template(`<div class=workspace-picker>`);
		_tmpl$8 = /*#__PURE__*/ template(`<option>Team `);
		_tmpl$9 = /*#__PURE__*/ template(`<label class=workspace-select-label>Select your team<span class=workspace-select-control><select aria-label="Select your team"><option value=invalid disabled>Invalid Workspace</option><option value=local>Local</option></select><span class=workspace-select-chevron aria-hidden=true>`);
		_tmpl$0 = /*#__PURE__*/ template(`<option>`);
		_tmpl$1 = /*#__PURE__*/ template(`<span class=workspace-choice-check aria-hidden=true>`);
		_tmpl$10 = /*#__PURE__*/ template(`<button type=button class=workspace-choice><span>`);
		RequestContext = createContext();
		SelectionContext = createContext();
		delegateEvents(["click"]);
	})))();
}
// src/update-poll.ts
/** What the top-of-page banner shows, or nothing worth showing yet. */
function newerVersionToShow(poll) {
	if (poll === void 0 || !poll.ok) return void 0;
	const { value } = poll.value;
	if (value.status !== "checking" || value.newerVersion === null) return void 0;
	return {
		current: poll.value.version,
		newer: value.newerVersion
	};
}
/** Whether the nav's disabled notice belongs on screen. */
function checkingIsDisabled(poll) {
	return poll !== void 0 && poll.ok && poll.value.value.status === "disabled";
}
function init_update_poll() {
	return (init_update_poll = __esmMin((() => {})))();
}
export { WorkspacePage as a, init_workspace_context as c, ChatWorkspaceOffer as i, useWorkspace as l, init_update_poll as n, WorkspacePicker as o, newerVersionToShow as r, WorkspaceSelectionProvider as s, checkingIsDisabled as t, useWorkspaceSelection as u };
