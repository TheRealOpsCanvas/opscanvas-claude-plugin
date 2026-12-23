import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { B as untrack, E as createRenderEffect, F as onMount, N as on, O as createSignal, P as onCleanup, S as createComponent, T as createMemo, _ as Match, c as memo, f as template, h as For, j as init_solid, o as init_web, p as use, s as insert, u as setAttribute, v as Show, w as createEffect, y as Switch } from "./vendor-DMJt4-BD.js";
import { C as init_Router, D as useLocation, E as init_routing, S as Router, T as init_components$1, b as Navigate, w as Route, x as init_components } from "./vendor-BR4Gy9G1.js";
import { _ as recordType, d as init_types, f as literalType, g as preprocessType, h as objectType, m as numberType, s as arrayType, u as enumType, v as stringType } from "./vendor-Ddo2xeVo.js";
import { G as statusSchema, K as ACCOUNT_INVITATIONS_PATH, T as REGISTRATION_ROUTE, V as costCoverageSchema, Y as accountContextSchema, a as TEAM_DOWNLOAD_SUFFIX, at as teamResolutionSchema, c as TEAM_PUBLICATION_SUBMIT_PATH, f as teamDownloadCommandSchema, g as teamSyncStatusSchema, h as teamPublicationValidationSchema, l as TEAM_PUBLICATION_VALIDATE_PATH, m as teamPublicationReviewSchema, o as TEAM_PUBLICATION_PREPARE_PATH, p as teamPublicationOutcomeSchema, q as ACCOUNT_TEAMS_PATH, rt as teamKnowledgeView, s as TEAM_PUBLICATION_RESUME_PATH, t as init_src, tt as teamInvitationsSchema, u as TEAM_SYNC_STATUS_PATH, v as teamDownloadRecoveryPrompt, y as teamSyncRecoveryPrompt } from "./app-D7jE5tcr.js";
import { E as TOPOLOGY_PENDING_REVIEW_PATH, Ut as teamCopyListSchema, Wt as teamLeaveOutcomeSchema, _ as STATUS_PATH, k as UPDATE_POLL_PATH, l as COST_COVERAGE_PATH, zt as ACCOUNT_TEAM_COPIES_PATH } from "./app-DRtD4REF.js";
import { _ as teamIdSchema, c as updatePollSchema, v as workspaceKey } from "./app-CY_S9dRq.js";
import { w as pendingTopologyReviewSchema } from "./app-73oIsIiR.js";
import { Bt as sendRequest, Dt as exampleById, Et as init_components$2, Ot as exampleKind, Rt as daemonReplaced, St as DataRow, Tt as StatusIndicator, _t as Alert, a as ExamplesIndexRedirect, at as init_feedback_page, c as ExamplePage, ct as ShellActionsProvider, gt as init_restarted_modal, ht as RestartedModal, i as AssessmentsExamplesPage, it as FeedbackPage, kt as init_examples, l as init_example_page, lt as ShellSubtitleProvider, mt as init_shell, n as OverviewPage, nt as IdentitiesPage, o as JobsExamplesPage, ot as init_instant_view, pt as Shell, r as init_overview_page, rt as init_identities_page, s as init_examples_page, st as localInstant, ut as init_shell_chrome, vt as Button, xt as DataList, yt as Card, zt as init_daemon } from "./app-CT4l7Q1l.js";
import { a as AccountPicker, d as useAccount, l as AccountProvider, n as init_cost_page, s as init_account_picker, t as CostPage, u as init_account_context } from "./app-CVcE-L4i.js";
import { a as WorkspacePage, c as init_workspace_context, i as ChatWorkspaceOffer, o as WorkspacePicker, s as WorkspaceSelectionProvider, u as useWorkspaceSelection } from "./app-BTW4YxZ7.js";
import { T as init_pending_review_context, ft as RemovedPage, mt as init_removed_page, w as PendingReviewProvider } from "./app-CVEK5tGo.js";
import { n as init_topology_page, t as TopologyPage } from "./app-BhB0_Hnb.js";
import { K as init_landing, Y as publishReviewRequested, Z as schedulePublishReviewRelease } from "./app-CsUdoKWG.js";
import { D as init_committed_signal, E as commitCount, _ as init_confirm_page, g as TopologyConfirmPage } from "./app-CsxQaoQG.js";
// src/team-notices.ts
function healthyTeam(value) {
	return value.access.status === "allowed" && value.data === "usable" && value.copy?.state === "ready";
}
function teamReason(value, name) {
	const label = `Team ${name}`;
	switch (value.access.status) {
		case "not_member": return `You are not a member of ${label}`;
		case "pro_expired": return `Pro access for ${label} has expired`;
		case "pro_required": return `Pro access is required for ${label}`;
		case "team_unavailable": return `${label} is unavailable`;
		case "denied": return `Access to ${label} was denied`;
		case "authentication_required": return `Reconnect your account to check access to ${label}`;
		case "network_error": return `Could not reach the service to check access to ${label}`;
		case "check_failed": return `Access to ${label} could not be determined`;
		case "allowed": switch (value.data) {
			case "missing": return `Local data for ${label} is missing`;
			case "inaccessible": return `Local data for ${label} could not be accessed`;
			case "unsupported_schema": return `Local data for ${label} uses an unsupported schema`;
			case "migration_failed": return `Local data for ${label} could not be migrated`;
			case "not_checked": return `The last access check did not verify whether local data for ${label} can be opened`;
			case "usable": return `Local data for ${label} was usable at the last check`;
		}
	}
}
function noticeReason(notice) {
	if (notice.reason === "check" && notice.observation !== void 0) return teamReason(notice.observation, notice.name);
	if (notice.reason === "check_failed") return `Access to Team ${notice.name} could not be determined`;
	if (notice.reason === "authentication_required") return `Reconnect your account to check access to Team ${notice.name}`;
	if (notice.reason === "left") return `You left Team ${notice.name}`;
	if (notice.reason === "leave_unknown") return `The server did not confirm whether you left Team ${notice.name}. You can try leaving again.`;
	return `Could not leave Team ${notice.name}. You can try again.`;
}
/** Per-Team explanatory state. It never admits work or selects a Workspace. */
function createTeamNoticeStore(storage, changed) {
	let context = null;
	let bound = false;
	let sequence = 0;
	const teams = /* @__PURE__ */ new Map();
	let readFailed = false;
	let writeFailed = false;
	const state = (teamId) => {
		let value = teams.get(teamId);
		if (value === void 0) {
			value = {
				teamId,
				accessRevision: 0,
				dataRevision: 0,
				completed: 0,
				dismissed: null,
				blockedAccess: null
			};
			teams.set(teamId, value);
		}
		return value;
	};
	const current = (teamId, ticket, access) => {
		const departure = teams.get(teamId)?.departure;
		return ticket.context === context && (ticket.sequence > (departure?.sequence ?? -1) || departure?.barrier !== void 0 && access !== void 0 && access.source !== "retained" && access.revision > departure.barrier);
	};
	const persist = () => {
		try {
			if (context === null) storage().removeItem(TEAM_NOTICE_STORAGE_KEY);
			else {
				const saved = savedSchema.safeParse({
					version: 2,
					accountContext: context,
					teams: [...teams.values()].filter((value) => value.notice !== void 0 || value.departure !== void 0 || value.dismissed !== null || value.blockedAccess !== null)
				});
				if (!saved.success) {
					writeFailed = true;
					changed();
					return;
				}
				storage().setItem(TEAM_NOTICE_STORAGE_KEY, JSON.stringify(saved.data));
			}
			writeFailed = false;
		} catch {
			writeFailed = true;
		}
		changed();
	};
	function observe(value, name, ticket, proof) {
		if (value.accountContext !== context || ticket !== void 0 && !current(value.teamId, ticket, proof?.access ?? value.evidence.access)) return;
		const team = state(value.teamId);
		const departure = team.departure;
		const access = proof?.access ?? value.evidence.access;
		const newerAccess = departure?.barrier !== void 0 && access.source !== "retained" && access.revision > departure.barrier;
		const needsCompletion = departure?.barrier !== void 0 || departure?.operationId !== void 0 && departure.outcome !== "failed";
		if (departure !== void 0 && (needsCompletion || ticket === void 0) && !newerAccess) return;
		const accessRevision = access.revision;
		const dataRevision = proof?.data?.revision ?? value.evidence.data?.revision ?? 0;
		const newer = accessRevision > team.accessRevision || dataRevision > team.dataRevision;
		const older = accessRevision < team.accessRevision || dataRevision < team.dataRevision;
		if (!newer && (older || ticket === void 0) && !newerAccess) return;
		team.accessRevision = Math.max(team.accessRevision, accessRevision);
		team.dataRevision = Math.max(team.dataRevision, dataRevision);
		let retainedChanged = false;
		if (ticket !== void 0) team.completed = Math.max(ticket.sequence, team.completed);
		const accessRecovered = team.blockedAccess === null || access.revision > team.blockedAccess;
		if (departure !== void 0) {
			if ((departure.outcome === "confirmed" || departure.outcome === "absent") && value.access.status !== "allowed") return;
			if (departure.outcome === "unknown" && value.access.status === "not_member") {
				departure.outcome = "absent";
				delete team.notice;
				persist();
				return;
			}
			if (!![
				"network_error",
				"check_failed",
				"authentication_required"
			].includes(value.access.status)) return;
			if (value.access.status === "allowed" && !accessRecovered) return;
			delete team.notice;
			delete team.departure;
			retainedChanged = true;
		}
		if (value.access.status === "allowed" && accessRecovered && team.blockedAccess !== null) {
			team.blockedAccess = null;
			retainedChanged = true;
		}
		if (healthyTeam(value) && accessRecovered) {
			retainedChanged ||= team.notice !== void 0;
			delete team.notice;
		} else if (!healthyTeam(value) && !(value.access.status === "allowed" && value.data === "not_checked") && (ticket === void 0 ? team.dismissed === null : ticket.sequence > (team.dismissed ?? -1))) {
			team.notice = {
				teamId: value.teamId,
				name,
				observedAt: value.observedAt,
				reason: "check",
				observation: value
			};
			retainedChanged = true;
		}
		if (retainedChanged) persist();
	}
	return {
		current,
		hidden: (teamId) => ["confirmed", "absent"].includes(teams.get(teamId)?.departure?.outcome ?? ""),
		notices: () => [...teams.values()].flatMap((value) => {
			const departure = value.departure;
			if (departure?.explanation !== void 0 && (departure.outcome === "unknown" || departure.outcome === "failed")) return [{
				teamId: value.teamId,
				...departure.explanation,
				reason: departure.outcome === "unknown" ? "leave_unknown" : "leave_failed"
			}];
			return value.notice === void 0 ? [] : [value.notice];
		}),
		problem: () => writeFailed ? RETENTION_UNAVAILABLE : readFailed ? "Saved Team notices could not be restored." : void 0,
		bind(next) {
			if (bound && next === context) return;
			bound = true;
			context = next;
			teams.clear();
			sequence += 1;
			readFailed = false;
			try {
				const raw = storage().getItem(TEAM_NOTICE_STORAGE_KEY);
				if (raw !== null) {
					const input = JSON.parse(raw);
					const saved = savedSchema.safeParse(input);
					const legacy = saved.success ? null : legacySavedSchema.safeParse(input);
					if (saved.success && saved.data.accountContext === next) for (const value of saved.data.teams) teams.set(value.teamId, {
						...value,
						completed: sequence,
						dismissed: value.dismissed === null ? null : sequence,
						...value.departure === void 0 ? {} : { departure: {
							...value.departure,
							sequence
						} }
					});
					else if (legacy?.success === true && legacy.data.accountContext === next) {
						for (const [teamId, revision] of Object.entries(legacy.data.revisions)) state(teamId).accessRevision = revision;
						for (const [teamId, revision] of Object.entries(legacy.data.blocked)) state(teamId).blockedAccess = revision;
						for (const teamId of legacy.data.dismissed) state(teamId).dismissed = sequence;
						for (const notice of legacy.data.notices) if (notice.reason === "left") state(notice.teamId).departure = {
							outcome: "confirmed",
							sequence
						};
						else {
							if (notice.reason === "leave_unknown" || notice.reason === "leave_failed") state(notice.teamId).departure = {
								outcome: notice.reason === "leave_unknown" ? "unknown" : "failed",
								sequence
							};
							if (!(notice.reason === "check" && notice.observation?.access.status === "allowed" && notice.observation.data === "not_checked")) state(notice.teamId).notice = notice;
						}
						for (const teamId of legacy.data.leaveBarriers ?? legacy.data.departures) state(teamId).departure ??= {
							outcome: legacy.data.departures.includes(teamId) ? "confirmed" : "unknown",
							sequence
						};
					} else if (!saved.success && legacy?.success !== true) readFailed = true;
				}
			} catch {
				readFailed = true;
			}
			for (const team of teams.values()) {
				const notice = team.notice;
				if (team.departure === void 0 || notice === void 0) continue;
				if (team.departure.outcome === "unknown" || team.departure.outcome === "failed") team.departure.explanation ??= {
					name: notice.name,
					observedAt: notice.observedAt
				};
				if (notice.reason === "leave_unknown" || notice.reason === "leave_failed") delete team.notice;
			}
			persist();
		},
		begin: () => ({
			context,
			sequence: ++sequence
		}),
		observe,
		observeKnowledge(value, name) {
			observe(teamKnowledgeView(value), name, void 0, value);
		},
		departure(value) {
			if (value.accountContext !== context) return;
			const departure = teams.get(value.teamId)?.departure;
			if (departure?.operationId !== value.operationId || departure.barrier === value.revision) return;
			departure.barrier = value.revision;
			departure.outcome = value.outcome;
			const team = state(value.teamId);
			team.blockedAccess = Math.max(team.blockedAccess ?? 0, value.revision);
			if (value.outcome === "confirmed") delete team.notice;
			persist();
		},
		failed(teamId, name, reason, ticket) {
			const team = state(teamId);
			if (!current(teamId, ticket) || ticket.sequence <= (team.dismissed ?? -1) || ticket.sequence < team.completed) return false;
			team.completed = ticket.sequence;
			team.blockedAccess = Math.max(team.blockedAccess ?? 0, team.accessRevision);
			team.notice = {
				teamId,
				name,
				reason,
				observedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			persist();
			return true;
		},
		leave(teamId, name, reason, ticket, barrier) {
			if (!current(teamId, ticket)) return;
			const team = state(teamId);
			team.departure = {
				outcome: reason === "left" ? "confirmed" : reason === "leave_unknown" ? "unknown" : "failed",
				sequence: ++sequence,
				...ticket.departureId === void 0 ? {} : { operationId: ticket.departureId },
				explanation: {
					name,
					observedAt: (/* @__PURE__ */ new Date()).toISOString()
				},
				...barrier === void 0 ? {} : { barrier: barrier.revision }
			};
			team.blockedAccess = barrier?.revision ?? team.accessRevision;
			delete team.notice;
			persist();
		},
		dismiss(teamId) {
			const team = state(teamId);
			team.dismissed = ++sequence;
			delete team.notice;
			persist();
		}
	};
}
var noticeSchema, retainedResolutionSchema, legacyNoticeSchema, legacySavedSchema, counter, departureStateSchema, teamStateSchema, savedSchema, TEAM_NOTICE_STORAGE_KEY, RETENTION_UNAVAILABLE;
function init_team_notices() {
	return (init_team_notices = __esmMin((() => {
		init_types();
		init_src();
		noticeSchema = objectType({
			teamId: teamIdSchema,
			name: stringType().min(1).max(256),
			observedAt: stringType().datetime(),
			reason: enumType([
				"check",
				"left",
				"leave_unknown",
				"leave_failed",
				"check_failed",
				"authentication_required"
			]),
			observation: teamResolutionSchema.optional()
		}).strict();
		retainedResolutionSchema = preprocessType((value) => {
			if (typeof value !== "object" || value === null || Array.isArray(value)) return value;
			if ("evidence" in value) return value;
			const saved = value;
			const stamp = {
				revision: saved["revision"],
				observedAt: saved["observedAt"],
				source: "retained"
			};
			return {
				...saved,
				source: "retained",
				evidence: {
					access: stamp,
					data: saved["data"] === "not_checked" ? null : stamp
				}
			};
		}, teamResolutionSchema);
		legacyNoticeSchema = noticeSchema.extend({ observation: retainedResolutionSchema.optional() });
		legacySavedSchema = objectType({
			accountContext: accountContextSchema,
			notices: arrayType(legacyNoticeSchema),
			leaveBarriers: arrayType(teamIdSchema).optional(),
			departures: arrayType(teamIdSchema),
			blocked: recordType(stringType(), numberType().int().nonnegative().safe()),
			dismissed: arrayType(teamIdSchema),
			revisions: recordType(stringType(), numberType().int().nonnegative().safe())
		}).strict();
		counter = numberType().int().nonnegative().safe();
		departureStateSchema = objectType({
			outcome: enumType([
				"confirmed",
				"absent",
				"unknown",
				"failed"
			]),
			operationId: stringType().uuid().optional(),
			barrier: counter.optional(),
			sequence: counter,
			explanation: objectType({
				name: stringType().min(1).max(256),
				observedAt: stringType().datetime()
			}).strict().optional()
		}).strict();
		teamStateSchema = objectType({
			teamId: teamIdSchema,
			accessRevision: counter,
			dataRevision: counter,
			completed: counter,
			dismissed: counter.nullable(),
			blockedAccess: counter.nullable(),
			departure: departureStateSchema.optional(),
			notice: legacyNoticeSchema.optional()
		}).strict();
		savedSchema = objectType({
			version: literalType(2),
			accountContext: accountContextSchema,
			teams: arrayType(teamStateSchema)
		}).strict();
		TEAM_NOTICE_STORAGE_KEY = "opscanvas.team-notices";
		RETENTION_UNAVAILABLE = "Team notice retention across reload is unavailable.";
	})))();
}
// src/registration-state.ts
function accountSnapshot(observation) {
	return observation.kind === "loading" ? void 0 : observation.snapshot;
}
function acceptAccount(observation, next) {
	const previous = accountSnapshot(observation)?.registration;
	const registration = next.registration === void 0 && previous?.registered === true ? {
		...previous,
		contact: previous.contact === null ? null : {
			...previous.contact,
			current: false
		}
	} : next.registration === void 0 ? void 0 : {
		...next.registration,
		registered: previous?.registered === true || next.registration.registered
	};
	return {
		kind: "available",
		snapshot: {
			...next,
			...registration === void 0 ? {} : { registration }
		}
	};
}
function accountRegistrationCompletion(observation) {
	const registered = accountSnapshot(observation)?.registration?.registered;
	return registered === true ? true : observation.kind === "available" ? registered : void 0;
}
function init_registration_state() {
	return (init_registration_state = __esmMin((() => {})))();
}
// src/navigation-destinations.ts
/** One example's page, under the Examples index. */
function helpExampleRoute(id) {
	return `${HELP_EXAMPLES_ROUTE}/${id}`;
}
/**
* Whether the pending-review response says anything can be confirmed now.
*
* Undefined while the answer is in flight, so callers treat that as no work
* rather than asserting an empty queue.
*/
function hasReviewableTopology(pending) {
	if (pending === void 0 || !pending.ok) return false;
	return pending.value.value.count > 0;
}
/**
* Whether Confirm belongs in the left navigation.
*/
function confirmNavigationVisible(pending, confirmAvailable) {
	return confirmAvailable && hasReviewableTopology(pending);
}
function isTopologyPath(pathname, confirmAvailable) {
	return pathname === "/" || pathname === "/topology/view" || pathname === "/topology/removed" || confirmAvailable && pathname === "/topology/confirm";
}
/** The Getting started page, the Examples index, or one example. */
function isHelpPath(pathname) {
	return pathname === "/help" || isExamplesPath(pathname);
}
/** The Examples redirect, the Jobs and Assessments pages, or one example. */
function isExamplesPath(pathname) {
	return pathname === "/help/examples" || pathname.startsWith(`/help/examples/`);
}
/**
* Which Examples page a path belongs to: the page itself, or the page of the
* example it shows. Undefined off the Examples pages.
*/
function examplesPageOf(pathname) {
	if (pathname === "/help/examples/jobs") return "jobs";
	if (pathname === "/help/examples/assessments") return "assessments";
	const id = pathname.startsWith(`/help/examples/`) ? pathname.slice(15) : void 0;
	const example = id === void 0 ? void 0 : exampleById(id);
	if (example === void 0) return void 0;
	return exampleKind(example) === "assessment" ? "assessments" : "jobs";
}
function navigationDestinations(input) {
	const topologyCurrent = isTopologyPath(input.pathname, input.confirmAvailable);
	const children = [{
		label: "View",
		href: TOPOLOGY_VIEW_ROUTE,
		current: input.pathname === "/" || input.pathname === "/topology/view"
	}];
	if (confirmNavigationVisible(input.pendingReview, input.confirmAvailable)) children.push({
		label: "Confirm",
		href: TOPOLOGY_CONFIRM_ROUTE,
		current: input.pathname === TOPOLOGY_CONFIRM_ROUTE,
		badge: true
	});
	return [
		{
			label: "Topology",
			href: TOPOLOGY_VIEW_ROUTE,
			expanded: topologyCurrent,
			...topologyCurrent ? { children } : {}
		},
		...input.signedIn ? [{
			label: "Teams",
			href: TEAMS_ROUTE,
			current: input.pathname === TEAMS_ROUTE
		}] : [],
		{
			label: "Identities",
			href: IDENTITIES_ROUTE,
			current: input.pathname === IDENTITIES_ROUTE
		},
		{
			label: "Cost and Usage Setup",
			href: COST_SCHEDULES_ROUTE,
			current: input.pathname === COST_SCHEDULES_ROUTE
		},
		helpDestination(input.pathname)
	];
}
/**
* Help goes to Getting started, the page that says what the install is for,
* and lists Examples beneath it. Both children show while Help is current, so
* the one a practitioner is on is marked and the other is one click away.
*/
function helpDestination(pathname) {
	const current = isHelpPath(pathname);
	return {
		label: "Help",
		href: HELP_ROUTE,
		expanded: current,
		...current ? { children: [
			{
				label: "Getting started",
				href: HELP_ROUTE,
				current: pathname === HELP_ROUTE
			},
			{
				label: "Examples - Jobs",
				href: HELP_EXAMPLES_JOBS_ROUTE,
				current: examplesPageOf(pathname) === "jobs"
			},
			{
				label: "Examples - Assessments",
				href: HELP_EXAMPLES_ASSESSMENTS_ROUTE,
				current: examplesPageOf(pathname) === "assessments"
			}
		] } : {}
	};
}
/**
* What `/` shows: Teams for a signed-in account, Topology View otherwise.
*
* `waiting` until the first account read answers, so a signed-in practitioner
* is not shown Topology for a moment and then moved. A read that failed with
* nothing saved before it is not a signed-in account, so it lands on Topology.
*
* A malformed Workspace in the address stays on `/`, where Topology's
* Workspace gate reports it: the move to Teams is built from the selected
* Workspace, which an invalid address leaves at Local, so moving would choose
* and remember Local for someone who never chose it.
*/
function homeLanding(account, unavailable, workspaceValid) {
	if (account === void 0) return unavailable ? "topology" : "waiting";
	return account.status === "signed_in" && workspaceValid ? "teams" : "topology";
}
/**
* Where `/` stays once it has decided: the first answer that is not `waiting`.
*
* Decided on arrival rather than followed, so logging in later leaves the page
* as it is. `/` and `/topology/view` show the same Topology View, and a login
* moving one of them and not the other would be a difference nobody can see.
*/
function settledLanding(settled, current) {
	return settled ?? current;
}
/** Utility destinations stay separate so the shell can pin them to its foot. */
function utilityNavigationDestinations(pathname) {
	return [{
		label: "Status",
		href: STATUS_ROUTE,
		current: pathname === STATUS_ROUTE,
		icon: "status"
	}, {
		label: "Feedback",
		href: FEEDBACK_ROUTE,
		current: pathname === FEEDBACK_ROUTE,
		icon: "feedback"
	}];
}
/** The shell heading for a document path. The wordmark already names the product. */
function shellTitle(pathname, confirmAvailable) {
	if (pathname === "/" || pathname === "/topology/view") return "Topology";
	if (confirmAvailable && pathname === "/topology/confirm") return "Confirm what discovery found";
	if (pathname === "/topology/removed") return "Removed";
	if (pathname === "/teams") return "Teams";
	if (pathname === "/status") return "Status";
	if (pathname === "/identities") return "Identities";
	if (pathname === "/cost/schedules") return "Cost and Usage Setup";
	if (pathname === "/feedback") return "Feedback";
	if (pathname === "/help") return "Getting started";
	if (pathname === "/help/examples/jobs") return "Examples - Jobs";
	if (pathname === "/help/examples/assessments") return "Examples - Assessments";
	if (isExamplesPath(pathname)) return "Examples";
	return "Operator Edition";
}
var STATUS_ROUTE, TEAMS_ROUTE, IDENTITIES_ROUTE, FEEDBACK_ROUTE, TOPOLOGY_VIEW_ROUTE, TOPOLOGY_CONFIRM_ROUTE, TOPOLOGY_REMOVED_ROUTE, COST_SCHEDULES_ROUTE, HELP_ROUTE, HELP_EXAMPLES_ROUTE, HELP_EXAMPLES_JOBS_ROUTE, HELP_EXAMPLES_ASSESSMENTS_ROUTE, TOPOLOGY_NO_READY_COMING_SOON;
function init_navigation_destinations() {
	return (init_navigation_destinations = __esmMin((() => {
		init_examples();
		STATUS_ROUTE = "/status";
		TEAMS_ROUTE = "/teams";
		IDENTITIES_ROUTE = "/identities";
		FEEDBACK_ROUTE = "/feedback";
		TOPOLOGY_VIEW_ROUTE = "/topology/view";
		TOPOLOGY_CONFIRM_ROUTE = "/topology/confirm";
		TOPOLOGY_REMOVED_ROUTE = "/topology/removed";
		COST_SCHEDULES_ROUTE = "/cost/schedules";
		HELP_ROUTE = "/help";
		HELP_EXAMPLES_ROUTE = "/help/examples";
		HELP_EXAMPLES_JOBS_ROUTE = `${HELP_EXAMPLES_ROUTE}/jobs`;
		HELP_EXAMPLES_ASSESSMENTS_ROUTE = `${HELP_EXAMPLES_ROUTE}/assessments`;
		TOPOLOGY_NO_READY_COMING_SOON = "Coming soon: on-demand repo registry";
	})))();
}
// src/team-read-model.ts
/** One presentation join. Inventory, file status and explanation keep separate authority. */
function teamCards(input) {
	const joined = new Map(input.inventory?.joinedTeams.map((team) => [team.teamId, team]));
	const currentCopies = input.copies.answer?.ok ? input.copies.answer.value.copies : [];
	const copies = new Map(currentCopies.map((copy) => [copy.teamId, copy]));
	const knownCopies = new Map(input.copies.accepted.map((copy) => [copy.teamId, copy]));
	const notices = new Map(input.notices.map((notice) => [notice.teamId, notice]));
	return [.../* @__PURE__ */ new Set([
		...joined.keys(),
		...currentCopies.filter((copy) => copy.state === "ready").map((copy) => copy.teamId),
		...notices.keys()
	])].filter((teamId) => !input.hidden(teamId)).map((teamId) => {
		const copy = copies.get(teamId);
		const membership = joined.get(teamId);
		const name = membership?.name ?? (copy?.name?.trim() || void 0);
		const knownCopy = knownCopies.get(teamId);
		const departureCopy = knownCopy === void 0 || membership?.copy != null && membership.copy.storeGeneration > knownCopy.storeGeneration ? membership?.copy : knownCopy;
		const departure = input.connected && name !== void 0 && (membership !== void 0 || copy?.state === "ready") ? {
			teamId,
			name,
			expectedStoreGeneration: departureCopy?.storeGeneration ?? null
		} : void 0;
		const notice = notices.get(teamId);
		return {
			teamId,
			copy,
			name,
			notice,
			title: name ?? notice?.name ?? `Team ${teamId}`,
			reason: notice === void 0 ? void 0 : noticeReason({
				...notice,
				name: name ?? notice.name
			}),
			dismissible: notice !== void 0 && notice.reason !== "leave_unknown" && notice.reason !== "leave_failed",
			departure
		};
	});
}
function createTeamReadModel(input) {
	const [state, setState] = createSignal({ accepted: [] });
	let sequence = 0;
	const reset = () => {
		sequence += 1;
		setState({ accepted: [] });
	};
	onCleanup(() => {
		sequence += 1;
	});
	const readCopies = async () => {
		const context = input.context();
		if (context === null) return;
		const mine = ++sequence;
		const result = await input.send({
			method: "GET",
			path: `${ACCOUNT_TEAM_COPIES_PATH}?accountContext=${context}`,
			schema: teamCopyListSchema,
			attempted: "read cached local Team copies",
			timeoutMs: 3e4
		});
		if (mine !== sequence || context !== input.context()) return;
		setState((previous) => ({
			answer: result,
			accepted: result.ok ? result.value.copies : previous.accepted
		}));
	};
	return {
		cards: createMemo(() => teamCards({
			inventory: input.inventory(),
			copies: state(),
			notices: input.notices(),
			connected: input.connected(),
			hidden: input.hidden
		})),
		readCopies,
		reset,
		copy: (teamId) => state().accepted.find((copy) => copy.teamId === teamId),
		copiesLoaded: () => state().answer?.ok === true,
		copiesProblem: () => state().answer?.ok === false ? "Local Team copies could not be read." : void 0
	};
}
function init_team_read_model() {
	return (init_team_read_model = __esmMin((() => {
		init_solid();
		init_src();
		init_team_notices();
	})))();
}
// src/team-invitations.ts
/** Read with joined Teams, never polled. A failed read is a problem, not an empty list. */
function createTeamInvitationRead(input) {
	const [invitations, setInvitations] = createSignal([]);
	const [problem, setProblem] = createSignal();
	let sequence = 0;
	const reset = () => {
		sequence += 1;
		setInvitations([]);
		setProblem(void 0);
	};
	onCleanup(() => {
		sequence += 1;
	});
	const read = async () => {
		const context = input.context();
		if (context === null || !input.connected()) return;
		const mine = ++sequence;
		const result = await input.send({
			method: "GET",
			path: `${ACCOUNT_INVITATIONS_PATH}?accountContext=${context}`,
			schema: teamInvitationsSchema,
			attempted: "read Team invitations"
		});
		if (mine !== sequence || context !== input.context() || !input.connected()) return;
		if (result.ok && result.value.accountContext === context) {
			setInvitations(result.value.invitations);
			setProblem(void 0);
		} else {
			setInvitations([]);
			setProblem(result.ok ? "The account changed while invitations were loading." : `Team invitations could not be read. ${result.error.message}`);
		}
	};
	return {
		invitations,
		problem,
		read,
		reset
	};
}
function init_team_invitations() {
	return (init_team_invitations = __esmMin((() => {
		init_solid();
		init_src();
	})))();
}
// src/status-view.ts
/**
* One account's coverage line: which account, when it was last updated, and the
* last day it is complete through.
*
* The capture is an instant and is shown in the reader's own zone; the
* complete-through day is a charge day and is shown exactly as the store holds
* it. Putting that one through a local zone would move it a day for every reader
* west of UTC and claim coverage the store does not have.
*
* Complete-through is never presented as final, and its absence is said plainly:
* a delivery cut before any of its period's days had ended holds rows for no
* whole day, which is different from holding none at all.
*/
function costAccountLine(account, options = {}) {
	const complete = account.completeThrough === null ? "no whole day yet" : `complete through ${account.completeThrough}`;
	return `${account.provider} ${account.accountId} · updated ${localInstant(account.capturedAt, options)} · ${complete}`;
}
/** Every account's line, in the order status reported them. */
function costCoverageLines(accounts, options = {}) {
	return accounts.map((account) => costAccountLine(account, options));
}
/**
* The two branches of a coverage answer, as functions of the pending value so
* the page's `Match` can narrow each without a cast. Coverage is its own
* request beside status, so it has its own asking, failed and answered
* states, and a page that rendered status's answer with coverage still pending
* has to keep following coverage until it comes.
*/
function coverageFailure(covered) {
	return covered === void 0 || covered.ok ? void 0 : covered.error;
}
function coverageAccounts(covered) {
	return covered?.ok === true ? covered.value.value.accounts : void 0;
}
/** Status labels distinguish current authority from retained registration metadata. */
function accountStatusView(state, unavailable, registered) {
	const current = !unavailable && state?.status === "signed_in";
	const contact = state?.registration?.contact;
	const hasCurrentEmail = current && state.account != null;
	return {
		registration: registered === true ? "Complete" : registered === false ? "Incomplete" : "Unavailable",
		connection: unavailable || state === void 0 || state.status === "storage_unavailable" || state.status === "configuration_unavailable" ? "Unavailable" : state.status === "signed_in" ? "Connected" : state.status === "reauthentication_required" ? "Authentication required" : "Disconnected",
		emailLabel: hasCurrentEmail ? "Authenticated email" : state?.account != null ? "Last authenticated account email" : contact?.source === "authenticated" ? "Last authenticated registration email" : contact?.source === "legacy" ? "Legacy registration email" : "Account email",
		email: state?.account?.email ?? contact?.email,
		profileLabel: contact?.source === "legacy" ? "Legacy registration profile" : current && contact?.current ? "Registration profile" : "Last authenticated registration profile",
		profile: contact?.profile,
		contactEmailLabel: contact?.source === "legacy" ? "Legacy registration email" : "Last authenticated registration email",
		contactEmail: state?.account != null && contact != null && !contact.current ? contact.email : void 0
	};
}
var NO_COST_DATA;
function init_status_view() {
	return (init_status_view = __esmMin((() => {
		init_instant_view();
		NO_COST_DATA = "no cost data collected";
	})))();
}
// src/request-on-mount.ts
function requestOnMount(request) {
	const [answer, setAnswer] = createSignal(void 0);
	onMount(() => {
		request().then((result) => {
			setAnswer(() => result);
		});
	});
	return answer;
}
function init_request_on_mount() {
	return (init_request_on_mount = __esmMin((() => {
		init_solid();
	})))();
}
// src/status-page.tsx
function problem(error) {
	return `${error.message} (while trying to ${error.attempted})`;
}
/** A store's state, said in the status vocabulary the primitives share. */
function statusOf(state) {
	return state === "open" ? "success" : "error";
}
/**
* The report itself.
*
* Inline rather than its own component, because it has one caller and would
* never have another: it is the body of this page, not a thing pages share.
*/
function report(value, covered) {
	return createComponent(Card, { get children() {
		return createComponent(DataList, { get children() {
			return [
				createComponent(DataRow, {
					label: "Answered by",
					get children() {
						return [
							memo(() => value.source),
							" ",
							memo(() => value.version)
						];
					}
				}),
				createComponent(DataRow, {
					label: "Durable store",
					get children() {
						return createComponent(StatusIndicator, {
							get status() {
								return statusOf(value.value.durableStore);
							},
							get children() {
								return value.value.durableStore;
							}
						});
					}
				}),
				createComponent(DataRow, {
					label: "Runtime store",
					get children() {
						return createComponent(StatusIndicator, {
							get status() {
								return statusOf(value.value.runtimeStore);
							},
							get children() {
								return value.value.runtimeStore;
							}
						});
					}
				}),
				createComponent(DataRow, {
					label: "Cost store",
					get children() {
						return createComponent(StatusIndicator, {
							get status() {
								return statusOf(value.value.costStore);
							},
							get children() {
								return value.value.costStore;
							}
						});
					}
				}),
				createComponent(Show, {
					get when() {
						return value.value.costAcquisition;
					},
					children: (state) => createComponent(DataRow, {
						label: "Cost acquisition",
						get children() {
							return createComponent(StatusIndicator, {
								get status() {
									return state() === "ready" ? "success" : "error";
								},
								get children() {
									return state();
								}
							});
						}
					})
				}),
				createComponent(DataRow, {
					label: "Local cost data",
					get children() {
						return createComponent(Switch, { get children() {
							return [
								createComponent(Match, {
									get when() {
										return covered() === void 0;
									},
									children: "asking"
								}),
								createComponent(Match, {
									get when() {
										return coverageFailure(covered());
									},
									children: (error) => (() => {
										var _el$ = _tmpl$$4();
										_el$.firstChild;
										insert(_el$, () => problem(error()), null);
										return _el$;
									})()
								}),
								createComponent(Match, {
									get when() {
										return coverageAccounts(covered());
									},
									children: (accounts) => createComponent(Show, {
										get when() {
											return accounts().length > 0;
										},
										fallback: NO_COST_DATA,
										get children() {
											return createComponent(For, {
												get each() {
													return costCoverageLines(accounts());
												},
												children: (line) => (() => {
													var _el$3 = _tmpl$2$3();
													insert(_el$3, line);
													return _el$3;
												})()
											});
										}
									})
								})
							];
						} });
					}
				}),
				createComponent(DataRow, {
					label: "Surface",
					get children() {
						return value.value.surface;
					}
				}),
				createComponent(DataRow, {
					label: "As of",
					get children() {
						return localInstant(value.asOf);
					}
				}),
				createComponent(DataRow, {
					label: "Provenance",
					get children() {
						return value.provenance;
					}
				})
			];
		} });
	} });
}
function StatusPage() {
	const account = useAccount();
	const selection = useWorkspaceSelection();
	const selectedWorkspace = () => {
		const selected = selection.target();
		return !selection.validTarget() ? "Invalid Workspace" : selected.kind === "local" ? "Local" : `Team ${selection.teamName(selected.teamId)}`;
	};
	const view = () => accountStatusView(account.state(), account.unavailable(), account.registered());
	const answer = requestOnMount(status);
	const covered = requestOnMount(coverage);
	const failure = () => {
		const result = answer();
		return result === void 0 || result.ok ? void 0 : result.error;
	};
	const answered = () => {
		const result = answer();
		return result?.ok === true ? result.value : void 0;
	};
	return (() => {
		var _el$4 = _tmpl$4$3(), _el$5 = _el$4.firstChild;
		_el$5.firstChild;
		insert(_el$4, createComponent(Card, { get children() {
			return [createComponent(DataList, { get children() {
				return [
					createComponent(DataRow, {
						label: "Selected Workspace",
						get children() {
							return selectedWorkspace();
						}
					}),
					createComponent(DataRow, {
						label: "Registration",
						get children() {
							return view().registration;
						}
					}),
					createComponent(DataRow, {
						label: "Account connection",
						get children() {
							return view().connection;
						}
					}),
					createComponent(DataRow, {
						get label() {
							return view().emailLabel;
						},
						get children() {
							return view().email ?? (account.unavailable() ? "Unavailable" : account.state() === void 0 ? "Reading saved account" : "No saved account email");
						}
					}),
					createComponent(Show, {
						get when() {
							return view().contactEmail;
						},
						children: (email) => createComponent(DataRow, {
							get label() {
								return view().contactEmailLabel;
							},
							get children() {
								return email();
							}
						})
					}),
					createComponent(Show, {
						get when() {
							return view().profile;
						},
						children: (profile) => createComponent(DataRow, {
							get label() {
								return view().profileLabel;
							},
							get children() {
								return [
									(() => {
										var _el$8 = _tmpl$5$3();
										_el$8.firstChild;
										insert(_el$8, () => profile().first_name || "Not supplied", null);
										return _el$8;
									})(),
									(() => {
										var _el$0 = _tmpl$6$3();
										_el$0.firstChild;
										insert(_el$0, () => profile().last_name || "Not supplied", null);
										return _el$0;
									})(),
									(() => {
										var _el$10 = _tmpl$7$2();
										_el$10.firstChild;
										insert(_el$10, () => profile().company || "Not supplied", null);
										return _el$10;
									})(),
									(() => {
										var _el$12 = _tmpl$8$2();
										_el$12.firstChild;
										insert(_el$12, () => profile().title || "Not supplied", null);
										return _el$12;
									})()
								];
							}
						})
					})
				];
			} }), createComponent(Show, {
				get when() {
					return account.unavailable();
				},
				get children() {
					return createComponent(Button, {
						type: "button",
						variant: "subtle",
						onClick: () => {
							account.read();
						},
						children: "Retry account state"
					});
				}
			})];
		} }), _el$5);
		insert(_el$5, createComponent(Switch, { get children() {
			return [
				createComponent(Match, {
					get when() {
						return answer() === void 0;
					},
					get children() {
						return _tmpl$3$3();
					}
				}),
				createComponent(Match, {
					get when() {
						return failure();
					},
					children: (error) => (() => {
						var _el$14 = _tmpl$9$2();
						_el$14.firstChild;
						insert(_el$14, () => problem(error()), null);
						return _el$14;
					})()
				}),
				createComponent(Match, {
					get when() {
						return answered();
					},
					children: (value) => report(value(), covered)
				})
			];
		} }), null);
		return _el$4;
	})();
}
var _tmpl$$4, _tmpl$2$3, _tmpl$3$3, _tmpl$4$3, _tmpl$5$3, _tmpl$6$3, _tmpl$7$2, _tmpl$8$2, _tmpl$9$2, status, coverage;
function init_status_page$1() {
	return (init_status_page$1 = __esmMin((() => {
		init_web();
		init_workspace_context();
		init_account_context();
		init_status_view();
		init_solid();
		init_src();
		init_components$2();
		init_daemon();
		init_instant_view();
		init_request_on_mount();
		_tmpl$$4 = /*#__PURE__*/ template(`<span>not answered: `);
		_tmpl$2$3 = /*#__PURE__*/ template(`<div>`);
		_tmpl$3$3 = /*#__PURE__*/ template(`<p>Asking the daemon.`);
		_tmpl$4$3 = /*#__PURE__*/ template(`<div class=status-page><section class=status-system><h2>System status`);
		_tmpl$5$3 = /*#__PURE__*/ template(`<div>First name: `);
		_tmpl$6$3 = /*#__PURE__*/ template(`<div>Last name: `);
		_tmpl$7$2 = /*#__PURE__*/ template(`<div>Company: `);
		_tmpl$8$2 = /*#__PURE__*/ template(`<div>Job title: `);
		_tmpl$9$2 = /*#__PURE__*/ template(`<p>The daemon did not answer: `);
		status = () => sendRequest({
			method: "GET",
			path: STATUS_PATH,
			schema: statusSchema,
			attempted: "read the daemon's status"
		});
		coverage = () => sendRequest({
			method: "GET",
			path: COST_COVERAGE_PATH,
			schema: costCoverageSchema,
			attempted: "read which accounts cost data is held for"
		});
	})))();
}
// src/team-publication-controls.ts
function publicationAction(status) {
	if (status === void 0 || "kind" in status.publication) return "blocked";
	const actions = status.publication.recovery.supportedActions;
	if (actions.includes("finish")) return "finish";
	if (actions.includes("resume")) return "resume";
	return actions.includes("prepare") ? "publish" : "blocked";
}
function initialPublicationSelection(review) {
	const selected = review.selections.filter((item) => item.selectedByDefault && !item.requiresExplicitChoice);
	return {
		reviewId: review.reviewId,
		reviewToken: review.reviewToken,
		selectAssertionIds: selected.map((item) => item.assertionId),
		valueChoices: selected.map((item) => ({
			assertionId: item.assertionId,
			values: item.values.filter((value) => value.selectedByDefault && !value.requiresExplicitChoice).map((value) => value.value)
		}))
	};
}
function choosePublicationAssertion(review, selection, assertionId, selected) {
	const item = review.selections.find((item) => item.assertionId === assertionId);
	if (item === void 0) return selection;
	const ids = selection.selectAssertionIds.filter((id) => id !== assertionId);
	const choices = selection.valueChoices.filter((choice) => choice.assertionId !== assertionId);
	if (selected) {
		ids.push(assertionId);
		choices.push({
			assertionId,
			values: item.newAssertion ? item.values.map((value) => value.value) : item.values.filter((value) => value.selectedByDefault && !value.requiresExplicitChoice).map((value) => value.value)
		});
	}
	return {
		...selection,
		selectAssertionIds: ids,
		valueChoices: choices
	};
}
function choosePublicationValue(selection, assertionId, value, selected) {
	return {
		...selection,
		valueChoices: selection.valueChoices.map((choice) => choice.assertionId !== assertionId ? choice : {
			assertionId,
			values: [...choice.values.filter((item) => item !== value), ...selected ? [value] : []]
		})
	};
}
/**
* What the publish review says before publishing moves the Team to
* oc-graph-1a, one sentence per entry, or null where it moves nothing.
*/
function publicationUpgradeWarning(ontology) {
	if (!ontology.upgrade) return null;
	const team = ontology.teamOntologyVersion;
	return [
		team === null ? "This Team has never been published to. Publishing makes oc-graph-1a its ontology version." : team === "oc-graph-1a" ? "The Team server asked for this upgrade to be confirmed. Publishing moves the Team to oc-graph-1a." : `This Team is on ${team}. Publishing moves it to oc-graph-1a.`,
		"Teammates on an older OpsCanvas lose access to the Team until they update to the latest release.",
		...ontology.omittedAssertions === null || ontology.omittedAssertions === 0 ? [] : [`The conversion leaves out ${String(ontology.omittedAssertions)} ${ontology.omittedAssertions === 1 ? "record" : "records"} the Team holds.`]
	];
}
/** The selection as sent, carrying the upgrade confirmation only where the review asks for one and it was given. */
function publicationRequest(review, selection, confirmed) {
	const { confirmsUpgrade: _dropped, ...rest } = selection;
	return review.ontology.upgrade && confirmed ? {
		...rest,
		confirmsUpgrade: true
	} : rest;
}
// src/team-sync-panel.tsx
function choiceExplanation(item) {
	return item.reasons.includes("both_sides") ? "Changed on this device and in the Team. Choose the values to share." : "No agreed version is available for comparison. Choose the values to share.";
}
function exclusionDescription(item) {
	return item.reason === "outside_v1" && item.message.endsWith(" is local only and can't be shared: its class or relation is not in the Team graph yet.") ? item.message.slice(0, -87) : item.message;
}
function omittedDescription(omitted) {
	return `The Team moved to oc-graph-1a, and its conversion left out ${String(omitted)} ${omitted === 1 ? "record" : "records"}.`;
}
function PublicationDetails(props) {
	return (() => {
		var _el$ = _tmpl$2$2(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$6 = _el$3.firstChild.nextSibling;
		_el$6.nextSibling;
		var _el$7 = _el$3.nextSibling, _el$1 = _el$7.firstChild.nextSibling, _el$10 = _el$1.nextSibling.nextSibling;
		_el$10.nextSibling;
		insert(_el$2, () => props.title);
		insert(_el$3, () => props.outcome.kind.replaceAll("_", " "), _el$6);
		insert(_el$3, () => localInstant(props.outcome.observedAt), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.outcome.message;
			},
			children: (message) => (() => {
				var _el$12 = _tmpl$3$2();
				insert(_el$12, message);
				return _el$12;
			})()
		}), _el$7);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.outcome.omittedAssertions;
			},
			children: (omitted) => (() => {
				var _el$13 = _tmpl$3$2();
				insert(_el$13, () => omittedDescription(omitted()));
				return _el$13;
			})()
		}), _el$7);
		insert(_el$7, () => props.outcome.attemptedBaseRevision ?? "unknown", _el$1);
		insert(_el$7, () => props.outcome.acceptedRevision ?? "not observed", _el$10);
		insert(_el$7, () => props.outcome.installedRevision ?? "none", null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.outcome.statusSaved === false;
			},
			get children() {
				return [_tmpl$$3(), createComponent(Show, {
					get when() {
						return props.outcome.statusFailure;
					},
					children: (failure) => (() => {
						var _el$14 = _tmpl$4$2();
						insert(_el$14, () => failure().message);
						return _el$14;
					})()
				})];
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.outcome.diagnostics;
			},
			get fallback() {
				return createComponent(Show, {
					get when() {
						return memo(() => !!(props.outcome.kind !== "published" && props.outcome.kind !== "download_required"))() && props.outcome.kind !== "nothing_to_publish";
					},
					get children() {
						return _tmpl$5$2();
					}
				});
			},
			children: (diagnostics) => [createComponent(Show, {
				get when() {
					return diagnostics().availability === "unavailable";
				},
				get children() {
					return _tmpl$5$2();
				}
			}), (() => {
				var _el$17 = _tmpl$6$2(), _el$19 = _el$17.firstChild.nextSibling;
				insert(_el$19, () => JSON.stringify(diagnostics(), null, 2));
				return _el$17;
			})()]
		}), null);
		return _el$;
	})();
}
function PublicationNotice(props) {
	const stale = () => props.outcome.kind === "stale_revision";
	const messages = {
		published: "Changes published to the Team.",
		download_required: "Changes were published. Download to update this local copy.",
		stale_revision: "Couldn’t publish because the Team has newer changes. Select Download, then review your changes and try again.",
		rejected: "The Team did not accept these changes.",
		conflicted: "These changes could not be published because they conflict with the Team.",
		expired: "This publication expired. Review your changes again.",
		needs_retry: "Publication was interrupted.",
		outcome_unknown: "Publication could not be confirmed. Check its status before trying again.",
		nothing_to_publish: "There are no changes to publish."
	};
	return [createComponent(Show, {
		get when() {
			return stale();
		},
		get fallback() {
			return (() => {
				var _el$21 = _tmpl$7$1(), _el$22 = _el$21.firstChild;
				insert(_el$22, () => props.outcome.message ?? messages[props.outcome.kind]);
				insert(_el$21, createComponent(Show, {
					get when() {
						return props.outcome.omittedAssertions;
					},
					children: (omitted) => (() => {
						var _el$23 = _tmpl$3$2();
						insert(_el$23, () => omittedDescription(omitted()));
						return _el$23;
					})()
				}), null);
				createRenderEffect(() => setAttribute(_el$21, "role", props.outcome.kind === "published" || props.outcome.kind === "nothing_to_publish" ? "status" : "alert"));
				return _el$21;
			})();
		},
		get children() {
			return createComponent(Show, {
				get when() {
					return props.dismissStaleError;
				},
				children: (dismiss) => createComponent(Alert, {
					dismissLabel: "Dismiss publication error",
					get onDismiss() {
						return dismiss();
					},
					get children() {
						return messages.stale_revision;
					}
				})
			});
		}
	}), createComponent(Show, {
		get when() {
			return props.outcome.statusSaved === false;
		},
		get children() {
			return [_tmpl$$3(), createComponent(Show, {
				get when() {
					return props.outcome.statusFailure;
				},
				children: (failure) => (() => {
					var _el$24 = _tmpl$4$2();
					insert(_el$24, () => failure().message);
					return _el$24;
				})()
			})];
		}
	})];
}
function TeamSyncPanel(props) {
	const scope = props.scope;
	const [status, setStatus] = createSignal();
	const [latest, setLatest] = createSignal();
	const [review, setReview] = createSignal();
	const [selection, setSelection] = createSignal();
	const [busy, setBusy] = createSignal(false);
	const [problem, setProblem] = createSignal();
	const [statusFailure, setStatusFailure] = createSignal();
	const [loadingStatus, setLoadingStatus] = createSignal(false);
	const [validated, setValidated] = createSignal(false);
	const [checking, setChecking] = createSignal(false);
	const [upgradeConfirmed, setUpgradeConfirmed] = createSignal(false);
	const [immediate, setImmediate] = createSignal();
	const [staleErrorDismissed, setStaleErrorDismissed] = createSignal(false);
	const [immediateFailure, setImmediateFailure] = createSignal();
	const [immediateObservedAt, setImmediateObservedAt] = createSignal();
	const [copyMessage, setCopyMessage] = createSignal();
	const [showExclusions, setShowExclusions] = createSignal(false);
	let alive = true;
	let validationSequence = 0;
	let statusSequence = 0;
	const current = () => alive && scope.current();
	onCleanup(() => {
		alive = false;
		props.showRevision(void 0);
		props.showDownloadRecovery?.(void 0);
	});
	const placementConflict = () => {
		const conflict = status()?.placementConflict;
		const remote = latest();
		return conflict !== void 0 && remote?.kind === "available" && BigInt(remote.revision) > BigInt(conflict.revision) ? void 0 : conflict;
	};
	createEffect(() => {
		const current = status();
		if (current?.download.kind === "available" || current?.download.kind === "none") {
			const attempt = current.download.kind === "available" ? current.download.observation : void 0;
			const successful = attempt?.outcome.code === "downloaded" || attempt?.outcome.code === "downloaded_with_unapplied_values";
			props.showDownloadRecovery?.({
				observedAt: current.asOf,
				placementConflict: placementConflict(),
				completedDownloadAt: successful ? attempt.completedAt : void 0
			});
		}
	});
	function clearReview() {
		validationSequence += 1;
		setReview(void 0);
		setSelection(void 0);
		setValidated(false);
		setChecking(false);
		setShowExclusions(false);
	}
	const matchingCopy = (copy) => copy.storeGeneration === scope.storeGeneration && workspaceKey(copy.workspace) === workspaceKey(scope.workspace);
	async function readStatus(options = {}) {
		if (!current()) return;
		const sequence = ++statusSequence;
		if (!options.preserveReview) clearReview();
		if (options.checkLatest) setLatest(void 0);
		setLoadingStatus(true);
		setStatusFailure(void 0);
		setCopyMessage(void 0);
		try {
			const result = await scope.send({
				method: "GET",
				path: options.checkLatest ? `${TEAM_SYNC_STATUS_PATH}?checkLatest=1` : TEAM_SYNC_STATUS_PATH,
				schema: teamSyncStatusSchema,
				attempted: "read Team synchronization status"
			});
			if (!current()) return;
			const ownsStatus = sequence === statusSequence;
			if (!result.ok || !matchingCopy(result.value.copy)) {
				const failure = result.ok ? {
					code: "workspace_unavailable",
					message: "This Team copy changed. Open the Team again."
				} : {
					code: result.error.code,
					message: options.checkLatest ? `Couldn’t check the latest Team revision. ${result.error.message}` : result.error.message
				};
				if (options.checkLatest) setLatest({
					kind: "unavailable",
					failure
				});
				if (ownsStatus) {
					setStatusFailure(failure);
					setStatus(void 0);
				}
				return;
			}
			if (options.checkLatest) setLatest(result.value.latest ?? {
				kind: "unavailable",
				failure: {
					code: "workspace_unavailable",
					message: "Couldn’t check the latest Team revision."
				}
			});
			if (ownsStatus) setStatus(result.value);
		} finally {
			if (current() && sequence === statusSequence) setLoadingStatus(false);
		}
	}
	let pendingEntryCheck = true;
	createEffect(on(() => props.refreshSequence, () => {
		const checkLatest = pendingEntryCheck;
		pendingEntryCheck = false;
		readStatus({ checkLatest });
	}));
	onMount(() => {
		const refreshSummary = () => {
			if (document.visibilityState === "hidden" || busy() || loadingStatus()) return;
			readStatus({ preserveReview: true });
		};
		window.addEventListener("focus", refreshSummary);
		document.addEventListener("visibilitychange", refreshSummary);
		onCleanup(() => {
			window.removeEventListener("focus", refreshSummary);
			document.removeEventListener("visibilitychange", refreshSummary);
		});
	});
	let publishRequested = publishReviewRequested(window.history.state);
	if (publishRequested) schedulePublishReviewRelease(window.history);
	createEffect(() => {
		if (!publishRequested || status() === void 0 || loadingStatus()) return;
		publishRequested = false;
		if (action() === "publish" && (work()?.count ?? 0) > 0) prepare();
	});
	const work = () => {
		const value = status()?.unpublishedWork;
		return value?.kind === "available" ? value : void 0;
	};
	const localRevision = () => {
		const baseline = status()?.baseline;
		return baseline?.kind === "available" ? baseline.installed?.revision ?? "None" : "Unknown";
	};
	const download = () => {
		const value = status()?.download;
		return value?.kind === "available" ? value.observation : void 0;
	};
	const publication = () => {
		const value = status()?.publication;
		return value !== void 0 && !("kind" in value) ? value : void 0;
	};
	const publicationObservation = () => {
		const value = publication()?.observation;
		return value?.kind === "available" ? value.outcome : void 0;
	};
	const retainedRecovery = () => {
		const value = publication()?.recovery;
		return value !== void 0 && value.kind !== "no_attempt" && value.kind !== "unreadable" ? value : void 0;
	};
	const latestOutcome = () => {
		const recovery = retainedRecovery();
		return immediate() ?? publicationObservation() ?? (recovery?.kind === "terminal" ? recovery.outcome : void 0);
	};
	const publicationNotice = () => {
		const outcome = latestOutcome();
		if (outcome === void 0) return void 0;
		const recovery = retainedRecovery();
		const baseline = status()?.baseline;
		const revision = baseline?.kind === "available" ? baseline.installed?.revision : void 0;
		if (outcome.kind === "stale_revision" && (placementConflict() !== void 0 || outcome.statusSaved !== false && outcome.currentRevision !== null && revision !== void 0 && BigInt(revision) >= BigInt(outcome.currentRevision))) return void 0;
		if (immediate() !== void 0) return outcome;
		if (recovery?.kind === "pending_upload" || recovery?.kind === "accepted_receipt") return void 0;
		return outcome.kind !== "published" && outcome.kind !== "nothing_to_publish" || outcome.statusSaved === false ? outcome : void 0;
	};
	const showStaleError = () => publicationNotice()?.kind === "stale_revision" && !staleErrorDismissed();
	const sectionFailures = () => {
		const value = status();
		if (value === void 0) return [];
		const failed = [
			value.baseline,
			value.download,
			value.publication,
			value.unpublishedWork
		].flatMap((section) => "kind" in section && section.kind === "unavailable" ? [section.failure.message] : []);
		const state = publication();
		if (state?.observation.kind === "unreadable") failed.push(state.observation.failure.message);
		if (state?.recovery.kind === "unreadable") failed.push(state.recovery.failure.message);
		return failed;
	};
	const action = () => publicationAction(status());
	const knownStale = () => {
		const baseline = status()?.baseline;
		const revision = review()?.baseline.revision ?? (baseline?.kind === "available" ? baseline.installed?.revision : void 0);
		const downloadedRevision = download()?.verifiedRevision;
		return revision !== void 0 && [
			teamRevision(),
			downloadedRevision,
			latestOutcome()?.currentRevision,
			publicationObservation()?.currentRevision
		].some((remote) => remote != null && BigInt(remote) > BigInt(revision));
	};
	function change(next) {
		setSelection(next);
		setValidated(false);
		setProblem(void 0);
	}
	async function prepare() {
		if (busy() || loadingStatus() || !current() || knownStale()) return;
		clearReview();
		setProblem(void 0);
		setShowExclusions(true);
		const unpublished = work();
		if (unpublished !== void 0 && unpublished.count > 0 && unpublished.count === unpublished.excludedCount) return;
		const capturedStatus = statusSequence;
		setBusy(true);
		try {
			const result = await scope.send({
				method: "POST",
				path: TEAM_PUBLICATION_PREPARE_PATH,
				body: {},
				schema: teamPublicationReviewSchema,
				attempted: "review unpublished Team changes"
			});
			if (!current() || capturedStatus !== statusSequence) return;
			if (!result.ok) {
				setProblem(result.error.message);
				return;
			}
			if (!matchingCopy(result.value.copy) || result.value.accountContext !== scope.accountContext) {
				setProblem("This Team review belongs to a different account or copy. Open the Team again.");
				return;
			}
			setReview(result.value);
			setSelection(initialPublicationSelection(result.value));
			setUpgradeConfirmed(false);
		} finally {
			if (current()) setBusy(false);
		}
	}
	async function validate(chosen, sequence) {
		try {
			const result = await scope.send({
				method: "POST",
				path: TEAM_PUBLICATION_VALIDATE_PATH,
				body: chosen,
				schema: teamPublicationValidationSchema,
				attempted: "check the selected publication changes"
			});
			if (!current() || sequence !== validationSequence || selection() !== chosen) return;
			if (!result.ok) {
				setProblem(result.error.message);
				if (["stale_review_token", "review_expired"].includes(result.error.code)) clearReview();
				return;
			}
			setValidated(result.value.kind === "ready");
			if (result.value.kind === "nothing_to_publish") setProblem("The selection contains no changes to publish.");
		} finally {
			if (current() && sequence === validationSequence) setChecking(false);
		}
	}
	createEffect(() => {
		const chosen = selection();
		const sequence = ++validationSequence;
		setValidated(false);
		setChecking(false);
		if (chosen === void 0 || chosen.selectAssertionIds.length === 0) return;
		setChecking(true);
		validate(chosen, sequence);
	});
	async function publish() {
		const operation = action();
		const held = review();
		const chosen = selection();
		if (!current() || busy() || loadingStatus() || operation === "blocked" || operation === "publish" && (knownStale() || !validated() || chosen === void 0 || held === void 0 || held.ontology.upgrade && !upgradeConfirmed())) return;
		setBusy(true);
		setProblem(void 0);
		setImmediate(void 0);
		setImmediateFailure(void 0);
		setImmediateObservedAt(void 0);
		statusSequence += 1;
		try {
			const result = await scope.send({
				method: "POST",
				path: operation === "publish" ? TEAM_PUBLICATION_SUBMIT_PATH : TEAM_PUBLICATION_RESUME_PATH,
				body: operation === "publish" && held !== void 0 && chosen !== void 0 ? publicationRequest(held, chosen, upgradeConfirmed()) : {},
				schema: teamPublicationOutcomeSchema,
				uncertainMutationDelivery: true,
				timeoutMs: 12e4,
				attempted: operation === "publish" ? "publish reviewed Team changes" : "recover the retained Team publication"
			});
			if (!current()) return;
			setImmediateObservedAt((/* @__PURE__ */ new Date()).toISOString());
			clearReview();
			if (result.ok) {
				setStaleErrorDismissed(false);
				setImmediate(result.value);
			} else {
				setProblem(result.error.message);
				setImmediateFailure({
					code: result.error.code,
					message: result.error.message,
					...result.error.requestOutcome === void 0 ? {} : { requestOutcome: result.error.requestOutcome }
				});
			}
			await readStatus();
		} finally {
			if (current()) setBusy(false);
		}
	}
	async function copyPrompt() {
		const snapshot = status();
		const publication = immediate();
		const publicationFailure = immediateFailure();
		const failedStatus = statusFailure();
		if (!current() || scope.workspace.kind !== "team" || scope.storeGeneration === null || snapshot === void 0 && publication === void 0 && publicationFailure === void 0) return;
		try {
			await navigator.clipboard.writeText(teamSyncRecoveryPrompt({
				copy: {
					workspace: scope.workspace,
					storeGeneration: scope.storeGeneration
				},
				observedAt: immediateObservedAt() ?? (/* @__PURE__ */ new Date()).toISOString(),
				...snapshot === void 0 ? {} : { savedStatus: snapshot },
				...publication === void 0 ? {} : { immediatePublication: publication },
				...publicationFailure === void 0 ? {} : { immediatePublicationFailure: publicationFailure },
				...failedStatus === void 0 ? {} : { statusFailure: failedStatus }
			}));
			if (current()) setCopyMessage("Prompt copied.");
		} catch (cause) {
			if (current()) setCopyMessage(`Could not copy the prompt: ${cause instanceof Error ? cause.message : String(cause)}`);
		}
	}
	const teamRevision = () => {
		const remote = latest();
		if (remote?.kind !== "available") return void 0;
		const installed = status()?.baseline;
		if (installed?.kind === "available" && installed.installed !== null && BigInt(remote.revision) < BigInt(installed.installed.revision)) return void 0;
		return remote.revision;
	};
	const revisionFailure = () => {
		const remote = latest();
		return remote?.kind === "unavailable" ? remote.failure : void 0;
	};
	props.showRevision((() => {
		var _el$25 = _tmpl$9$1();
		insert(_el$25, createComponent(Show, {
			get when() {
				return status();
			},
			get children() {
				var _el$26 = _tmpl$8$1(), _el$29 = _el$26.firstChild.nextSibling.nextSibling;
				insert(_el$29, localRevision);
				return _el$26;
			}
		}), null);
		insert(_el$25, createComponent(Show, {
			get when() {
				return teamRevision();
			},
			children: (revision) => (() => {
				var _el$30 = _tmpl$0$1(), _el$33 = _el$30.firstChild.nextSibling.nextSibling;
				insert(_el$33, revision);
				return _el$30;
			})()
		}), null);
		insert(_el$25, createComponent(Show, {
			get when() {
				return revisionFailure();
			},
			children: (failure) => (() => {
				var _el$34 = _tmpl$1$1();
				insert(_el$34, () => failure().message);
				return _el$34;
			})()
		}), null);
		return _el$25;
	})());
	return (() => {
		var _el$35 = _tmpl$17(), _el$36 = _el$35.firstChild, _el$37 = _el$36.firstChild;
		_el$37.firstChild;
		var _el$42 = _el$36.nextSibling, _el$49 = _el$42.nextSibling, _el$51 = _el$49.firstChild.nextSibling;
		insert(_el$37, () => props.teamName, null);
		insert(_el$35, createComponent(Show, {
			get when() {
				return problem();
			},
			children: (message) => (() => {
				var _el$52 = _tmpl$4$2();
				insert(_el$52, message);
				return _el$52;
			})()
		}), _el$42);
		insert(_el$35, createComponent(Show, {
			get when() {
				return memo(() => statusFailure() !== revisionFailure())() && statusFailure();
			},
			children: (failure) => (() => {
				var _el$53 = _tmpl$4$2();
				insert(_el$53, () => failure().message);
				return _el$53;
			})()
		}), _el$42);
		insert(_el$35, createComponent(Show, {
			get when() {
				return loadingStatus();
			},
			get children() {
				return _tmpl$10();
			}
		}), _el$42);
		insert(_el$35, createComponent(Show, {
			get when() {
				return status();
			},
			get fallback() {
				return createComponent(Show, {
					get when() {
						return !loadingStatus();
					},
					get children() {
						return _tmpl$18();
					}
				});
			},
			get children() {
				return [createComponent(For, {
					get each() {
						return sectionFailures();
					},
					children: (failure) => (() => {
						var _el$55 = _tmpl$4$2();
						insert(_el$55, failure);
						return _el$55;
					})()
				}), (() => {
					var _el$40 = _tmpl$11(), _el$41 = _el$40.firstChild;
					insert(_el$41, (() => {
						var _c$ = memo(() => work() === void 0);
						return () => _c$() ? "Unpublished changes: unknown" : memo(() => work()?.count === 0)() ? "No unpublished changes" : `Review changes to check ${String(work()?.count)} unpublished ${work()?.count === 1 ? "fact" : "facts"}.`;
					})());
					return _el$40;
				})()];
			}
		}), _el$42);
		insert(_el$42, createComponent(Button, {
			type: "button",
			get variant() {
				return review() !== void 0 || action() !== "publish" ? "subtle" : "primary";
			},
			get disabled() {
				return busy() || loadingStatus() || !current() || knownStale() || review() !== void 0 || work()?.count === 0 || action() !== "publish" && (work()?.excludedCount ?? 0) === 0;
			},
			onClick: () => {
				prepare();
			},
			get children() {
				return busy() && review() === void 0 ? "Working…" : "Review changes";
			}
		}), null);
		insert(_el$42, createComponent(Show, {
			get when() {
				return action() === "finish" || action() === "resume";
			},
			get children() {
				return createComponent(Button, {
					type: "button",
					get disabled() {
						return busy() || loadingStatus() || !current();
					},
					onClick: () => {
						publish();
					},
					get children() {
						return memo(() => !!busy())() ? "Working…" : action() === "finish" ? "Finish publication" : "Resume publication";
					}
				});
			}
		}), null);
		insert(_el$35, createComponent(Show, {
			get when() {
				return publication()?.recovery.kind === "pending_upload";
			},
			get children() {
				return _tmpl$12();
			}
		}), _el$49);
		insert(_el$35, createComponent(Show, {
			get when() {
				return publication()?.recovery.kind === "accepted_receipt";
			},
			get children() {
				return _tmpl$13();
			}
		}), _el$49);
		insert(_el$35, createComponent(Show, {
			get when() {
				return memo(() => !!(placementConflict() === void 0 && !showStaleError()))() && (knownStale() || publication()?.recovery.supportedActions.includes("download"));
			},
			get children() {
				return _tmpl$14();
			}
		}), _el$49);
		insert(_el$35, createComponent(Show, {
			get when() {
				return publicationNotice();
			},
			children: (outcome) => createComponent(PublicationNotice, {
				get outcome() {
					return outcome();
				},
				get dismissStaleError() {
					return showStaleError() ? () => setStaleErrorDismissed(true) : void 0;
				}
			})
		}), _el$49);
		insert(_el$35, createComponent(Show, {
			get when() {
				return memo(() => !!(showExclusions() && review() === void 0))() && (work()?.excludedCount ?? 0) > 0;
			},
			get children() {
				var _el$46 = _tmpl$16();
				_el$46.firstChild;
				insert(_el$46, createComponent(For, {
					get each() {
						return work()?.exclusions ?? [];
					},
					children: (item) => (() => {
						var _el$56 = _tmpl$3$2();
						insert(_el$56, () => exclusionDescription(item));
						return _el$56;
					})()
				}), null);
				insert(_el$46, createComponent(Show, {
					get when() {
						return work()?.exclusionsTruncated;
					},
					get children() {
						return _tmpl$15();
					}
				}), null);
				return _el$46;
			}
		}), _el$49);
		insert(_el$35, createComponent(Show, {
			get when() {
				return review();
			},
			children: (held) => (() => {
				var _el$57 = _tmpl$22(), _el$58 = _el$57.firstChild;
				_el$58.firstChild;
				var _el$68 = _el$58.nextSibling;
				insert(_el$58, () => held().baseline.revision, null);
				insert(_el$57, createComponent(Show, {
					get when() {
						return held().exclusions.length > 0;
					},
					get children() {
						var _el$60 = _tmpl$20(), _el$61 = _el$60.firstChild, _el$62 = _el$61.firstChild, _el$64 = _el$62.nextSibling;
						_el$64.nextSibling;
						var _el$65 = _el$61.nextSibling;
						insert(_el$61, () => held().exclusions.length, _el$62);
						insert(_el$61, () => held().exclusions.length === 1 ? "fact stays" : "facts stay", _el$64);
						insert(_el$65, createComponent(Show, {
							get when() {
								return held().exclusions.some((item) => item.reason === "outside_v1");
							},
							get children() {
								return _tmpl$19();
							}
						}), null);
						insert(_el$65, createComponent(For, {
							get each() {
								return held().exclusions;
							},
							children: (item) => (() => {
								var _el$69 = _tmpl$3$2();
								insert(_el$69, () => exclusionDescription(item));
								return _el$69;
							})()
						}), null);
						return _el$60;
					}
				}), _el$68);
				insert(_el$57, createComponent(For, {
					get each() {
						return held().blockedRemovals ?? [];
					},
					children: (message) => (() => {
						var _el$70 = _tmpl$1$1();
						insert(_el$70, message);
						return _el$70;
					})()
				}), _el$68);
				insert(_el$57, createComponent(For, {
					get each() {
						return held().selections;
					},
					children: (item) => (() => {
						var _el$71 = _tmpl$24(), _el$73 = _el$71.firstChild.firstChild, _el$74 = _el$73.firstChild;
						_el$74.nextSibling;
						_el$74.addEventListener("change", (event) => {
							const selected = selection();
							if (selected) change(choosePublicationAssertion(held(), selected, item.assertionId, event.currentTarget.checked));
						});
						insert(_el$73, () => item.label, null);
						insert(_el$71, createComponent(Show, {
							get when() {
								return memo(() => !!!item.newAssertion)() && item.requiresExplicitChoice;
							},
							get children() {
								var _el$76 = _tmpl$3$2();
								insert(_el$76, () => choiceExplanation(item));
								return _el$76;
							}
						}), null);
						insert(_el$71, createComponent(Show, {
							get when() {
								return item.newAssertion;
							},
							get fallback() {
								return createComponent(For, {
									get each() {
										return item.values.filter((value) => value.value !== "evidence" || value.requiresExplicitChoice);
									},
									children: (value) => (() => {
										var _el$78 = _tmpl$27(), _el$79 = _el$78.firstChild, _el$80 = _el$79.nextSibling, _el$81 = _el$80.firstChild;
										_el$79.addEventListener("change", (event) => {
											const selected = selection();
											if (selected) change(choosePublicationValue(selected, item.assertionId, value.value, event.currentTarget.checked));
										});
										insert(_el$81, () => VALUE_LABELS[value.value] ?? value.value);
										insert(_el$80, createComponent(Show, {
											get when() {
												return value.value === "evidence";
											},
											get fallback() {
												return [(() => {
													var _el$86 = _tmpl$28();
													_el$86.firstChild;
													insert(_el$86, () => value.local, null);
													return _el$86;
												})(), (() => {
													var _el$88 = _tmpl$29();
													_el$88.firstChild;
													insert(_el$88, () => value.team, null);
													return _el$88;
												})()];
											},
											get children() {
												return [(() => {
													var _el$82 = _tmpl$25();
													_el$82.firstChild;
													insert(_el$82, () => value.local, null);
													return _el$82;
												})(), (() => {
													var _el$84 = _tmpl$26();
													_el$84.firstChild;
													insert(_el$84, () => value.team, null);
													return _el$84;
												})()];
											}
										}), null);
										createRenderEffect(() => _el$79.disabled = !selection()?.selectAssertionIds.includes(item.assertionId));
										createRenderEffect(() => _el$79.checked = selection()?.valueChoices.find((choice) => choice.assertionId === item.assertionId)?.values.includes(value.value) ?? false);
										return _el$78;
									})()
								});
							},
							get children() {
								return createComponent(Show, {
									get when() {
										return item.values.some((value) => value.value !== "evidence");
									},
									get children() {
										var _el$77 = _tmpl$23();
										insert(_el$77, createComponent(For, {
											get each() {
												return item.values.filter((value) => value.value !== "evidence");
											},
											children: (value) => (() => {
												var _el$90 = _tmpl$30(), _el$91 = _el$90.firstChild, _el$92 = _el$91.nextSibling;
												insert(_el$91, () => VALUE_LABELS[value.value] ?? value.value);
												insert(_el$92, () => value.local);
												return _el$90;
											})()
										}));
										return _el$77;
									}
								});
							}
						}), null);
						createRenderEffect(() => _el$71.disabled = busy());
						createRenderEffect(() => _el$74.checked = selection()?.selectAssertionIds.includes(item.assertionId) ?? false);
						return _el$71;
					})()
				}), _el$68);
				insert(_el$57, createComponent(Show, {
					get when() {
						return publicationUpgradeWarning(held().ontology);
					},
					children: (warning) => (() => {
						var _el$93 = _tmpl$31(), _el$94 = _el$93.firstChild, _el$95 = _el$94.firstChild;
						insert(_el$93, createComponent(For, {
							get each() {
								return warning();
							},
							children: (sentence) => (() => {
								var _el$96 = _tmpl$3$2();
								insert(_el$96, sentence);
								return _el$96;
							})()
						}), _el$94);
						_el$95.addEventListener("change", (event) => {
							setUpgradeConfirmed(event.currentTarget.checked);
						});
						createRenderEffect(() => _el$95.disabled = busy());
						createRenderEffect(() => _el$95.checked = upgradeConfirmed());
						return _el$93;
					})()
				}), _el$68);
				insert(_el$57, createComponent(Show, {
					get when() {
						return checking();
					},
					get children() {
						return _tmpl$21();
					}
				}), _el$68);
				insert(_el$68, createComponent(Show, {
					get when() {
						return action() === "publish";
					},
					get children() {
						return createComponent(Button, {
							type: "button",
							get disabled() {
								return busy() || loadingStatus() || !current() || knownStale() || !validated() || checking() || held().ontology.upgrade && !upgradeConfirmed();
							},
							onClick: () => {
								publish();
							},
							get children() {
								return memo(() => !!busy())() ? "Publishing…" : `Publish ${String(selection()?.selectAssertionIds.length ?? 0)} ${selection()?.selectAssertionIds.length === 1 ? "fact" : "facts"}`;
							}
						});
					}
				}), null);
				insert(_el$68, createComponent(Button, {
					type: "button",
					variant: "subtle",
					get disabled() {
						return busy();
					},
					onClick: clearReview,
					children: "Cancel review"
				}), null);
				return _el$57;
			})()
		}), _el$49);
		insert(_el$51, createComponent(Show, {
			get when() {
				return status();
			},
			children: (snapshot) => [(() => {
				var _el$97 = _tmpl$32();
				_el$97.firstChild;
				insert(_el$97, () => localInstant(snapshot().asOf), null);
				return _el$97;
			})(), createComponent(Show, {
				get when() {
					return download();
				},
				children: (value) => (() => {
					var _el$99 = _tmpl$33(), _el$101 = _el$99.firstChild.nextSibling, _el$103 = _el$101.nextSibling.nextSibling;
					insert(_el$101, () => value().outcome.message);
					insert(_el$103, () => JSON.stringify(value(), null, 2));
					return _el$99;
				})()
			})]
		}), null);
		insert(_el$51, createComponent(Show, {
			get when() {
				return latestOutcome();
			},
			children: (outcome) => createComponent(PublicationDetails, {
				title: "Last publication",
				get outcome() {
					return outcome();
				}
			})
		}), null);
		insert(_el$51, createComponent(Show, {
			get when() {
				return retainedRecovery();
			},
			children: (recovery) => (() => {
				var _el$104 = _tmpl$34();
				_el$104.firstChild;
				insert(_el$104, () => localInstant(recovery().createdAt), null);
				return _el$104;
			})()
		}), null);
		insert(_el$51, createComponent(Show, {
			get when() {
				return publication();
			},
			children: (value) => (() => {
				var _el$106 = _tmpl$35(), _el$108 = _el$106.firstChild.nextSibling;
				insert(_el$108, () => JSON.stringify(value(), null, 2));
				return _el$106;
			})()
		}), null);
		insert(_el$51, createComponent(Button, {
			type: "button",
			variant: "subtle",
			get disabled() {
				return busy() || loadingStatus() || status() === void 0 && immediate() === void 0 && immediateFailure() === void 0 || !current();
			},
			onClick: () => {
				copyPrompt();
			},
			children: "Copy prompt for my agent"
		}), null);
		insert(_el$51, createComponent(Show, {
			get when() {
				return copyMessage();
			},
			children: (text) => (() => {
				var _el$109 = _tmpl$1$1();
				insert(_el$109, text);
				return _el$109;
			})()
		}), null);
		createRenderEffect(() => setAttribute(_el$35, "aria-label", `Share topology with ${props.teamName}`));
		return _el$35;
	})();
}
var _tmpl$$3, _tmpl$2$2, _tmpl$3$2, _tmpl$4$2, _tmpl$5$2, _tmpl$6$2, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, _tmpl$15, _tmpl$16, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21, _tmpl$22, _tmpl$23, _tmpl$24, _tmpl$25, _tmpl$26, _tmpl$27, _tmpl$28, _tmpl$29, _tmpl$30, _tmpl$31, _tmpl$32, _tmpl$33, _tmpl$34, _tmpl$35, VALUE_LABELS;
function init_team_sync_panel() {
	return (init_team_sync_panel = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components$2();
		init_instant_view();
		init_landing();
		_tmpl$$3 = /*#__PURE__*/ template(`<p role=alert>This outcome was not saved. Reload the Teams page before trying again.`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<div class=team-publication-outcome><h4></h4><p>Publication: <!> · Observed </p><p>Attempted base: <!> · Accepted revision: <!> · Local revision: `);
		_tmpl$3$2 = /*#__PURE__*/ template(`<p>`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<p>Additional error details were not provided.`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<details><summary>Structured publication diagnostics</summary><pre>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<div class=team-publication-notice><p>`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<p class=team-copy-revision-row><span>Local revision:</span> <span>`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<div class=team-copy-revision>`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<p class=team-copy-revision-row role=status><span>Team revision:</span> <span>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<p role=status>`);
		_tmpl$10 = /*#__PURE__*/ template(`<p role=status>Reading Team synchronization status…`);
		_tmpl$11 = /*#__PURE__*/ template(`<div class=team-sync-summary><p class=team-sync-count>`);
		_tmpl$12 = /*#__PURE__*/ template(`<p>A publication is unfinished. Resume publication to continue.`);
		_tmpl$13 = /*#__PURE__*/ template(`<p>Your changes are shared. Finish publication to update this local copy.`);
		_tmpl$14 = /*#__PURE__*/ template(`<p>Select Download before reviewing or publishing changes.`);
		_tmpl$15 = /*#__PURE__*/ template(`<p>Only the first 20 publication exclusions are shown.`);
		_tmpl$16 = /*#__PURE__*/ template(`<div class=team-publication-exclusions><h4>Facts that will stay local`);
		_tmpl$17 = /*#__PURE__*/ template(`<section class=team-sync-panel><div class=team-sync-heading><h4>Share topology with </h4></div><div class=team-sync-actions></div><details class=team-sync-details><summary>Sync details and help</summary><div class=team-sync-detail-content>`);
		_tmpl$18 = /*#__PURE__*/ template(`<p>Team synchronization status unavailable.`);
		_tmpl$19 = /*#__PURE__*/ template(`<p>Some fact types are not supported by Team sharing yet. These stay on this device until support is added.`);
		_tmpl$20 = /*#__PURE__*/ template(`<details class=team-publication-exclusions><summary> <!> local</summary><div class=team-sync-detail-content>`);
		_tmpl$21 = /*#__PURE__*/ template(`<p>Checking selected changes…`);
		_tmpl$22 = /*#__PURE__*/ template(`<div class=team-publication-review><h4>Review changes against revision </h4><div class=team-sync-actions>`);
		_tmpl$23 = /*#__PURE__*/ template(`<dl class=team-publication-new-values>`);
		_tmpl$24 = /*#__PURE__*/ template(`<fieldset><legend><label><input type=checkbox> `);
		_tmpl$25 = /*#__PURE__*/ template(`<span>If selected: `);
		_tmpl$26 = /*#__PURE__*/ template(`<span>If skipped: `);
		_tmpl$27 = /*#__PURE__*/ template(`<label class=team-publication-value><input type=checkbox><span class=team-publication-value-text><span>`);
		_tmpl$28 = /*#__PURE__*/ template(`<span>This device: `);
		_tmpl$29 = /*#__PURE__*/ template(`<span>Team: `);
		_tmpl$30 = /*#__PURE__*/ template(`<div><dt></dt><dd>`);
		_tmpl$31 = /*#__PURE__*/ template(`<div class=team-publication-upgrade role=alert><label><input type=checkbox> Move the Team to oc-graph-1a when I publish`);
		_tmpl$32 = /*#__PURE__*/ template(`<p>Observed: `);
		_tmpl$33 = /*#__PURE__*/ template(`<details><summary>Last download</summary><p></p><p>Saved summary, up to 20 conflicts.</p><pre>`);
		_tmpl$34 = /*#__PURE__*/ template(`<p>Publication started: `);
		_tmpl$35 = /*#__PURE__*/ template(`<details><summary>Technical publication records</summary><pre>`);
		VALUE_LABELS = {
			name: "Name",
			aliases: "Alternate names",
			evidence: "Include additional citations",
			remoteUrl: "Repository URL",
			hasCode: "Holds code",
			hasIaC: "Holds infrastructure as code",
			hasPipelines: "Holds Pipelines",
			applicationName: "Application",
			logicalServiceName: "Service",
			environmentTier: "Environment tier",
			root: "Root directory",
			appliedWith: "Applied with"
		};
	})))();
}
// src/team-download-button.tsx
function TeamDownloadButton(props) {
	const [busy, setBusy] = createSignal(false);
	const [checkingStatus, setCheckingStatus] = createSignal(false);
	const [presentation, setPresentation] = createSignal();
	const [dismissedConflict, setDismissedConflict] = createSignal();
	let alive = true;
	let operationSequence = 0;
	let generationSequence = 0;
	onCleanup(() => {
		alive = false;
	});
	createEffect(on(() => [
		props.accountContext,
		props.teamId,
		props.connected
	], (current, previous) => {
		if (previous !== void 0 && current.every((value, index) => value === previous[index])) return;
		operationSequence += 1;
		setBusy(false);
		setCheckingStatus(false);
		setPresentation(void 0);
		setDismissedConflict(void 0);
	}));
	createEffect(on(() => props.storeGeneration, (generation, previous) => {
		if (generation === previous) return;
		generationSequence += 1;
		setPresentation(void 0);
		setDismissedConflict(void 0);
	}, { defer: true }));
	const available = () => alive && props.connected && props.accountContext !== null;
	const currentPresentation = () => {
		const value = presentation();
		const owner = value?.owner;
		return available() && owner !== void 0 && owner.accountContext === props.accountContext && owner.teamId === props.teamId && owner.storeGeneration === props.storeGeneration && owner.generationSequence === generationSequence ? value : void 0;
	};
	function present(value) {
		setPresentation({
			...value,
			owner: {
				accountContext: props.accountContext,
				teamId: props.teamId,
				storeGeneration: props.storeGeneration,
				generationSequence
			}
		});
	}
	async function download() {
		const account = props.accountContext;
		const teamId = props.teamId;
		const generation = props.storeGeneration;
		if (busy() || !available() || account === null) return;
		const sequence = ++operationSequence;
		const capturedGeneration = generationSequence;
		const ownsAccount = () => available() && sequence === operationSequence && props.accountContext === account && props.teamId === teamId;
		const ownsCompletion = (copy, refreshed) => {
			const unchanged = capturedGeneration === generationSequence && props.storeGeneration === generation;
			const firstAcquisition = refreshed && generation === void 0 && copy !== void 0 && generationSequence === capturedGeneration + 1 && props.storeGeneration === copy.storeGeneration;
			return (unchanged || firstAcquisition) && (copy === void 0 || copy.workspace.teamId === teamId && (generation === void 0 || copy.storeGeneration === generation) && (!refreshed || props.storeGeneration === copy.storeGeneration));
		};
		const copyChanged = () => {
			present({
				message: "The Team copy changed during Download. Refresh its status.",
				needsStatus: true
			});
		};
		setBusy(true);
		setPresentation(void 0);
		setDismissedConflict(void 0);
		try {
			const result = await sendRequest({
				method: "POST",
				path: `${ACCOUNT_TEAMS_PATH}/${encodeURIComponent(teamId)}${TEAM_DOWNLOAD_SUFFIX}`,
				body: { accountContext: account },
				schema: teamDownloadCommandSchema,
				timeoutMs: 12e4,
				uncertainMutationDelivery: true,
				attempted: "download the Team baseline"
			});
			const received = (/* @__PURE__ */ new Date()).toISOString();
			if (!ownsAccount()) return;
			const copy = result.ok ? result.value.ok ? result.value.value.copy : result.value.error.copy : void 0;
			if (!ownsCompletion(copy, false)) {
				copyChanged();
				return;
			}
			await props.refresh();
			if (!ownsAccount()) return;
			if (!ownsCompletion(copy, true)) {
				copyChanged();
				return;
			}
			if (!result.ok) {
				present({
					report: {
						command: {
							ok: false,
							error: {
								code: result.error.code,
								message: result.error.message,
								attempted: result.error.attempted,
								...result.error.requestOutcome === void 0 ? {} : { requestOutcome: result.error.requestOutcome },
								...generation === void 0 ? {} : { copy: {
									workspace: {
										kind: "team",
										teamId
									},
									storeGeneration: generation
								} }
							}
						},
						receivedAt: received
					},
					message: result.error.message,
					needsStatus: true
				});
				return;
			}
			present({
				report: {
					command: result.value,
					receivedAt: received
				},
				needsStatus: !result.value.ok,
				message: result.value.ok ? result.value.value.installation.outcome === "downloaded" ? "Team data downloaded and ready to use." : "Team data downloaded. Some local differences remain pending." : result.value.error.message
			});
		} finally {
			if (sequence === operationSequence && alive) setBusy(false);
		}
	}
	async function refreshStatus() {
		if (busy() || !available()) return;
		const sequence = operationSequence;
		setBusy(true);
		setCheckingStatus(true);
		try {
			await props.refresh();
		} finally {
			if (sequence === operationSequence && alive) {
				setBusy(false);
				setCheckingStatus(false);
			}
		}
	}
	async function copyPrompt() {
		const captured = currentPresentation();
		const report = captured?.report;
		if (captured === void 0 || report === void 0) return;
		try {
			await navigator.clipboard.writeText(teamDownloadRecoveryPrompt(props.teamId, report.receivedAt, report.command));
			if (currentPresentation() === captured) setPresentation({
				...captured,
				copyMessage: "Prompt copied."
			});
		} catch (cause) {
			if (currentPresentation() === captured) setPresentation({
				...captured,
				copyMessage: `Could not copy the prompt: ${cause instanceof Error ? cause.message : String(cause)}`
			});
		}
	}
	const placementFailure = () => {
		const command = currentPresentation()?.report?.command;
		return command !== void 0 && !command.ok && command.error.code === "pending_placement_edit";
	};
	const placementConflict = () => {
		const current = currentPresentation();
		const report = current?.report;
		const saved = report !== void 0 && !report.command.ok && report.command.error.statusSaved === true;
		const status = props.recoveryStatus;
		const fresh = status !== void 0 && report !== void 0 && (saved && Date.parse(status.observedAt) >= Date.parse(report.receivedAt) || status.completedDownloadAt !== void 0 && Date.parse(status.completedDownloadAt) >= Date.parse(report.receivedAt));
		const message = (placementFailure() && !fresh ? current?.message : void 0) ?? status?.placementConflict?.message;
		return available() && !busy() && message !== dismissedConflict() ? message : void 0;
	};
	function dismissPlacementConflict(message) {
		setDismissedConflict(message);
	}
	const unsavedOutcome = () => {
		const result = currentPresentation()?.report?.command;
		return result !== void 0 && !result.ok && result.error.statusSaved === false;
	};
	const savedFailure = () => {
		const result = currentPresentation()?.report?.command;
		return result !== void 0 && !result.ok ? result.error.statusFailure : void 0;
	};
	const unknownOutcome = () => {
		const result = currentPresentation()?.report?.command;
		return result !== void 0 && !result.ok && result.error.requestOutcome === "unknown";
	};
	return (() => {
		var _el$ = _tmpl$3$1();
		insert(_el$, createComponent(Button, {
			type: "button",
			variant: "primary",
			get disabled() {
				return busy() || !available();
			},
			onClick: () => {
				download();
			},
			get children() {
				return busy() && !checkingStatus() ? "Downloading…" : "Download";
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return placementConflict();
			},
			children: (message) => createComponent(Alert, {
				dismissLabel: "Dismiss download error",
				onDismiss: () => {
					dismissPlacementConflict(message());
				},
				get children() {
					return message();
				}
			})
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return memo(() => !!!placementFailure())() && currentPresentation()?.message;
			},
			children: (message) => (() => {
				var _el$4 = _tmpl$4$1();
				insert(_el$4, message);
				return _el$4;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return unknownOutcome();
			},
			get children() {
				return _tmpl$$2();
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return unsavedOutcome();
			},
			get children() {
				return [_tmpl$2$1(), createComponent(Show, {
					get when() {
						return savedFailure();
					},
					children: (failure) => (() => {
						var _el$5 = _tmpl$5$1();
						insert(_el$5, () => failure().message);
						return _el$5;
					})()
				})];
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return currentPresentation()?.needsStatus;
			},
			get children() {
				return createComponent(Button, {
					type: "button",
					variant: "subtle",
					get disabled() {
						return busy() || !available();
					},
					onClick: () => {
						refreshStatus();
					},
					get children() {
						return checkingStatus() ? "Refreshing Team status…" : "Refresh Team status";
					}
				});
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return currentPresentation()?.report;
			},
			children: (value) => [(() => {
				var _el$6 = _tmpl$6$1(), _el$8 = _el$6.firstChild.nextSibling;
				insert(_el$8, () => JSON.stringify(value().command, null, 2));
				return _el$6;
			})(), createComponent(Button, {
				type: "button",
				variant: "subtle",
				get disabled() {
					return busy() || !available();
				},
				onClick: () => {
					copyPrompt();
				},
				children: "Copy download prompt for my agent"
			})]
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return currentPresentation()?.copyMessage;
			},
			children: (text) => (() => {
				var _el$9 = _tmpl$4$1();
				insert(_el$9, text);
				return _el$9;
			})()
		}), null);
		return _el$;
	})();
}
var _tmpl$$2, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1;
function init_team_download_button() {
	return (init_team_download_button = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components$2();
		init_daemon();
		_tmpl$$2 = /*#__PURE__*/ template(`<p role=alert>Download may have completed. Refresh Team status before trying again.`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<p role=alert>The download outcome was not saved. Refresh Team status before trying again.`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<div class=team-download-control>`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<p role=status>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<details><summary>Download details</summary><pre>`);
	})))();
}
// src/team-copies-status.tsx
function LeaveConfirmation(props) {
	let dialog;
	onMount(() => dialog?.showModal());
	return (() => {
		var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild, _el$5 = _el$2.firstChild.nextSibling;
		_el$5.nextSibling;
		var _el$7 = _el$2.nextSibling.nextSibling;
		_el$.addEventListener("cancel", (event) => {
			event.preventDefault();
			if (!props.pending) props.onCancel();
		});
		var _ref$ = dialog;
		typeof _ref$ === "function" ? use(_ref$, _el$) : dialog = _el$;
		insert(_el$2, () => props.name, _el$5);
		insert(_el$7, createComponent(Button, {
			type: "button",
			variant: "subtle",
			get disabled() {
				return props.pending;
			},
			get onClick() {
				return props.onCancel;
			},
			children: "Cancel"
		}), null);
		insert(_el$7, createComponent(Button, {
			type: "button",
			variant: "danger",
			get disabled() {
				return props.pending;
			},
			get onClick() {
				return props.onConfirm;
			},
			get children() {
				return props.pending ? "Requesting departure" : "Leave";
			}
		}), null);
		return _el$;
	})();
}
/** Render the provider's Team state and the selected copy's synchronization controls. */
function TeamCopiesStatus(props) {
	const selection = useWorkspaceSelection();
	const [target, setTarget] = createSignal();
	const [acting, setActing] = createSignal();
	const [syncRefreshSequence, setSyncRefreshSequence] = createSignal(0);
	const context = createMemo(() => selection.boundContext());
	const readCopies = selection.readCopies;
	createEffect(() => {
		context();
		setTarget(void 0);
		setActing(void 0);
	});
	const observedCopies = createMemo(() => selection.observations().flatMap((value) => value.copy === null ? [] : [`${value.teamId}:${String(value.copy.storeGeneration)}:${value.copy.state}`]).sort().join("|"));
	createEffect(() => {
		if (observedCopies() !== "" && !untrack(selection.teamsSynchronizing)) untrack(() => {
			readCopies();
		});
	});
	const teams = selection.teamCards;
	const selectedScope = (teamId) => {
		const scope = selection.scope();
		return scope?.workspace.kind === "team" && scope.workspace.teamId === teamId ? scope : void 0;
	};
	async function leave(departure) {
		const captured = context();
		if (!props.connected || captured === null || acting() !== void 0) return;
		const ticket = selection.beginLeave(departure.expectedStoreGeneration);
		setActing(departure.teamId);
		const result = await sendRequest({
			method: "POST",
			path: `${ACCOUNT_TEAM_COPIES_PATH}/${departure.teamId}/leave`,
			body: {
				expectedStoreGeneration: departure.expectedStoreGeneration,
				accountContext: captured,
				departureId: ticket.departureId
			},
			schema: teamLeaveOutcomeSchema,
			attempted: "leave Team",
			timeoutMs: 3e4,
			uncertainMutationDelivery: true
		});
		if (captured !== context()) return;
		await readCopies();
		if (captured !== context()) return;
		setTarget(void 0);
		setActing(void 0);
		selection.leaveCompleted(departure.teamId, departure.name, result.ok ? result.value.departure === "confirmed" ? "left" : "leave_unknown" : result.error.requestOutcome === "unknown" ? "leave_unknown" : "leave_failed", ticket, result.ok ? result.value.checkBarrier : void 0);
		await selection.readObservations();
	}
	return (() => {
		var _el$8 = _tmpl$4();
		insert(_el$8, createComponent(Show, {
			get when() {
				return context() !== null;
			},
			get fallback() {
				return _tmpl$5();
			},
			get children() {
				return [
					createComponent(Show, {
						get when() {
							return selection.copiesProblem();
						},
						children: (message) => (() => {
							var _el$10 = _tmpl$6();
							insert(_el$10, message);
							return _el$10;
						})()
					}),
					createComponent(Show, {
						get when() {
							return selection.observationProblem();
						},
						children: (message) => (() => {
							var _el$11 = _tmpl$6();
							insert(_el$11, message);
							return _el$11;
						})()
					}),
					createComponent(Show, {
						get when() {
							return selection.retentionProblem();
						},
						children: (message) => (() => {
							var _el$12 = _tmpl$6();
							insert(_el$12, message);
							return _el$12;
						})()
					}),
					createComponent(Show, {
						get when() {
							return selection.teamsSynchronizing();
						},
						get children() {
							return _tmpl$2();
						}
					}),
					createComponent(Show, {
						get when() {
							return memo(() => !!props.connected)() ? selection.invitationProblem() : void 0;
						},
						children: (message) => (() => {
							var _el$13 = _tmpl$6();
							insert(_el$13, message);
							return _el$13;
						})()
					}),
					createComponent(For, {
						get each() {
							return memo(() => !!props.connected)() ? selection.invitations() : [];
						},
						children: (invitation) => createComponent(Card, { get children() {
							var _el$14 = _tmpl$7(), _el$15 = _el$14.firstChild, _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling;
							_el$17.firstChild;
							var _el$19 = _el$17.nextSibling;
							_el$19.firstChild;
							var _el$22 = _el$15.nextSibling.firstChild;
							insert(_el$16, () => invitation.teamName);
							insert(_el$17, () => invitation.customerName, null);
							insert(_el$19, () => localInstant(invitation.validUntil), null);
							createRenderEffect((_p$) => {
								var _v$ = invitation.acceptUrl, _v$2 = `Accept the invitation to ${invitation.teamName} (opens in a new tab)`;
								_v$ !== _p$.e && setAttribute(_el$22, "href", _p$.e = _v$);
								_v$2 !== _p$.t && setAttribute(_el$22, "aria-label", _p$.t = _v$2);
								return _p$;
							}, {
								e: void 0,
								t: void 0
							});
							return _el$14;
						} })
					}),
					createComponent(For, {
						get each() {
							return teams().map((team) => team.teamId);
						},
						children: (teamId) => {
							const [revision, setRevision] = createSignal();
							const [downloadRecovery, setDownloadRecovery] = createSignal();
							return createComponent(Show, {
								get when() {
									return teams().find((team) => team.teamId === teamId);
								},
								children: (team) => createComponent(Card, { get children() {
									return [(() => {
										var _el$23 = _tmpl$0(), _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$26 = _el$25.firstChild, _el$29 = _el$24.nextSibling;
										insert(_el$26, () => team().title);
										insert(_el$25, createComponent(Show, {
											get when() {
												return selectedScope(teamId);
											},
											get children() {
												return _tmpl$8();
											}
										}), null);
										insert(_el$24, revision, null);
										insert(_el$24, createComponent(Show, {
											get when() {
												return memo(() => team().copy?.state === "ready")() && team().name === void 0;
											},
											get children() {
												return _tmpl$9();
											}
										}), null);
										insert(_el$24, createComponent(Show, {
											get when() {
												return team().notice;
											},
											children: (notice) => [createComponent(Show, {
												get when() {
													return !team().dismissible;
												},
												get fallback() {
													return createComponent(Alert, {
														dismissLabel: "Dismiss Team error",
														onDismiss: () => {
															selection.dismissNotice(teamId);
														},
														get children() {
															return team().reason;
														}
													});
												},
												get children() {
													var _el$30 = _tmpl$6();
													insert(_el$30, () => team().reason);
													return _el$30;
												}
											}), (() => {
												var _el$31 = _tmpl$1();
												_el$31.firstChild;
												insert(_el$31, () => localInstant(notice().observedAt), null);
												return _el$31;
											})()]
										}), null);
										insert(_el$29, createComponent(Show, {
											get when() {
												return memo(() => !!props.connected)() && selection.inventory()?.joinedTeams.some((member) => member.teamId === teamId);
											},
											get children() {
												return createComponent(TeamDownloadButton, {
													teamId,
													get connected() {
														return props.connected;
													},
													get accountContext() {
														return context();
													},
													get storeGeneration() {
														return team().copy?.storeGeneration;
													},
													get recoveryStatus() {
														return downloadRecovery();
													},
													refresh: async () => {
														const captured = context();
														const previousScope = selectedScope(teamId);
														await readCopies();
														if (captured !== context()) return;
														await selection.readObservations();
														if (captured !== context()) return;
														const selected = selection.target();
														if (selection.validTarget() && selected.kind === "team" && selected.teamId === teamId && selection.scope() === void 0) {
															await selection.choose(selected);
															if (captured !== context()) return;
														}
														if (previousScope !== void 0 && selectedScope(teamId) === previousScope) setSyncRefreshSequence((value) => value + 1);
													}
												});
											}
										}), null);
										insert(_el$29, createComponent(Show, {
											get when() {
												return memo(() => !!props.connected)() ? team().departure : void 0;
											},
											children: (departure) => createComponent(Button, {
												type: "button",
												variant: "danger",
												get disabled() {
													return acting() !== void 0;
												},
												onClick: () => {
													setTarget(departure());
												},
												children: "Leave"
											})
										}), null);
										return _el$23;
									})(), createComponent(Show, {
										keyed: true,
										get when() {
											return selectedScope(teamId);
										},
										children: (scope) => createComponent(TeamSyncPanel, {
											scope,
											get teamName() {
												return team().title;
											},
											get refreshSequence() {
												return syncRefreshSequence();
											},
											showRevision: (controls) => {
												setRevision(() => controls);
											},
											showDownloadRecovery: setDownloadRecovery
										})
									})];
								} })
							});
						}
					}),
					createComponent(Show, {
						get when() {
							return memo(() => !!selection.copiesLoaded())() && teams().length === 0;
						},
						get children() {
							return _tmpl$3();
						}
					}),
					createComponent(Show, {
						get when() {
							return selection.reconciliationProblem();
						},
						children: (message) => (() => {
							var _el$33 = _tmpl$6();
							insert(_el$33, message);
							return _el$33;
						})()
					}),
					createComponent(Show, {
						get when() {
							return selection.inventoryProblem();
						},
						children: (message) => (() => {
							var _el$34 = _tmpl$6();
							insert(_el$34, message);
							return _el$34;
						})()
					}),
					createComponent(Show, {
						get when() {
							return target();
						},
						children: (departure) => createComponent(LeaveConfirmation, {
							get name() {
								return departure().name;
							},
							get pending() {
								return acting() !== void 0;
							},
							onCancel: () => {
								setTarget(void 0);
							},
							onConfirm: () => {
								leave(departure());
							}
						})
					})
				];
			}
		}));
		return _el$8;
	})();
}
var _tmpl$$1, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1;
function init_team_copies_status() {
	return (init_team_copies_status = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components$2();
		init_workspace_context();
		init_instant_view();
		init_daemon();
		init_team_sync_panel();
		init_team_download_button();
		_tmpl$$1 = /*#__PURE__*/ template(`<dialog class=team-leave-dialog aria-labelledby=team-leave-title aria-describedby=team-leave-warning><h3 id=team-leave-title>Leave <!>?</h3><p id=team-leave-warning>Leaving removes your membership in this Team. Any local Team data belonging to this account on this device, including data you added locally, will also be removed. The Team and its server data remain available to other members.</p><div class=team-copy-actions>`);
		_tmpl$2 = /*#__PURE__*/ template(`<p>Loading Teams…`);
		_tmpl$3 = /*#__PURE__*/ template(`<p>No local Team copies are ready on this device.`);
		_tmpl$4 = /*#__PURE__*/ template(`<section class=team-copies-status>`);
		_tmpl$5 = /*#__PURE__*/ template(`<p>Log in to access your teams`);
		_tmpl$6 = /*#__PURE__*/ template(`<p role=alert>`);
		_tmpl$7 = /*#__PURE__*/ template(`<div class="team-copy-row team-invitation"><div><h3></h3><p>Invitation from </p><p>Expires: </p></div><div class=team-copy-actions><a class="button button--primary"target=_blank rel="noopener noreferrer">Accept`);
		_tmpl$8 = /*#__PURE__*/ template(`<span class=team-copy-current>Current team`);
		_tmpl$9 = /*#__PURE__*/ template(`<p>Team name unavailable. Reload this page to try again.`);
		_tmpl$0 = /*#__PURE__*/ template(`<div class=team-copy-row><div><div class=team-copy-heading><h3></h3></div></div><div class=team-copy-actions role=group aria-label="Team actions">`);
		_tmpl$1 = /*#__PURE__*/ template(`<p>Observed: `);
	})))();
}
// src/teams-page.tsx
function TeamsPage() {
	const account = useAccount();
	return createComponent(TeamCopiesStatus, { get connected() {
		return memo(() => !!!account.unavailable())() && account.state()?.status === "signed_in";
	} });
}
function init_teams_page$1() {
	return (init_teams_page$1 = __esmMin((() => {
		init_web();
		init_account_context();
		init_team_copies_status();
	})))();
}
// src/routes.tsx
/** The chrome every page renders inside. */
function Layout(props) {
	const workspace = useWorkspaceSelection();
	const account = useAccount();
	const workspaceLabel = () => {
		const target = workspace.target();
		return target.kind === "local" ? "Local" : workspace.teamName(target.teamId);
	};
	const [accountNotice, setAccountNotice] = createSignal();
	const location = useLocation();
	const [pendingReview, setPendingReview] = createSignal(void 0);
	let asked = 0;
	createEffect(() => {
		commitCount();
		const mine = ++asked;
		const captured = workspace.scope();
		setPendingReview(void 0);
		if (captured === void 0) return;
		pendingTopologyReview(captured.send).then((result) => {
			if (mine === asked && captured.current()) setPendingReview(() => result);
		});
	});
	const scopedDestinations = (destinations) => destinations.map((destination) => ({
		...destination,
		href: workspace.href(destination.href),
		...destination.children === void 0 ? {} : { children: scopedDestinations(destination.children) }
	}));
	const destinations = () => scopedDestinations(navigationDestinations({
		pathname: location.pathname,
		pendingReview: pendingReview(),
		confirmAvailable: true,
		signedIn: account.state()?.status === "signed_in"
	}));
	const poll = requestOnMount(updatePoll);
	const [subtitle, setSubtitle] = createSignal();
	const [actions, setActions] = createSignal();
	const actionElements = createMemo(() => actions()?.());
	return createComponent(PendingReviewProvider, {
		value: pendingReview,
		get children() {
			return createComponent(ShellSubtitleProvider, {
				value: setSubtitle,
				get children() {
					return createComponent(ShellActionsProvider, {
						value: setActions,
						get children() {
							return [createComponent(Shell, {
								get title() {
									return shellTitle(location.pathname, true);
								},
								get subtitle() {
									return subtitle();
								},
								get actions() {
									return actionElements();
								},
								get accountControl() {
									return createComponent(AccountPicker, {
										get workspaceLabel() {
											return workspaceLabel();
										},
										onNotice: (notice) => setAccountNotice(() => notice),
										get onMenuOpen() {
											return workspace.refreshOnMenuOpen;
										},
										get children() {
											return createComponent(WorkspacePicker, {});
										}
									});
								},
								get homeHref() {
									return workspace.href("/");
								},
								get notice() {
									return [memo(accountNotice), createComponent(ChatWorkspaceOffer, {})];
								},
								get destinations() {
									return destinations();
								},
								get utilityDestinations() {
									return scopedDestinations(utilityNavigationDestinations(location.pathname));
								},
								get updatePoll() {
									return poll();
								},
								get children() {
									return props.children;
								}
							}), createComponent(Show, {
								get when() {
									return daemonReplaced();
								},
								get children() {
									return createComponent(RestartedModal, {});
								}
							})];
						}
					});
				}
			});
		}
	});
}
/**
* `/` for whoever opens it: a signed-in account lands on Teams, and anyone
* else on Topology View. Replaced rather than pushed, so Back does not return
* to an address that only sends you on again. Decided once per arrival, so a
* login while Topology is showing leaves it showing.
*/
function Home() {
	const account = useAccount();
	const workspace = useWorkspaceSelection();
	let settled;
	const landing = createMemo(() => {
		const decided = settledLanding(settled, homeLanding(account.state(), account.unavailable(), workspace.validTarget()));
		if (decided !== "waiting") settled = decided;
		return decided;
	});
	return createComponent(Switch, { get children() {
		return [createComponent(Match, {
			get when() {
				return landing() === "teams";
			},
			get children() {
				return createComponent(Navigate, { get href() {
					return workspace.href(TEAMS_ROUTE);
				} });
			}
		}), createComponent(Match, {
			get when() {
				return landing() === "topology";
			},
			get children() {
				return createComponent(WorkspacePage, { component: TopologyPage });
			}
		})];
	} });
}
function Routes() {
	return createComponent(Router, {
		root: (props) => createComponent(AccountProvider, { get children() {
			return createComponent(WorkspaceSelectionProvider, { get children() {
				return createComponent(Layout, props);
			} });
		} }),
		get children() {
			return [
				createComponent(Route, {
					path: "/",
					component: Home
				}),
				createComponent(Route, {
					path: TEAMS_ROUTE,
					component: TeamsPage
				}),
				createComponent(Route, {
					path: TOPOLOGY_VIEW_ROUTE,
					component: () => createComponent(WorkspacePage, { component: TopologyPage })
				}),
				createComponent(Route, {
					path: "/account",
					component: StatusPage
				}),
				createComponent(Route, {
					path: STATUS_ROUTE,
					component: StatusPage
				}),
				createComponent(Route, {
					path: "/health",
					component: StatusPage
				}),
				createComponent(Route, {
					path: IDENTITIES_ROUTE,
					component: () => createComponent(WorkspacePage, { component: IdentitiesPage })
				}),
				createComponent(Route, {
					path: COST_SCHEDULES_ROUTE,
					component: () => createComponent(WorkspacePage, { component: CostPage })
				}),
				createComponent(Route, {
					path: TOPOLOGY_CONFIRM_ROUTE,
					component: () => createComponent(WorkspacePage, { component: TopologyConfirmPage })
				}),
				createComponent(Route, {
					path: TOPOLOGY_REMOVED_ROUTE,
					component: () => createComponent(WorkspacePage, { component: RemovedPage })
				}),
				createComponent(Route, {
					path: FEEDBACK_ROUTE,
					component: FeedbackPage
				}),
				createComponent(Route, {
					path: HELP_ROUTE,
					component: OverviewPage
				}),
				createComponent(Route, {
					path: HELP_EXAMPLES_ROUTE,
					component: ExamplesIndexRedirect
				}),
				createComponent(Route, {
					path: HELP_EXAMPLES_JOBS_ROUTE,
					component: JobsExamplesPage
				}),
				createComponent(Route, {
					path: HELP_EXAMPLES_ASSESSMENTS_ROUTE,
					component: AssessmentsExamplesPage
				}),
				createComponent(Route, {
					path: `${HELP_EXAMPLES_ROUTE}/:id`,
					component: ExamplePage
				}),
				createComponent(Route, {
					path: REGISTRATION_ROUTE,
					component: StatusPage
				}),
				createComponent(Route, {
					path: "*",
					component: () => _tmpl$()
				})
			];
		}
	});
}
var _tmpl$, updatePoll, pendingTopologyReview;
function init_routes() {
	return (init_routes = __esmMin((() => {
		init_web();
		init_workspace_context();
		init_account_context();
		init_account_picker();
		init_components(), init_components$1(), init_Router(), init_routing();
		init_solid();
		init_src();
		init_daemon();
		init_restarted_modal();
		init_shell();
		init_shell_chrome();
		init_status_page$1();
		init_feedback_page();
		init_identities_page();
		init_teams_page$1();
		init_navigation_destinations();
		init_request_on_mount();
		init_committed_signal();
		init_confirm_page();
		init_pending_review_context();
		init_removed_page();
		init_topology_page();
		init_cost_page();
		init_example_page();
		init_examples_page();
		init_overview_page();
		_tmpl$ = /*#__PURE__*/ template(`<p>There is no page at this address.`);
		updatePoll = () => sendRequest({
			method: "GET",
			path: UPDATE_POLL_PATH,
			schema: updatePollSchema,
			attempted: "read the daemon's update-poll status"
		});
		pendingTopologyReview = (sender) => sender({
			method: "GET",
			path: TOPOLOGY_PENDING_REVIEW_PATH,
			schema: pendingTopologyReviewSchema,
			attempted: "read how many topology candidates can be reviewed now"
		});
	})))();
}
export { init_registration_state as C, teamReason as E, accountSnapshot as S, init_team_notices as T, hasReviewableTopology as _, createTeamReadModel as a, acceptAccount as b, HELP_EXAMPLES_ASSESSMENTS_ROUTE as c, STATUS_ROUTE as d, TEAMS_ROUTE as f, TOPOLOGY_VIEW_ROUTE as g, TOPOLOGY_REMOVED_ROUTE as h, init_team_invitations as i, HELP_EXAMPLES_JOBS_ROUTE as l, TOPOLOGY_NO_READY_COMING_SOON as m, init_routes as n, init_team_read_model as o, TOPOLOGY_CONFIRM_ROUTE as p, createTeamInvitationRead as r, COST_SCHEDULES_ROUTE as s, Routes as t, IDENTITIES_ROUTE as u, helpExampleRoute as v, createTeamNoticeStore as w, accountRegistrationCompletion as x, init_navigation_destinations as y };
