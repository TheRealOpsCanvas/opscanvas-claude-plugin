import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { C as createContext, E as createRenderEffect, F as onMount, N as on, O as createSignal, P as onCleanup, S as createComponent, V as useContext, _ as Match, a as delegateEvents, c as memo, f as template, h as For, i as className, j as init_solid, l as render, n as Portal, o as init_web, p as use, r as addEventListener, s as insert, t as Dynamic, u as setAttribute, v as Show, w as createEffect, y as Switch } from "./vendor-DMJt4-BD.js";
import { E as init_routing, b as Navigate, k as useParams, x as init_components$2 } from "./vendor-BR4Gy9G1.js";
import { D as FEEDBACK_MAX_LENGTH, F as identityListSchema, H as identitySchema, I as identityLoginHint, M as identityApprovedSchema, N as identityCandidatesSchema, O as feedbackRequestSchema, R as identityRemovedSchema, ct as ok, i as starterSkillCommand, j as IDENTITY_LOGIN_REQUEST_TIMEOUT_MS, k as feedbackSubmittedSchema, r as starterSkill, t as init_src, x as sendWorkspaceRequestTo, z as identityVerifiedSchema } from "./app-D7jE5tcr.js";
import { Gt as failure, d as IDENTITY_APPROVE_PATH, f as IDENTITY_ENUMERATE_PATH, g as IDENTITY_VERIFY_PATH, h as IDENTITY_TRUST_PATH, m as IDENTITY_REMOVE_PATH, p as IDENTITY_PATH, u as FEEDBACK_PATH } from "./app-DRtD4REF.js";
import { c as HELP_EXAMPLES_ASSESSMENTS_ROUTE, d as STATUS_ROUTE, g as TOPOLOGY_VIEW_ROUTE, l as HELP_EXAMPLES_JOBS_ROUTE, n as init_routes, p as TOPOLOGY_CONFIRM_ROUTE, s as COST_SCHEDULES_ROUTE, t as Routes, u as IDENTITIES_ROUTE, v as helpExampleRoute, y as init_navigation_destinations } from "./app-DE5fmGR4.js";
import { c as init_workspace_context, l as useWorkspace, r as newerVersionToShow, t as checkingIsDisabled, u as useWorkspaceSelection } from "./app-BTW4YxZ7.js";
import { c as trapDialogFocus, s as init_dialog_focus } from "./app-DPjDiKQI.js";
import { a as core_default, i as json, n as yaml, o as init_core, r as init_json } from "./vendor-BiY1s3tg.js";
// src/daemon-replaced.ts
/**
* The result a view is handed, and whether it means the daemon that served
* this page has been replaced.
*
* One function for both, so what a view is told and whether the whole page is
* told cannot disagree about which failures count.
*/
function explainRefusal(result) {
	if (result.ok || result.error.code !== "unauthorized") return {
		result,
		replaced: false
	};
	return {
		result: {
			...result,
			error: {
				...result.error,
				message: RESTARTED_MESSAGE
			}
		},
		replaced: true
	};
}
var RESTARTED_MESSAGE;
function init_daemon_replaced() {
	return (init_daemon_replaced = __esmMin((() => {
		RESTARTED_MESSAGE = "OpsCanvas restarted. Refresh this page to reconnect.";
	})))();
}
// src/daemon.ts
/**
* The token this page was served with, or empty if it was served without one.
*
* Empty is not an error. The identity endpoint is never authenticated, so a
* page that only asks that still works, and treating a missing token as a
* failure would break the one request that cannot need one.
*/
function pageToken() {
	return document.querySelector(`meta[name="operator-token"]`)?.getAttribute("content") ?? "";
}
/**
* The build of the daemon that served this page, which is the page's own: the
* bundle is the one beside that daemon's binary. Sent on every request, so a
* page left open across an upgrade is refused by the newer daemon with the fix,
* a reload, rather than answered in a shape it was not built for.
*
* Empty where the document carries none, which the daemon refuses as naming no
* build. Every document the daemon serves carries one, so that is a page this
* daemon did not serve.
*/
function pageBuild() {
	return document.querySelector(`meta[name="opscanvas-build"]`)?.getAttribute("content") ?? "";
}
function workspaceRequests(workspace) {
	const request = sendWorkspaceRequestTo({
		origin: "",
		token,
		build
	}, workspace);
	return async (spec) => {
		const { result, replaced } = explainRefusal(await request(spec));
		if (replaced) setDaemonReplaced(true);
		return result;
	};
}
function verifyBrowserTeamCapability() {
	if (browserCapability !== void 0) return browserCapability;
	const request = sendRequest({
		method: "GET",
		path: IDENTITY_PATH,
		schema: identitySchema,
		attempted: "check browser Team admission capability"
	}).then((identity) => {
		const result = !identity.ok ? identity : identity.value.source === "daemon" && (identity.value.browserTeamContext ?? 0) >= 1 ? ok(void 0) : failure("invalid_shape", "select a Team Workspace", "This daemon does not support captured browser Team requests. Upgrade the daemon and reload.");
		if (!result.ok && browserCapability === request) browserCapability = void 0;
		return result;
	});
	browserCapability = request;
	return request;
}
var token, build, sendRequest, daemonReplaced, setDaemonReplaced, browserCapability;
function init_daemon() {
	return (init_daemon = __esmMin((() => {
		init_solid();
		init_src();
		init_daemon_replaced();
		token = pageToken();
		build = pageBuild();
		sendRequest = workspaceRequests({ kind: "local" });
		[daemonReplaced, setDaemonReplaced] = createSignal(false);
	})))();
}
// src/design/icons.tsx
function ChevronDownIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$$13();
	} });
}
/** The toggle of a row that opens to what is under it, turned a quarter while open. */
function ChevronRightIcon() {
	return _tmpl$2$10();
}
function AlertIcon() {
	return createComponent(Icon, { get children() {
		return [_tmpl$3$8(), _tmpl$4$6()];
	} });
}
function CloseIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$5$5();
	} });
}
function Icon(props) {
	return (() => {
		var _el$6 = _tmpl$6$5();
		insert(_el$6, () => props.children);
		return _el$6;
	})();
}
function StatusIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$7$4();
	} });
}
function FeedbackIcon() {
	return createComponent(Icon, { get children() {
		return [_tmpl$8$4(), _tmpl$9$3()];
	} });
}
function SunIcon() {
	return createComponent(Icon, { get children() {
		return [_tmpl$0$2(), _tmpl$1$2()];
	} });
}
function MoonIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$10$2();
	} });
}
function MonitorIcon() {
	return createComponent(Icon, { get children() {
		return [_tmpl$11$2(), _tmpl$12$2()];
	} });
}
function CheckIcon$1() {
	return createComponent(Icon, { get children() {
		return _tmpl$13$2();
	} });
}
/** Wastebasket; pairs with destructive topology actions. */
function TrashIcon() {
	return createComponent(Icon, { get children() {
		return [
			_tmpl$14$2(),
			_tmpl$15$1(),
			_tmpl$16$1(),
			_tmpl$17()
		];
	} });
}
function PlusIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$18();
	} });
}
function PencilIcon() {
	return createComponent(Icon, { get children() {
		return _tmpl$19();
	} });
}
/** A value shown but not changeable here. */
function LockIcon() {
	return createComponent(Icon, { get children() {
		return [_tmpl$20(), _tmpl$21()];
	} });
}
var _tmpl$$13, _tmpl$2$10, _tmpl$3$8, _tmpl$4$6, _tmpl$5$5, _tmpl$6$5, _tmpl$7$4, _tmpl$8$4, _tmpl$9$3, _tmpl$0$2, _tmpl$1$2, _tmpl$10$2, _tmpl$11$2, _tmpl$12$2, _tmpl$13$2, _tmpl$14$2, _tmpl$15$1, _tmpl$16$1, _tmpl$17, _tmpl$18, _tmpl$19, _tmpl$20, _tmpl$21;
function init_icons() {
	return (init_icons = __esmMin((() => {
		init_web();
		_tmpl$$13 = /*#__PURE__*/ template(`<svg><path d="m4 6 4 4 4-4"></svg>`, false, true, false);
		_tmpl$2$10 = /*#__PURE__*/ template(`<svg aria-hidden=true width=14 height=14 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.8><path d="M6 4l4 4-4 4">`);
		_tmpl$3$8 = /*#__PURE__*/ template(`<svg><circle cx=8 cy=8 r=6></svg>`, false, true, false);
		_tmpl$4$6 = /*#__PURE__*/ template(`<svg><path d="M8 4.75v3.5M8 10.75h.01"></svg>`, false, true, false);
		_tmpl$5$5 = /*#__PURE__*/ template(`<svg><path d="m4 4 8 8M12 4l-8 8"></svg>`, false, true, false);
		_tmpl$6$5 = /*#__PURE__*/ template(`<svg class=icon width=16 height=16 viewBox="0 0 16 16"fill=none stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round aria-hidden=true>`);
		_tmpl$7$4 = /*#__PURE__*/ template(`<svg><path d="M1.5 8h2.5l1.75-5.5 3 11 1.75-7 1 1.5h3"></svg>`, false, true, false);
		_tmpl$8$4 = /*#__PURE__*/ template(`<svg><path d="M2.5 4a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 13.5 4v5.5A1.5 1.5 0 0 1 12 11H7l-3 2.5V11a1.5 1.5 0 0 1-1.5-1.5z"></svg>`, false, true, false);
		_tmpl$9$3 = /*#__PURE__*/ template(`<svg><path d="M5.5 6h5M5.5 8.25h3"></svg>`, false, true, false);
		_tmpl$0$2 = /*#__PURE__*/ template(`<svg><circle cx=8 cy=8 r=2.75></svg>`, false, true, false);
		_tmpl$1$2 = /*#__PURE__*/ template(`<svg><path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9"></svg>`, false, true, false);
		_tmpl$10$2 = /*#__PURE__*/ template(`<svg><path d="M13.5 9.5A5.75 5.75 0 0 1 6.5 2.5a5.75 5.75 0 1 0 7 7z"></svg>`, false, true, false);
		_tmpl$11$2 = /*#__PURE__*/ template(`<svg><rect x=1.75 y=2.5 width=12.5 height=8.5 rx=1.25></svg>`, false, true, false);
		_tmpl$12$2 = /*#__PURE__*/ template(`<svg><path d="M5.5 13.75h5M8 11v2.75"></svg>`, false, true, false);
		_tmpl$13$2 = /*#__PURE__*/ template(`<svg><path d="M3.5 8.5l3 3 6-7"></svg>`, false, true, false);
		_tmpl$14$2 = /*#__PURE__*/ template(`<svg><path d="M3 6.5h10"></svg>`, false, true, false);
		_tmpl$15$1 = /*#__PURE__*/ template(`<svg><path d="M6 6.5V4.25c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2.25"></svg>`, false, true, false);
		_tmpl$16$1 = /*#__PURE__*/ template(`<svg><path d="M4.25 7.25h7.5l-.85 7h-5.8l-.85-7Z"></svg>`, false, true, false);
		_tmpl$17 = /*#__PURE__*/ template(`<svg><path d="M6.5 9.5v4M9.5 9.5v4"></svg>`, false, true, false);
		_tmpl$18 = /*#__PURE__*/ template(`<svg><path d="M8 3.25v9.5M3.25 8h9.5"></svg>`, false, true, false);
		_tmpl$19 = /*#__PURE__*/ template(`<svg><path d="m10.75 3.25 2 2M2.75 13.25l.5-2.75 7.5-7.25 2 2-7.5 7.25-2.5.75Z"></svg>`, false, true, false);
		_tmpl$20 = /*#__PURE__*/ template(`<svg><rect x=3.5 y=7 width=9 height=6.25 rx=1.25></svg>`, false, true, false);
		_tmpl$21 = /*#__PURE__*/ template(`<svg><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7"></svg>`, false, true, false);
	})))();
}
// src/help/examples.ts
function exampleById(id) {
	return EXAMPLES.find((example) => example.id === id);
}
function examplesInGroup(group) {
	return EXAMPLES.filter((example) => example.group === group);
}
function groupsOfKind(kind) {
	return EXAMPLE_GROUPS.filter((group) => group.kind === kind);
}
/** The example, if it is also shown without OpsCanvas. */
function contrastOf(example) {
	return "contrast" in example ? example : void 0;
}
function exampleKind(example) {
	return starterSkill(example.skill).kind;
}
var EXAMPLE_GROUPS, EXAMPLES;
function init_examples() {
	return (init_examples = __esmMin((() => {
		init_src();
		EXAMPLE_GROUPS = [
			{
				id: "get-started",
				title: "Get started",
				kind: "workflow"
			},
			{
				id: "changes",
				title: "Plan and ship changes",
				kind: "workflow"
			},
			{
				id: "incidents",
				title: "Incidents",
				kind: "workflow"
			},
			{
				id: "cost",
				title: "Cost",
				kind: "workflow"
			},
			{
				id: "security",
				title: "Security",
				kind: "workflow"
			},
			{
				id: "operations",
				title: "Operations and reporting",
				kind: "workflow"
			},
			{
				id: "assess-change",
				title: "Changes and releases",
				kind: "assessment"
			},
			{
				id: "assess-security",
				title: "Security",
				kind: "assessment"
			},
			{
				id: "assess-resilience",
				title: "Resilience",
				kind: "assessment"
			},
			{
				id: "assess-cost",
				title: "Cost",
				kind: "assessment"
			},
			{
				id: "assess-governance",
				title: "Estate and governance",
				kind: "assessment"
			}
		];
		EXAMPLES = [
			{
				id: "getting-oriented",
				title: "Getting oriented in an estate",
				group: "get-started",
				prompt: "I'm new to this estate. What runs where, and how do I reach each part?",
				skill: "opscanvas-starter-orient",
				captions: [
					"The agent lists Applications, Environments and where each Service runs from your confirmed topology, not by searching repositories.",
					"Each account comes with the approved Identity that reaches it.",
					"It says what the topology does not cover yet, so you know what the map leaves out."
				],
				alt: "A terminal session in which the agent maps three Applications to their clusters and accounts."
			},
			{
				id: "accounts-and-credentials",
				title: "Managing accounts and credentials",
				group: "get-started",
				prompt: "Which of our accounts can I reach through OpsCanvas, and which am I missing?",
				skill: "opscanvas-starter-accounts",
				captions: ["Every account the estate names is matched to an approved Identity, or flagged.", "A missing one is approved only after a live login succeeds; no credential is handled."],
				alt: "A terminal session matching accounts to approved identities and adding a missing one."
			},
			{
				id: "what-is-affected",
				title: "What is affected",
				group: "get-started",
				prompt: "We need to change <cluster>. What runs on it, and what would we be putting at risk?",
				skill: "opscanvas-starter-orient",
				captions: [
					"The cluster is read live through the approved Identity: search-api runs 26 tasks where the code says 10.",
					"Each Service's daily cost comes from cost data, with the days it covers and how old they are.",
					"The same conclusion about capacity providers, plus a warning that the next apply would cut search-api back to 10."
				],
				alt: "A terminal session listing the Services on a production cluster with live task counts beside the code's, and their daily cost.",
				contrast: {
					captions: ["The agent reads the repository: four Services, the task counts the code sets, and why changing capacity providers alone moves nothing.", "It says it has not checked the live account, so the 10 tasks it gives search-api are the code's, not what runs."],
					alt: "A terminal session listing the Services the Terraform puts on a production cluster.",
					runs: {
						without: {
							seconds: 31,
							costUsd: .17
						},
						with: {
							seconds: 66,
							costUsd: .67
						}
					}
				}
			},
			{
				id: "planning-a-change",
				title: "Planning a change",
				group: "changes",
				prompt: "Here's the plan for <change>: <plan file>. What does it touch?",
				skill: "opscanvas-starter-plan-change",
				captions: ["The same catch, confirmed by topology: the account is Workloads / Production, and the database belongs to catalog-api's production Service Instance.", "Cost data prices both databases and shows the staging one, still built like production, costs more."],
				alt: "A terminal session in which the agent finds a staging plan aimed at a production database, and prices both databases.",
				contrast: {
					captions: ["The agent reads the plan file and the repository, and catches that a staging downsize would change the production database.", "It reads nothing outside the repository: no topology, no cost, no live state."],
					alt: "A terminal session in which the agent finds a staging plan aimed at a production database.",
					runs: {
						without: {
							seconds: 16,
							costUsd: .08
						},
						with: {
							seconds: 37,
							costUsd: .62
						}
					}
				}
			},
			{
				id: "cost-before-apply",
				title: "Cost before apply",
				group: "changes",
				prompt: "What will <plan file> cost us a month once it's applied?",
				skill: "opscanvas-starter-plan-change",
				captions: ["Today's cost of the changed resources comes from cost data, with its as-of day.", "The after figure is labeled an estimate and says what it rests on."],
				alt: "A terminal session pricing a right-size plan before and after."
			},
			{
				id: "shipping-a-change",
				title: "Shipping a change",
				group: "changes",
				prompt: "I'm about to merge <pull request>. How will it roll out, and what should I watch?",
				skill: "opscanvas-starter-ship-change",
				captions: ["The Pipeline, job and Identity that deploy it come from the topology.", "It records a baseline, then proposes success and stop criteria for you to agree before the merge."],
				alt: "A terminal session describing a deploy's path and recording a baseline."
			},
			{
				id: "verify",
				title: "Verify",
				group: "changes",
				prompt: "The deploy of <service> finished. Did it work?",
				skill: "opscanvas-starter-ship-change",
				captions: ["Each check is verified against a live reading, not assumed from a green pipeline.", "The verdict is plain: shipped and verified, with concerns, or roll back."],
				alt: "A terminal session verifying a deploy's version, count and error rate."
			},
			{
				id: "deployments",
				title: "Deployments",
				group: "changes",
				prompt: "How does <service> get to production?",
				skill: "opscanvas-starter-deployments",
				captions: ["Per Environment: the Pipeline, the job, the Identity it acts as, and where it lands.", "The live rollout settings are read, so the answer is what exists today."],
				alt: "A terminal session tracing a Service's deploy path to staging and production."
			},
			{
				id: "blast-radius",
				title: "Limit blast radius with isolation and canaries",
				group: "changes",
				prompt: "How far can a bad deploy of <service> reach, and how do we narrow it?",
				skill: "opscanvas-starter-deployments",
				captions: ["The radius is what shares the cluster, the account and the deploy Identity.", "Each fix is an edit to a named file: a canary step, or an Identity per Environment."],
				alt: "A terminal session naming what a bad deploy reaches and proposing a canary."
			},
			{
				id: "drift",
				title: "What drifted, and how to bring it back into code",
				group: "changes",
				prompt: "What in <environment> no longer matches the code, and how do I get it back into code?",
				skill: "opscanvas-starter-drift",
				captions: ["A plan that is never applied compares code with live, and the audit log says who changed what.", "You choose which side is right; the agent writes the code change that adopts it."],
				alt: "A terminal session finding a hand-scaled service and proposing the Terraform edit."
			},
			{
				id: "migrations",
				title: "Migrations",
				group: "changes",
				prompt: "We want to move <service> to <destination>. What has to move with it, and in what order?",
				skill: "opscanvas-starter-upgrades-migrations",
				captions: ["What moves with the Service comes from its topology: Pipeline target, Identity, data.", "The order keeps Production last, with a check and a way back at each step."],
				alt: "A terminal session planning a Service's move to another cluster."
			},
			{
				id: "upgrades",
				title: "Upgrades",
				group: "changes",
				prompt: "Plan the upgrade of <engine or platform> across our Environments.",
				skill: "opscanvas-starter-upgrades-migrations",
				captions: ["Live versions and their support dates come from the provider, not from memory.", "Staging goes first, one Instance at a time."],
				alt: "A terminal session listing live database versions and an upgrade order."
			},
			{
				id: "incident-history",
				title: "Incident history",
				group: "incidents",
				prompt: "<service> is slow. What's changed around it recently?",
				skill: "opscanvas-starter-incidents",
				captions: ["The affected set comes from the topology, not a guess.", "Deploys, alarms and cost form one UTC timeline; a change near the onset is a hypothesis."],
				alt: "A terminal session building an incident timeline from deploys, alarms and cost."
			},
			{
				id: "incident-cleanup",
				title: "Incident cleanup",
				group: "incidents",
				prompt: "The incident on <service> is over. What did we change by hand that needs putting back?",
				skill: "opscanvas-starter-incidents",
				captions: [
					"The audit log, read through the approved Identity, says who opened the port and when: a break-glass session named INC-2291.",
					"That makes the port a question for security if no responder accounts for it.",
					"Each change gets a proposal, and the agent says what it did not check, including that it ran no plan."
				],
				alt: "A terminal session listing two hand changes made during an incident, with who made one of them.",
				contrast: {
					captions: ["The agent runs a read-only plan and finds both hand changes: search-api scaled to 26, and port 9200 opened to the internet.", "It warns that the saved plan file is stale, but does not say who made either change."],
					alt: "A terminal session listing two hand changes a read-only plan found.",
					runs: {
						without: {
							seconds: 37,
							costUsd: .18
						},
						with: {
							seconds: 52,
							costUsd: .6
						}
					}
				}
			},
			{
				id: "incident-communications",
				title: "Incident communications, handoffs and postmortems",
				group: "incidents",
				prompt: "Draft the postmortem for this morning's <service> incident.",
				skill: "opscanvas-starter-incidents",
				captions: ["The draft is marked unreviewed, describes systems rather than people, and leaves owners to you.", "Status updates and handoffs come from the same timeline."],
				alt: "A terminal session drafting a postmortem with timeline and actions."
			},
			{
				id: "cost-allocation",
				title: "Cost allocation",
				group: "cost",
				prompt: "Break down last month's spend by Application, Service and Environment.",
				skill: "opscanvas-starter-cost",
				captions: ["Effective cost over complete days, rolled up from Service Instances through the topology.", "Unattributed spend is its own line rather than spread across teams."],
				alt: "A terminal session showing daily spend by Application and Environment."
			},
			{
				id: "attribution",
				title: "Attribution",
				group: "cost",
				prompt: "How much of our spend isn't attributed to a Service, and why?",
				skill: "opscanvas-starter-cost",
				captions: ["Each account's unattributed spend comes with the reason attribution gives.", "Platform spend that is expected to belong to nothing is called that, not waste."],
				alt: "A terminal session listing unattributed spend by account and reason."
			},
			{
				id: "bill-jumped",
				title: "A bill that jumped",
				group: "cost",
				prompt: "Production spend is up in August compared to July. What changed?",
				skill: "opscanvas-starter-cost",
				captions: [
					"The same two causes, from cost data that ends on Aug 23; the agent says so and compares daily averages.",
					"Usage against rate shows it is capacity, not price, and the billing data is checked for revisions and credits.",
					"What reverting would save is an estimate, with what it rests on."
				],
				alt: "A terminal session tracing a cost jump to one Service's scale-up, split into usage and rate.",
				contrast: {
					captions: ["The agent queries Cost Explorer itself and finds both causes: search-api's scale-up on Aug 12, and untagged volumes.", "It also warns that the saved plans in the repository do more than their names say."],
					alt: "A terminal session tracing a cost jump from Cost Explorer.",
					runs: {
						without: {
							seconds: 50,
							costUsd: .34
						},
						with: {
							seconds: 95,
							costUsd: .91
						}
					}
				}
			},
			{
				id: "triage-findings",
				title: "Triaging findings another tool produced",
				group: "security",
				prompt: "Here are the findings from <tool>, in <file>. Rank them, map each to its owner, and drop the ones that aren't real.",
				skill: "opscanvas-starter-triage-findings",
				captions: [
					"Each finding's resource is mapped to a Service Instance and Environment.",
					"The top findings are checked live, so a stale finding is dismissed with a reason.",
					"The ranking follows the estate: Production and shared infrastructure first."
				],
				alt: "A terminal session ranking scanner findings by Service and Environment, with one dismissed as stale."
			},
			{
				id: "security-hardening",
				title: "Security hardening",
				group: "security",
				prompt: "Harden <service>. What does it have that it doesn't need?",
				skill: "opscanvas-starter-security",
				captions: ["The workload's and deploy jobs' Identities come from the topology; their policies are read live.", "Fixes are ranked, each as an edit to the file that declares the policy."],
				alt: "A terminal session finding a wildcard policy and proposing a narrower one."
			},
			{
				id: "security-findings",
				title: "Triaging security findings",
				group: "security",
				prompt: "Triage these security findings from <tool>: <file>.",
				skill: "opscanvas-starter-security",
				captions: ["Findings are ranked by known exploitation, then what they expose here, then the scanner's severity.", "A change in a regulated account is flagged as needing its own approval."],
				alt: "A terminal session ranking security findings by exposure."
			},
			{
				id: "network-paths",
				title: "Can this reach that",
				group: "security",
				prompt: "Can <service> reach <service or resource> on <port>? If not, what blocks it?",
				skill: "opscanvas-starter-network-paths",
				captions: [
					"Both ends come from your confirmed topology, with the connection their code declares.",
					"Each layer is read in the order traffic meets it, and the one that decides is named with the file that declares it.",
					"Nothing sends traffic: the provider's reachability analyzer is proposed, not run."
				],
				alt: "A terminal session tracing a path between two accounts and finding the security group that blocks it."
			},
			{
				id: "estate-audit",
				title: "Estate audit",
				group: "operations",
				prompt: "Audit <account>: what runs there that no code declares and no Service owns?",
				skill: "opscanvas-starter-estate-audit",
				captions: [
					"The agent sets what the topology accounts for against the account's live inventory.",
					"Unowned spend is split from spend that is expected to belong to nothing.",
					"Each leftover comes with its tags, as a lead on who to ask."
				],
				alt: "A terminal session auditing a production account and listing three unowned resources with their cost."
			},
			{
				id: "health-check",
				title: "Health check",
				group: "operations",
				prompt: "How is <environment> doing right now?",
				skill: "opscanvas-starter-health-check",
				captions: ["One line per Service Instance, with the reading behind it.", "An Instance with no signal is listed as a gap, not as healthy."],
				alt: "A terminal session reporting the health of each production Service."
			},
			{
				id: "sla-report",
				title: "SLA reports",
				group: "operations",
				prompt: "Write the SLA report for <application> for last month: <target> at <where it is measured>, <exclusions>.",
				skill: "opscanvas-starter-health-check",
				captions: ["You give the terms; it reports achieved against target per Service, with the minutes outside it.", "The incidents behind those minutes are named."],
				alt: "A terminal session producing a monthly availability report."
			},
			{
				id: "handing-work-off",
				title: "Handing work off",
				group: "operations",
				prompt: "I'm off next week and <person> covers <area>. Write a handoff for <work>.",
				skill: "opscanvas-starter-handoff-report",
				captions: ["The handoff names Services and Environments as the estate does, with how to reach each.", "State comes from live reads; who to call is what you said, recorded as said by you."],
				alt: "A terminal session writing a handoff document."
			},
			{
				id: "reporting-upward",
				title: "Reporting upward",
				group: "operations",
				prompt: "Write a one-page update for my manager on <area> this month.",
				skill: "opscanvas-starter-handoff-report",
				captions: ["Outcomes first, then cost against last month, risks and the decisions needed.", "The mechanics are left out; every figure says where it came from."],
				alt: "A terminal session writing a one-page monthly update."
			},
			{
				id: "architecture-review",
				title: "Architecture review",
				group: "operations",
				prompt: "Review the architecture of <application> in <environment>. What is it trading off?",
				skill: "opscanvas-starter-architecture-review",
				captions: [
					"The review follows the framework your provider publishes, and every observation cites topology, a live read or cost.",
					"Each choice is a tradeoff with what it gains and what it costs; the target that decides it is yours, so it asks.",
					"Grades are left to the assessments it names, not repeated."
				],
				alt: "A terminal session reviewing an Application's architecture as three tradeoffs."
			},
			{
				id: "assess-change-risk",
				title: "Change risk",
				group: "assess-change",
				prompt: "How risky is <plan file>? Grade it.",
				skill: "opscanvas-starter-assess-change-risk",
				captions: ["Each check gets Pass, Concern, Fail or Couldn't check, with its evidence.", "Irreversible steps come before the rating, and one unintended replacement makes it Not ready."],
				alt: "A change-risk scorecard with one failing check."
			},
			{
				id: "assess-prod-deploy",
				title: "Deploying to production",
				group: "assess-change",
				prompt: "Is <service> ready to deploy to production? Go or no-go.",
				skill: "opscanvas-starter-assess-prod-deploy",
				captions: ["Staging proof, the Pipeline, the deploy Identity and rollback are each graded.", "Stop criteria are yours to agree; until you do, that check is Couldn't check."],
				alt: "A production deploy scorecard rated ready with concerns."
			},
			{
				id: "assess-environment-parity",
				title: "Environment parity",
				group: "assess-change",
				prompt: "Does staging match production for <application>?",
				skill: "opscanvas-starter-assess-environment-parity",
				captions: ["Versions, Pipelines, shape, isolation and cost are compared per Service.", "A staging database costing more than production's is the finding."],
				alt: "An environment parity scorecard with a cost finding."
			},
			{
				id: "assess-decommission",
				title: "Decommission",
				group: "assess-change",
				prompt: "Is <resource> safe to delete?",
				skill: "opscanvas-starter-assess-decommission",
				captions: ["With no owner on record it asks rather than assumes; the tags are a lead.", "Data and traffic checks the agent could not read are Couldn't check, never Pass."],
				alt: "A decommission scorecard for an unowned database copy."
			},
			{
				id: "assess-security-posture",
				title: "Security posture",
				group: "assess-security",
				prompt: "Assess the security posture of <account or service>.",
				skill: "opscanvas-starter-assess-security-posture",
				captions: ["The account's own controls are graded, then the access, exposure and secrets assessments roll up.", "Every row says its evidence: topology, a live read, or what you said."],
				alt: "A security posture scorecard for a payments account."
			},
			{
				id: "assess-access",
				title: "Least-privilege access",
				group: "assess-security",
				prompt: "Is access to <service or role> least privilege?",
				skill: "opscanvas-starter-assess-access",
				captions: ["What acts as each Identity comes from the topology, so tightening it is safe to plan.", "A role shared by every Pipeline is the finding."],
				alt: "An access scorecard for a shared CI role."
			},
			{
				id: "assess-exposure",
				title: "Exposure",
				group: "assess-security",
				prompt: "What does <environment> expose to the internet that it shouldn't?",
				skill: "opscanvas-starter-assess-exposure",
				captions: ["Public endpoints are checked against the front doors the topology names.", "Anything else public is a Fail."],
				alt: "An exposure scorecard finding an unused public load balancer."
			},
			{
				id: "assess-pipeline-supply-chain",
				title: "Pipeline supply chain",
				group: "assess-security",
				prompt: "Can a change reach production any way other than the intended path? Assess our pipelines.",
				skill: "opscanvas-starter-assess-pipeline-supply-chain",
				captions: ["Each deploy job's Identity, trust and trigger are graded.", "Unpinned third-party actions are a Concern with the lines to change."],
				alt: "A pipeline supply chain scorecard."
			},
			{
				id: "assess-secrets",
				title: "Secrets",
				group: "assess-security",
				prompt: "Assess how <service> handles its secrets. We rotate every <period>.",
				skill: "opscanvas-starter-assess-secrets",
				captions: ["Only names and rotation dates are read, never a value.", "A secret past the rotation period you give is a Fail."],
				alt: "A secrets scorecard with one stale secret."
			},
			{
				id: "assess-failover",
				title: "Failover readiness",
				group: "assess-resilience",
				prompt: "Would <service> survive losing a zone? Assess failover readiness.",
				skill: "opscanvas-starter-assess-failover",
				captions: ["Recovery targets are graded first, and asked for, never assumed.", "The provider's failover history is read before you are asked when you last tested."],
				alt: "A failover readiness scorecard."
			},
			{
				id: "assess-backup-restore",
				title: "Backup and restore checks",
				group: "assess-resilience",
				prompt: "Are <service>'s backups good? Our policy is <retention>, and <when we last tested a restore>.",
				skill: "opscanvas-starter-assess-backup-restore",
				captions: ["Your policy and what you say about restore tests are evidence, recorded as said by you.", "The agent never runs a restore to find out; a restore never tested is a Fail."],
				alt: "A backup and restore scorecard."
			},
			{
				id: "assess-observability",
				title: "Observability",
				group: "assess-resilience",
				prompt: "Would we notice if <service> broke? Assess its observability.",
				skill: "opscanvas-starter-assess-observability",
				captions: ["Logs, metrics, alarms and their routing are each read live.", "Without an objective you give, burn-rate alerting is Couldn't check."],
				alt: "An observability scorecard."
			},
			{
				id: "assess-production-readiness",
				title: "Production readiness",
				group: "assess-resilience",
				prompt: "Is <service> production ready? Give me one grade.",
				skill: "opscanvas-starter-assess-production-readiness",
				captions: ["The composite runs the deploy, security, failover, backup, observability and ownership checks.", "Each line takes its assessment's worst outcome."],
				alt: "A production readiness scorecard combining six assessments."
			},
			{
				id: "assess-cost-coverage",
				title: "Cost coverage",
				group: "assess-cost",
				prompt: "Is our cost data complete enough to trust?",
				skill: "opscanvas-starter-assess-cost-coverage",
				captions: ["Every account the estate names is checked for cost data and how current it is.", "Attribution is graded against a stated bar, 80% of spend by default."],
				alt: "A cost coverage scorecard."
			},
			{
				id: "assess-cost-efficiency",
				title: "Right-size and remove unused",
				group: "assess-cost",
				prompt: "What should we right-size or remove in <account or environment>?",
				skill: "opscanvas-starter-assess-cost-efficiency",
				captions: ["A scale-up nobody scaled back, a staging database built like production, and copies nobody owns.", "Each saving is an estimate with its basis, counted once, with the change that takes it."],
				alt: "A cost efficiency scorecard with three savings."
			},
			{
				id: "assess-commitments",
				title: "Commitments",
				group: "assess-cost",
				prompt: "Are our reservations and savings plans being used?",
				skill: "opscanvas-starter-assess-commitments",
				captions: ["Use, expiry and gaps are graded from cost data, against a stated notice period.", "Staging paying on demand for what production has reserved is a Concern."],
				alt: "A commitments scorecard."
			},
			{
				id: "assess-topology-completeness",
				title: "Topology completeness",
				group: "assess-governance",
				prompt: "How much of our estate does OpsCanvas actually know about?",
				skill: "opscanvas-starter-assess-topology-completeness",
				captions: ["The organization's accounts, placement and attribution are graded against the topology.", "Candidates waiting for review are why some answers are thin."],
				alt: "A topology completeness scorecard."
			},
			{
				id: "assess-ownership",
				title: "Ownership",
				group: "assess-governance",
				prompt: "Does everything in <account> have an owner?",
				skill: "opscanvas-starter-assess-ownership",
				captions: ["Where tags and ownership disagree, ownership is right and the disagreement is the finding.", "A replica tagged as staging checkout belongs to production payments."],
				alt: "An ownership scorecard finding mis-tagged resources."
			},
			{
				id: "assess-lifecycle",
				title: "Lifecycle",
				group: "assess-governance",
				prompt: "What in <environment> reaches end of life in the next <horizon>?",
				skill: "opscanvas-starter-assess-lifecycle",
				captions: ["Support dates come from the provider's own reads, never from memory.", "A period only you know, such as how often images are rebuilt, is asked for."],
				alt: "A lifecycle scorecard."
			},
			{
				id: "assess-launch-readiness",
				title: "Capacity and quotas before launch",
				group: "assess-governance",
				prompt: "We expect <multiple> times normal traffic for <launch>. Are we ready?",
				skill: "opscanvas-starter-assess-launch-readiness",
				captions: ["Scaling maximums and quotas are checked against today's load times the multiple.", "The cost at peak is an estimate from today's cost data."],
				alt: "A launch readiness scorecard with one quota at risk."
			},
			{
				id: "assess-audit-readiness",
				title: "Proving changes to an auditor",
				group: "assess-governance",
				prompt: "An auditor wants proof that every change to <application> production went through review. Are we ready?",
				skill: "opscanvas-starter-assess-audit-readiness",
				captions: ["The full population of deploys is reconciled, each tied to a commit and a reviewer who did not write it.", "The scorecard is offered as a file at a path you name, ready for the auditor."],
				alt: "An audit readiness scorecard."
			}
		];
	})))();
}
// src/design/components.tsx
/** A persistent error notice with an explicit dismissal action. */
function Alert(props) {
	return (() => {
		var _el$ = _tmpl$$12(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;
		insert(_el$2, createComponent(AlertIcon, {}));
		insert(_el$3, () => props.children);
		addEventListener(_el$4, "click", props.onDismiss, true);
		insert(_el$4, createComponent(CloseIcon, {}));
		createRenderEffect(() => setAttribute(_el$4, "aria-label", props.dismissLabel ?? "Dismiss error"));
		return _el$;
	})();
}
/** Informational progress shared by account connection and Cost and Usage Setup. */
function Progress(props) {
	return (() => {
		var _el$5 = _tmpl$3$7();
		insert(_el$5, createComponent(Show, {
			get when() {
				return props.busy;
			},
			get children() {
				return _tmpl$2$9();
			}
		}), null);
		insert(_el$5, () => props.message, null);
		return _el$5;
	})();
}
function Card(props) {
	return (() => {
		var _el$7 = _tmpl$4$5();
		insert(_el$7, () => props.children);
		return _el$7;
	})();
}
function Badge(props) {
	return (() => {
		var _el$8 = _tmpl$5$4();
		insert(_el$8, () => props.children);
		createRenderEffect(() => className(_el$8, `badge badge--${props.status ?? "neutral"}`));
		return _el$8;
	})();
}
/**
* A dot and a label.
*
* The label is not optional. A colored dot alone says nothing to anyone who
* cannot distinguish the colors, and status is exactly where that matters.
*/
function StatusIndicator(props) {
	return (() => {
		var _el$9 = _tmpl$6$4(), _el$0 = _el$9.firstChild;
		insert(_el$9, () => props.children, null);
		createRenderEffect(() => className(_el$0, `status-dot status-dot--${props.status}`));
		return _el$9;
	})();
}
/**
* A button, in the variations there is a page for.
*
* `type` defaults to `submit` because the first button here is in a form, and
* the browser default is already `submit`: naming it makes that a decision
* rather than an inherited surprise for the second one.
*
* `variant` defaults to `primary`, the one style every button used before
* the identities page needed a second: `subtle` for an action that is not
* the point of the row it is in (verify, alongside remove), `warning` for one
* that reports a problem with the row it is in without being destructive, and
* `danger` for the one destructive action this app has.
*/
function Button(props) {
	return (() => {
		var _el$1 = _tmpl$7$3();
		addEventListener(_el$1, "click", props.onClick, true);
		insert(_el$1, () => props.children);
		createRenderEffect((_p$) => {
			var _v$ = `button button--${props.variant ?? "primary"}`, _v$2 = props.type ?? "submit", _v$3 = props.disabled === true;
			_v$ !== _p$.e && className(_el$1, _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$1, "type", _p$.t = _v$2);
			_v$3 !== _p$.a && (_el$1.disabled = _p$.a = _v$3);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0
		});
		return _el$1;
	})();
}
function EmptyState(props) {
	return (() => {
		var _el$10 = _tmpl$8$3(), _el$11 = _el$10.firstChild;
		insert(_el$11, () => props.title);
		insert(_el$10, createComponent(Show, {
			get when() {
				return props.children;
			},
			children: (body) => (() => {
				var _el$12 = _tmpl$9$2();
				insert(_el$12, body);
				return _el$12;
			})()
		}), null);
		return _el$10;
	})();
}
function DataList(props) {
	return (() => {
		var _el$13 = _tmpl$0$1();
		insert(_el$13, () => props.children);
		return _el$13;
	})();
}
function DataRow(props) {
	return (() => {
		var _el$14 = _tmpl$1$1(), _el$15 = _el$14.firstChild, _el$16 = _el$15.nextSibling;
		insert(_el$15, () => props.label);
		insert(_el$16, () => props.children);
		return _el$14;
	})();
}
/**
* A labeled control that can render an error against itself.
*
* Against itself rather than in a summary somewhere: a form that reports "one
* of these is wrong" at the top makes the person find which, and the field
* already knows.
*/
function Field(props) {
	return (() => {
		var _el$17 = _tmpl$10$1(), _el$18 = _el$17.firstChild;
		insert(_el$18, () => props.label);
		insert(_el$17, () => props.children, null);
		insert(_el$17, createComponent(Show, {
			get when() {
				return props.hint;
			},
			children: (hint) => (() => {
				var _el$19 = _tmpl$11$1();
				insert(_el$19, hint);
				createRenderEffect(() => setAttribute(_el$19, "id", `${props.for}-hint`));
				return _el$19;
			})()
		}), null);
		insert(_el$17, createComponent(Show, {
			get when() {
				return props.error;
			},
			children: (error) => (() => {
				var _el$20 = _tmpl$12$1();
				insert(_el$20, error);
				createRenderEffect(() => setAttribute(_el$20, "id", `${props.for}-error`));
				return _el$20;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$4 = !!(props.error !== void 0), _v$5 = props.for;
			_v$4 !== _p$.e && _el$17.classList.toggle("is-invalid", _p$.e = _v$4);
			_v$5 !== _p$.t && setAttribute(_el$18, "for", _p$.t = _v$5);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$17;
	})();
}
/** A clipboard glyph, shown until a copy succeeds. */
function CopyIcon() {
	return _tmpl$13$1();
}
/** A checkmark, shown briefly in place of `CopyIcon` right after a copy. */
function CheckIcon() {
	return _tmpl$14$1();
}
/**
* Copies `text` to the clipboard, with brief feedback rather than a toast:
* the icon itself becomes the confirmation for a couple of seconds and then
* reverts, which says "it worked" without a message that has to be
* dismissed or that outlives its own relevance.
*/
/**
* Copies `text`. An icon alone by default; `showLabel` adds the word beside it,
* as a subtle button, where the icon sits among text buttons.
*/
function CopyButton(props) {
	const [copied, setCopied] = createSignal(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(props.text);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	}
	return (() => {
		var _el$23 = _tmpl$15();
		_el$23.$$click = () => void copy();
		insert(_el$23, createComponent(Show, {
			get when() {
				return !copied();
			},
			get fallback() {
				return createComponent(CheckIcon, {});
			},
			get children() {
				return createComponent(CopyIcon, {});
			}
		}), null);
		insert(_el$23, createComponent(Show, {
			get when() {
				return props.showLabel === true;
			},
			get children() {
				var _el$24 = _tmpl$5$4();
				insert(_el$24, () => copied() ? "Copied" : "Copy");
				return _el$24;
			}
		}), null);
		createRenderEffect((_p$) => {
			var _v$6 = props.showLabel === true ? "button button--subtle command-copy--labeled" : "command-copy", _v$7 = copied() ? "Copied" : props.label ?? "Copy command";
			_v$6 !== _p$.e && className(_el$23, _p$.e = _v$6);
			_v$7 !== _p$.t && setAttribute(_el$23, "aria-label", _p$.t = _v$7);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$23;
	})();
}
/** A labeled, copyable command, for any page that hands a practitioner something to paste. */
function CommandBlock(props) {
	return (() => {
		var _el$25 = _tmpl$16(), _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling, _el$29 = _el$27.firstChild.firstChild;
		insert(_el$26, () => props.label, null);
		insert(_el$26, createComponent(Show, {
			get when() {
				return props.caveat;
			},
			children: (caveat) => ` (${caveat()})`
		}), null);
		insert(_el$29, () => props.command);
		insert(_el$27, createComponent(CopyButton, { get text() {
			return props.command;
		} }), null);
		return _el$25;
	})();
}
var _tmpl$$12, _tmpl$2$9, _tmpl$3$7, _tmpl$4$5, _tmpl$5$4, _tmpl$6$4, _tmpl$7$3, _tmpl$8$3, _tmpl$9$2, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11$1, _tmpl$12$1, _tmpl$13$1, _tmpl$14$1, _tmpl$15, _tmpl$16;
function init_components$1() {
	return (init_components$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_icons();
		_tmpl$$12 = /*#__PURE__*/ template(`<div class=alert role=alert><span class=alert-icon></span><span class=alert-message></span><button type=button class=alert-dismiss>`);
		_tmpl$2$9 = /*#__PURE__*/ template(`<span class=progress-spinner aria-hidden=true>`);
		_tmpl$3$7 = /*#__PURE__*/ template(`<p class=progress role=status>`);
		_tmpl$4$5 = /*#__PURE__*/ template(`<section class=card>`);
		_tmpl$5$4 = /*#__PURE__*/ template(`<span>`);
		_tmpl$6$4 = /*#__PURE__*/ template(`<span class=status><span aria-hidden=true>`);
		_tmpl$7$3 = /*#__PURE__*/ template(`<button>`);
		_tmpl$8$3 = /*#__PURE__*/ template(`<div class=empty-state><h3>`);
		_tmpl$9$2 = /*#__PURE__*/ template(`<p>`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<dl class=data-list>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<div class=data-row><dt></dt><dd>`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<div class=field><label class=field-label>`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<p class=field-hint>`);
		_tmpl$12$1 = /*#__PURE__*/ template(`<p class=field-error role=alert>`);
		_tmpl$13$1 = /*#__PURE__*/ template(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none aria-hidden=true><rect x=5.5 y=5.5 width=8 height=8 rx=1.5 stroke=currentColor stroke-width=1.3></rect><path d="M3.5 10.5V3.5a1 1 0 0 1 1-1h7"stroke=currentColor stroke-width=1.3 stroke-linecap=round>`);
		_tmpl$14$1 = /*#__PURE__*/ template(`<svg width=14 height=14 viewBox="0 0 16 16"fill=none aria-hidden=true><path d="M3.5 8.5l3 3 6-7"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round>`);
		_tmpl$15 = /*#__PURE__*/ template(`<button type=button>`);
		_tmpl$16 = /*#__PURE__*/ template(`<div class=command-block><span class=command-label></span><div class=command-row><pre class=command-pre><code>`);
		delegateEvents(["click"]);
	})))();
}
// src/design/restarted-modal.tsx
function reload() {
	location.reload();
}
function RestartedModal() {
	let dialog;
	onMount(() => dialog?.showModal());
	return (() => {
		var _el$ = _tmpl$$11(), _el$4 = _el$.firstChild.nextSibling.nextSibling;
		_el$.addEventListener("close", reload);
		_el$.addEventListener("cancel", (event) => {
			event.preventDefault();
			reload();
		});
		var _ref$ = dialog;
		typeof _ref$ === "function" ? use(_ref$, _el$) : dialog = _el$;
		_el$4.$$click = reload;
		return _el$;
	})();
}
var _tmpl$$11;
function init_restarted_modal$1() {
	return (init_restarted_modal$1 = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$$11 = /*#__PURE__*/ template(`<dialog class=restarted-modal aria-labelledby=restarted-modal-title aria-describedby=restarted-modal-body><h2 id=restarted-modal-title>OpsCanvas restarted</h2><p id=restarted-modal-body>Refresh this page to reconnect. Anything on it that was not saved will be lost.</p><button type=button class="button button--primary">Refresh`);
		delegateEvents(["click"]);
	})))();
}
// src/design/color-mode.ts
function isChoice(value) {
	return value !== null && COLOR_CHOICES.includes(value);
}
/**
* `localStorage`, or something shaped like it that forgets.
*
* Reading the property is itself what throws when storage is blocked, which is
* a `SecurityError` in a browser configured to refuse it rather than an
* exception from `getItem`. Guarding inside the read functions is not enough:
* evaluating `localStorage` to pass it in throws first, before any handler of
* theirs runs.
*
* This is a fallback and it is deliberate. The alternative is that a
* practitioner who blocks storage gets no surface at all, because the theme is
* resolved before anything renders, and losing the whole page to remember a
* color is not a trade worth making.
*/
function choiceStorage() {
	try {
		return globalThis.localStorage;
	} catch {
		return forgetful;
	}
}
/**
* The stored choice, or `system` when there is none.
*
* An unreadable or unrecognized value reads as `system` rather than failing.
* That is the one fallback here and it is deliberate: storage can be
* unavailable in a private window, and a surface that will not render because
* it cannot remember a theme is worse than one that follows the machine.
*/
function storedChoice(storage) {
	let raw;
	try {
		raw = storage.getItem(COLOR_MODE_KEY);
	} catch {
		return "system";
	}
	return isChoice(raw) ? raw : "system";
}
/**
* Writes a choice, or clears it when the viewer returns to following the
* system.
*
* Clearing rather than storing `system` is what makes returning work. A stored
* `system` would be indistinguishable from a stored choice to anything that
* only checks whether a key is present.
*/
function storeChoice(storage, choice) {
	try {
		if (choice === "system") storage.removeItem(COLOR_MODE_KEY);
		else storage.setItem(COLOR_MODE_KEY, choice);
	} catch {}
}
/** What to render, given a choice and what the operating system reports. */
function resolveMode(choice, systemPrefersDark) {
	if (choice === "light") return "light";
	if (choice === "dark") return "dark";
	return systemPrefersDark ? "dark" : "light";
}
/** Puts the resolved mode where the CSS can select on it. */
function applyMode(root, mode) {
	root.setAttribute(COLOR_MODE_ATTRIBUTE, mode);
}
var COLOR_CHOICES, COLOR_MODE_KEY, COLOR_MODE_ATTRIBUTE, forgetful;
function init_color_mode() {
	return (init_color_mode = __esmMin((() => {
		COLOR_CHOICES = [
			"system",
			"light",
			"dark"
		];
		COLOR_MODE_KEY = "opscanvas.web.colorMode";
		COLOR_MODE_ATTRIBUTE = "data-color-mode";
		forgetful = {
			getItem: () => null,
			setItem: () => void 0,
			removeItem: () => void 0
		};
	})))();
}
// src/design/color-mode-toggle.tsx
/**
* Applies the stored choice before anything renders.
*
* Called from the entry point rather than from this component, so a page
* without the toggle still resolves a theme, and so the attribute is set before
* first paint rather than flashing the wrong one.
*/
function startColorMode() {
	const media = window.matchMedia(DARK_QUERY);
	const apply = () => {
		applyMode(document.documentElement, resolveMode(storedChoice(choiceStorage()), media.matches));
	};
	apply();
	media.addEventListener("change", apply);
	return () => {
		media.removeEventListener("change", apply);
	};
}
/**
* Three states, one of which is not choosing, side by side as pressed buttons.
*
* All three stay visible so the current choice reads at a glance, and the
* system option is legible as "follow the machine" beside the sun and moon in
* a way a lone monitor glyph is not. Each name is the button's accessible label
* and its tooltip.
*/
function ColorModeToggle() {
	const [choice, setChoice] = createSignal("system");
	onMount(() => {
		setChoice(storedChoice(choiceStorage()));
		onCleanup(startColorMode());
	});
	const choose = (next) => {
		setChoice(next);
		storeChoice(choiceStorage(), next);
		applyMode(document.documentElement, resolveMode(next, window.matchMedia(DARK_QUERY).matches));
	};
	return (() => {
		var _el$ = _tmpl$$10();
		insert(_el$, createComponent(For, {
			each: COLOR_CHOICES,
			children: (option) => (() => {
				var _el$2 = _tmpl$2$8();
				_el$2.$$click = () => {
					choose(option);
				};
				insert(_el$2, createComponent(Dynamic, { get component() {
					return ICONS[option];
				} }));
				createRenderEffect((_p$) => {
					var _v$ = !!(choice() === option), _v$2 = choice() === option, _v$3 = LABELS[option], _v$4 = LABELS[option];
					_v$ !== _p$.e && _el$2.classList.toggle("is-current", _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$2, "aria-pressed", _p$.t = _v$2);
					_v$3 !== _p$.a && setAttribute(_el$2, "aria-label", _p$.a = _v$3);
					_v$4 !== _p$.o && setAttribute(_el$2, "title", _p$.o = _v$4);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0
				});
				return _el$2;
			})()
		}));
		return _el$;
	})();
}
var _tmpl$$10, _tmpl$2$8, LABELS, ICONS, DARK_QUERY;
function init_color_mode_toggle$1() {
	return (init_color_mode_toggle$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_color_mode();
		init_icons();
		_tmpl$$10 = /*#__PURE__*/ template(`<div class=color-mode role=group aria-label="Color mode">`);
		_tmpl$2$8 = /*#__PURE__*/ template(`<button type=button class=color-mode-option>`);
		LABELS = {
			system: "System",
			light: "Light",
			dark: "Dark"
		};
		ICONS = {
			system: MonitorIcon,
			light: SunIcon,
			dark: MoonIcon
		};
		DARK_QUERY = "(prefers-color-scheme: dark)";
		delegateEvents(["click"]);
	})))();
}
// src/design/update-notice.tsx
/** Across the top of every page, only when a newer public version is known. */
function UpdateBanner(props) {
	const shown = () => newerVersionToShow(props.poll);
	return createComponent(Switch, { get children() {
		return createComponent(Match, {
			get when() {
				return shown();
			},
			children: (version) => (() => {
				var _el$ = _tmpl$$9(), _el$5 = _el$.firstChild.nextSibling, _el$6 = _el$5.nextSibling.nextSibling;
				_el$6.nextSibling;
				insert(_el$, () => version().newer, _el$5);
				insert(_el$, () => version().current, _el$6);
				return _el$;
			})()
		});
	} });
}
/** At the foot of the nav, only when checking has been turned off. */
function UpdateCheckNotice(props) {
	return createComponent(Switch, { get children() {
		return createComponent(Match, {
			get when() {
				return checkingIsDisabled(props.poll);
			},
			get children() {
				return _tmpl$2$7();
			}
		});
	} });
}
var _tmpl$$9, _tmpl$2$7;
function init_update_notice$1() {
	return (init_update_notice$1 = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$$9 = /*#__PURE__*/ template(`<div class=update-banner role=status>New version available (<!>), current version (<!>). To upgrade, run <code>npm install -g @opscanvas/opscanvas</code> and then <code>opscanvas setup</code>, which replaces the running daemon. On Windows, run <code>opscanvas uninstall</code> first.`);
		_tmpl$2$7 = /*#__PURE__*/ template(`<details class=update-check-notice><summary>Update check disabled</summary><p>Run <code>opscanvas setup</code> without <code>--no-update-check</code> to turn it back on.`);
	})))();
}
// src/design/brand/logo-wordmark-light.svg
var logo_wordmark_light_default;
function init_logo_wordmark_light() {
	return (init_logo_wordmark_light = __esmMin((() => {
		logo_wordmark_light_default = "/assets/logo-wordmark-light-DvltDuln.svg";
	})))();
}
// src/design/shell.tsx
/**
* The persistent frame: navigation on the left, the page on the right.
*
* The sidebar is dark in both themes, which is the arrangement the design
* system describes rather than a light-mode accident.
*/
function Shell(props) {
	return (() => {
		var _el$ = _tmpl$2$6(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$3.nextSibling, _el$6 = _el$5.nextSibling, _el$7 = _el$6.firstChild, _el$8 = _el$2.nextSibling, _el$9 = _el$8.firstChild, _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$0.nextSibling, _el$12 = _el$9.nextSibling;
		setAttribute(_el$4, "src", logo_wordmark_light_default);
		insert(_el$5, createComponent(For, {
			get each() {
				return props.destinations ?? [];
			},
			children: (destination) => (() => {
				var _el$13 = _tmpl$4$4(), _el$14 = _el$13.firstChild, _el$15 = _el$14.firstChild;
				insert(_el$15, () => destination.label);
				insert(_el$14, createComponent(Show, {
					get when() {
						return destination.badge;
					},
					get children() {
						return _tmpl$3$6();
					}
				}), null);
				insert(_el$13, createComponent(Show, {
					get when() {
						return destination.children;
					},
					children: (children) => (() => {
						var _el$17 = _tmpl$5$3();
						insert(_el$17, createComponent(For, {
							get each() {
								return children();
							},
							children: (child) => (() => {
								var _el$18 = _tmpl$6$3(), _el$19 = _el$18.firstChild, _el$20 = _el$19.firstChild;
								insert(_el$20, () => child.label);
								insert(_el$19, createComponent(Show, {
									get when() {
										return child.badge;
									},
									get children() {
										return _tmpl$3$6();
									}
								}), null);
								createRenderEffect((_p$) => {
									var _v$6 = !!(child.current === true), _v$7 = child.href, _v$8 = child.current === true ? "page" : void 0;
									_v$6 !== _p$.e && _el$19.classList.toggle("is-current", _p$.e = _v$6);
									_v$7 !== _p$.t && setAttribute(_el$19, "href", _p$.t = _v$7);
									_v$8 !== _p$.a && setAttribute(_el$19, "aria-current", _p$.a = _v$8);
									return _p$;
								}, {
									e: void 0,
									t: void 0,
									a: void 0
								});
								return _el$18;
							})()
						}));
						return _el$17;
					})()
				}), null);
				createRenderEffect((_p$) => {
					var _v$ = !!(destination.expanded === true), _v$2 = !!(destination.current === true), _v$3 = destination.href, _v$4 = destination.current === true ? "page" : void 0, _v$5 = destination.expanded === void 0 ? void 0 : destination.expanded;
					_v$ !== _p$.e && _el$13.classList.toggle("shell-nav-group", _p$.e = _v$);
					_v$2 !== _p$.t && _el$14.classList.toggle("is-current", _p$.t = _v$2);
					_v$3 !== _p$.a && setAttribute(_el$14, "href", _p$.a = _v$3);
					_v$4 !== _p$.o && setAttribute(_el$14, "aria-current", _p$.o = _v$4);
					_v$5 !== _p$.i && setAttribute(_el$14, "aria-expanded", _p$.i = _v$5);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0,
					i: void 0
				});
				return _el$13;
			})()
		}));
		insert(_el$6, createComponent(UpdateCheckNotice, { get poll() {
			return props.updatePoll;
		} }), _el$7);
		insert(_el$7, createComponent(For, {
			get each() {
				return props.utilityDestinations ?? [];
			},
			children: (destination) => (() => {
				var _el$22 = _tmpl$7$2(), _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild;
				insert(_el$24, createComponent(Show, {
					get when() {
						return destination.icon === "status";
					},
					get children() {
						return createComponent(StatusIcon, {});
					}
				}), null);
				insert(_el$24, createComponent(Show, {
					get when() {
						return destination.icon === "feedback";
					},
					get children() {
						return createComponent(FeedbackIcon, {});
					}
				}), null);
				insert(_el$24, () => destination.label, null);
				createRenderEffect((_p$) => {
					var _v$9 = !!(destination.current === true), _v$0 = destination.href, _v$1 = destination.current === true ? "page" : void 0;
					_v$9 !== _p$.e && _el$23.classList.toggle("is-current", _p$.e = _v$9);
					_v$0 !== _p$.t && setAttribute(_el$23, "href", _p$.t = _v$0);
					_v$1 !== _p$.a && setAttribute(_el$23, "aria-current", _p$.a = _v$1);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				return _el$22;
			})()
		}));
		insert(_el$6, createComponent(ColorModeToggle, {}), null);
		insert(_el$8, createComponent(UpdateBanner, { get poll() {
			return props.updatePoll;
		} }), _el$9);
		insert(_el$1, () => props.title);
		insert(_el$0, createComponent(Show, {
			get when() {
				return props.subtitle;
			},
			children: (subtitle) => (() => {
				var _el$25 = _tmpl$8$2();
				insert(_el$25, subtitle);
				return _el$25;
			})()
		}), null);
		insert(_el$10, createComponent(Show, {
			get when() {
				return props.actions;
			},
			children: (actions) => (() => {
				var _el$26 = _tmpl$9$1();
				insert(_el$26, actions);
				return _el$26;
			})()
		}), null);
		insert(_el$10, () => props.accountControl, null);
		insert(_el$8, createComponent(Show, {
			get when() {
				return props.notice;
			},
			get children() {
				var _el$11 = _tmpl$$8();
				insert(_el$11, () => props.notice);
				return _el$11;
			}
		}), _el$12);
		insert(_el$12, () => props.children);
		createRenderEffect(() => setAttribute(_el$3, "href", props.homeHref ?? "/"));
		return _el$;
	})();
}
var _tmpl$$8, _tmpl$2$6, _tmpl$3$6, _tmpl$4$4, _tmpl$5$3, _tmpl$6$3, _tmpl$7$2, _tmpl$8$2, _tmpl$9$1;
function init_shell$1() {
	return (init_shell$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_color_mode_toggle$1();
		init_icons();
		init_update_notice$1();
		init_logo_wordmark_light();
		_tmpl$$8 = /*#__PURE__*/ template(`<div class=shell-notice>`);
		_tmpl$2$6 = /*#__PURE__*/ template(`<div class=shell><nav class=shell-nav aria-label="Main navigation"><a class=shell-brand><img class=shell-brand-mark alt=OpsCanvas></a><ul class=shell-nav-list></ul><div class=shell-nav-foot><ul class=shell-nav-list></ul></div></nav><main class=shell-content><header class=shell-header><div class=shell-header-text><h1></h1></div><div class=shell-header-controls></div></header><div class=shell-body>`);
		_tmpl$3$6 = /*#__PURE__*/ template(`<span class=shell-nav-badge role=img aria-label="Work is waiting">`);
		_tmpl$4$4 = /*#__PURE__*/ template(`<li><a class=shell-nav-link><span>`);
		_tmpl$5$3 = /*#__PURE__*/ template(`<ul class=shell-nav-children>`);
		_tmpl$6$3 = /*#__PURE__*/ template(`<li><a class="shell-nav-link shell-nav-child"><span>`);
		_tmpl$7$2 = /*#__PURE__*/ template(`<li><a class=shell-nav-link><span class=shell-nav-label>`);
		_tmpl$8$2 = /*#__PURE__*/ template(`<p class=shell-subtitle aria-live=polite>`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<div class=shell-actions>`);
	})))();
}
// src/design/shell-chrome.tsx
/** Lets a page set the one-line shell subtitle without assembling its own header. */
function ShellSubtitleProvider(props) {
	return createComponent(ShellSubtitleContext.Provider, {
		get value() {
			return props.value;
		},
		get children() {
			return props.children;
		}
	});
}
function useShellSubtitle() {
	const value = useContext(ShellSubtitleContext);
	if (value === void 0) throw new TypeError("Shell subtitle context is unavailable.");
	return value;
}
/** Lets a page put its own controls beside the shell title. */
function ShellActionsProvider(props) {
	return createComponent(ShellActionsContext.Provider, {
		get value() {
			return props.value;
		},
		get children() {
			return props.children;
		}
	});
}
/**
* Draws `render` beside the shell title for as long as the calling page is
* mounted, and clears it when the page goes, so one page's controls never
* outlive it into the next.
*/
function useShellActions(render) {
	const setActions = useContext(ShellActionsContext);
	if (setActions === void 0) throw new TypeError("Shell actions context is unavailable.");
	setActions(() => render);
	onCleanup(() => {
		setActions(void 0);
	});
}
var ShellSubtitleContext, ShellActionsContext;
function init_shell_chrome() {
	return (init_shell_chrome = __esmMin((() => {
		init_web();
		init_solid();
		ShellSubtitleContext = createContext();
		ShellActionsContext = createContext();
	})))();
}
// src/instant-view.ts
/**
* One UTC instant, as the reader's own clock would have shown it.
*
* A value that is not a parseable instant is returned unchanged rather than
* rendered as `Invalid Date`: if the daemon ever sends something this does not
* understand, showing what arrived is more use to whoever has to explain it than
* showing that the page could not read it.
*/
function localInstant(instant, options = {}) {
	const parsed = new Date(instant);
	if (Number.isNaN(parsed.getTime())) return instant;
	return new Intl.DateTimeFormat(options.locale, {
		...FIELDS,
		...options.timeZone === void 0 ? {} : { timeZone: options.timeZone }
	}).format(parsed);
}
var FIELDS;
function init_instant_view() {
	return (init_instant_view = __esmMin((() => {
		FIELDS = {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "numeric",
			minute: "2-digit",
			second: "2-digit",
			timeZoneName: "short"
		};
	})))();
}
// src/feedback-form.ts
/** The field-level problem with this draft, when it has one. */
function feedbackProblem(feedback) {
	const result = feedbackRequestSchema.safeParse({ feedback });
	if (result.success) return void 0;
	return result.error.issues[0]?.message ?? "Feedback is invalid";
}
/** A trimmed, bounded submission for the daemon, or null when invalid. */
function validFeedback(feedback) {
	const result = feedbackRequestSchema.safeParse({ feedback });
	return result.success ? result.data : null;
}
/** The length the contract counts, after the same trim the schema applies. */
function feedbackCountedLength(feedback) {
	return feedback.trim().length;
}
function init_feedback_form() {
	return (init_feedback_form = __esmMin((() => {
		init_src();
	})))();
}
// src/feedback-page.tsx
function FeedbackPage() {
	const [draft, setDraft] = createSignal("");
	const [attempted, setAttempted] = createSignal(false);
	const [pending, setPending] = createSignal(false);
	const [refusal, setRefusal] = createSignal(void 0);
	const [submitted, setSubmitted] = createSignal(false);
	const problem = () => attempted() ? feedbackProblem(draft()) : void 0;
	async function submit(event) {
		event.preventDefault();
		if (pending()) return;
		setAttempted(true);
		setRefusal(void 0);
		setSubmitted(false);
		const feedback = validFeedback(draft());
		if (feedback === null) return;
		setPending(true);
		const answer = await sendRequest({
			method: "POST",
			path: FEEDBACK_PATH,
			schema: feedbackSubmittedSchema,
			attempted: "submit feedback to OpsCanvas support",
			body: feedback,
			timeoutMs: FEEDBACK_REQUEST_TIMEOUT_MS
		});
		setPending(false);
		if (!answer.ok) {
			setRefusal(answer.error.code === "report_failed" ? "We couldn't deliver your feedback right now. Please try again in a moment." : "Something went wrong. Please try again.");
			return;
		}
		setDraft("");
		setAttempted(false);
		setSubmitted(true);
	}
	return createComponent(Card, { get children() {
		var _el$ = _tmpl$3$5();
		_el$.firstChild;
		_el$.addEventListener("submit", (event) => {
			submit(event);
		});
		insert(_el$, createComponent(Field, {
			label: "Your message",
			"for": "feedback",
			get error() {
				return problem();
			},
			get hint() {
				return memo(() => feedbackCountedLength(draft()) > 0)() ? `${String(feedbackCountedLength(draft()))} / ${String(FEEDBACK_MAX_LENGTH)}` : `Up to ${String(FEEDBACK_MAX_LENGTH)} characters.`;
			},
			get children() {
				var _el$3 = _tmpl$$7();
				_el$3.$$input = (event) => {
					setDraft(event.currentTarget.value);
					setSubmitted(false);
				};
				createRenderEffect((_p$) => {
					var _v$ = pending(), _v$2 = problem() !== void 0, _v$3 = problem() === void 0 ? "feedback-hint" : "feedback-hint feedback-error";
					_v$ !== _p$.e && (_el$3.disabled = _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$3, "aria-invalid", _p$.t = _v$2);
					_v$3 !== _p$.a && setAttribute(_el$3, "aria-describedby", _p$.a = _v$3);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				createRenderEffect(() => _el$3.value = draft());
				return _el$3;
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return refusal();
			},
			children: (message) => (() => {
				var _el$5 = _tmpl$4$3();
				insert(_el$5, message);
				return _el$5;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return submitted();
			},
			get children() {
				return _tmpl$2$5();
			}
		}), null);
		insert(_el$, createComponent(Button, {
			get disabled() {
				return pending();
			},
			get children() {
				return pending() ? "Sending." : "Send";
			}
		}), null);
		return _el$;
	} });
}
var _tmpl$$7, _tmpl$2$5, _tmpl$3$5, _tmpl$4$3, FEEDBACK_REQUEST_TIMEOUT_MS;
function init_feedback_page$1() {
	return (init_feedback_page$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_daemon();
		init_components$1();
		init_feedback_form();
		_tmpl$$7 = /*#__PURE__*/ template(`<textarea class=feedback-textarea id=feedback name=feedback>`);
		_tmpl$2$5 = /*#__PURE__*/ template(`<p class="form-message form-message--success"role=status>Sent. Thanks for helping us improve OpsCanvas!`);
		_tmpl$3$5 = /*#__PURE__*/ template(`<form class=form novalidate><p>Report a bug, share a suggestion, or tell us what's working well. Your message goes directly to the OpsCanvas team.`);
		_tmpl$4$3 = /*#__PURE__*/ template(`<p class=form-message role=alert>`);
		FEEDBACK_REQUEST_TIMEOUT_MS = 12e3;
		delegateEvents(["input"]);
	})))();
}
// src/identities-view.ts
/** Every approved identity, grouped by provider and sorted for stable display. */
function groupByProvider(identities) {
	const groups = /* @__PURE__ */ new Map();
	for (const identity of identities) {
		const existing = groups.get(identity.provider);
		if (existing === void 0) groups.set(identity.provider, [identity]);
		else existing.push(identity);
	}
	for (const list of groups.values()) list.sort((a, b) => a.selector.localeCompare(b.selector));
	return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}
/** What to show for an identity's name: its alias, falling back to the raw selector. */
function displayName(identity) {
	return identity.alias ?? identity.selector;
}
/**
* The usage-history line for an identity: when it last succeeded and how many
* consecutive failures have been reported since, or a plain statement that
* nothing has been reported yet — for an identity approved by skipping
* verification, which otherwise carries no record of ever having worked.
*/
function usageHistoryLabel(identity, options = {}) {
	if (identity.lastSuccessAt === null && identity.consecutiveFailures === 0) return "no usage reported yet";
	const success = identity.lastSuccessAt === null ? "never succeeded" : `last succeeded ${localInstant(identity.lastSuccessAt, options)}`;
	return identity.consecutiveFailures === 0 ? success : `${success}, ${String(identity.consecutiveFailures)} consecutive failure${identity.consecutiveFailures === 1 ? "" : "s"} since`;
}
/**
* The account line for an identity: which account it resolved to and whether
* that is a verified fact or the configuration's own claim, or a plain statement
* that none is recorded.
*
* Said on the page because it is what decides whether a cost row for that
* account is kept, so a practitioner looking at why their spend is incomplete
* can see the answer beside the identity rather than having to infer it. The
* provenance is never dropped: a declared account is the practitioner's own
* claim in their own configuration, and a page that showed it as plainly as a
* verified one would be presenting a claim as a fact.
*/
function accountLabel(identity) {
	if (identity.accountId === null) return "no account recorded";
	return identity.accountProvenance === "verified" ? `account ${identity.accountId}, verified` : `account ${identity.accountId}, declared by its own configuration`;
}
/**
* Whether the approved list is known to be non-empty, as a tri-state: `undefined`
* both while nothing has come back yet and on a failed read.
*
* The two `undefined` cases matter equally to a caller like `CandidatesSection`,
* which spends this value once to decide whether to default-collapse and never
* again. A failed read resolving to a concrete `false` "none approved" would
* spend that one-time decision on data that was never actually the approved
* count, and a later successful reload could never correct it.
*/
function hasApprovedIdentities(result) {
	return result?.ok === true ? result.value.length > 0 : void 0;
}
/**
* A collision-free key for a provider/selector pair, for dedup and removal
* from a candidate list.
*
* JSON-encoded rather than joined with a plain separator: both fields are
* free-form, so a `${provider} ${selector}` join could equate two different
* pairs (a selector containing a space, say) and remove the wrong candidate
* from the list after an approval.
*/
function identityRefKey(ref) {
	return JSON.stringify([ref.provider, ref.selector]);
}
/** A short, stable initialism for a provider with no dedicated logo, e.g. "AWS" -> "AW". */
function providerInitials(provider) {
	const trimmed = provider.trim();
	if (trimmed.length === 0) return "?";
	const words = trimmed.split(/[\s_-]+/).filter((word) => word.length > 0);
	if (words.length >= 2) return `${words[0]?.[0] ?? ""}${words[1]?.[0] ?? ""}`.toUpperCase();
	return trimmed.slice(0, 2).toUpperCase();
}
/** A human-readable label for a provider's own identifier, e.g. "aws" -> "Aws". */
function providerLabel(provider) {
	if (provider.length === 0) return provider;
	return `${provider[0]?.toUpperCase() ?? ""}${provider.slice(1)}`;
}
/**
* Greedily packs items into `columnCount` columns, each item going to
* whichever column currently holds the least total weight, so a tall card
* pairs with several short ones instead of every column stretching to match
* the tallest.
*
* Sorted by weight descending first: placing the heaviest items before the
* lightest keeps a late run of small items from landing lopsided in whichever
* column happened to be shortest at that moment, which packing in the given
* order alone cannot guarantee.
*/
function packColumns(items, weight, columnCount) {
	const columns = Array.from({ length: Math.max(1, columnCount) }, () => ({
		items: [],
		total: 0
	}));
	const sorted = [...items].sort((a, b) => weight(b) - weight(a));
	for (const item of sorted) {
		const lightest = columns.reduce((min, column) => column.total < min.total ? column : min);
		lightest.items.push(item);
		lightest.total += weight(item);
	}
	return columns.map((column) => column.items);
}
function init_identities_view() {
	return (init_identities_view = __esmMin((() => {
		init_instant_view();
	})))();
}
// src/design/chevron.tsx
function Chevron(props) {
	return (() => {
		var _el$ = _tmpl$$6();
		createRenderEffect((_p$) => {
			var _v$ = !props.expanded, _v$2 = !!(props.prominent === true), _v$3 = props.prominent === true ? 20 : 16, _v$4 = props.prominent === true ? 20 : 16;
			_v$ !== _p$.e && _el$.classList.toggle("is-collapsed", _p$.e = _v$);
			_v$2 !== _p$.t && _el$.classList.toggle("chevron--prominent", _p$.t = _v$2);
			_v$3 !== _p$.a && setAttribute(_el$, "width", _p$.a = _v$3);
			_v$4 !== _p$.o && setAttribute(_el$, "height", _p$.o = _v$4);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0
		});
		return _el$;
	})();
}
var _tmpl$$6;
function init_chevron$1() {
	return (init_chevron$1 = __esmMin((() => {
		init_web();
		_tmpl$$6 = /*#__PURE__*/ template(`<svg class=chevron viewBox="0 0 16 16"fill=none aria-hidden=true><path d="M4 6l4 4 4-4"stroke=currentColor stroke-width=1.5 stroke-linecap=round stroke-linejoin=round>`);
	})))();
}
// src/identities-page.tsx
function problem(error) {
	return `${error.message} (while trying to ${error.attempted})`;
}
async function fetchIdentities(sendRequest) {
	const answer = await sendRequest({
		method: "GET",
		path: IDENTITY_APPROVE_PATH,
		schema: identityListSchema,
		attempted: "list every approved identity"
	});
	return answer.ok ? ok(answer.value.value.identities) : answer;
}
async function fetchCandidates(sendRequest) {
	const answer = await sendRequest({
		method: "GET",
		path: IDENTITY_ENUMERATE_PATH,
		schema: identityCandidatesSchema,
		attempted: "enumerate locally configured identities"
	});
	return answer.ok ? ok(answer.value.value.candidates) : answer;
}
/** A single identity's row within its provider's card. */
function IdentityRow(props) {
	const pending = () => props.state.pending;
	const result = () => props.state.result;
	const confirmingRemove = () => props.state.confirmingRemove;
	async function verify() {
		props.setState({
			pending: "verify",
			result: null
		});
		const answer = await props.sendRequest({
			method: "POST",
			path: IDENTITY_VERIFY_PATH,
			schema: identityVerifiedSchema,
			attempted: "verify an approved identity",
			body: {
				provider: props.identity.provider,
				selector: props.identity.selector
			},
			timeoutMs: IDENTITY_LOGIN_REQUEST_TIMEOUT_MS
		});
		props.setState({ pending: null });
		if (!answer.ok) {
			props.setState({ result: problem(answer.error) });
			return;
		}
		if (answer.value.value.succeeded) {
			props.setState({ result: "verified just now" });
			props.onVerified();
			return;
		}
		const cause = answer.value.value.cause?.replaceAll("_", " ");
		props.setState({ result: `${cause === void 0 ? "login failed" : `verification failed (${cause})`}: ${answer.value.value.message ?? "no further detail"}` });
	}
	async function remove() {
		props.setState({
			confirmingRemove: false,
			pending: "remove",
			result: null
		});
		const answer = await props.sendRequest({
			method: "DELETE",
			path: IDENTITY_REMOVE_PATH,
			schema: identityRemovedSchema,
			attempted: "remove an approved identity",
			body: {
				provider: props.identity.provider,
				selector: props.identity.selector
			}
		});
		props.setState({ pending: null });
		if (!answer.ok) {
			props.setState({ result: problem(answer.error) });
			return;
		}
		props.setState(EMPTY_ROW_STATE);
		props.onRemoved();
	}
	return (() => {
		var _el$ = _tmpl$3$4(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$6 = _el$2.nextSibling, _el$9 = _el$6.firstChild.nextSibling;
		_el$9.nextSibling;
		var _el$0 = _el$6.nextSibling;
		insert(_el$3, () => displayName(props.identity));
		insert(_el$4, createComponent(Button, {
			variant: "subtle",
			type: "button",
			get disabled() {
				return pending() !== null;
			},
			onClick: () => void verify(),
			get children() {
				return pending() === "verify" ? "Verifying." : "Verify";
			}
		}), null);
		insert(_el$4, createComponent(Button, {
			variant: "danger",
			type: "button",
			get disabled() {
				return pending() !== null;
			},
			onClick: () => {
				props.setState({ confirmingRemove: true });
			},
			get children() {
				return pending() === "remove" ? "Removing." : "Remove";
			}
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return props.identity.alias !== null;
			},
			get children() {
				var _el$5 = _tmpl$$5();
				insert(_el$5, () => props.identity.selector);
				return _el$5;
			}
		}), _el$6);
		insert(_el$6, () => localInstant(props.identity.approvedAt), _el$9);
		insert(_el$6, () => usageHistoryLabel(props.identity), null);
		insert(_el$0, () => accountLabel(props.identity));
		insert(_el$, createComponent(Show, {
			get when() {
				return result();
			},
			children: (message) => (() => {
				var _el$17 = _tmpl$4$2();
				insert(_el$17, message);
				return _el$17;
			})()
		}), null);
		insert(_el$, createComponent(Show, {
			get when() {
				return confirmingRemove();
			},
			get children() {
				var _el$1 = _tmpl$2$4(), _el$10 = _el$1.firstChild, _el$14 = _el$10.firstChild.nextSibling, _el$15 = _el$14.nextSibling.nextSibling;
				_el$15.nextSibling;
				var _el$16 = _el$10.nextSibling;
				insert(_el$10, () => displayName(props.identity), _el$14);
				insert(_el$10, () => props.identity.provider, _el$15);
				insert(_el$16, createComponent(Button, {
					variant: "danger",
					type: "button",
					onClick: () => void remove(),
					children: "Remove"
				}), null);
				insert(_el$16, createComponent(Button, {
					variant: "subtle",
					type: "button",
					onClick: () => {
						props.setState({ confirmingRemove: false });
					},
					children: "Cancel"
				}), null);
				createRenderEffect(() => setAttribute(_el$1, "aria-label", `Remove ${displayName(props.identity)}?`));
				return _el$1;
			}
		}), null);
		return _el$;
	})();
}
/**
* A candidate row in the add flow: a not-yet-approved identity, the command
* that would confirm it actually works, and a button to approve it anyway.
*
* Approving here records the identity without a live login: see
* `CandidatesSection`'s own disclaimer, above every row this appears in. The
* daemon's `checkLogin` and this page's own "Verify" button (once the
* identity is approved and listed below) are what actually run one, on
* request rather than as a gate on approving.
*/
function CandidateRow(props) {
	const [pending, setPending] = createSignal(false);
	const [result, setResult] = createSignal(null);
	const [done, setDone] = createSignal(false);
	async function approve() {
		setPending(true);
		setResult(null);
		const answer = await props.sendRequest({
			method: "POST",
			path: IDENTITY_TRUST_PATH,
			schema: identityApprovedSchema,
			attempted: "approve an identity for use",
			body: {
				provider: props.candidate.provider,
				selector: props.candidate.selector,
				...props.candidate.declaredAccountId === void 0 ? {} : { declaredAccountId: props.candidate.declaredAccountId }
			}
		});
		setPending(false);
		if (!answer.ok) {
			setResult(problem(answer.error));
			return;
		}
		setDone(true);
		props.onApproved();
	}
	const hint = identityLoginHint(props.candidate.provider, props.candidate.selector, props.candidate.awsMechanism);
	return (() => {
		var _el$18 = _tmpl$5$2(), _el$20 = _el$18.firstChild.firstChild, _el$21 = _el$20.firstChild, _el$22 = _el$20.nextSibling;
		insert(_el$20, () => props.candidate.provider, _el$21);
		insert(_el$20, () => props.candidate.selector, null);
		insert(_el$22, createComponent(Show, {
			get when() {
				return !done();
			},
			get fallback() {
				return _tmpl$6$2();
			},
			get children() {
				return createComponent(Button, {
					type: "button",
					get disabled() {
						return pending();
					},
					onClick: () => void approve(),
					get children() {
						return pending() ? "Approving." : "Approve for Use";
					}
				});
			}
		}));
		insert(_el$18, createComponent(Show, {
			when: hint,
			children: (h) => createComponent(CommandBlock, {
				label: "Confirmation command",
				get command() {
					return h().command;
				},
				get caveat() {
					return h().caveat;
				}
			})
		}), null);
		insert(_el$18, createComponent(Show, {
			get when() {
				return result();
			},
			children: (message) => (() => {
				var _el$24 = _tmpl$4$2();
				insert(_el$24, message);
				return _el$24;
			})()
		}), null);
		return _el$18;
	})();
}
/**
* Locally configured identities OpsCanvas has not yet approved, shown
* directly rather than behind a click: enumeration is a cheap local read (no
* network), so there is nothing a reveal step would actually save, only a
* click a practitioner would have to make to see something worth seeing.
*
* The card itself renders only when there is something to show — an empty
* "add" card is clutter, not a state worth a practitioner's attention — but
* `SSO_GUIDANCE` renders regardless, per `SSO_GUIDANCE`'s own note.
*
* Expanded by default with nothing approved yet, since that is exactly what
* a first-time visitor is here to act on. Collapsed by default once at
* least one identity is already approved: at that point this list is often
* candidates already looked at and deliberately left unapproved, and
* showing that pile every visit is clutter once there is a real approved
* list to look at instead. That default is applied once, the first moment
* it is known, and never again — approving your first identity mid-session
* must not slam this shut while you are looking at it, and once a
* practitioner clicks the chevron themselves, that choice is authoritative
* from then on regardless of what the approved count does afterward.
*/
function CandidatesSection(props) {
	const [candidates, setCandidates] = createSignal(void 0);
	const [error, setError] = createSignal(null);
	const [expanded, setExpanded] = createSignal(true);
	let userOwnsExpanded = false;
	async function reload() {
		setError(null);
		const answer = await fetchCandidates(props.sendRequest);
		if (!answer.ok) {
			setError(problem(answer.error));
			return;
		}
		setCandidates(answer.value);
	}
	createEffect(on(() => props.reloadOn, () => void reload()));
	createEffect(() => {
		const has = props.hasApprovedIdentities;
		if (has === void 0 || userOwnsExpanded) return;
		userOwnsExpanded = true;
		if (has) setExpanded(false);
	});
	function removeApprovedCandidate(candidate) {
		setCandidates((current) => (current ?? []).filter((entry) => identityRefKey(entry) !== identityRefKey(candidate)));
		props.onApproved();
	}
	return createComponent(Show, {
		get when() {
			return error() !== null || (candidates()?.length ?? 0) > 0;
		},
		get fallback() {
			return _tmpl$0();
		},
		get children() {
			return createComponent(Card, { get children() {
				var _el$25 = _tmpl$9(), _el$26 = _el$25.firstChild;
				_el$26.firstChild;
				_el$26.$$click = () => {
					userOwnsExpanded = true;
					setExpanded((value) => !value);
				};
				insert(_el$26, createComponent(Chevron, { get expanded() {
					return expanded();
				} }), null);
				insert(_el$25, createComponent(Show, {
					get when() {
						return expanded();
					},
					get children() {
						return [
							_tmpl$7$1(),
							createComponent(Show, {
								get when() {
									return error();
								},
								children: (message) => (() => {
									var _el$31 = _tmpl$4$2();
									insert(_el$31, message);
									return _el$31;
								})()
							}),
							(() => {
								var _el$29 = _tmpl$8$1();
								insert(_el$29, createComponent(For, {
									get each() {
										return candidates() ?? [];
									},
									children: (candidate) => createComponent(CandidateRow, {
										candidate,
										get sendRequest() {
											return props.sendRequest;
										},
										onApproved: () => {
											removeApprovedCandidate(candidate);
										}
									})
								}));
								return _el$29;
							})()
						];
					}
				}), null);
				createRenderEffect(() => setAttribute(_el$26, "aria-expanded", expanded()));
				return _el$25;
			} });
		}
	});
}
function ProviderCard(props) {
	return createComponent(Card, { get children() {
		return [(() => {
			var _el$32 = _tmpl$1(), _el$33 = _el$32.firstChild, _el$34 = _el$33.nextSibling;
			insert(_el$33, () => providerInitials(props.provider));
			insert(_el$34, () => providerLabel(props.provider));
			return _el$32;
		})(), createComponent(For, {
			get each() {
				return props.identities;
			},
			children: (identity) => createComponent(IdentityRow, {
				identity,
				get sendRequest() {
					return props.sendRequest;
				},
				get onVerified() {
					return props.onVerified;
				},
				get onRemoved() {
					return props.onRemoved;
				},
				get state() {
					return props.rowState(identity);
				},
				setState: (patch) => {
					props.setRowState(identity, patch);
				}
			})
		})];
	} });
}
/**
* How many columns `Approved Identities` packs provider cards into: one on a
* narrow window, two once there is room for a second - the same width the
* previous `auto-fit` grid used to collapse to a single column at.
*/
function useColumnCount() {
	const [count, setCount] = createSignal(window.matchMedia(NARROW_QUERY).matches ? 1 : 2);
	onMount(() => {
		const media = window.matchMedia(NARROW_QUERY);
		const apply = () => {
			setCount(media.matches ? 1 : 2);
		};
		apply();
		media.addEventListener("change", apply);
		onCleanup(() => {
			media.removeEventListener("change", apply);
		});
	});
	return count;
}
function IdentitiesPage(props = {}) {
	const columnCount = useColumnCount();
	const sendRequest = props.sendRequest ?? useWorkspace().send;
	const [answer, setAnswer] = createSignal(void 0);
	const [candidatesReloadOn, setCandidatesReloadOn] = createSignal(0);
	const [rowStates, setRowStates] = createSignal({});
	let latestReload = 0;
	async function reload() {
		const reloadId = latestReload + 1;
		latestReload = reloadId;
		const next = await fetchIdentities(sendRequest);
		if (reloadId !== latestReload) return;
		setAnswer(next);
	}
	function reloadAfterRemoval() {
		reload();
		setCandidatesReloadOn((value) => value + 1);
	}
	onMount(() => {
		reload();
	});
	const failure = () => {
		const result = answer();
		return result === void 0 || result.ok ? void 0 : result.error;
	};
	const identities = () => {
		const result = answer();
		return result?.ok === true ? result.value : void 0;
	};
	const hasApprovedIdentities$1 = () => hasApprovedIdentities(answer());
	function rowState(identity) {
		return rowStates()[identityRefKey(identity)] ?? EMPTY_ROW_STATE;
	}
	function setRowState(identity, patch) {
		setRowStates((states) => {
			const key = identityRefKey(identity);
			const current = states[key] ?? EMPTY_ROW_STATE;
			const next = typeof patch === "function" ? patch(current) : {
				...current,
				...patch
			};
			if (next.pending === null && next.result === null && !next.confirmingRemove) {
				if (!(key in states)) return states;
				const { [key]: _removed, ...rest } = states;
				return rest;
			}
			if (current.pending === next.pending && current.result === next.result && current.confirmingRemove === next.confirmingRemove) return states;
			return {
				...states,
				[key]: next
			};
		});
	}
	createEffect(() => {
		const list = identities();
		if (list === void 0) return;
		const allowed = new Set(list.map((identity) => identityRefKey(identity)));
		setRowStates((states) => {
			let changed = false;
			const retained = {};
			for (const [key, state] of Object.entries(states)) if (allowed.has(key)) retained[key] = state;
			else changed = true;
			return changed ? retained : states;
		});
	});
	return (() => {
		var _el$35 = _tmpl$11();
		_el$35.firstChild.nextSibling;
		insert(_el$35, createComponent(CandidatesSection, {
			sendRequest,
			onApproved: () => void reload(),
			get reloadOn() {
				return candidatesReloadOn();
			},
			get hasApprovedIdentities() {
				return hasApprovedIdentities$1();
			}
		}), null);
		insert(_el$35, createComponent(Switch, { get children() {
			return [
				createComponent(Match, {
					get when() {
						return answer() === void 0;
					},
					get children() {
						return _tmpl$10();
					}
				}),
				createComponent(Match, {
					get when() {
						return failure();
					},
					children: (error) => (() => {
						var _el$39 = _tmpl$12();
						_el$39.firstChild;
						insert(_el$39, () => problem(error()), null);
						return _el$39;
					})()
				}),
				createComponent(Match, {
					get when() {
						return identities();
					},
					children: (list) => createComponent(Show, {
						get when() {
							return list().length > 0;
						},
						get fallback() {
							return createComponent(EmptyState, {
								title: "No identities approved yet",
								children: "Approve one found above, through the find_identity skill, or during setup."
							});
						},
						get children() {
							var _el$41 = _tmpl$13(), _el$43 = _el$41.firstChild.nextSibling;
							insert(_el$43, createComponent(For, {
								get each() {
									return packColumns(groupByProvider(list()), ([, group]) => group.length, columnCount());
								},
								children: (column) => (() => {
									var _el$44 = _tmpl$14();
									insert(_el$44, createComponent(For, {
										each: column,
										children: ([provider, group]) => createComponent(ProviderCard, {
											provider,
											identities: group,
											sendRequest,
											onVerified: () => void reload(),
											onRemoved: reloadAfterRemoval,
											rowState,
											setRowState
										})
									}));
									return _el$44;
								})()
							}));
							return _el$41;
						}
					})
				})
			];
		} }), null);
		return _el$35;
	})();
}
var _tmpl$$5, _tmpl$2$4, _tmpl$3$4, _tmpl$4$2, _tmpl$5$2, _tmpl$6$2, _tmpl$7$1, _tmpl$8$1, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, EMPTY_ROW_STATE, NARROW_QUERY;
function init_identities_page$1() {
	return (init_identities_page$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components$1();
		init_workspace_context();
		init_instant_view();
		init_identities_view();
		init_chevron$1();
		_tmpl$$5 = /*#__PURE__*/ template(`<p class=identity-row-detail>`);
		_tmpl$2$4 = /*#__PURE__*/ template(`<div class=identity-row-confirm role=group><p>Remove <!> (<!>)? OpsCanvas will no longer treat this as an identity it may act through.</p><div class=identity-row-actions>`);
		_tmpl$3$4 = /*#__PURE__*/ template(`<div class=identity-row><div class=identity-row-heading><span class=identity-row-name></span><div class=identity-row-actions></div></div><p class=identity-row-meta>approved <!> &middot; </p><p class=identity-row-meta>`);
		_tmpl$4$2 = /*#__PURE__*/ template(`<p class=identity-row-result>`);
		_tmpl$5$2 = /*#__PURE__*/ template(`<div class=identity-row><div class=identity-row-heading><span class=identity-row-name>: </span><div class=identity-row-actions>`);
		_tmpl$6$2 = /*#__PURE__*/ template(`<span class=identity-row-result>approved`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<p>An identity granted through SSO that was never configured locally won't show up here. Run the find_identity skill instead: in Claude Code, type /find_identity; in Codex, type $find_identity or open /skills.`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<div class=identity-candidate-list>`);
		_tmpl$9 = /*#__PURE__*/ template(`<div class=identity-add-section><button type=button class=identity-add-header><span class=provider-card-title>Found, not yet approved`);
		_tmpl$0 = /*#__PURE__*/ template(`<p class=identity-explainer>An identity granted through SSO that was never configured locally won't show up here. Run the find_identity skill instead: in Claude Code, type /find_identity; in Codex, type $find_identity or open /skills.`);
		_tmpl$1 = /*#__PURE__*/ template(`<div class=provider-card-header><span class=provider-badge aria-hidden=true></span><span class=provider-card-title>`);
		_tmpl$10 = /*#__PURE__*/ template(`<p>Asking the daemon.`);
		_tmpl$11 = /*#__PURE__*/ template(`<div class=identities-page><p class=identity-explainer>An approved identity is one you have told OpsCanvas it may act through: a cloud account, a VCS login, or similar. A model only ever sees what is listed here; nothing OpsCanvas discovers on this workstation is usable until it is approved, either here, during setup, or through the find_identity skill.</p><p class=identity-explainer>The page lets you approve identities that OpsCanvas can use without verifying they are valid.`);
		_tmpl$12 = /*#__PURE__*/ template(`<p>The daemon did not answer: `);
		_tmpl$13 = /*#__PURE__*/ template(`<div class=identity-approved-section><p class=identity-section-title>Approved Identities</p><div class=identity-columns>`);
		_tmpl$14 = /*#__PURE__*/ template(`<div class=identity-column>`);
		EMPTY_ROW_STATE = {
			pending: null,
			result: null,
			confirmingRemove: false
		};
		NARROW_QUERY = "(max-width: 700px)";
		delegateEvents(["click"]);
	})))();
}
// src/design/dialog.tsx
/**
* A modal panel over the page: focus moves in, Tab stays inside, Escape closes.
* Giving focus back to whatever opened it is the opener's job. While `busy`, Escape
* does nothing, so a request in flight cannot outlive the dialog that sent it.
*/
function Dialog(props) {
	let panel;
	trapDialogFocus(() => panel, () => {
		if (props.busy?.() !== true) props.onClose();
	});
	return (() => {
		var _el$ = _tmpl$$4(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild;
		var _ref$ = panel;
		typeof _ref$ === "function" ? use(_ref$, _el$2) : panel = _el$2;
		insert(_el$3, () => props.title);
		insert(_el$2, () => props.children, null);
		createRenderEffect((_p$) => {
			var _v$ = props.class === void 0 ? "dialog" : `dialog ${props.class}`, _v$2 = props.title;
			_v$ !== _p$.e && className(_el$2, _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$2, "aria-label", _p$.t = _v$2);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$;
	})();
}
/** The one thing a node discovery found offers beside reading it. */
function DeleteAction(props) {
	return (() => {
		var _el$4 = _tmpl$2$3(), _el$5 = _el$4.firstChild;
		_el$5.$$click = () => {
			props.onDelete();
		};
		insert(_el$5, createComponent(TrashIcon, {}));
		return _el$4;
	})();
}
/**
* The line a node detail panel shows for something the practitioner added by
* hand: who it came from, and the one thing that may be done to it. Everything
* else in the panel stays read-only.
*/
function HandAddedActions(props) {
	return (() => {
		var _el$6 = _tmpl$3$3(), _el$8 = _el$6.firstChild.nextSibling;
		_el$8.$$click = () => {
			props.onDelete();
		};
		insert(_el$8, createComponent(TrashIcon, {}));
		return _el$6;
	})();
}
var _tmpl$$4, _tmpl$2$3, _tmpl$3$3;
function init_dialog$1() {
	return (init_dialog$1 = __esmMin((() => {
		init_web();
		init_icons();
		init_dialog_focus();
		_tmpl$$4 = /*#__PURE__*/ template(`<div class=dialog-backdrop><div role=dialog aria-modal=true tabindex=-1><h3>`);
		_tmpl$2$3 = /*#__PURE__*/ template(`<div class=detail-actions><button type=button class="button button--danger button--icon"aria-label="Delete from topology"title="Delete from topology">`);
		_tmpl$3$3 = /*#__PURE__*/ template(`<div class=detail-actions><span class=detail-badge>Added by hand</span><button type=button class="button button--danger button--icon"aria-label="Delete from topology"title="Delete from topology">`);
		delegateEvents(["click"]);
	})))();
}
// src/design/topology-preview.svg
var topology_preview_default;
function init_topology_preview() {
	return (init_topology_preview = __esmMin((() => {
		topology_preview_default = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NjAgNTIwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzY3JpcHRpb24iPgogIDx0aXRsZSBpZD0idGl0bGUiPkV4YW1wbGUgT3BzQ2FudmFzIHRvcG9sb2d5IGdyYXBoPC90aXRsZT4KICA8ZGVzYyBpZD0iZGVzY3JpcHRpb24iPkFwcGxpY2F0aW9ucywgZW52aXJvbm1lbnRzLCBzZXJ2aWNlcywgcmVwb3NpdG9yaWVzLCBhbmQgc3lzdGVtcyBjb25uZWN0ZWQgaW4gYW4gZXN0YXRlIGdyYXBoLjwvZGVzYz4KICA8cmVjdCB3aWR0aD0iOTYwIiBoZWlnaHQ9IjUyMCIgcng9IjIwIiBmaWxsPSIjZjdmOWZjIi8+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODQ5MmE4IiBzdHJva2Utd2lkdGg9IjMiIG9wYWNpdHk9IjAuNzUiPgogICAgPCEtLSBoYXNfZW52aXJvbm1lbnQ6IENoZWNrb3V0IOKGkiBQcm9kdWN0aW9uIC0tPgogICAgPHBhdGggZD0iTTE2NCAxMzUgQzI1MCAxMDAgMjg1IDExNSAzNjAgMTcwIi8+CiAgICA8IS0tIGhhc19lbnZpcm9ubWVudDogQ2hlY2tvdXQg4oaSIFN0YWdpbmcgLS0+CiAgICA8cGF0aCBkPSJNMTY0IDEzNSBDMjQ1IDIwNSAyNzAgMjMwIDM1MCAyNjUiLz4KICAgIDwhLS0gbWVtYmVyX3NlcnZpY2U6IENoZWNrb3V0IOKGkiBQYXltZW50cyAtLT4KICAgIDxwYXRoIGQ9Ik0xNjQgMTM1IEMzMDAgNzAgNDUwIDkwIDU5NSAyMDUiLz4KICAgIDwhLS0gcnVuc19pbnN0YW5jZTogUHJvZHVjdGlvbiDihpIgU2VydmljZSBpbnN0YW5jZSAtLT4KICAgIDxwYXRoIGQ9Ik0zNjAgMTcwIEM0MzAgMjUwIDUwMCAzMTAgNTcwIDM4MCIvPgogICAgPCEtLSBydW5zX2luc3RhbmNlOiBTdGFnaW5nIOKGkiBTZXJ2aWNlIGluc3RhbmNlIC0tPgogICAgPHBhdGggZD0iTTM1MCAyNjUgQzQyMCAzNTAgNDc1IDM4MCA1NzAgMzgwIi8+CiAgICA8IS0tIGluc3RhbmNlX29mOiBTZXJ2aWNlIGluc3RhbmNlIOKGkiBQYXltZW50cyAtLT4KICAgIDxwYXRoIGQ9Ik01NzAgMzgwIEM1NzUgMzM1IDU4NSAyNzUgNTk1IDIwNSIvPgogICAgPCEtLSBQYXltZW50cyDihpIgU3RyaXBlIC0tPgogICAgPHBhdGggZD0iTTU5NSAyMDUgQzY2NSAxNTUgNzIwIDE0MCA4MDAgMTY1Ii8+CiAgICA8IS0tIFBheW1lbnRzIOKGkiBSZXBvc2l0b3J5IC0tPgogICAgPHBhdGggZD0iTTU5NSAyMDUgQzY2NSAyNDUgNzE1IDI3NSA3OTUgMzEwIi8+CiAgPC9nPgogIDxnIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+CiAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjQgMTM1KSI+CiAgICAgIDxjaXJjbGUgcj0iNDMiIGZpbGw9IiMwMDVjZTAiLz4KICAgICAgPHRleHQgeT0iOCIgZmlsbD0iI2ZmZiIgZm9udC1zaXplPSIyNiIgZm9udC13ZWlnaHQ9IjcwMCI+QTwvdGV4dD4KICAgICAgPHRleHQgeT0iNzAiIGZpbGw9IiMxZDI5NDIiIGZvbnQtc2l6ZT0iMTciIGZvbnQtd2VpZ2h0PSI2MDAiPkNoZWNrb3V0PC90ZXh0PgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzYwIDE3MCkiPgogICAgICA8Y2lyY2xlIHI9IjM0IiBmaWxsPSIjNGUzY2QyIi8+CiAgICAgIDx0ZXh0IHk9IjciIGZpbGw9IiNmZmYiIGZvbnQtc2l6ZT0iMjEiIGZvbnQtd2VpZ2h0PSI3MDAiPkU8L3RleHQ+CiAgICAgIDx0ZXh0IHk9IjYxIiBmaWxsPSIjMWQyOTQyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNjAwIj5Qcm9kdWN0aW9uPC90ZXh0PgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzUwIDI2NSkiPgogICAgICA8Y2lyY2xlIHI9IjM0IiBmaWxsPSIjNGUzY2QyIi8+CiAgICAgIDx0ZXh0IHk9IjciIGZpbGw9IiNmZmYiIGZvbnQtc2l6ZT0iMjEiIGZvbnQtd2VpZ2h0PSI3MDAiPkU8L3RleHQ+CiAgICAgIDx0ZXh0IHk9IjYxIiBmaWxsPSIjMWQyOTQyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNjAwIj5TdGFnaW5nPC90ZXh0PgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTk1IDIwNSkiPgogICAgICA8Y2lyY2xlIHI9IjQyIiBmaWxsPSIjMjJiNjdjIi8+CiAgICAgIDx0ZXh0IHk9IjgiIGZpbGw9IiNmZmYiIGZvbnQtc2l6ZT0iMjYiIGZvbnQtd2VpZ2h0PSI3MDAiPlM8L3RleHQ+CiAgICAgIDx0ZXh0IHk9IjcwIiBmaWxsPSIjMWQyOTQyIiBmb250LXNpemU9IjE3IiBmb250LXdlaWdodD0iNjAwIj5QYXltZW50czwvdGV4dD4KICAgIDwvZz4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgwMCAxNjUpIj4KICAgICAgPGNpcmNsZSByPSIzNSIgZmlsbD0iI2YwMjE2YiIvPgogICAgICA8dGV4dCB5PSI3IiBmaWxsPSIjZmZmIiBmb250LXNpemU9IjIxIiBmb250LXdlaWdodD0iNzAwIj5DPC90ZXh0PgogICAgICA8dGV4dCB5PSI2MiIgZmlsbD0iIzFkMjk0MiIgZm9udC1zaXplPSIxNSIgZm9udC13ZWlnaHQ9IjYwMCI+U3RyaXBlPC90ZXh0PgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzk1IDMxMCkiPgogICAgICA8Y2lyY2xlIHI9IjM0IiBmaWxsPSIjMTgxNzE3Ii8+CiAgICAgIDxnIHRyYW5zZm9ybT0ic2NhbGUoMS4xNjcpIHRyYW5zbGF0ZSgtMTIgLTEyKSI+CiAgICAgICAgPHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTEyIC4yOTdjLTYuNjMgMC0xMiA1LjM3My0xMiAxMiAwIDUuMzAzIDMuNDM4IDkuOCA4LjIwNSAxMS4zODUuNi4xMTMuODItLjI1OC44Mi0uNTc3IDAtLjI4NS0uMDEtMS4wNC0uMDE1LTIuMDQtMy4zMzguNzI0LTQuMDQyLTEuNjEtNC4wNDItMS42MUM0LjQyMiAxOC4wNyAzLjYzMyAxNy43IDMuNjMzIDE3LjdjLTEuMDg3LS43NDQuMDg0LS43MjkuMDg0LS43MjkgMS4yMDUuMDg0IDEuODM4IDEuMjM2IDEuODM4IDEuMjM2IDEuMDcgMS44MzUgMi44MDkgMS4zMDUgMy40OTUuOTk4LjEwOC0uNzc2LjQxNy0xLjMwNS43Ni0xLjYwNS0yLjY2NS0uMy01LjQ2Ni0xLjMzMi01LjQ2Ni01LjkzIDAtMS4zMS40NjUtMi4zOCAxLjIzNS0zLjIyLS4xMzUtLjMwMy0uNTQtMS41MjMuMTA1LTMuMTc2IDAgMCAxLjAwNS0uMzIyIDMuMyAxLjIzLjk2LS4yNjcgMS45OC0uMzk5IDMtLjQwNSAxLjAyLjAwNiAyLjA0LjEzOCAzIC40MDUgMi4yOC0xLjU1MiAzLjI4NS0xLjIzIDMuMjg1LTEuMjMuNjQ1IDEuNjUzLjI0IDIuODczLjEyIDMuMTc2Ljc2NS44NCAxLjIzIDEuOTEgMS4yMyAzLjIyIDAgNC42MS0yLjgwNSA1LjYyNS01LjQ3NSA1LjkyLjQyLjM2LjgxIDEuMDk2LjgxIDIuMjIgMCAxLjYwNi0uMDE1IDIuODk2LS4wMTUgMy4yODYgMCAuMzE1LjIxLjY5LjgyNS41N0MyMC41NjUgMjIuMDkyIDI0IDE3LjU5MiAyNCAxMi4yOTdjMC02LjYyNy01LjM3My0xMi0xMi0xMiIvPgogICAgICA8L2c+CiAgICAgIDx0ZXh0IHk9IjYxIiBmaWxsPSIjMWQyOTQyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNjAwIj5SZXBvc2l0b3J5PC90ZXh0PgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTcwIDM4MCkiPgogICAgICA8Y2lyY2xlIHI9IjM3IiBmaWxsPSIjNTk5NWViIi8+CiAgICAgIDx0ZXh0IHk9IjciIGZpbGw9IiNmZmYiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI3MDAiPkk8L3RleHQ+CiAgICAgIDx0ZXh0IHk9IjY1IiBmaWxsPSIjMWQyOTQyIiBmb250LXNpemU9IjE1IiBmb250LXdlaWdodD0iNjAwIj5TZXJ2aWNlIGluc3RhbmNlPC90ZXh0PgogICAgPC9nPgogIDwvZz4KICA8dGV4dAogICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDgwIDI2MCkgcm90YXRlKC0yOCkiCiAgICB0ZXh0LWFuY2hvcj0ibWlkZGxlIgogICAgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIKICAgIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIKICAgIGZvbnQtc2l6ZT0iMTQwIgogICAgZm9udC13ZWlnaHQ9IjcwMCIKICAgIGxldHRlci1zcGFjaW5nPSIyOCIKICAgIGZpbGw9IiMxZDI5NDIiCiAgICBvcGFjaXR5PSIwLjEwIgogID5ERU1PPC90ZXh0Pgo8L3N2Zz4K";
	})))();
}
// src/design/providers/aws.svg
var aws_default;
function init_aws() {
	return (init_aws = __esmMin((() => {
		aws_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='80'%20height='80'%20viewBox='4.537%205.306%2068.086%2068.086'%3e%3cpath%20fill='%23ffffff'%20fill-rule='evenodd'%20d='M6.941%2045.018%20C6.819%2045.021%206.72%2045.052%206.666%2045.113%20C6.537%2045.272%206.58%2045.542%206.771%2045.798%20C11.22%2050.026%2016.99%2053.295%2023.959%2055.695%20C33.724%2058.864%2044.63%2058.335%2052.86%2055.568%20C58.316%2053.845%2061.38%2052.003%2064.219%2049.968%20C64.558%2049.73%2064.827%2049.203%2064.581%2048.775%20C64.242%2048.277%2063.648%2048.284%2063.1%2048.532%20C61.025%2049.553%2057.898%2050.803%2052.408%2052.019%20C41.169%2054.459%2032.578%2053.563%2026.397%2052.254%20C20.764%2051.101%2014.44%2049.043%207.642%2045.217%20C7.41%2045.085%207.144%2045.014%206.941%2045.018%20Z%20M65.791%2043.781%20C64.158%2043.802%2062.215%2044.152%2059.413%2045.43%20C59.044%2045.608%2058.647%2045.855%2058.695%2046.123%20C58.758%2046.32%2058.92%2046.415%2059.305%2046.357%20C60.863%2046.075%2064.175%2045.637%2066.02%2046.04%20C67.552%2046.342%2067.826%2046.955%2067.557%2048.512%20C67.037%2050.883%2066.354%2052.788%2065.685%2054.402%20C65.473%2054.875%2065.495%2055.223%2065.654%2055.308%20C65.846%2055.394%2066.214%2055.325%2066.388%2055.11%20C68.792%2052.515%2070.081%2049.514%2070.417%2046.353%20C70.623%2044.929%2069.964%2044.157%2068.514%2043.969%20C67.639%2043.875%2066.771%2043.769%2065.791%2043.781%20Z%20M17.238%2030.338%20C18.335%2030.338%2019.717%2030.538%2021.229%2030.904%20L21.233%2033.171%20C21.233%2034.369%2019.486%2036.73%2016.091%2037.11%20C14.181%2037.262%2012.628%2035.851%2012.648%2033.973%20C12.713%2031.749%2013.907%2030.748%2016.241%2030.405%20C16.538%2030.36%2016.872%2030.338%2017.238%2030.338%20Z%20M49.602%2020.417%20C49.176%2020.417%2048.936%2020.582%2048.808%2021.058%20L44.889%2036.268%20L41.388%2021.251%20C41.278%2020.818%2040.929%2020.461%2040.339%2020.461%20L38.295%2020.461%20C37.84%2020.461%2037.623%2020.826%2037.442%2021.51%20L34.066%2036.061%20L30.206%2021.226%20C30.078%2020.774%2029.736%2020.474%2029.254%2020.474%20L26.911%2020.445%20C26.655%2020.445%2026.556%2020.655%2026.664%2021.021%20L31.891%2038.157%20C32.027%2038.68%2032.346%2039.025%2032.745%2039.025%20L34.975%2039.033%20C35.403%2039.033%2035.826%2038.625%2035.969%2038.047%20L39.384%2023.667%20L42.901%2038.11%20C43.062%2038.756%2043.451%2039.041%2043.854%2039.041%20L45.808%2039.057%20C46.203%2039.057%2046.703%2038.697%2046.827%2038.339%20L52.142%2021.192%20C52.264%2020.76%2052.213%2020.445%2051.737%2020.445%20Z%20M18.038%2019.895%20C15.383%2019.893%2012.754%2020.47%2011.206%2021.219%20C10.782%2021.437%2010.534%2021.723%2010.534%2022.3%20L10.542%2023.306%20C10.524%2023.688%2010.927%2023.999%2011.316%2023.853%20C13.344%2022.946%2015.222%2022.4%2017.216%2022.489%20C20.061%2022.666%2021.248%2024.567%2021.248%2026.236%20L21.26%2028.923%20C19.185%2028.287%2016.171%2027.907%2014.542%2028.235%20C12.194%2028.675%209.785%2030.295%209.395%2032.748%20C8.877%2035.415%2010.054%2037.831%2011.33%2038.573%20C13.547%2039.911%2016.064%2039.652%2017.561%2039.15%20C19.216%2038.585%2020.356%2037.551%2021.403%2036.377%20C21.792%2037.518%2022.269%2038.412%2022.798%2038.949%20C22.971%2039.123%2023.297%2039.278%2023.616%2039.099%20L25.303%2037.863%20C25.481%2037.673%2025.518%2037.301%2025.354%2037.011%20L24.77%2035.931%20C24.547%2035.505%2024.389%2035.022%2024.389%2033.974%20L24.392%2025.702%20C24.194%2022.339%2022.011%2020.032%2018.569%2019.904%20C18.392%2019.899%2018.215%2019.896%2018.038%2019.896%20Z%20M61.194%2019.847%20C60.665%2019.851%2060.118%2019.897%2059.534%2019.985%20C57.096%2020.361%2054.816%2021.614%2054.177%2024.068%20C53.606%2026.618%2055.274%2029.093%2057.161%2029.933%20C58.916%2030.77%2061.51%2030.946%2063.599%2032.393%20C64.722%2033.224%2064.628%2034.338%2064.012%2035.369%20C63.235%2036.421%2061.771%2037.004%2059.798%2037.004%20C58.131%2037.004%2056.404%2036.389%2054.87%2035.797%20C54.164%2035.563%2053.859%2035.724%2053.859%2036.088%20L53.859%2037.487%20C53.859%2037.886%2054.107%2038.155%2054.461%2038.306%20C56.392%2039.256%2060.17%2040.025%2062.864%2039.303%20C66.525%2038.232%2067.538%2036.196%2067.611%2033.859%20C67.65%2031.682%2066.434%2029.826%2064.35%2029.08%20C61.6%2027.98%2060.579%2028.17%2058.52%2026.965%20C57.446%2026.304%2056.655%2025.04%2057.95%2023.42%20C58.939%2022.47%2059.69%2022.277%2061.741%2022.341%20C63.103%2022.4%2064.483%2022.669%2065.582%2023.268%20C66.131%2023.507%2066.485%2023.317%2066.485%2022.788%20L66.485%2021.608%20C66.477%2021.375%2066.332%2021.093%2066.006%2020.933%20C64.206%2020.198%2062.78%2019.834%2061.194%2019.847%20Z'/%3e%3c/svg%3e";
	})))();
}
// src/design/providers/github.svg
var github_default;
function init_github() {
	return (init_github = __esmMin((() => {
		github_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='128'%20height='128'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='%23ffffff'%20d='M12%20.297c-6.63%200-12%205.373-12%2012%200%205.303%203.438%209.8%208.205%2011.385.6.113.82-.258.82-.577%200-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422%2018.07%203.633%2017.7%203.633%2017.7c-1.087-.744.084-.729.084-.729%201.205.084%201.838%201.236%201.838%201.236%201.07%201.835%202.809%201.305%203.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93%200-1.31.465-2.38%201.235-3.22-.135-.303-.54-1.523.105-3.176%200%200%201.005-.322%203.3%201.23.96-.267%201.98-.399%203-.405%201.02.006%202.04.138%203%20.405%202.28-1.552%203.285-1.23%203.285-1.23.645%201.653.24%202.873.12%203.176.765.84%201.23%201.91%201.23%203.22%200%204.61-2.805%205.625-5.475%205.92.42.36.81%201.096.81%202.22%200%201.606-.015%202.896-.015%203.286%200%20.315.21.69.825.57C20.565%2022.092%2024%2017.592%2024%2012.297c0-6.627-5.373-12-12-12'/%3e%3c/svg%3e";
	})))();
}
// src/design/providers/gitlab.svg
var gitlab_default;
function init_gitlab() {
	return (init_gitlab = __esmMin((() => {
		gitlab_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='128'%20height='128'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='%23ffffff'%20transform='translate(1.2%201.2)%20scale(0.9)'%20d='m23.6004%209.5927-.0337-.0862L20.3.9814a.851.851%200%200%200-.3362-.405.8748.8748%200%200%200-.9997.0539.8748.8748%200%200%200-.29.4399l-2.2055%206.748H7.5375l-2.2057-6.748a.8573.8573%200%200%200-.29-.4412.8748.8748%200%200%200-.9997-.0537.8585.8585%200%200%200-.3362.4049L.4332%209.5015l-.0325.0862a6.0657%206.0657%200%200%200%202.0119%207.0105l.0113.0087.03.0213%204.976%203.7264%202.462%201.8633%201.4995%201.1321a1.0085%201.0085%200%200%200%201.2197%200l1.4995-1.1321%202.4619-1.8633%205.006-3.7489.0125-.01a6.0682%206.0682%200%200%200%202.0094-7.003z'/%3e%3c/svg%3e";
	})))();
}
// src/design/providers/kubernetes.svg
var kubernetes_default;
function init_kubernetes() {
	return (init_kubernetes = __esmMin((() => {
		kubernetes_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='128'%20height='128'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='%23ffffff'%20transform='translate(1.2%201.2)%20scale(0.9)'%20d='M10.204%2014.35l.007.01-.999%202.413a5.171%205.171%200%200%201-2.075-2.597l2.578-.437.004.005a.44.44%200%200%201%20.484.606zm-.833-2.129a.44.44%200%200%200%20.173-.756l.002-.011L7.585%209.7a5.143%205.143%200%200%200-.73%203.255l2.514-.725.002-.009zm1.145-1.98a.44.44%200%200%200%20.699-.337l.01-.005.15-2.62a5.144%205.144%200%200%200-3.01%201.442l2.147%201.523.004-.002zm.76%202.75l.723.349.722-.347.18-.78-.5-.623h-.804l-.5.623.179.779zm1.5-3.095a.44.44%200%200%200%20.7.336l.008.003%202.134-1.513a5.188%205.188%200%200%200-2.992-1.442l.148%202.615.002.001zm10.876%205.97l-5.773%207.181a1.6%201.6%200%200%201-1.248.594l-9.261.003a1.6%201.6%200%200%201-1.247-.596l-5.776-7.18a1.583%201.583%200%200%201-.307-1.34L2.1%205.573c.108-.47.425-.864.863-1.073L11.305.513a1.606%201.606%200%200%201%201.385%200l8.345%203.985c.438.209.755.604.863%201.073l2.062%208.955c.108.47-.005.963-.308%201.34zm-3.289-2.057c-.042-.01-.103-.026-.145-.034-.174-.033-.315-.025-.479-.038-.35-.037-.638-.067-.895-.148-.105-.04-.18-.165-.216-.216l-.201-.059a6.45%206.45%200%200%200-.105-2.332%206.465%206.465%200%200%200-.936-2.163c.052-.047.15-.133.177-.159.008-.09.001-.183.094-.282.197-.185.444-.338.743-.522.142-.084.273-.137.415-.242.032-.024.076-.062.11-.089.24-.191.295-.52.123-.736-.172-.216-.506-.236-.745-.045-.034.027-.08.062-.111.088-.134.116-.217.23-.33.35-.246.25-.45.458-.673.609-.097.056-.239.037-.303.033l-.19.135a6.545%206.545%200%200%200-4.146-2.003l-.012-.223c-.065-.062-.143-.115-.163-.25-.022-.268.015-.557.057-.905.023-.163.061-.298.068-.475.001-.04-.001-.099-.001-.142%200-.306-.224-.555-.5-.555-.275%200-.499.249-.499.555l.001.014c0%20.041-.002.092%200%20.128.006.177.044.312.067.475.042.348.078.637.056.906a.545.545%200%200%201-.162.258l-.012.211a6.424%206.424%200%200%200-4.166%202.003%208.373%208.373%200%200%201-.18-.128c-.09.012-.18.04-.297-.029-.223-.15-.427-.358-.673-.608-.113-.12-.195-.234-.329-.349-.03-.026-.077-.062-.111-.088a.594.594%200%200%200-.348-.132.481.481%200%200%200-.398.176c-.172.216-.117.546.123.737l.007.005.104.083c.142.105.272.159.414.242.299.185.546.338.743.522.076.082.09.226.1.288l.16.143a6.462%206.462%200%200%200-1.02%204.506l-.208.06c-.055.072-.133.184-.215.217-.257.081-.546.11-.895.147-.164.014-.305.006-.48.039-.037.007-.09.02-.133.03l-.004.002-.007.002c-.295.071-.484.342-.423.608.061.267.349.429.645.365l.007-.001.01-.003.129-.029c.17-.046.294-.113.448-.172.33-.118.604-.217.87-.256.112-.009.23.069.288.101l.217-.037a6.5%206.5%200%200%200%202.88%203.596l-.09.218c.033.084.069.199.044.282-.097.252-.263.517-.452.813-.091.136-.185.242-.268.399-.02.037-.045.095-.064.134-.128.275-.034.591.213.71.248.12.556-.007.69-.282v-.002c.02-.039.046-.09.062-.127.07-.162.094-.301.144-.458.132-.332.205-.68.387-.897.05-.06.13-.082.215-.105l.113-.205a6.453%206.453%200%200%200%204.609.012l.106.192c.086.028.18.042.256.155.136.232.229.507.342.84.05.156.074.295.145.457.016.037.043.09.062.129.133.276.442.402.69.282.247-.118.341-.435.213-.71-.02-.039-.045-.096-.065-.134-.083-.156-.177-.261-.268-.398-.19-.296-.346-.541-.443-.793-.04-.13.007-.21.038-.294-.018-.022-.059-.144-.083-.202a6.499%206.499%200%200%200%202.88-3.622c.064.01.176.03.213.038.075-.05.144-.114.28-.104.266.039.54.138.87.256.154.06.277.128.448.173.036.01.088.019.13.028l.009.003.007.001c.297.064.584-.098.645-.365.06-.266-.128-.537-.423-.608zM16.4%209.701l-1.95%201.746v.005a.44.44%200%200%200%20.173.757l.003.01%202.526.728a5.199%205.199%200%200%200-.108-1.674A5.208%205.208%200%200%200%2016.4%209.7zm-4.013%205.325a.437.437%200%200%200-.404-.232.44.44%200%200%200-.372.233h-.002l-1.268%202.292a5.164%205.164%200%200%200%203.326.003l-1.27-2.296h-.01zm1.888-1.293a.44.44%200%200%200-.27.036.44.44%200%200%200-.214.572l-.003.004%201.01%202.438a5.15%205.15%200%200%200%202.081-2.615l-2.6-.44-.004.005z'/%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/application-load-balancer.svg
var application_load_balancer_default;
function init_application_load_balancer() {
	return (init_application_load_balancer = __esmMin((() => {
		application_load_balancer_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Networking-and-Content-Delivery/Res_Elastic-Load-Balancing_Application-Load-Balancer_48%3c/title%3e%3cg%20id='Icon-Resource/Networking-and-Content-Delivery/Res_Elastic-Load-Balancing_Application-Load-Balancer_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M33.69,34.375%20L36.035,34.375%20L36.035,32%20L33.69,32%20L33.69,34.375%20Z%20M26.751,34.375%20L29.126,34.375%20L29.126,32%20L26.751,32%20L26.751,34.375%20Z%20M18.876,34.375%20L21.251,34.375%20L21.251,32%20L18.876,32%20L18.876,34.375%20Z%20M11.966,34.375%20L14.251,34.375%20L14.251,32%20L11.966,32%20L11.966,34.375%20Z%20M18.001,16.875%20L30.001,16.875%20L30.001,11%20L18.001,11%20L18.001,16.875%20Z%20M37.035,30%20L35.501,30%20L35.501,26.625%20C35.501,26.072%2035.053,25.625%2034.501,25.625%20L32.001,25.625%20L32.001,22.25%20C32.001,21.697%2031.553,21.25%2031.001,21.25%20L25.001,21.25%20L25.001,18.875%20L31.001,18.875%20C31.553,18.875%2032.001,18.428%2032.001,17.875%20L32.001,10%20C32.001,9.447%2031.553,9%2031.001,9%20L17.001,9%20C16.448,9%2016.001,9.447%2016.001,10%20L16.001,17.875%20C16.001,18.428%2016.448,18.875%2017.001,18.875%20L23.001,18.875%20L23.001,21.25%20L17.001,21.25%20C16.448,21.25%2016.001,21.697%2016.001,22.25%20L16.001,25.625%20L13.501,25.625%20C12.948,25.625%2012.501,26.072%2012.501,26.625%20L12.501,30%20L10.965,30%20C10.413,30%209.965,30.447%209.965,31%20L9.965,35.375%20C9.965,35.928%2010.413,36.375%2010.965,36.375%20L15.251,36.375%20C15.803,36.375%2016.251,35.928%2016.251,35.375%20L16.251,31%20C16.251,30.447%2015.803,30%2015.251,30%20L14.501,30%20L14.501,27.625%20L18.626,27.625%20L18.626,30%20L17.876,30%20C17.323,30%2016.876,30.447%2016.876,31%20L16.876,35.375%20C16.876,35.928%2017.323,36.375%2017.876,36.375%20L22.251,36.375%20C22.803,36.375%2023.251,35.928%2023.251,35.375%20L23.251,31%20C23.251,30.447%2022.803,30%2022.251,30%20L20.626,30%20L20.626,26.625%20C20.626,26.072%2020.178,25.625%2019.626,25.625%20L18.001,25.625%20L18.001,23.25%20L30.001,23.25%20L30.001,25.625%20L28.376,25.625%20C27.823,25.625%2027.376,26.072%2027.376,26.625%20L27.376,30%20L25.751,30%20C25.198,30%2024.751,30.447%2024.751,31%20L24.751,35.375%20C24.751,35.928%2025.198,36.375%2025.751,36.375%20L30.126,36.375%20C30.678,36.375%2031.126,35.928%2031.126,35.375%20L31.126,31%20C31.126,30.447%2030.678,30%2030.126,30%20L29.376,30%20L29.376,27.625%20L33.501,27.625%20L33.501,30%20L32.69,30%20C32.137,30%2031.69,30.447%2031.69,31%20L31.69,35.375%20C31.69,35.928%2032.137,36.375%2032.69,36.375%20L37.035,36.375%20C37.587,36.375%2038.035,35.928%2038.035,35.375%20L38.035,31%20C38.035,30.447%2037.587,30%2037.035,30%20L37.035,30%20Z%20M24.001,44%20C12.972,44%204,35.028%204,24%20C4,12.972%2012.972,4%2024.001,4%20C35.029,4%2044.001,12.972%2044.001,24%20C44.001,35.028%2035.029,44%2024.001,44%20L24.001,44%20Z%20M24.001,2%20C11.869,2%202,11.869%202,24%20C2,36.131%2011.869,46%2024.001,46%20C36.131,46%2046.001,36.131%2046.001,24%20C46.001,11.869%2036.131,2%2024.001,2%20L24.001,2%20Z'%20id='AWS-Elastic-Load-Balancing_-Application-Load-Balancer_Resource-Icon_light-bg'%20fill='%238C4FFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/classic-load-balancer.svg
var classic_load_balancer_default;
function init_classic_load_balancer() {
	return (init_classic_load_balancer = __esmMin((() => {
		classic_load_balancer_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Networking-and-Content-Delivery/Res_Elastic-Load-Balancing_Classic-Load-Balancer_48%3c/title%3e%3cg%20id='Icon-Resource/Networking-and-Content-Delivery/Res_Elastic-Load-Balancing_Classic-Load-Balancer_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M24.0015,44.002%20C12.9725,44.002%203.9995,35.029%203.9995,24.001%20C3.9995,12.973%2012.9725,4%2024.0015,4%20C35.0295,4%2044.0025,12.973%2044.0025,24.001%20C44.0025,35.029%2035.0295,44.002%2024.0015,44.002%20L24.0015,44.002%20Z%20M24.0015,2%20C11.8695,2%201.9995,11.869%201.9995,24.001%20C1.9995,36.133%2011.8695,46.002%2024.0015,46.002%20C36.1335,46.002%2046.0025,36.133%2046.0025,24.001%20C46.0025,11.869%2036.1335,2%2024.0015,2%20L24.0015,2%20Z%20M27.0645,27.235%20C27.4605,27.235%2027.7835,27.551%2027.7835,27.939%20C27.7835,28.326%2027.4605,28.642%2027.0645,28.642%20C26.6675,28.642%2026.3445,28.326%2026.3445,27.939%20C26.3445,27.551%2026.6675,27.235%2027.0645,27.235%20L27.0645,27.235%20Z%20M20.0635,25.142%20C19.6665,25.142%2019.3435,24.826%2019.3435,24.439%20C19.3435,24.051%2019.6665,23.735%2020.0635,23.735%20C20.4605,23.735%2020.7835,24.051%2020.7835,24.439%20C20.7835,24.826%2020.4605,25.142%2020.0635,25.142%20L20.0635,25.142%20Z%20M27.0645,20.275%20C27.4295,20.275%2027.7265,20.573%2027.7265,20.939%20C27.7265,21.304%2027.4295,21.601%2027.0645,21.601%20C26.6985,21.601%2026.4005,21.304%2026.4005,20.939%20C26.4005,20.573%2026.6985,20.275%2027.0645,20.275%20L27.0645,20.275%20Z%20M22.7615,24.216%20L25.3195,22.934%20C25.7885,23.344%2026.3945,23.601%2027.0645,23.601%20C28.5315,23.601%2029.7265,22.406%2029.7265,20.939%20C29.7265,19.47%2028.5315,18.275%2027.0645,18.275%20C25.5955,18.275%2024.4005,19.47%2024.4005,20.939%20C24.4005,21.009%2024.4165,21.076%2024.4225,21.146%20L21.8635,22.428%20C21.3825,22.002%2020.7565,21.735%2020.0635,21.735%20C18.5635,21.735%2017.3435,22.948%2017.3435,24.439%20C17.3435,25.929%2018.5635,27.142%2020.0635,27.142%20C20.8445,27.142%2021.5445,26.809%2022.0405,26.283%20L24.3805,27.583%20C24.3645,27.7%2024.3445,27.816%2024.3445,27.939%20C24.3445,29.429%2025.5635,30.642%2027.0645,30.642%20C28.5635,30.642%2029.7835,29.429%2029.7835,27.939%20C29.7835,26.448%2028.5635,25.235%2027.0645,25.235%20C26.4195,25.235%2025.8335,25.469%2025.3665,25.843%20L22.7805,24.407%20C22.7795,24.342%2022.7675,24.28%2022.7615,24.216%20L22.7615,24.216%20Z%20M24.4385,31.751%20C20.4065,31.751%2017.1255,28.508%2017.1255,24.521%20C17.1255,20.533%2020.4065,17.289%2024.4385,17.289%20C28.4715,17.289%2031.7515,20.533%2031.7515,24.521%20C31.7515,28.508%2028.4715,31.751%2024.4385,31.751%20L24.4385,31.751%20Z%20M24.4385,15.289%20C19.3035,15.289%2015.1255,19.431%2015.1255,24.521%20C15.1255,29.61%2019.3035,33.751%2024.4385,33.751%20C29.5735,33.751%2033.7515,29.61%2033.7515,24.521%20C33.7515,19.431%2029.5735,15.289%2024.4385,15.289%20L24.4385,15.289%20Z%20M14.5005,37.002%20L14.5005,10.128%20L29.1265,10.125%20L29.1265,14.375%20C29.1265,14.928%2029.5735,15.375%2030.1265,15.375%20L34.3765,15.375%20L34.3765,37.002%20L14.5005,37.002%20Z%20M31.1265,11.539%20L32.9625,13.375%20L31.1265,13.375%20L31.1265,11.539%20Z%20M36.0835,13.668%20L30.8335,8.418%20C30.6425,8.227%2030.3875,8.134%2030.1265,8.134%20L30.1265,8.125%20L13.5005,8.128%20C12.9475,8.128%2012.5005,8.576%2012.5005,9.128%20L12.5005,38.002%20C12.5005,38.555%2012.9475,39.002%2013.5005,39.002%20L35.3765,39.002%20C35.9295,39.002%2036.3765,38.555%2036.3765,38.002%20L36.3765,14.375%20L36.3675,14.375%20C36.3675,14.115%2036.2745,13.859%2036.0835,13.668%20L36.0835,13.668%20Z'%20id='AWS-Elastic-Load-Balancing_Classic-Load-Balancer_Resource-Icon_light-bg'%20fill='%238C4FFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/cloudfront.svg
var cloudfront_default;
function init_cloudfront() {
	return (init_cloudfront = __esmMin((() => {
		cloudfront_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Amazon-CloudFront_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Amazon-CloudFront_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Networking-Content-Delivery'%20fill='%238C4FFF'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M41.5,43.5%20C40.397,43.5%2039.5,42.603%2039.5,41.5%20C39.5,40.397%2040.397,39.5%2041.5,39.5%20C42.603,39.5%2043.5,40.397%2043.5,41.5%20C43.5,42.603%2042.603,43.5%2041.5,43.5%20L41.5,43.5%20Z%20M41.5,37.5%20C39.294,37.5%2037.5,39.294%2037.5,41.5%20C37.5,43.706%2039.294,45.5%2041.5,45.5%20C43.706,45.5%2045.5,43.706%2045.5,41.5%20C45.5,39.294%2043.706,37.5%2041.5,37.5%20L41.5,37.5%20Z%20M22.5,32.5%20C21.397,32.5%2020.5,31.603%2020.5,30.5%20C20.5,29.397%2021.397,28.5%2022.5,28.5%20C23.603,28.5%2024.5,29.397%2024.5,30.5%20C24.5,31.603%2023.603,32.5%2022.5,32.5%20L22.5,32.5%20Z%20M22.5,26.5%20C20.294,26.5%2018.5,28.294%2018.5,30.5%20C18.5,32.706%2020.294,34.5%2022.5,34.5%20C24.706,34.5%2026.5,32.706%2026.5,30.5%20C26.5,28.294%2024.706,26.5%2022.5,26.5%20L22.5,26.5%20Z%20M45.389,47.124%20C45.168,46.607%2044.936,46.094%2044.685,45.591%20L42.896,46.486%20C43.17,47.035%2043.42,47.599%2043.656,48.165%20C42.82,48.762%2041.943,49.288%2041.028,49.74%20C41.384,48.865%2041.694,47.975%2041.974,47.012%20L40.054,46.454%20C39.564,48.134%2038.985,49.581%2038.184,51.133%20C36.357,51.698%2034.452,52%2032.5,52%20C29.465,52%2026.567,51.314%2023.871,49.976%20C22.503,46.615%2021.838,43.534%2021.838,40.559%20C21.838,39.267%2022.063,38.196%2022.322,36.956%20C22.386,36.652%2022.45,36.343%2022.514,36.024%20L20.551,35.638%20C20.49,35.949%2020.427,36.25%2020.365,36.545%20C20.094,37.838%2019.838,39.06%2019.838,40.559%20C19.838,43.074%2020.274,45.644%2021.154,48.354%20C16.072,44.724%2013,38.854%2013,32.5%20C13,32.389%2013.01,32.273%2013.012,32.161%20C14.642,31.799%2016.123,31.614%2017.854,31.571%20L17.804,29.572%20C16.169,29.612%2014.694,29.779%2013.163,30.084%20C14.081,22.683%2019.212,16.394%2026.323,14.019%20C27.873,14.818%2029.02,15.524%2030.135,16.37%20L31.344,14.776%20C30.646,14.248%2029.934,13.771%2029.146,13.299%20C30.244,13.108%2031.363,13%2032.5,13%20C35.032,13%2037.532,13.494%2039.849,14.439%20C39.342,14.593%2038.82,14.763%2038.243,14.971%20L38.923,16.852%20C40.316,16.349%2041.408,16.04%2042.571,15.821%20C48.399,19.341%2052,25.667%2052,32.5%20C52,38.156%2049.605,43.416%2045.389,47.124%20L45.389,47.124%20Z%20M43.008,13.749%20C39.826,11.95%2036.192,11%2032.5,11%20C30.392,11%2028.324,11.301%2026.357,11.895%20C17.723,14.464%2011.568,22.23%2011.045,31.196%20C11.01,31.625%2011,32.062%2011,32.5%20C11,40.444%2015.352,47.707%2022.354,51.455%20C25.459,53.12%2028.968,54%2032.5,54%20C34.892,54%2037.229,53.61%2039.437,52.843%20C41.684,52.086%2043.773,50.963%2045.646,49.507%20C50.955,45.399%2054,39.2%2054,32.5%20C54,24.732%2049.787,17.546%2043.008,13.749%20L43.008,13.749%20Z%20M38.384,37.411%20L37.003,38.858%20C34.022,36.015%2031.047,34.146%2027.637,32.975%20L28.287,31.083%20C31.979,32.351%2035.188,34.362%2038.384,37.411%20L38.384,37.411%20Z%20M38.444,22.364%20C41.282,26.692%2042.88,31.444%2043.193,36.488%20L41.197,36.612%20C40.905,31.919%2039.417,27.495%2036.772,23.46%20L38.444,22.364%20Z%20M26.451,26.797%20L24.773,25.708%20C26.316,23.332%2027.639,21.758%2029.336,20.278%20L30.65,21.786%20C29.103,23.135%2027.886,24.587%2026.451,26.797%20L26.451,26.797%20Z%20M34.5,16.5%20C35.603,16.5%2036.5,17.397%2036.5,18.5%20C36.5,19.603%2035.603,20.5%2034.5,20.5%20C33.397,20.5%2032.5,19.603%2032.5,18.5%20C32.5,17.397%2033.397,16.5%2034.5,16.5%20L34.5,16.5%20Z%20M34.5,22.5%20C36.706,22.5%2038.5,20.706%2038.5,18.5%20C38.5,16.294%2036.706,14.5%2034.5,14.5%20C32.294,14.5%2030.5,16.294%2030.5,18.5%20C30.5,20.706%2032.294,22.5%2034.5,22.5%20L34.5,22.5%20Z'%20id='Amazon-CloudFront_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/cloudwatch-logs.svg
var cloudwatch_logs_default;
function init_cloudwatch_logs() {
	return (init_cloudwatch_logs = __esmMin((() => {
		cloudwatch_logs_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Management-Governance/Res_Amazon-CloudWatch_Logs_48%3c/title%3e%3cg%20id='Icon-Resource/Management-Governance/Res_Amazon-CloudWatch_Logs_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M29.4998,17.0004%20C26.2418,17.0004%2023.4708,19.0924%2022.4378,22.0004%20L24.6068,22.0004%20C25.5198,20.2224%2027.3678,19.0004%2029.4998,19.0004%20C32.5318,19.0004%2034.9998,21.4674%2034.9998,24.5004%20C34.9998,27.5324%2032.5318,30.0004%2029.4998,30.0004%20C27.7958,30.0004%2026.2708,29.2214%2025.2608,28.0004%20L22.8718,28.0004%20C24.1318,30.3764%2026.6288,32.0004%2029.4998,32.0004%20C33.6358,32.0004%2036.9998,28.6364%2036.9998,24.5004%20C36.9998,20.3644%2033.6358,17.0004%2029.4998,17.0004%20L29.4998,17.0004%20Z%20M1.9998,33.0004%20L14.9998,33.0004%20L14.9998,31.0004%20L1.9998,31.0004%20L1.9998,33.0004%20Z%20M1.9998,18.0004%20L14.9998,18.0004%20L14.9998,16.0004%20L1.9998,16.0004%20L1.9998,18.0004%20Z%20M1.9998,26.0004%20L28.9998,26.0004%20L28.9998,24.0004%20L1.9998,24.0004%20L1.9998,26.0004%20Z%20M43.8428,35.7384%20L38.8178,31.2134%20C38.3998,31.7924%2037.9318,32.3304%2037.4148,32.8214%20L42.4118,37.3294%20C42.8478,37.7224%2043.5278,37.6874%2043.9228,37.2494%20C44.3148,36.8124%2044.2798,36.1344%2043.8428,35.7384%20L43.8428,35.7384%20Z%20M45.4088,38.5884%20C44.8028,39.2594%2043.9658,39.6004%2043.1248,39.6004%20C42.3938,39.6004%2041.6588,39.3414%2041.0738,38.8154%20L35.8338,34.0894%20C34.0168,35.2934%2031.8398,36.0004%2029.4998,36.0004%20C24.3798,36.0004%2020.0328,32.6344%2018.5488,28.0004%20L20.6768,28.0004%20C22.0738,31.5094%2025.4988,34.0004%2029.4998,34.0004%20C34.7378,34.0004%2038.9998,29.7384%2038.9998,24.5004%20C38.9998,19.2624%2034.7378,15.0004%2029.4998,15.0004%20C25.1278,15.0004%2021.4458,17.9734%2020.3448,22.0004%20L18.2818,22.0004%20C19.4278,16.8574%2024.0188,13.0004%2029.4998,13.0004%20C35.8408,13.0004%2040.9998,18.1584%2040.9998,24.5004%20C40.9998,26.2774%2040.5828,27.9554%2039.8588,29.4604%20L45.1828,34.2544%20C46.4368,35.3884%2046.5378,37.3314%2045.4088,38.5884%20L45.4088,38.5884%20Z%20M1.9998,41.0004%20L20.9998,41.0004%20L20.9998,39.0004%20L1.9998,39.0004%20L1.9998,41.0004%20Z%20M1.9998,10.0004%20L22.9998,10.0004%20L22.9998,8.0004%20L1.9998,8.0004%20L1.9998,10.0004%20Z'%20id='Amazon-Cloudwatch_Logs_Resource-Icon_light-bg'%20fill='%23E7157B'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/dynamodb-table.svg
var dynamodb_table_default;
function init_dynamodb_table() {
	return (init_dynamodb_table = __esmMin((() => {
		dynamodb_table_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Database/Res_Amazon-DynamoDB_Table_48%3c/title%3e%3cg%20id='Icon-Resource/Database/Res_Amazon-DynamoDB_Table_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M13.355,11.862%20L45.928,11.862%20L45.928,2%20L13.355,2%20L13.355,11.862%20Z%20M15.355,9.862%20L43.927,9.862%20L43.927,4.001%20L15.355,4.001%20L15.355,9.862%20Z%20M2,11.862%20L11.861,11.862%20L11.861,2%20L2,2%20L2,11.862%20Z%20M4,9.862%20L9.862,9.862%20L9.862,4.001%20L4,4.001%20L4,9.862%20Z%20M13.355,23.217%20L45.928,23.217%20L45.928,13.356%20L13.355,13.356%20L13.355,23.217%20Z%20M15.355,21.217%20L43.927,21.217%20L43.927,15.356%20L15.355,15.356%20L15.355,21.217%20Z%20M2,23.217%20L11.861,23.217%20L11.861,13.356%20L2,13.356%20L2,23.217%20Z%20M4,21.217%20L9.862,21.217%20L9.862,15.356%20L4,15.356%20L4,21.217%20Z%20M13.355,34.572%20L45.928,34.572%20L45.928,24.711%20L13.355,24.711%20L13.355,34.572%20Z%20M15.355,32.572%20L43.927,32.572%20L43.927,26.71%20L15.355,26.71%20L15.355,32.572%20Z%20M2,34.572%20L11.861,34.572%20L11.861,24.711%20L2,24.711%20L2,34.572%20Z%20M4,32.572%20L9.862,32.572%20L9.862,26.71%20L4,26.71%20L4,32.572%20Z%20M13.355,45.927%20L45.928,45.927%20L45.928,36.066%20L13.355,36.066%20L13.355,45.927%20Z%20M15.355,43.928%20L43.927,43.928%20L43.927,38.066%20L15.355,38.066%20L15.355,43.928%20Z%20M2,45.927%20L11.861,45.927%20L11.861,36.066%20L2,36.066%20L2,45.927%20Z%20M4,43.928%20L9.862,43.928%20L9.862,38.066%20L4,38.066%20L4,43.928%20Z'%20id='Amazon-DATABASE_Amazon-DynamoDB_Table_Resource-Icon_light-bg'%20fill='%23C925D1'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/ebs-volume.svg
var ebs_volume_default;
function init_ebs_volume() {
	return (init_ebs_volume = __esmMin((() => {
		ebs_volume_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Storage/Res_Amazon-Elastic-Block-Store_Volume_48%3c/title%3e%3cg%20id='Icon-Resource/Storage/Res_Amazon-Elastic-Block-Store_Volume_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M13.4185,4%20L33.8805,4%20L38.2965,9.873%20L9.0035,9.873%20L13.4185,4%20Z%20M7.0005,11.873%20L40.2995,11.873%20C40.6785,11.873%2041.0245,11.659%2041.1935,11.319%20C41.3635,10.98%2041.3265,10.575%2041.0985,10.272%20L35.1785,2.399%20C34.9895,2.147%2034.6935,2%2034.3795,2%20L12.9195,2%20C12.6055,2%2012.3095,2.147%2012.1205,2.399%20L6.2015,10.272%20C5.9735,10.575%205.9365,10.98%206.1065,11.319%20C6.2745,11.659%206.6215,11.873%207.0005,11.873%20L7.0005,11.873%20Z%20M8.0605,43.985%20L39.2995,43.985%20L39.2995,15.371%20L8.0605,15.371%20L8.0605,43.985%20Z%20M40.2995,13.371%20L7.0605,13.371%20C6.5075,13.371%206.0605,13.818%206.0605,14.371%20L6.0605,44.985%20C6.0605,45.538%206.5075,45.985%207.0605,45.985%20L40.2995,45.985%20C40.8525,45.985%2041.2995,45.538%2041.2995,44.985%20L41.2995,14.371%20C41.2995,13.818%2040.8525,13.371%2040.2995,13.371%20L40.2995,13.371%20Z'%20id='AWS-Amazon-Elastic-Block-Store_Volume_Resource-Icon_light-bg'%20fill='%237AA116'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/ec2-instance.svg
var ec2_instance_default;
function init_ec2_instance() {
	return (init_ec2_instance = __esmMin((() => {
		ec2_instance_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Compute/Res_Amazon-EC2_Instance_48%3c/title%3e%3cg%20id='Icon-Resource/Compute/Res_Amazon-EC2_Instance_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M9,39%20L39,39%20L39,9%20L9,9%20L9,39%20Z%20M46,13%20L46,11%20L41,11%20L41,8%20C41,7.448%2040.552,7%2040,7%20L37,7%20L37,2%20L35,2%20L35,7%20L31,7%20L31,2%20L29,2%20L29,7%20L25,7%20L25,2%20L23,2%20L23,7%20L19,7%20L19,2%20L17,2%20L17,7%20L13,7%20L13,2%20L11,2%20L11,7%20L8,7%20C7.447,7%207,7.448%207,8%20L7,11%20L2,11%20L2,13%20L7,13%20L7,17%20L2,17%20L2,19%20L7,19%20L7,23%20L2,23%20L2,25%20L7,25%20L7,29%20L2,29%20L2,31%20L7,31%20L7,35%20L2,35%20L2,37%20L7,37%20L7,40%20C7,40.553%207.447,41%208,41%20L11,41%20L11,46%20L13,46%20L13,41%20L17,41%20L17,46%20L19,46%20L19,41%20L23,41%20L23,46%20L25,46%20L25,41%20L29,41%20L29,46%20L31,46%20L31,41%20L35,41%20L35,46%20L37,46%20L37,41%20L40,41%20C40.552,41%2041,40.553%2041,40%20L41,37%20L46,37%20L46,35%20L41,35%20L41,31%20L46,31%20L46,29%20L41,29%20L41,25%20L46,25%20L46,23%20L41,23%20L41,19%20L46,19%20L46,17%20L41,17%20L41,13%20L46,13%20Z'%20id='Amazon-EC2-Instance_Resource-Icon_light-bg'%20fill='%23ED7100'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/ecs.svg
var ecs_default;
function init_ecs() {
	return (init_ecs = __esmMin((() => {
		ecs_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Amazon-Elastic-Container-Service_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Amazon-Elastic-Container-Service_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Compute'%20fill='%23ED7100'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M50,36.3822466%20L44,33.3822885%20L44,25.0004058%20C44,24.6374109%2043.803,24.3024156%2043.485,24.1264181%20L35,19.412484%20L35,12.7495773%20L50,21.5724538%20L50,36.3822466%20Z%20M51.507,20.1384739%20L34.507,10.1386138%20C34.199,9.95761637%2033.815,9.95461641%2033.504,10.1326139%20C33.192,10.3106114%2033,10.6416068%2033,11.0006018%20L33,20.0004758%20C33,20.3634707%2033.197,20.6984661%2033.515,20.8744636%20L42,25.5883976%20L42,34.0002799%20C42,34.3792746%2042.214,34.7252697%2042.553,34.8952674%20L50.553,38.8952114%20C50.694,38.9652104%2050.847,39.0002099%2051,39.0002099%20C51.183,39.0002099%2051.365,38.9502106%2051.525,38.851212%20C51.82,38.6682146%2052,38.3472191%2052,38.0002239%20L52,21.0004618%20C52,20.6464668%2051.812,20.3184714%2051.507,20.1384739%20L51.507,20.1384739%20Z%20M32,51.8280304%20L15,41.4391758%20L15,21.5544541%20L29,12.8045765%20L29,19.4464836%20L21.47,24.1524177%20C21.178,24.3354152%2021,24.6554107%2021,25.0004058%20L21,38.0002239%20C21,38.351219%2021.185,38.6772144%2021.485,38.8572119%20L31.485,44.857128%20C31.789,45.0401254%2032.167,45.0481253%2032.479,44.8781277%20L42.988,39.1462079%20L48.035,42.0291675%20L32,51.8280304%20Z%20M50.496,41.1321801%20L43.496,37.1322361%20C43.194,36.9592385%2042.825,36.9562385%2042.521,37.1222362%20L32.023,42.8481561%20L23,37.4342318%20L23,25.5543981%20L30.53,20.848464%20C30.822,20.6654665%2031,20.345471%2031,20.0004758%20L31,11.0006018%20C31,10.6366069%2030.803,10.3026115%2030.484,10.125614%20C30.168,9.9486165%2029.778,9.95961634%2029.47,10.1526136%20L13.47,20.1524737%20C13.178,20.3354711%2013,20.6554667%2013,21.0004618%20L13,42.0001679%20C13,42.3481631%2013.182,42.6711585%2013.479,42.854156%20L31.479,53.854002%20C31.639,53.9510007%2031.819,54%2032,54%20C32.181,54%2032.361,53.9510007%2032.521,53.854002%20L50.521,42.854156%20C50.823,42.6691586%2051.005,42.3391632%2051.0001004,41.9851681%20C50.995,41.6321731%2050.803,41.3071776%2050.496,41.1321801%20L50.496,41.1321801%20Z'%20id='Amazon-Elastic-Container-Service_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/ecs-service.svg
var ecs_service_default;
function init_ecs_service() {
	return (init_ecs_service = __esmMin((() => {
		ecs_service_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Containers/Res_Amazon-Elastic-Container-Service_Service_48%3c/title%3e%3cg%20id='Icon-Resource/Containers/Res_Amazon-Elastic-Container-Service_Service_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M24.933,38.213%20L37.674,38.213%20L37.674,36.213%20L24.933,36.213%20L24.933,38.213%20Z%20M24.933,28.303%20L37.674,28.303%20L37.674,26.303%20L24.933,26.303%20L24.933,28.303%20Z%20M24.933,18.393%20L37.674,18.393%20L37.674,16.393%20L24.933,16.393%20L24.933,18.393%20Z%20M19.561,38.337%20L21.808,38.337%20L21.808,36.09%20L19.561,36.09%20L19.561,38.337%20Z%20M18.561,40.337%20L22.808,40.337%20C23.361,40.337%2023.808,39.89%2023.808,39.337%20L23.808,35.09%20C23.808,34.537%2023.361,34.09%2022.808,34.09%20L18.561,34.09%20C18.009,34.09%2017.561,34.537%2017.561,35.09%20L17.561,39.337%20C17.561,39.89%2018.009,40.337%2018.561,40.337%20L18.561,40.337%20Z%20M19.561,28.427%20L21.808,28.427%20L21.808,26.18%20L19.561,26.18%20L19.561,28.427%20Z%20M18.561,30.427%20L22.808,30.427%20C23.361,30.427%2023.808,29.98%2023.808,29.427%20L23.808,25.18%20C23.808,24.627%2023.361,24.18%2022.808,24.18%20L18.561,24.18%20C18.009,24.18%2017.561,24.627%2017.561,25.18%20L17.561,29.427%20C17.561,29.98%2018.009,30.427%2018.561,30.427%20L18.561,30.427%20Z%20M19.561,18.517%20L21.808,18.517%20L21.808,16.27%20L19.561,16.27%20L19.561,18.517%20Z%20M18.561,20.517%20L22.808,20.517%20C23.361,20.517%2023.808,20.07%2023.808,19.517%20L23.808,15.27%20C23.808,14.717%2023.361,14.27%2022.808,14.27%20L18.561,14.27%20C18.009,14.27%2017.561,14.717%2017.561,15.27%20L17.561,19.517%20C17.561,20.07%2018.009,20.517%2018.561,20.517%20L18.561,20.517%20Z%20M16.023,44%20L39.506,44%20L39.506,12.022%20L16.023,12.022%20L16.023,44%20Z%20M14.022,11.023%20L14.022,39.753%20L11.775,39.753%20L11.775,7.776%20L35.259,7.776%20L35.259,10.023%20L15.022,10.023%20C14.469,10.023%2014.022,10.47%2014.022,11.023%20L14.022,11.023%20Z%20M9.775,6.776%20L9.775,35.978%20L8,35.978%20L8,4%20L31.483,4%20L31.483,5.776%20L10.775,5.776%20C10.222,5.776%209.775,6.223%209.775,6.776%20L9.775,6.776%20Z%20M40.506,10.023%20L37.259,10.023%20L37.259,6.776%20C37.259,6.223%2036.811,5.776%2036.259,5.776%20L33.483,5.776%20L33.483,3%20C33.483,2.448%2033.036,2%2032.483,2%20L7,2%20C6.447,2%206,2.448%206,3%20L6,36.978%20C6,37.531%206.447,37.978%207,37.978%20L9.775,37.978%20L9.775,40.753%20C9.775,41.306%2010.222,41.753%2010.775,41.753%20L14.022,41.753%20L14.022,45%20C14.022,45.553%2014.469,46%2015.022,46%20L40.506,46%20C41.058,46%2041.506,45.553%2041.506,45%20L41.506,11.023%20C41.506,10.47%2041.058,10.023%2040.506,10.023%20L40.506,10.023%20Z'%20id='Amazon-Elastic-Container-Service_Service_Resource-Icon_light-bg'%20fill='%23ED7100'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/eks.svg
var eks_default;
function init_eks() {
	return (init_eks = __esmMin((() => {
		eks_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Amazon-Elastic-Kubernetes-Service_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Amazon-Elastic-Kubernetes-Service_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Compute'%20fill='%23ED7100'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M37.708,25.0004058%20L32.65,31.3403171%20L37.967,38.0212236%20L35.752,38.0212236%20L31,32.0003079%20L31,38.0002239%20L29,38.0002239%20L29,25.0004058%20L31,25.0004058%20L31,30.2413325%20L35.463,25.0004058%20L37.708,25.0004058%20Z%20M50,36.3822466%20L44,33.3822885%20L44,25.0004058%20C44,24.6374109%2043.803,24.3024156%2043.485,24.1264181%20L35,19.412484%20L35,12.7495773%20L50,21.5724538%20L50,36.3822466%20Z%20M51.507,20.1384739%20L34.507,10.1386138%20C34.199,9.95761637%2033.815,9.95461641%2033.504,10.1326139%20C33.192,10.3106114%2033,10.6416068%2033,11.0006018%20L33,20.0004758%20C33,20.3634707%2033.197,20.6984661%2033.515,20.8744636%20L42,25.5883976%20L42,34.0002799%20C42,34.3792746%2042.214,34.7252697%2042.553,34.8952674%20L50.553,38.8952114%20C50.694,38.9652104%2050.847,39.0002099%2051,39.0002099%20C51.183,39.0002099%2051.365,38.9502106%2051.525,38.851212%20C51.82,38.6682146%2052,38.3472191%2052,38.0002239%20L52,21.0004618%20C52,20.6464668%2051.812,20.3184714%2051.507,20.1384739%20L51.507,20.1384739%20Z%20M32,51.8280304%20L15,41.4391758%20L15,21.5544541%20L29,12.8045765%20L29,19.4464836%20L21.47,24.1524177%20C21.178,24.3354152%2021,24.6554107%2021,25.0004058%20L21,38.0002239%20C21,38.351219%2021.185,38.6772144%2021.485,38.8572119%20L31.485,44.857128%20C31.789,45.0401254%2032.167,45.0481253%2032.479,44.8781277%20L42.988,39.1462079%20L48.035,42.0291675%20L32,51.8280304%20Z%20M50.496,41.1321801%20L43.496,37.1322361%20C43.194,36.9592385%2042.825,36.9562385%2042.521,37.1222362%20L32.023,42.8481561%20L23,37.4342318%20L23,25.5543981%20L30.53,20.848464%20C30.822,20.6654665%2031,20.345471%2031,20.0004758%20L31,11.0006018%20C31,10.6366069%2030.803,10.3026115%2030.484,10.125614%20C30.168,9.9486165%2029.778,9.95961634%2029.47,10.1526136%20L13.47,20.1524737%20C13.178,20.3354711%2013,20.6554667%2013,21.0004618%20L13,42.0001679%20C13,42.3481631%2013.182,42.6711585%2013.479,42.854156%20L31.479,53.854002%20C31.639,53.9510007%2031.819,54%2032,54%20C32.181,54%2032.361,53.9510007%2032.521,53.854002%20L50.521,42.854156%20C50.823,42.6691586%2051.005,42.3391632%2051.0001004,41.9851681%20C50.995,41.6321731%2050.803,41.3071776%2050.496,41.1321801%20L50.496,41.1321801%20Z'%20id='Amazon-Elastic-Kubernetes-Service_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/elastic-load-balancing.svg
var elastic_load_balancing_default;
function init_elastic_load_balancing() {
	return (init_elastic_load_balancing = __esmMin((() => {
		elastic_load_balancing_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Elastic-Load-Balancing_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Elastic-Load-Balancing_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Networking-Content-Delivery'%20fill='%238C4FFF'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M23.5,42%20C17.71,42%2013,37.29%2013,31.5%20C13,25.71%2017.71,21%2023.5,21%20C29.29,21%2034,25.71%2034,31.5%20C34,37.29%2029.29,42%2023.5,42%20M48,48%20C48,49.654%2046.654,51%2045,51%20C43.346,51%2042,49.654%2042,48%20C42,46.346%2043.346,45%2045,45%20C46.654,45%2048,46.346%2048,48%20M45,13%20C46.654,13%2048,14.346%2048,16%20C48,17.654%2046.654,19%2045,19%20C43.346,19%2042,17.654%2042,16%20C42,14.346%2043.346,13%2045,13%20M48,29%20C49.654,29%2051,30.346%2051,32%20C51,33.654%2049.654,35%2048,35%20C46.346,35%2045,33.654%2045,32%20C45,30.346%2046.346,29%2048,29%20M35.901,33%20L43.102,33%20C43.565,35.279%2045.586,37%2048,37%20C50.757,37%2053,34.757%2053,32%20C53,29.243%2050.757,27%2048,27%20C45.586,27%2043.565,28.721%2043.102,31%20L35.975,31%20C35.916,29.541%2035.614,28.146%2035.096,26.856%20L42.799,20.467%20C43.466,20.797%2044.206,21%2045,21%20C47.757,21%2050,18.757%2050,16%20C50,13.243%2047.757,11%2045,11%20C42.243,11%2040,13.243%2040,16%20C40,17.224%2040.459,18.331%2041.191,19.201%20L34.172,25.024%20C31.977,21.42%2028.021,19%2023.5,19%20C16.607,19%2011,24.607%2011,31.5%20C11,38.393%2016.607,44%2023.5,44%20C27.743,44%2031.493,41.871%2033.754,38.629%20L41.191,44.799%20C40.459,45.669%2040,46.776%2040,48%20C40,50.757%2042.243,53%2045,53%20C47.757,53%2050,50.757%2050,48%20C50,45.243%2047.757,43%2045,43%20C44.206,43%2043.466,43.203%2042.799,43.533%20L34.77,36.873%20C35.344,35.673%2035.736,34.373%2035.901,33'%20id='Elastic-Load-Balancing_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/lambda-function.svg
var lambda_function_default;
function init_lambda_function() {
	return (init_lambda_function = __esmMin((() => {
		lambda_function_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='48px'%20height='48px'%20viewBox='0%200%2048%2048'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Resource/Compute/Res_AWS-Lambda_Lambda-Function_48%3c/title%3e%3cg%20id='Icon-Resource/Compute/Res_AWS-Lambda_Lambda-Function_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cpath%20d='M24,44%20C12.972,44%204,35.028%204,24%20C4,12.972%2012.972,4%2024,4%20C35.028,4%2044,12.972%2044,24%20C44,35.028%2035.028,44%2024,44%20L24,44%20Z%20M24,2%20C11.869,2%202,11.869%202,24%20C2,36.131%2011.869,46%2024,46%20C36.131,46%2046,36.131%2046,24%20C46,11.869%2036.131,2%2024,2%20L24,2%20Z%20M17.231,35.25%20L11.876,35.25%20L18.221,21.959%20L20.902,27.492%20L17.231,35.25%20Z%20M19.114,19.215%20C18.946,18.87%2018.597,18.651%2018.214,18.651%20L18.211,18.651%20C17.826,18.652%2017.477,18.874%2017.312,19.221%20L9.389,35.819%20C9.24,36.129%209.262,36.493%209.445,36.783%20C9.628,37.074%209.947,37.25%2010.291,37.25%20L17.864,37.25%20C18.251,37.25%2018.603,37.027%2018.769,36.678%20L22.915,27.915%20C23.044,27.642%2023.043,27.323%2022.911,27.051%20L19.114,19.215%20Z%20M36.125,35.25%20L30.673,35.25%20L20.761,13.953%20C20.597,13.601%2020.243,13.375%2019.854,13.375%20L16.251,13.375%20L16.255,9.25%20L23.475,9.25%20L33.339,30.545%20C33.503,30.898%2033.856,31.125%2034.246,31.125%20L36.125,31.125%20L36.125,35.25%20Z%20M37.125,29.125%20L34.885,29.125%20L25.021,7.83%20C24.856,7.477%2024.503,7.25%2024.113,7.25%20L15.256,7.25%20C14.704,7.25%2014.257,7.697%2014.256,8.249%20L14.25,14.374%20C14.25,14.64%2014.355,14.894%2014.543,15.082%20C14.73,15.27%2014.984,15.375%2015.25,15.375%20L19.217,15.375%20L29.129,36.672%20C29.293,37.024%2029.646,37.25%2030.035,37.25%20L37.125,37.25%20C37.678,37.25%2038.125,36.803%2038.125,36.25%20L38.125,30.125%20C38.125,29.572%2037.678,29.125%2037.125,29.125%20L37.125,29.125%20Z'%20id='Amazon-Lambda-Lambda-Function_Resource-Icon_light-bg'%20fill='%23ED7100'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/rds.svg
var rds_default;
function init_rds() {
	return (init_rds = __esmMin((() => {
		rds_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Amazon-RDS_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Amazon-RDS_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Database'%20fill='%23C925D1'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M54,11%20L54,19%20L52,19%20L52,13.414%20L45.707,19.707%20L44.293,18.293%20L50.586,12%20L45.125,12%20L45.125,10%20L53,10%20C53.553,10%2054,10.448%2054,11%20L54,11%20Z%20M12,18.875%20L10,18.875%20L10,11%20C10,10.448%2010.447,10%2011,10%20L19,10%20L19,12%20L13.414,12%20L19.707,18.293%20L18.293,19.707%20L12,13.414%20L12,18.875%20Z%20M19.707,45.707%20L13.414,52%20L18.875,52%20L18.875,54%20L11,54%20C10.447,54%2010,53.552%2010,53%20L10,45%20L12,45%20L12,50.586%20L18.293,44.293%20L19.707,45.707%20Z%20M51.5,31.781%20C51.5,29.352%2048.634,26.932%2043.833,25.307%20L44.474,23.413%20C50.21,25.354%2053.5,28.404%2053.5,31.781%20C53.5,35.158%2050.21,38.208%2044.474,40.15%20L43.833,38.255%20C48.634,36.631%2051.5,34.21%2051.5,31.781%20L51.5,31.781%20Z%20M12.543,31.781%20C12.543,34.105%2015.224,36.46%2019.715,38.081%20L19.035,39.961%20C13.639,38.014%2010.543,35.033%2010.543,31.781%20C10.543,28.53%2013.639,25.548%2019.035,23.601%20L19.715,25.482%20C15.224,27.103%2012.543,29.458%2012.543,31.781%20L12.543,31.781%20Z%20M52,45.125%20L54,45.125%20L54,53%20C54,53.552%2053.553,54%2053,54%20L45,54%20L45,52%20L50.586,52%20L44.293,45.707%20L45.707,44.293%20L52,50.586%20L52,45.125%20Z%20M32.022,31.402%20C26.999,31.402%2024.126,30.059%2024,29.483%20L24,26.257%20C26.159,27.266%2029.609,27.593%2032,27.593%20C34.391,27.593%2037.841,27.266%2040,26.257%20L40,29.483%20C39.894,30.057%2037.051,31.402%2032.022,31.402%20L32.022,31.402%20Z%20M32.022,37.13%20C26.999,37.13%2024.126,35.786%2024,35.21%20L24,31.956%20C25.953,32.937%2029.055,33.402%2032.022,33.402%20C34.973,33.402%2038.055,32.938%2040,31.96%20L40,35.21%20C39.894,35.785%2037.052,37.13%2032.022,37.13%20L32.022,37.13%20Z%20M32,42.268%20C26.95,42.268%2024.104,40.917%2024,40.346%20L24,37.683%20C25.953,38.665%2029.055,39.13%2032.022,39.13%20C34.973,39.13%2038.055,38.666%2040,37.687%20L40,40.342%20C39.896,40.917%2037.05,42.268%2032,42.268%20L32,42.268%20Z%20M32,22.193%20C36.971,22.193%2039.642,23.37%2039.982,23.894%20C39.642,24.417%2036.971,25.593%2032,25.593%20C26.909,25.593%2024.233,24.361%2024,23.949%20L24,23.93%20C24.233,23.426%2026.909,22.193%2032,22.193%20L32,22.193%20Z%20M32,20.193%20C28.286,20.193%2022,20.973%2022,23.894%20L22,40.346%20C22,43.041%2027.184,44.268%2032,44.268%20C36.816,44.268%2042,43.041%2042,40.346%20L42,23.894%20C42,20.973%2035.714,20.193%2032,20.193%20L32,20.193%20Z'%20id='Amazon-RDS_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/s3.svg
var s3_default;
function init_s3() {
	return (init_s3 = __esmMin((() => {
		s3_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_Amazon-Simple-Storage-Service_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_Amazon-Simple-Storage-Service_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Storage'%20fill='%237AA116'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cg%20id='Icon-Service/48/Amazon-Simple-Storage-Service_48'%20transform='translate(10.999800,%2010.000200)'%20fill='%23FFFFFF'%3e%3cpath%20d='M36.759,23.948%20L36.993,22.131%20C39.166,23.385%2039.842,24.121%2040.037,24.424%20C39.713,24.485%2038.832,24.509%2036.759,23.948%20L36.759,23.948%20Z%20M19.5,11%20C9.125,11%202.382,8.488%202,6.696%20L2,6.511%20C2.349,5.392%208.14,2%2019.5,2%20C30.84,2%2036.632,5.381%2037,6.505%20L37,6.616%20C36.724,8.446%2029.961,11%2019.5,11%20L19.5,11%20Z%20M34.818,23.362%20C30.053,21.797%2023.912,18.979%2021.594,17.888%20C21.535,16.786%2020.628,15.906%2019.512,15.906%20C18.358,15.906%2017.418,16.845%2017.418,18%20C17.418,19.154%2018.358,20.094%2019.512,20.094%20C19.969,20.094%2020.389,19.942%2020.733,19.693%20C23.132,20.822%2029.619,23.798%2034.558,25.38%20L32.837,38.724%20C32.583,40.352%2027.919,42%2019.497,42%20C11.072,42%206.405,40.352%206.155,38.751%20L2.435,9.814%20C5.945,11.915%2012.749,13%2019.5,13%20C26.25,13%2033.054,11.915%2036.565,9.815%20L34.818,23.362%20Z%20M39,6.5%20C39,3.431%2030.661,0%2019.5,0%20C8.339,0%20-3.55271368e-15,3.431%20-3.55271368e-15,6.5%20L-3.55271368e-15,7.043%20L4.174,39.033%20C4.875,43.516%2015.123,44%2019.497,44%20C23.869,44%2034.113,43.516%2034.818,39.007%20L36.501,25.947%20C37.778,26.279%2038.812,26.456%2039.616,26.455%20C40.606,26.455%2041.273,26.203%2041.697,25.697%20C42.047,25.281%2042.185,24.756%2042.085,24.221%20C41.857,23%2040.403,21.712%2037.37,20.044%20L37.27,19.989%20L39,7.044%20L39,6.5%20Z'%20id='Amazon-Simple-Storage-Service-Icon_48_Squid'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/aws-resources/secrets-manager.svg
var secrets_manager_default;
function init_secrets_manager() {
	return (init_secrets_manager = __esmMin((() => {
		secrets_manager_default = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='64px'%20height='64px'%20viewBox='0%200%2064%2064'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eIcon-Architecture/48/Arch_AWS-Secrets-Manager_48%3c/title%3e%3cg%20id='Icon-Architecture/48/Arch_AWS-Secrets-Manager_48'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Icon-Architecture-BG/48/Security-Identity-Compliance'%20fill='%23DD344C'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='64'%20height='64'%3e%3c/rect%3e%3c/g%3e%3cpath%20d='M31.24,34.64%20C31.24,35.059%2031.581,35.4%2032,35.4%20C32.419,35.4%2032.76,35.059%2032.76,34.64%20C32.76,34.221%2032.419,33.88%2032,33.88%20C31.581,33.88%2031.24,34.221%2031.24,34.64%20L31.24,34.64%20Z%20M29.24,34.64%20C29.24,33.118%2030.478,31.88%2032,31.88%20C33.521,31.88%2034.76,33.118%2034.76,34.64%20C34.76,35.808%2034.027,36.804%2033,37.205%20L33,40%20L31,40%20L31,37.205%20C29.972,36.803%2029.24,35.808%2029.24,34.64%20L29.24,34.64%20Z%20M39,31%20L25,31%20L25,41%20L39,41%20L39,39%20L37,39%20L37,37%20L39,37%20L39,35%20L37,35%20L37,33%20L39,33%20L39,31%20Z%20M27,29%20L36.999,29%20L37,25%20C37,24.135%2036.424,23.141%2035.457,22.341%20C34.443,21.501%2033.152,21%2032.003,21%20L32.001,21%20C29.618,21%2027.001,23.093%2027,25%20L27,29%20Z%20M39,25%20L38.999,29%20L40,29%20C40.553,29%2041,29.448%2041,30%20L41,42%20C41,42.552%2040.553,43%2040,43%20L24,43%20C23.447,43%2023,42.552%2023,42%20L23,30%20C23,29.448%2023.447,29%2024,29%20L25,29%20L25,25%20C25.001,21.971%2028.469,19%2032.001,19%20L32.003,19%20C33.628,19%2035.351,19.657%2036.732,20.801%20C38.174,21.994%2039.001,23.525%2039,25%20L39,25%20Z%20M15.489,43.95%20L17.11,42.777%20C15.029,39.902%2013.859,36.538%2013.676,33%20L16,33%20L16,31%20L13.678,31%20C13.871,27.483%2015.04,24.14%2017.11,21.281%20L15.489,20.108%20C13.172,23.311%2011.873,27.058%2011.678,31%20L10,31%20L10,33%20L11.676,33%20C11.861,36.962%2013.16,40.731%2015.489,43.95%20L15.489,43.95%20Z%20M42.747,46.918%20C39.88,48.993%2036.527,50.162%2033,50.35%20L33,48%20L31,48%20L31,50.35%20C27.471,50.162%2024.118,48.994%2021.25,46.918%20L20.078,48.538%20C23.289,50.862%2027.049,52.161%2031,52.35%20L31,54%20L33,54%20L33,52.35%20C36.951,52.16%2040.709,50.862%2043.919,48.538%20L42.747,46.918%20Z%20M21.25,17.14%20C24.118,15.064%2027.471,13.895%2031,13.707%20L31,16%20L33,16%20L33,13.707%20C36.527,13.896%2039.88,15.065%2042.747,17.14%20L43.919,15.52%20C40.709,13.196%2036.951,11.897%2033,11.707%20L33,10%20L31,10%20L31,11.707%20C27.048,11.897%2023.289,13.196%2020.078,15.52%20L21.25,17.14%20Z%20M52.319,31%20C52.125,27.058%2050.826,23.311%2048.509,20.108%20L46.887,21.281%20C48.958,24.14%2050.127,27.483%2050.319,31%20L48,31%20L48,33%20L50.322,33%20C50.138,36.538%2048.969,39.902%2046.887,42.777%20L48.509,43.95%20C50.838,40.731%2052.136,36.962%2052.322,33%20L54,33%20L54,31%20L52.319,31%20Z%20M45.026,20.416%20L51.185,14.256%20L49.771,12.842%20L43.612,19.002%20L45.026,20.416%20Z%20M18.971,43.642%20L12.811,49.802%20L14.225,51.216%20L20.386,45.056%20L18.971,43.642%20Z%20M23.246,21.833%20L11.586,10.173%20L10.172,11.587%20L21.832,23.247%20L23.246,21.833%20Z%20M43.303,41.89%20L53.826,52.413%20L52.412,53.827%20L41.888,43.304%20L43.303,41.89%20Z'%20id='AWS-Secrets-Manager_Icon_48_Squid'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/svg%3e";
	})))();
}
// src/design/template-dialog.tsx
/** The highlighter's markup for `text`. highlight.js escapes its input, so this holds only its own spans. */
function highlightedTemplate(template) {
	return core_default.highlight(template.text, {
		language: template.format,
		ignoreIllegals: true
	}).value;
}
/**
* A template shown exactly as the daemon returned it, for reading. Line numbers
* sit in their own column, outside the code, so selecting or copying the code
* never picks them up; Copy writes the received text itself.
*/
function TemplateDialog(props) {
	const lines = () => props.template.text.replace(/\n$/u, "").split("\n").length;
	return createComponent(Portal, { get children() {
		return createComponent(Dialog, {
			get title() {
				return props.title;
			},
			get onClose() {
				return props.onClose;
			},
			"class": "dialog--template",
			get children() {
				return [
					memo(() => memo(() => props.note === void 0)() ? null : (() => {
						var _el$6 = _tmpl$3$2();
						insert(_el$6, () => props.note);
						return _el$6;
					})()),
					(() => {
						var _el$ = _tmpl$$3(), _el$2 = _el$.firstChild, _el$4 = _el$2.nextSibling.firstChild;
						insert(_el$2, () => Array.from({ length: lines() }, (_, index) => `${String(index + 1)}\n`).join(""));
						createRenderEffect((_p$) => {
							var _v$ = `${props.template.format === "yaml" ? "YAML" : "JSON"} template`, _v$2 = `hljs language-${props.template.format}`, _v$3 = highlightedTemplate(props.template);
							_v$ !== _p$.e && setAttribute(_el$, "aria-label", _p$.e = _v$);
							_v$2 !== _p$.t && className(_el$4, _p$.t = _v$2);
							_v$3 !== _p$.a && (_el$4.innerHTML = _p$.a = _v$3);
							return _p$;
						}, {
							e: void 0,
							t: void 0,
							a: void 0
						});
						return _el$;
					})(),
					(() => {
						var _el$5 = _tmpl$2$2();
						insert(_el$5, createComponent(CopyButton, {
							get text() {
								return props.template.text;
							},
							label: "Copy template",
							showLabel: true
						}), null);
						insert(_el$5, createComponent(Button, {
							type: "button",
							variant: "subtle",
							get onClick() {
								return props.onClose;
							},
							children: "Close"
						}), null);
						return _el$5;
					})()
				];
			}
		});
	} });
}
var _tmpl$$3, _tmpl$2$2, _tmpl$3$2;
function init_template_dialog$1() {
	return (init_template_dialog$1 = __esmMin((() => {
		init_web();
		init_core();
		init_json();
		init_components$1();
		init_dialog$1();
		_tmpl$$3 = /*#__PURE__*/ template(`<div class=template-panel tabindex=0 role=region><pre class=template-gutter aria-hidden=true></pre><pre class=template-code><code>`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<div class=dialog-actions>`);
		_tmpl$3$2 = /*#__PURE__*/ template(`<p class=dialog-lead>`);
		core_default.registerLanguage("yaml", yaml);
		core_default.registerLanguage("json", json);
	})))();
}
// src/help/images/getting-oriented.png
var getting_oriented_default;
function init_getting_oriented() {
	return (init_getting_oriented = __esmMin((() => {
		getting_oriented_default = "/assets/getting-oriented-tX2H3PLF.png";
	})))();
}
// src/help/images/what-is-affected.png
var what_is_affected_default;
function init_what_is_affected() {
	return (init_what_is_affected = __esmMin((() => {
		what_is_affected_default = "/assets/what-is-affected-BnwPkhwM.png";
	})))();
}
// src/help/images/estate-audit.png
var estate_audit_default;
function init_estate_audit() {
	return (init_estate_audit = __esmMin((() => {
		estate_audit_default = "/assets/estate-audit-DJzsDLdA.png";
	})))();
}
// src/help/images/triage-findings.png
var triage_findings_default;
function init_triage_findings() {
	return (init_triage_findings = __esmMin((() => {
		triage_findings_default = "/assets/triage-findings-BFTe_dYe.png";
	})))();
}
// src/help/images/planning-a-change.png
var planning_a_change_default;
function init_planning_a_change() {
	return (init_planning_a_change = __esmMin((() => {
		planning_a_change_default = "/assets/planning-a-change-BMyzXwsT.png";
	})))();
}
// src/help/images/cost-before-apply.png
var cost_before_apply_default;
function init_cost_before_apply() {
	return (init_cost_before_apply = __esmMin((() => {
		cost_before_apply_default = "/assets/cost-before-apply-t49atQYU.png";
	})))();
}
// src/help/images/shipping-a-change.png
var shipping_a_change_default;
function init_shipping_a_change() {
	return (init_shipping_a_change = __esmMin((() => {
		shipping_a_change_default = "/assets/shipping-a-change-Cq3meyqk.png";
	})))();
}
// src/help/images/verify.png
var verify_default;
function init_verify() {
	return (init_verify = __esmMin((() => {
		verify_default = "/assets/verify-Cs_1ZJGm.png";
	})))();
}
// src/help/images/deployments.png
var deployments_default;
function init_deployments() {
	return (init_deployments = __esmMin((() => {
		deployments_default = "/assets/deployments-BAeh69MR.png";
	})))();
}
// src/help/images/blast-radius.png
var blast_radius_default;
function init_blast_radius() {
	return (init_blast_radius = __esmMin((() => {
		blast_radius_default = "/assets/blast-radius-BsiFQVLX.png";
	})))();
}
// src/help/images/drift.png
var drift_default;
function init_drift() {
	return (init_drift = __esmMin((() => {
		drift_default = "/assets/drift-S1MnfcDm.png";
	})))();
}
// src/help/images/migrations.png
var migrations_default;
function init_migrations() {
	return (init_migrations = __esmMin((() => {
		migrations_default = "/assets/migrations-Cv3R83SQ.png";
	})))();
}
// src/help/images/upgrades.png
var upgrades_default;
function init_upgrades() {
	return (init_upgrades = __esmMin((() => {
		upgrades_default = "/assets/upgrades-xOnRfTEB.png";
	})))();
}
// src/help/images/incident-history.png
var incident_history_default;
function init_incident_history() {
	return (init_incident_history = __esmMin((() => {
		incident_history_default = "/assets/incident-history-4H-e9qkk.png";
	})))();
}
// src/help/images/incident-cleanup.png
var incident_cleanup_default;
function init_incident_cleanup() {
	return (init_incident_cleanup = __esmMin((() => {
		incident_cleanup_default = "/assets/incident-cleanup-Bl55F8bY.png";
	})))();
}
// src/help/images/incident-communications.png
var incident_communications_default;
function init_incident_communications() {
	return (init_incident_communications = __esmMin((() => {
		incident_communications_default = "/assets/incident-communications-BkSAlNZ2.png";
	})))();
}
// src/help/images/cost-allocation.png
var cost_allocation_default;
function init_cost_allocation() {
	return (init_cost_allocation = __esmMin((() => {
		cost_allocation_default = "/assets/cost-allocation-D_L7U04c.png";
	})))();
}
// src/help/images/attribution.png
var attribution_default;
function init_attribution() {
	return (init_attribution = __esmMin((() => {
		attribution_default = "/assets/attribution-DmMzltbW.png";
	})))();
}
// src/help/images/bill-jumped.png
var bill_jumped_default;
function init_bill_jumped() {
	return (init_bill_jumped = __esmMin((() => {
		bill_jumped_default = "/assets/bill-jumped-CIjWUK6A.png";
	})))();
}
// src/help/images/security-hardening.png
var security_hardening_default;
function init_security_hardening() {
	return (init_security_hardening = __esmMin((() => {
		security_hardening_default = "/assets/security-hardening-DecLawcJ.png";
	})))();
}
// src/help/images/security-findings.png
var security_findings_default;
function init_security_findings() {
	return (init_security_findings = __esmMin((() => {
		security_findings_default = "/assets/security-findings-AUylQs_J.png";
	})))();
}
// src/help/images/network-paths.png
var network_paths_default;
function init_network_paths() {
	return (init_network_paths = __esmMin((() => {
		network_paths_default = "/assets/network-paths-hbdTMjcF.png";
	})))();
}
// src/help/images/health-check.png
var health_check_default;
function init_health_check() {
	return (init_health_check = __esmMin((() => {
		health_check_default = "/assets/health-check-DvKVE4e9.png";
	})))();
}
// src/help/images/sla-report.png
var sla_report_default;
function init_sla_report() {
	return (init_sla_report = __esmMin((() => {
		sla_report_default = "/assets/sla-report-CK58jZpB.png";
	})))();
}
// src/help/images/accounts-and-credentials.png
var accounts_and_credentials_default;
function init_accounts_and_credentials() {
	return (init_accounts_and_credentials = __esmMin((() => {
		accounts_and_credentials_default = "/assets/accounts-and-credentials-RPOwG_KH.png";
	})))();
}
// src/help/images/handing-work-off.png
var handing_work_off_default;
function init_handing_work_off() {
	return (init_handing_work_off = __esmMin((() => {
		handing_work_off_default = "/assets/handing-work-off-Dk7vUo1t.png";
	})))();
}
// src/help/images/reporting-upward.png
var reporting_upward_default;
function init_reporting_upward() {
	return (init_reporting_upward = __esmMin((() => {
		reporting_upward_default = "/assets/reporting-upward-CclSDC0M.png";
	})))();
}
// src/help/images/architecture-review.png
var architecture_review_default;
function init_architecture_review() {
	return (init_architecture_review = __esmMin((() => {
		architecture_review_default = "/assets/architecture-review-S_Tv-ndk.png";
	})))();
}
// src/help/images/assess-change-risk.png
var assess_change_risk_default;
function init_assess_change_risk() {
	return (init_assess_change_risk = __esmMin((() => {
		assess_change_risk_default = "/assets/assess-change-risk-DENpwbuk.png";
	})))();
}
// src/help/images/assess-prod-deploy.png
var assess_prod_deploy_default;
function init_assess_prod_deploy() {
	return (init_assess_prod_deploy = __esmMin((() => {
		assess_prod_deploy_default = "/assets/assess-prod-deploy-BK3gRg4G.png";
	})))();
}
// src/help/images/assess-environment-parity.png
var assess_environment_parity_default;
function init_assess_environment_parity() {
	return (init_assess_environment_parity = __esmMin((() => {
		assess_environment_parity_default = "/assets/assess-environment-parity-vb79PKkP.png";
	})))();
}
// src/help/images/assess-decommission.png
var assess_decommission_default;
function init_assess_decommission() {
	return (init_assess_decommission = __esmMin((() => {
		assess_decommission_default = "/assets/assess-decommission-CIfhmOtY.png";
	})))();
}
// src/help/images/assess-security-posture.png
var assess_security_posture_default;
function init_assess_security_posture() {
	return (init_assess_security_posture = __esmMin((() => {
		assess_security_posture_default = "/assets/assess-security-posture-yRBJIk5t.png";
	})))();
}
// src/help/images/assess-access.png
var assess_access_default;
function init_assess_access() {
	return (init_assess_access = __esmMin((() => {
		assess_access_default = "/assets/assess-access-TTWp4ElX.png";
	})))();
}
// src/help/images/assess-exposure.png
var assess_exposure_default;
function init_assess_exposure() {
	return (init_assess_exposure = __esmMin((() => {
		assess_exposure_default = "/assets/assess-exposure-DwOvVH4u.png";
	})))();
}
// src/help/images/assess-pipeline-supply-chain.png
var assess_pipeline_supply_chain_default;
function init_assess_pipeline_supply_chain() {
	return (init_assess_pipeline_supply_chain = __esmMin((() => {
		assess_pipeline_supply_chain_default = "/assets/assess-pipeline-supply-chain-DI7T2Iub.png";
	})))();
}
// src/help/images/assess-secrets.png
var assess_secrets_default;
function init_assess_secrets() {
	return (init_assess_secrets = __esmMin((() => {
		assess_secrets_default = "/assets/assess-secrets-B_wzoVlh.png";
	})))();
}
// src/help/images/assess-failover.png
var assess_failover_default;
function init_assess_failover() {
	return (init_assess_failover = __esmMin((() => {
		assess_failover_default = "/assets/assess-failover-2xIr0QLj.png";
	})))();
}
// src/help/images/assess-backup-restore.png
var assess_backup_restore_default;
function init_assess_backup_restore() {
	return (init_assess_backup_restore = __esmMin((() => {
		assess_backup_restore_default = "/assets/assess-backup-restore-61fYT_M1.png";
	})))();
}
// src/help/images/assess-observability.png
var assess_observability_default;
function init_assess_observability() {
	return (init_assess_observability = __esmMin((() => {
		assess_observability_default = "/assets/assess-observability-Cx42-KiV.png";
	})))();
}
// src/help/images/assess-production-readiness.png
var assess_production_readiness_default;
function init_assess_production_readiness() {
	return (init_assess_production_readiness = __esmMin((() => {
		assess_production_readiness_default = "/assets/assess-production-readiness-BHRnIZzN.png";
	})))();
}
// src/help/images/assess-cost-coverage.png
var assess_cost_coverage_default;
function init_assess_cost_coverage() {
	return (init_assess_cost_coverage = __esmMin((() => {
		assess_cost_coverage_default = "/assets/assess-cost-coverage-DIDJwo01.png";
	})))();
}
// src/help/images/assess-cost-efficiency.png
var assess_cost_efficiency_default;
function init_assess_cost_efficiency() {
	return (init_assess_cost_efficiency = __esmMin((() => {
		assess_cost_efficiency_default = "/assets/assess-cost-efficiency-DfzwhiTP.png";
	})))();
}
// src/help/images/assess-commitments.png
var assess_commitments_default;
function init_assess_commitments() {
	return (init_assess_commitments = __esmMin((() => {
		assess_commitments_default = "/assets/assess-commitments-BLpl-qKU.png";
	})))();
}
// src/help/images/assess-topology-completeness.png
var assess_topology_completeness_default;
function init_assess_topology_completeness() {
	return (init_assess_topology_completeness = __esmMin((() => {
		assess_topology_completeness_default = "/assets/assess-topology-completeness-DDBKZO40.png";
	})))();
}
// src/help/images/assess-ownership.png
var assess_ownership_default;
function init_assess_ownership() {
	return (init_assess_ownership = __esmMin((() => {
		assess_ownership_default = "/assets/assess-ownership-C3Tsq1ZA.png";
	})))();
}
// src/help/images/assess-lifecycle.png
var assess_lifecycle_default;
function init_assess_lifecycle() {
	return (init_assess_lifecycle = __esmMin((() => {
		assess_lifecycle_default = "/assets/assess-lifecycle-DK72FpZ0.png";
	})))();
}
// src/help/images/assess-launch-readiness.png
var assess_launch_readiness_default;
function init_assess_launch_readiness() {
	return (init_assess_launch_readiness = __esmMin((() => {
		assess_launch_readiness_default = "/assets/assess-launch-readiness-DnX1CbT2.png";
	})))();
}
// src/help/images/assess-audit-readiness.png
var assess_audit_readiness_default;
function init_assess_audit_readiness() {
	return (init_assess_audit_readiness = __esmMin((() => {
		assess_audit_readiness_default = "/assets/assess-audit-readiness-BjjT-5n8.png";
	})))();
}
// src/help/images/what-is-affected-without.png
var what_is_affected_without_default;
function init_what_is_affected_without() {
	return (init_what_is_affected_without = __esmMin((() => {
		what_is_affected_without_default = "/assets/what-is-affected-without-CBIBzXNl.png";
	})))();
}
// src/help/images/planning-a-change-without.png
var planning_a_change_without_default;
function init_planning_a_change_without() {
	return (init_planning_a_change_without = __esmMin((() => {
		planning_a_change_without_default = "/assets/planning-a-change-without-DvxbmCa_.png";
	})))();
}
// src/help/images/bill-jumped-without.png
var bill_jumped_without_default;
function init_bill_jumped_without() {
	return (init_bill_jumped_without = __esmMin((() => {
		bill_jumped_without_default = "/assets/bill-jumped-without-DdGcZVZ4.png";
	})))();
}
// src/help/images/incident-cleanup-without.png
var incident_cleanup_without_default;
function init_incident_cleanup_without() {
	return (init_incident_cleanup_without = __esmMin((() => {
		incident_cleanup_without_default = "/assets/incident-cleanup-without-BUPgvejB.png";
	})))();
}
// src/help/example-images.ts
var EXAMPLE_IMAGES, WITHOUT_OPSCANVAS_IMAGES;
function init_example_images() {
	return (init_example_images = __esmMin((() => {
		init_getting_oriented();
		init_what_is_affected();
		init_estate_audit();
		init_triage_findings();
		init_planning_a_change();
		init_cost_before_apply();
		init_shipping_a_change();
		init_verify();
		init_deployments();
		init_blast_radius();
		init_drift();
		init_migrations();
		init_upgrades();
		init_incident_history();
		init_incident_cleanup();
		init_incident_communications();
		init_cost_allocation();
		init_attribution();
		init_bill_jumped();
		init_security_hardening();
		init_security_findings();
		init_network_paths();
		init_health_check();
		init_sla_report();
		init_accounts_and_credentials();
		init_handing_work_off();
		init_reporting_upward();
		init_architecture_review();
		init_assess_change_risk();
		init_assess_prod_deploy();
		init_assess_environment_parity();
		init_assess_decommission();
		init_assess_security_posture();
		init_assess_access();
		init_assess_exposure();
		init_assess_pipeline_supply_chain();
		init_assess_secrets();
		init_assess_failover();
		init_assess_backup_restore();
		init_assess_observability();
		init_assess_production_readiness();
		init_assess_cost_coverage();
		init_assess_cost_efficiency();
		init_assess_commitments();
		init_assess_topology_completeness();
		init_assess_ownership();
		init_assess_lifecycle();
		init_assess_launch_readiness();
		init_assess_audit_readiness();
		init_what_is_affected_without();
		init_planning_a_change_without();
		init_bill_jumped_without();
		init_incident_cleanup_without();
		EXAMPLE_IMAGES = {
			"getting-oriented": getting_oriented_default,
			"what-is-affected": what_is_affected_default,
			"estate-audit": estate_audit_default,
			"triage-findings": triage_findings_default,
			"planning-a-change": planning_a_change_default,
			"cost-before-apply": cost_before_apply_default,
			"shipping-a-change": shipping_a_change_default,
			"verify": verify_default,
			"deployments": deployments_default,
			"blast-radius": blast_radius_default,
			"drift": drift_default,
			"migrations": migrations_default,
			"upgrades": upgrades_default,
			"incident-history": incident_history_default,
			"incident-cleanup": incident_cleanup_default,
			"incident-communications": incident_communications_default,
			"cost-allocation": cost_allocation_default,
			"attribution": attribution_default,
			"bill-jumped": bill_jumped_default,
			"security-hardening": security_hardening_default,
			"security-findings": security_findings_default,
			"network-paths": network_paths_default,
			"health-check": health_check_default,
			"sla-report": sla_report_default,
			"accounts-and-credentials": accounts_and_credentials_default,
			"handing-work-off": handing_work_off_default,
			"reporting-upward": reporting_upward_default,
			"architecture-review": architecture_review_default,
			"assess-change-risk": assess_change_risk_default,
			"assess-prod-deploy": assess_prod_deploy_default,
			"assess-environment-parity": assess_environment_parity_default,
			"assess-decommission": assess_decommission_default,
			"assess-security-posture": assess_security_posture_default,
			"assess-access": assess_access_default,
			"assess-exposure": assess_exposure_default,
			"assess-pipeline-supply-chain": assess_pipeline_supply_chain_default,
			"assess-secrets": assess_secrets_default,
			"assess-failover": assess_failover_default,
			"assess-backup-restore": assess_backup_restore_default,
			"assess-observability": assess_observability_default,
			"assess-production-readiness": assess_production_readiness_default,
			"assess-cost-coverage": assess_cost_coverage_default,
			"assess-cost-efficiency": assess_cost_efficiency_default,
			"assess-commitments": assess_commitments_default,
			"assess-topology-completeness": assess_topology_completeness_default,
			"assess-ownership": assess_ownership_default,
			"assess-lifecycle": assess_lifecycle_default,
			"assess-launch-readiness": assess_launch_readiness_default,
			"assess-audit-readiness": assess_audit_readiness_default
		};
		WITHOUT_OPSCANVAS_IMAGES = {
			"what-is-affected": what_is_affected_without_default,
			"planning-a-change": planning_a_change_without_default,
			"bill-jumped": bill_jumped_without_default,
			"incident-cleanup": incident_cleanup_without_default
		};
	})))();
}
// src/help/example-page.tsx
function Screenshot(props) {
	return (() => {
		var _el$ = _tmpl$$2(), _el$2 = _el$.firstChild, _el$4 = _el$2.nextSibling.firstChild;
		insert(_el$, createComponent(Show, {
			get when() {
				return props.title;
			},
			children: (title) => (() => {
				var _el$5 = _tmpl$2$1();
				insert(_el$5, title);
				return _el$5;
			})()
		}), _el$2);
		insert(_el$4, createComponent(For, {
			get each() {
				return props.captions;
			},
			children: (caption) => (() => {
				var _el$6 = _tmpl$3$1();
				insert(_el$6, caption);
				return _el$6;
			})()
		}));
		createRenderEffect((_p$) => {
			var _v$ = props.src, _v$2 = props.alt;
			_v$ !== _p$.e && setAttribute(_el$2, "src", _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$2, "alt", _p$.t = _v$2);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		return _el$;
	})();
}
function ExamplePage() {
	const params = useParams();
	const workspace = useWorkspaceSelection();
	const example = () => exampleById(params.id);
	return (() => {
		var _el$7 = _tmpl$4$1();
		insert(_el$7, createComponent(Show, {
			get when() {
				return example();
			},
			get fallback() {
				return _tmpl$5$1();
			},
			children: (found) => (() => {
				var _el$9 = _tmpl$6$1(), _el$0 = _el$9.firstChild, _el$1 = _el$0.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$1.nextSibling, _el$13 = _el$11.firstChild.nextSibling;
				insert(_el$0, () => exampleKind(found()) === "assessment" ? "All assessments" : "All jobs");
				insert(_el$10, () => found().title);
				insert(_el$1, createComponent(Show, {
					get when() {
						return exampleKind(found()) === "assessment";
					},
					get children() {
						return createComponent(Badge, { children: "Assessment" });
					}
				}), null);
				insert(_el$9, createComponent(CommandBlock, {
					label: "In Claude Code",
					get command() {
						return `${starterSkillCommand(found().skill, "plugin")} ${found().prompt}`;
					}
				}), _el$11);
				insert(_el$13, () => starterSkillCommand(found().skill, "codex"));
				insert(_el$9, createComponent(Show, {
					get when() {
						return contrastOf(found());
					},
					get fallback() {
						return createComponent(Screenshot, {
							get src() {
								return EXAMPLE_IMAGES[found().id];
							},
							get alt() {
								return found().alt;
							},
							get captions() {
								return found().captions;
							}
						});
					},
					children: (shown) => [
						_tmpl$7(),
						createComponent(Screenshot, {
							title: "Without OpsCanvas",
							get src() {
								return WITHOUT_OPSCANVAS_IMAGES[shown().id];
							},
							get alt() {
								return shown().contrast.alt;
							},
							get captions() {
								return shown().contrast.captions;
							}
						}),
						createComponent(Screenshot, {
							title: "With OpsCanvas",
							get src() {
								return EXAMPLE_IMAGES[shown().id];
							},
							get alt() {
								return shown().alt;
							},
							get captions() {
								return shown().captions;
							}
						}),
						(() => {
							var _el$15 = _tmpl$8(), _el$19 = _el$15.firstChild.nextSibling, _el$20 = _el$19.nextSibling.nextSibling;
							_el$20.nextSibling;
							insert(_el$15, () => took(shown().contrast.runs.without), _el$19);
							insert(_el$15, () => took(shown().contrast.runs.with), _el$20);
							return _el$15;
						})()
					]
				}), null);
				createRenderEffect(() => setAttribute(_el$0, "href", workspace.href(exampleKind(found()) === "assessment" ? HELP_EXAMPLES_ASSESSMENTS_ROUTE : HELP_EXAMPLES_JOBS_ROUTE)));
				return _el$9;
			})()
		}));
		return _el$7;
	})();
}
var _tmpl$$2, _tmpl$2$1, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7, _tmpl$8, took;
function init_example_page() {
	return (init_example_page = __esmMin((() => {
		init_web();
		init_src();
		init_routing();
		init_solid();
		init_components$1();
		init_navigation_destinations();
		init_workspace_context();
		init_example_images();
		init_examples();
		_tmpl$$2 = /*#__PURE__*/ template(`<figure class=help-figure><img class=help-screenshot loading=lazy><figcaption><ol class=help-captions>`, true, false, false);
		_tmpl$2$1 = /*#__PURE__*/ template(`<h3 class=help-figure-title>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<li>`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<div class=help-page>`);
		_tmpl$5$1 = /*#__PURE__*/ template(`<p>There is no example at this address.`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<article class=help-example><a class=help-back></a><header class=help-example-header><h2 class=help-example-heading></h2></header><p class=help-skill>In Codex, start with <code></code> instead.`);
		_tmpl$7 = /*#__PURE__*/ template(`<p class=help-source>Both runs below are recorded, not written for this page. Claude Code with Claude Opus 5.5 was asked the same question twice, in a sandbox holding the estate's repositories and a stand-in for its cloud that answers both runs the same way: once without OpsCanvas, and once with it installed. Each screenshot lists every call the run made and quotes its answer as written, shortened; … marks what is left out.`);
		_tmpl$8 = /*#__PURE__*/ template(`<p class=help-run-cost>The run without OpsCanvas took <!>. The run with OpsCanvas made more calls, and took <!>.`);
		took = (run) => `${String(run.seconds)} seconds and $${run.costUsd.toFixed(2)}`;
	})))();
}
// src/help/examples-page.tsx
/** The compared examples first; the order within each half is kept. */
function comparedFirst(examples) {
	return [...examples.filter((example) => contrastOf(example) !== void 0), ...examples.filter((example) => contrastOf(example) === void 0)];
}
function Groups(props) {
	const workspace = useWorkspaceSelection();
	return createComponent(For, {
		get each() {
			return groupsOfKind(props.kind);
		},
		children: (group) => (() => {
			var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;
			insert(_el$2, () => group.title);
			insert(_el$3, createComponent(For, {
				get each() {
					return comparedFirst(examplesInGroup(group.id));
				},
				children: (example) => (() => {
					var _el$4 = _tmpl$3(), _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$8 = _el$6.nextSibling;
					insert(_el$6, () => example.title, null);
					insert(_el$6, createComponent(Show, {
						get when() {
							return contrastOf(example);
						},
						get children() {
							return _tmpl$2();
						}
					}), null);
					insert(_el$8, () => example.prompt);
					createRenderEffect(() => setAttribute(_el$5, "href", workspace.href(helpExampleRoute(example.id))));
					return _el$4;
				})()
			}));
			return _el$;
		})()
	});
}
function ExamplesIntro() {
	return _tmpl$4();
}
function JobsExamplesPage() {
	return (() => {
		var _el$0 = _tmpl$5(), _el$1 = _el$0.firstChild;
		insert(_el$0, createComponent(ExamplesIntro, {}), _el$1);
		insert(_el$1, createComponent(Groups, { kind: "workflow" }));
		return _el$0;
	})();
}
function AssessmentsIntro() {
	return _tmpl$6();
}
function AssessmentsExamplesPage() {
	return (() => {
		var _el$11 = _tmpl$5(), _el$12 = _el$11.firstChild;
		insert(_el$11, createComponent(AssessmentsIntro, {}), _el$12);
		insert(_el$12, createComponent(Groups, { kind: "assessment" }));
		return _el$11;
	})();
}
/** The old Examples address: it now opens the Jobs page. */
function ExamplesIndexRedirect() {
	const workspace = useWorkspaceSelection();
	return createComponent(Navigate, { get href() {
		return workspace.href(HELP_EXAMPLES_JOBS_ROUTE);
	} });
}
var _tmpl$$1, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6;
function init_examples_page() {
	return (init_examples_page = __esmMin((() => {
		init_web();
		init_solid();
		init_components$2();
		init_navigation_destinations();
		init_workspace_context();
		init_examples();
		_tmpl$$1 = /*#__PURE__*/ template(`<section class=help-group><h3 class=help-group-title></h3><ul class=help-example-list>`);
		_tmpl$2 = /*#__PURE__*/ template(`<span class="badge help-compared">Compared`);
		_tmpl$3 = /*#__PURE__*/ template(`<li><a class=help-example-link><span class=help-example-title></span><span class=help-example-prompt>`);
		_tmpl$4 = /*#__PURE__*/ template(`<p class=help-intro>Here are some things you can try. The ones with &ldquo;Compared&rdquo; show an example with and without OpsCanvas.`);
		_tmpl$5 = /*#__PURE__*/ template(`<div class=help-page><section class=help-kind>`);
		_tmpl$6 = /*#__PURE__*/ template(`<p class=help-intro>Here are some example assessments you can try. Each grades one subject against a fixed checklist and is rated Ready, Ready with concerns or Not ready.`);
	})))();
}
// src/help/images/overview-status.png
var overview_status_default;
function init_overview_status() {
	return (init_overview_status = __esmMin((() => {
		overview_status_default = "/assets/overview-status-DlCwIaAi.png";
	})))();
}
// src/help/images/overview-topology.png
var overview_topology_default;
function init_overview_topology() {
	return (init_overview_topology = __esmMin((() => {
		overview_topology_default = "/assets/overview-topology-XBPl_wlT.png";
	})))();
}
// src/help/images/overview-confirm.png
var overview_confirm_default;
function init_overview_confirm() {
	return (init_overview_confirm = __esmMin((() => {
		overview_confirm_default = "/assets/overview-confirm-DJKxoJcY.png";
	})))();
}
// src/help/overview-page.tsx
function OverviewPage() {
	const workspace = useWorkspaceSelection();
	const href = (route) => workspace.href(route);
	return (() => {
		var _el$ = _tmpl$(), _el$3 = _el$.firstChild.nextSibling, _el$5 = _el$3.firstChild.nextSibling, _el$6 = _el$5.firstChild, _el$8 = _el$6.firstChild.nextSibling, _el$0 = _el$8.firstChild.nextSibling, _el$10 = _el$0.nextSibling.nextSibling, _el$12 = _el$8.nextSibling.firstChild, _el$14 = _el$6.nextSibling.firstChild, _el$15 = _el$5.nextSibling, _el$16 = _el$15.firstChild, _el$18 = _el$16.firstChild.nextSibling, _el$19 = _el$18.firstChild, _el$21 = _el$18.nextSibling.firstChild, _el$24 = _el$21.nextSibling.nextSibling, _el$26 = _el$16.nextSibling.firstChild, _el$28 = _el$15.nextSibling.firstChild, _el$33 = _el$28.firstChild.nextSibling.firstChild.nextSibling, _el$35 = _el$28.nextSibling.firstChild, _el$36 = _el$3.nextSibling, _el$39 = _el$36.firstChild.nextSibling.firstChild, _el$41 = _el$39.firstChild.nextSibling, _el$42 = _el$39.nextSibling, _el$44 = _el$42.firstChild.nextSibling, _el$48 = _el$42.nextSibling.firstChild.nextSibling, _el$49 = _el$48.firstChild, _el$52 = _el$48.nextSibling.nextSibling, _el$58 = _el$36.nextSibling.firstChild.nextSibling.firstChild.nextSibling;
		insert(_el$0, ORIENT);
		insert(_el$10, ORIENT_IN_CODEX);
		setAttribute(_el$14, "src", overview_status_default);
		setAttribute(_el$26, "src", overview_topology_default);
		setAttribute(_el$35, "src", overview_confirm_default);
		insert(_el$48, ORIENT, _el$49);
		createRenderEffect((_p$) => {
			var _v$ = href(HELP_EXAMPLES_JOBS_ROUTE), _v$2 = href(TOPOLOGY_VIEW_ROUTE), _v$3 = href(IDENTITIES_ROUTE), _v$4 = href(COST_SCHEDULES_ROUTE), _v$5 = href(TOPOLOGY_CONFIRM_ROUTE), _v$6 = href(STATUS_ROUTE), _v$7 = href(TOPOLOGY_CONFIRM_ROUTE), _v$8 = href(HELP_EXAMPLES_JOBS_ROUTE), _v$9 = href(STATUS_ROUTE);
			_v$ !== _p$.e && setAttribute(_el$12, "href", _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$19, "href", _p$.t = _v$2);
			_v$3 !== _p$.a && setAttribute(_el$21, "href", _p$.a = _v$3);
			_v$4 !== _p$.o && setAttribute(_el$24, "href", _p$.o = _v$4);
			_v$5 !== _p$.i && setAttribute(_el$33, "href", _p$.i = _v$5);
			_v$6 !== _p$.n && setAttribute(_el$41, "href", _p$.n = _v$6);
			_v$7 !== _p$.s && setAttribute(_el$44, "href", _p$.s = _v$7);
			_v$8 !== _p$.h && setAttribute(_el$52, "href", _p$.h = _v$8);
			_v$9 !== _p$.r && setAttribute(_el$58, "href", _p$.r = _v$9);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0,
			i: void 0,
			n: void 0,
			s: void 0,
			h: void 0,
			r: void 0
		});
		return _el$;
	})();
}
var _tmpl$, ORIENT, ORIENT_IN_CODEX;
function init_overview_page() {
	return (init_overview_page = __esmMin((() => {
		init_web();
		init_src();
		init_navigation_destinations();
		init_workspace_context();
		init_overview_status();
		init_overview_topology();
		init_overview_confirm();
		_tmpl$ = /*#__PURE__*/ template(`<div class=help-page><p class=help-intro>OpsCanvas is installed, and your agent can now reach it. This page is what it lets you do and how to begin. It reads nothing from your estate, so it is open before registration.</p><section class=help-kind><h2 class=help-kind-title>What you can do now</h2><article class=help-overview-item><div class=help-overview-text><h3 class=help-group-title>Ask your agent</h3><p>Your agent has the OpsCanvas tools and a starter pack of skills. Ask in your own words and it answers with the tools. To have it follow a starter skill, start with the skill's command: <code></code> in Claude Code, or <code></code> in Codex. Answers come from your confirmed topology and from live reads of your cloud, through identities you approved.</p><p><a>See the examples</a> for one job each, with the prompt that starts it.</p></div><figure class=help-figure><img class=help-screenshot alt="A terminal session in which the agent checks the installation and reports that discovery found candidates waiting for review."loading=lazy><figcaption>Checking the installation and what is waiting, in one question.</figcaption></figure></article><article class=help-overview-item><div class=help-overview-text><h3 class=help-group-title>Read your estate in the browser</h3><p><a>Topology View</a> draws what you have confirmed: Applications, the Services they run, and the Environments those Services reach.</p><p><a>Identities</a> lists the logins OpsCanvas can use, and <a>Cost and Usage Setup</a> shows the cost data it collects.</p></div><figure class=help-figure><img class=help-screenshot alt="The Topology View, with three Applications, their Services and instances, and the Production Environment they run in."loading=lazy><figcaption>Topology View, with each Service drawn to the Environment it runs in.</figcaption></figure></article><article class=help-overview-item><div class=help-overview-text><h3 class=help-group-title>Confirm what discovery found</h3><p>Discovery proposes Applications, Services and Environments from your repositories. Nothing joins the topology until you confirm it on <a>Confirm</a>, and anything that is not yours you can skip.</p></div><figure class=help-figure><img class=help-screenshot alt="The Confirm page, with a repository open and two Services ticked for confirmation."loading=lazy><figcaption>Confirm, with a repository open and its Services ticked to confirm.</figcaption></figure></article></section><section class=help-kind><h2 class=help-kind-title>How to begin</h2><ol class=help-steps><li>Check the installation on <a>Status</a>. It shows whether this installation is registered and what is waiting for you.</li><li>Review what discovery found on <a>Confirm</a>. Topology View shows only what you have confirmed.</li><li>Ask your agent one question about a part of the estate you know, such as <code> I'm new to this estate. What runs where?</code> in Claude Code. Or pick a job from <a>Examples</a>.</li></ol></section><section class=help-kind><h2 class=help-kind-title>What needs registration</h2><p class=help-kind-explainer>Committed topology and cost answers need this installation registered. Until it is, your agent is told so and asked to check with you before it answers from anywhere else. <a>Status</a> shows where registration stands.</p></section><p class=help-intro><em>The screenshots were taken on Highline Outfitters, an example estate.`, true, false, false);
		ORIENT = starterSkillCommand("opscanvas-starter-orient", "plugin");
		ORIENT_IN_CODEX = starterSkillCommand("opscanvas-starter-orient", "codex");
	})))();
}
// src/main.tsx
var root;
function init_main() {
	return (init_main = __esmMin((() => {
		init_web();
		init_routes();
		init_color_mode_toggle$1();
		startColorMode();
		root = document.getElementById("root");
		if (root === null) document.body.textContent = "operator: the page is missing its #root element";
		else render(() => createComponent(Routes, {}), root);
	})))();
}
export { Dialog as $, ebs_volume_default as A, CheckIcon$1 as At, application_load_balancer_default as B, sendRequest as Bt, init_eks as C, Field as Ct, init_ecs as D, exampleById as Dt, ecs_default as E, init_components$1 as Et, init_cloudwatch_logs as F, PlusIcon as Ft, init_gitlab as G, init_kubernetes as H, workspaceRequests as Ht, cloudfront_default as I, TrashIcon as It, aws_default as J, github_default as K, init_cloudfront as L, init_icons as Lt, dynamodb_table_default as M, ChevronRightIcon as Mt, init_dynamodb_table as N, LockIcon as Nt, ec2_instance_default as O, exampleKind as Ot, cloudwatch_logs_default as P, PencilIcon as Pt, DeleteAction as Q, classic_load_balancer_default as R, daemonReplaced as Rt, eks_default as S, DataRow as St, init_ecs_service as T, StatusIndicator as Tt, kubernetes_default as U, init_application_load_balancer as V, verifyBrowserTeamCapability as Vt, gitlab_default as W, init_topology_preview as X, init_aws as Y, topology_preview_default as Z, rds_default as _, Alert as _t, ExamplesIndexRedirect as a, init_feedback_page$1 as at, elastic_load_balancing_default as b, CopyIcon as bt, ExamplePage as c, ShellActionsProvider as ct, init_template_dialog$1 as d, useShellActions as dt, HandAddedActions as et, init_secrets_manager as f, useShellSubtitle as ft, init_rds as g, init_restarted_modal$1 as gt, s3_default as h, RestartedModal as ht, AssessmentsExamplesPage as i, FeedbackPage as it, init_ebs_volume as j, ChevronDownIcon as jt, init_ec2_instance as k, init_examples as kt, init_example_page as l, ShellSubtitleProvider as lt, init_s3 as m, init_shell$1 as mt, OverviewPage as n, IdentitiesPage as nt, JobsExamplesPage as o, init_instant_view as ot, secrets_manager_default as p, Shell as pt, init_github as q, init_overview_page as r, init_identities_page$1 as rt, init_examples_page as s, localInstant as st, init_main as t, init_dialog$1 as tt, TemplateDialog as u, init_shell_chrome as ut, init_lambda_function as v, Button as vt, ecs_service_default as w, Progress as wt, init_elastic_load_balancing as x, DataList as xt, lambda_function_default as y, Card as yt, init_classic_load_balancer as z, init_daemon as zt };
