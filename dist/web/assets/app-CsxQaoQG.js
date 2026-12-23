import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { E as createRenderEffect, F as onMount, O as createSignal, P as onCleanup, S as createComponent, a as delegateEvents, c as memo, f as template, g as Index, h as For, j as init_solid, o as init_web, p as use, s as insert, u as setAttribute, v as Show } from "./vendor-DMJt4-BD.js";
import { E as init_routing, O as useNavigate } from "./vendor-BR4Gy9G1.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { $ as ANALYZE_MAX_FILE_BYTES, Dt as topologyAnalyzeOperationPath, nt as analyzeOperationResponseSchema, tt as analyzeOperationAcceptedSchema, w as TOPOLOGY_HIERARCHY_REVIEW_PATH, yt as TOPOLOGY_ANALYZE_PATH } from "./app-DRtD4REF.js";
import { K as handAddableSurfaceTypes } from "./app-73oIsIiR.js";
import { c as topologyReviewResponseSchema } from "./app-BugsvegW.js";
import { a as accountName, o as authorityKindName } from "./app-aT91OYUh.js";
import { $ as Dialog, A as ebs_volume_default, B as application_load_balancer_default, C as init_eks, Ct as Field, D as init_ecs, E as ecs_default, Et as init_components, F as init_cloudwatch_logs, I as cloudfront_default, L as init_cloudfront, M as dynamodb_table_default, N as init_dynamodb_table, O as ec2_instance_default, P as cloudwatch_logs_default, R as classic_load_balancer_default, S as eks_default, T as init_ecs_service, V as init_application_load_balancer, _ as rds_default, b as elastic_load_balancing_default, dt as useShellActions, f as init_secrets_manager, ft as useShellSubtitle, g as init_rds, h as s3_default, j as init_ebs_volume, k as init_ec2_instance, m as init_s3, p as secrets_manager_default, tt as init_dialog, ut as init_shell_chrome, v as init_lambda_function, vt as Button, w as ecs_service_default, x as init_elastic_load_balancing, y as lambda_function_default, z as init_classic_load_balancer } from "./app-CT4l7Q1l.js";
import { f as TEAMS_ROUTE, g as TOPOLOGY_VIEW_ROUTE, y as init_navigation_destinations } from "./app-DE5fmGR4.js";
import { d as useAccount, u as init_account_context } from "./app-CVcE-L4i.js";
import { c as init_workspace_context, l as useWorkspace, u as useWorkspaceSelection } from "./app-BTW4YxZ7.js";
import { B as NameChoice, G as createRowFold, H as ValueRow, K as init_question_shapes, Q as nameField, R as FactRow, U as ValueTable, X as init_question_shapes$1, Z as nameAccount, mt as init_removed_page, pt as RemovedStrip, q as NO_SOURCES, rt as yesNoAccount, z as Folding } from "./app-CVEK5tGo.js";
import { _ as init_step_lines, h as factLine, m as factActs } from "./app-BhB0_Hnb.js";
import { A as emptyAddForm, D as ADD_KINDS, I as init_hand_edit_client, K as init_landing, L as RegistrationChip, M as parentNeeded, N as addToTopology, O as addFormProblem, R as init_inline_registration, U as PUBLISH_REVIEW_STATE, W as addedToContextGraph, j as init_hand_edit_form, k as buildAddRequest, q as nothingWaitingNote } from "./app-CsUdoKWG.js";
import { F as entryBlockers, H as foldedRows, K as init_entry_draft, L as entryOf, S as chooseProduction, Tt as rowOf, V as foldedFrom, Y as isCreated, Z as isShown, _ as applicationRowOf, a as addApplication, at as nameStart, b as chooseName, bt as renameCreated, c as addedEnvironmentsListed, gt as productionValueOf, h as applicationNameChosen, ht as productionChosen, it as nameReadingsOf, l as addedField, m as applicationDropped, nt as namePlaceholder, o as addEnvironment, p as applicationCalled, rt as nameProblem, st as nameValueId, tt as nameChosen, y as changeAddedEnvironment, yt as removeApplication } from "./app-BwtTFRH3.js";
import { i as init_entry_review, r as EntryReview } from "./app-CYqyHzVc.js";
// src/topology/committed-signal.ts
/** Called once, right after the daemon accepted a commit. */
function markTopologyCommitted() {
	setCommitCount((count) => count + 1);
}
var commitCount, setCommitCount;
function init_committed_signal() {
	return (init_committed_signal = __esmMin((() => {
		init_solid();
		[commitCount, setCommitCount] = createSignal(0);
	})))();
}
// src/topology/commit-preview.ts
function kindWords(kind, count) {
	const [one, many] = KIND_WORDS[kind];
	return count === 1 ? one : many;
}
/**
* A node's name as a line says it. A Pipeline is named by its path, which
* three repositories can share, so one in another repository than `own`, the
* entry whose list it is on, is named with that repository ("platform-deploy's
* .gitlab-ci.yml"), and one of `own`'s own is its path where the line is about
* it and "this repository's" path where a relationship names it. With no `own`,
* as on the shared list, every Pipeline is named with its repository.
*/
function nodeName(node, own, named) {
	if (node.kind !== "pipeline") return node.name;
	const at = node.key.indexOf("::");
	if (at < 0) return node.name;
	const repoKey = node.key.slice(0, at);
	if (repoKey === own) return named ? `this repository's ${node.name}` : node.name;
	return `${repoKey.split("/").pop() ?? repoKey}'s ${node.name}`;
}
/**
* A relationship as said after the node it starts from: "job deploy-prod
* deploys into prod". A repository it names is "this repository" on the list
* of the entry that repository is (`own`), as that entry's steps name it.
*/
function relationshipWords(relationship, own) {
	const job = relationship.job === void 0 ? "" : `job ${relationship.job} `;
	if (relationship.verb === "accessed") return `${job}accessed ${[
		relationship.names === null ? null : `as ${relationship.names.name}`,
		relationship.credential === void 0 ? null : `with the ${authorityKindName(relationship.credential.kind)} ${relationship.credential.name}`,
		relationship.account === void 0 ? null : `in ${accountName(relationship.account.provider, relationship.account.id)}`
	].filter((part) => part !== null).join(", ")}`;
	const names = relationship.names;
	const named = names === null ? "" : names.kind === "cloud_account" ? `the Cloud Account ${names.name}` : names.kind === "repo" && names.key === own ? "this repository" : nodeName(names, own, true);
	return `${job}${VERB_WORDS[relationship.verb](named)}`;
}
/** What one written item says of its node, beyond the node itself; undefined for the node on its own. */
function factWords(item, own) {
	if (item.relationship !== void 0) return relationshipWords(item.relationship, own);
	if (item.alternateName !== void 0) return `the alternate name ${JSON.stringify(item.alternateName)}`;
	if (item.renamedFrom !== void 0) return `renamed from ${item.renamedFrom}`;
	if (item.production !== void 0) {
		const { treated, staysLocal } = item.production;
		if (staysLocal) return `stays treated as ${treated ? "production" : "not production"} here, until published to the Team`;
		return treated ? "treated as production" : "no longer treated as production";
	}
}
/** A node and what the items listed for it say of it: "orders (prod): deployed from orders-api; runs on apps-prod". */
function memberWords(name, facts) {
	return facts.length === 0 ? name : `${name}: ${facts.join("; ")}`;
}
/** One written item on its own line: "Instance orders (prod): runs on apps-prod". */
function writtenLine(item) {
	const fact = factWords(item);
	return `${kindWords(item.node.kind, 1)} ${memberWords(nodeName(item.node, void 0, false), fact === void 0 ? [] : [fact])}`;
}
function valueWords(value, source) {
	if (value === null) return "not answered";
	return `${value ? "yes" : "no"}${source === "team" ? " (the Team's)" : source === "local" ? " (this workstation's)" : ""}`;
}
function answerLine(item) {
	return `${ANSWER_WORDS[item.answer]}: ${valueWords(item.before, item.beforeSource)} to ${valueWords(item.after, item.afterSource)}`;
}
function removedLine(item, own) {
	const { removal, kindName, goesWith } = item.row;
	const named = removal.kind === "implemented_in" ? `${kindName} ${removal.source.name}, unlinked from ${item.repoKey === own ? "this repository" : item.repoName}` : `${kindName} ${removal.name}, deleted`;
	return goesWith.length === 0 ? named : `${named}: ${goesWith.join("; ")}`;
}
/** A repository's Application, as the add confirms it. */
function pickLine(item) {
	const named = (names) => names.length === 0 ? "no Application" : `the Application ${names.join(" and ")}`;
	return item.before.length === 0 ? `This repository belongs to ${named(item.after)}` : `This repository belongs to ${named(item.after)}, not ${named(item.before)}`;
}
/**
* What a commit leaves on this workstation until it is published, in a Team
* workspace: each answer recorded as this workstation's, each row removed and
* each fact written. An answer that follows the Team's value is not local
* work, and a Local workspace has no Team to publish to.
*/
function staysLocal(workspace, items) {
	if (workspace.kind !== "team") return [];
	return items.flatMap((item) => {
		if (item.kind === "answer") return answerStaysLocal(workspace, item) ? [`${item.repoName}: ${answerLine(item)}`] : [];
		if (item.kind === "removed") return [`${item.repoName}: ${removedLine(item)}`];
		if (item.kind === "application_pick") return [`${item.repoName}: ${pickLine(item)}`];
		if (item.kind === "written") return [writtenLine(item)];
		return [];
	});
}
/**
* Whether an answer as confirmed stays on this workstation until it is
* published: in a Team workspace, where it differs from the Team's value. One
* that follows the Team's brings this workstation back in line, and a Local
* workspace has no Team to publish to.
*/
function answerStaysLocal(workspace, item) {
	return workspace.kind === "team" && item.afterSource === "local";
}
/** The text an item is sorted and found by. */
function itemText(item) {
	return typeof item === "string" ? item : item.text;
}
function byText(left, right) {
	return itemText(left).localeCompare(itemText(right));
}
/** What a node with several things listed opens to, a line each, never joined on one line. */
function inOrder(facts) {
	return [...facts].sort((left, right) => left.localeCompare(right));
}
/** A node as an item of an opened line: with one thing listed, on its line; with several, opened to them. */
function memberItem(name, facts) {
	return facts.length > 1 ? {
		text: name,
		each: inOrder(facts)
	} : memberWords(name, facts);
}
/** The count a line or item opened to several things of one node says: "3 relationships", or "3 changes" with a name among them. */
function factCount(facts, relationships) {
	return `${String(facts.length)} ${facts.length === relationships.length ? "relationships" : "changes"}`;
}
/** The declared resources a repository entry's Infrastructure step shows, by key, with the root each is declared in; none for any other entry. */
function declaredRoots(entry) {
	if (entry.kind !== "repository") return /* @__PURE__ */ new Map();
	return new Map((entry.steps.infrastructure?.groups ?? []).flatMap((group) => {
		const root = group.root.appliedWith === null ? group.root.path : `${group.root.path} applied with ${group.root.appliedWith}`;
		return (group.declared ?? []).flatMap((line) => line.resources.map((resource) => [resource.key, root]));
	}));
}
/** The entry a preview item belongs to: the one the daemon tagged, or the repository an answer is about; undefined where no one entry wrote it. */
function itemEntry(item) {
	switch (item.kind) {
		case "answer":
		case "removed":
		case "set_aside":
		case "application_pick": return item.repoKey;
		case "written": return item.entryKey;
		case "decisions": return;
	}
}
/** Every item but a written one, a line of its own; `own` is the entry whose list it is on, where there is one. */
function changeOf(workspace, item, own) {
	switch (item.kind) {
		case "answer": {
			const unpublished = answerStaysLocal(workspace, item) ? ", not yet published" : "";
			return item.before === null ? {
				verb: "Add",
				text: `${ANSWER_WORDS[item.answer]}: ${item.after ? "yes" : "no"}${unpublished}`,
				each: []
			} : {
				verb: "Change",
				text: `${ANSWER_WORDS[item.answer]}: ${item.before ? "yes" : "no"} → ${item.after ? "yes" : "no"}${unpublished}`,
				each: []
			};
		}
		case "application_pick": return {
			verb: item.before.length === 0 ? "Add" : "Change",
			text: pickLine(item),
			each: []
		};
		case "removed": return item.row.goesWith.length > 1 ? {
			verb: "Remove",
			text: removedLine({
				...item,
				row: {
					...item.row,
					goesWith: []
				}
			}, own),
			each: inOrder(item.row.goesWith)
		} : {
			verb: "Remove",
			text: removedLine(item, own),
			each: []
		};
		case "set_aside": return {
			verb: "Add",
			text: `Future rescans on this workstation ignore ${item.repoName}`,
			each: []
		};
		case "decisions": return;
	}
}
/**
* The written items as lines: each node with every relationship it starts
* and every name it carries, the nodes of one kind and one change on one line
* with their count, an add and a removal of one kind on lines of their own;
* and the declared resources counted for each root and configuration, the
* removals named where there are three or fewer.
*/
function writtenLines(items, declared, own) {
	const members = /* @__PURE__ */ new Map();
	const counts = /* @__PURE__ */ new Map();
	const declaredOf = (node) => node.kind === "cloud_resource" ? declared.get(node.key) : void 0;
	const writtenDeclared = new Set(items.filter((item) => declaredOf(item.node) !== void 0 && factWords(item, own) === void 0).map((item) => `${item.change}\u0000${item.node.key}`));
	for (const item of items) {
		const root = declaredOf(item.node);
		if (root !== void 0 && writtenDeclared.has(`${item.change}\u0000${item.node.key}`)) {
			const id = `${item.change}\u0000${root}`;
			const found = counts.get(id) ?? {
				root,
				names: /* @__PURE__ */ new Map()
			};
			found.names.set(item.node.key, item.node.name);
			counts.set(id, found);
			continue;
		}
		const id = `${item.change}\u0000${item.node.kind}\u0000${item.node.key}`;
		const member = members.get(id) ?? {
			node: item.node,
			own: false,
			facts: [],
			relationships: [],
			verbs: []
		};
		members.set(id, member);
		const fact = factWords(item, own);
		if (fact === void 0) member.own = true;
		else {
			member.facts.push(fact);
			if (item.relationship !== void 0) {
				member.relationships.push(fact);
				member.verbs.push(item.relationship.verb);
			}
		}
	}
	const lines = /* @__PURE__ */ new Map();
	for (const [id, member] of members) {
		const [change] = id.split("\0");
		const own = change === "changed" || member.own;
		const lineId = `${change}\u0000${member.node.kind}\u0000${String(own)}`;
		const line = lines.get(lineId) ?? {
			change,
			kind: member.node.kind,
			own,
			members: []
		};
		line.members.push(member);
		lines.set(lineId, line);
	}
	const said = [...lines.values()].flatMap((line) => {
		const jobs = jobEdgeLines(line.change, line.kind, line.own, line.members, own);
		if (jobs !== void 0) return jobs;
		const each = line.members.map((member) => memberItem(nodeName(member.node, own, false), member.facts)).sort(byText);
		const [one] = line.members;
		if (line.members.length === 1 && one !== void 0 && one.facts.length > 1) return [{
			verb: CHANGE_VERB[line.change],
			text: `${kindWords(line.kind, 1)} ${nodeName(one.node, own, false)}: ${factCount(one.facts, one.relationships)}`,
			each: inOrder(one.facts)
		}];
		if (line.members.length === 1 && one !== void 0) return [{
			verb: CHANGE_VERB[line.change],
			text: `${kindWords(line.kind, 1)} ${memberWords(nodeName(one.node, own, false), one.facts)}`,
			each: []
		}];
		const count = `${String(line.members.length)} ${kindWords(line.kind, line.members.length)}`;
		return [{
			verb: CHANGE_VERB[line.change],
			text: line.own ? count : `relationships of ${count}`,
			each
		}];
	});
	for (const [id, count] of counts) {
		const [change] = id.split("\0");
		const n = count.names.size;
		const names = change === "removed" && n <= 3 ? inOrder([...count.names.values()]) : [];
		const [onlyName] = names;
		const text = `${String(n)} declared ${n === 1 ? "resource" : "resources"} in ${count.root}`;
		said.push(names.length === 1 && onlyName !== void 0 ? {
			verb: CHANGE_VERB[change],
			text: `${text}: ${onlyName}`,
			each: []
		} : {
			verb: CHANGE_VERB[change],
			text,
			each: names
		});
	}
	return said;
}
/**
* Where Pipelines the add does not itself write gain more than one job
* relationship, the lines that say them: one per kind of relationship
* ("2 triggers"), opened to one line per job, each said with the Pipeline it
* starts from only where that is not plain, because the line holds several
* Pipelines' jobs or one not of `own`'s repository. Undefined for any other
* line, said as every node is.
*/
function jobEdgeLines(change, kind, written, members, own) {
	if (kind !== "pipeline" || written) return void 0;
	const edges = members.flatMap((member) => member.relationships.map((words, at) => ({
		source: member.node,
		verb: member.verbs[at],
		words
	})));
	if (edges.length < 2 || edges.some((edge) => edge.verb === void 0 || JOB_EDGE_WORDS[edge.verb] === void 0)) return void 0;
	const plain = members.length === 1 && members.every((member) => nodeName(member.node, own, false) === member.node.name);
	const byKind = /* @__PURE__ */ new Map();
	for (const edge of edges) {
		const words = edge.verb === void 0 ? void 0 : JOB_EDGE_WORDS[edge.verb];
		if (words === void 0) continue;
		const found = byKind.get(words[0]) ?? {
			words,
			each: []
		};
		found.each.push(plain ? edge.words : `${nodeName(edge.source, own, false)}: ${edge.words}`);
		byKind.set(words[0], found);
	}
	return [...byKind.values()].map(({ words, each }) => {
		const sorted = [...each].sort((left, right) => left.localeCompare(right));
		const [only] = sorted;
		return sorted.length === 1 && only !== void 0 ? {
			verb: CHANGE_VERB[change],
			text: only,
			each: []
		} : {
			verb: CHANGE_VERB[change],
			text: `${String(sorted.length)} ${words[1]}`,
			each: sorted
		};
	});
}
/** The lines of a run of items, in the order the list gives them, its written items grouped after the rest. */
function linesOf(workspace, items, declared, own) {
	const written = [];
	const lines = [];
	for (const item of items) {
		if (item.kind === "written") {
			written.push(item);
			continue;
		}
		const change = changeOf(workspace, item, own);
		if (change !== void 0) lines.push(change);
	}
	return [...lines, ...writtenLines(written, declared, own)];
}
/** What the preview lists for one entry, in the order it lists them, the written facts grouped, its own repository named "this repository". */
function entryChanges(workspace, items, entryKey, declared) {
	return linesOf(workspace, items.filter((item) => itemEntry(item) === entryKey), declared, entryKey);
}
/** What the preview lists that no one entry decided, such as a Cloud Account resources from two repositories sit in. */
function sharedChanges(workspace, items) {
	return linesOf(workspace, items.filter((item) => itemEntry(item) === void 0), /* @__PURE__ */ new Map());
}
var KIND_WORDS, VERB_WORDS, ANSWER_WORDS, CHANGE_VERB, JOB_EDGE_WORDS;
function init_commit_preview() {
	return (init_commit_preview = __esmMin((() => {
		init_src();
		KIND_WORDS = {
			application: ["Application", "Applications"],
			service: ["Service", "Services"],
			environment: ["Environment", "Environments"],
			service_instance: ["Instance", "Instances"],
			cloud_resource: ["Cloud Resource", "Cloud Resources"],
			repo: ["repository", "repositories"],
			pipeline: ["Pipeline", "Pipelines"],
			system_ref: ["Connected System", "Connected Systems"],
			identity: ["Identity", "Identities"],
			cloud_account: ["Cloud Account", "Cloud Accounts"],
			core_infrastructure: ["Core Infrastructure", "Core Infrastructure"]
		};
		VERB_WORDS = {
			member_of: (named) => `in the Application ${named}`,
			implemented_in: (named) => `implemented in ${named}`,
			deployed_from: (named) => `deployed from ${named}`,
			observed_by: (named) => `observed by ${named}`,
			provided_as: (named) => `provided as ${named}`,
			placed_under: (named) => `under the Application ${named}`,
			instance_of: (named) => `an Instance of the Service ${named}`,
			triggers: (named) => `triggers ${named}`,
			deploys_into: (named) => `deploys into ${named}`,
			deploys: (named) => `deploys ${named}`,
			delivers_to: (named) => `delivers to ${named}`,
			builds: (named) => `builds the Service ${named}`,
			acts_as: (named) => `acts as ${named}`,
			within: (named) => `within ${named}`,
			defined_in: (named) => `defined in ${named}`,
			provisioned_for: (named) => `provisioned for ${named}`,
			runs_on: (named) => `runs on ${named}`,
			runs_as: (named) => `runs as ${named}`,
			connects_to: (named) => `connects to ${named}`
		};
		ANSWER_WORDS = {
			code: "Code",
			iac: "Infrastructure as code",
			pipelines: "Pipelines"
		};
		CHANGE_VERB = {
			added: "Add",
			changed: "Change",
			removed: "Remove"
		};
		JOB_EDGE_WORDS = {
			triggers: ["trigger", "triggers"],
			deploys: ["deploy", "deploys"],
			deploys_into: ["deploy", "deploys"],
			delivers_to: ["delivery", "deliveries"],
			builds: ["build", "builds"],
			acts_as: ["job identity", "job identities"]
		};
	})))();
}
// src/topology/application-step.tsx
/** Yes and No, as the holds grid draws a Repository's answers. */
function YesNo(props) {
	return (() => {
		var _el$ = _tmpl$$2(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;
		_el$2.$$click = () => {
			props.onChoose(true);
		};
		_el$3.$$click = () => {
			props.onChoose(false);
		};
		createRenderEffect((_p$) => {
			var _v$ = props.label, _v$2 = props.value, _v$3 = props.disabled === true, _v$4 = !props.value, _v$5 = props.disabled === true;
			_v$ !== _p$.e && setAttribute(_el$, "aria-label", _p$.e = _v$);
			_v$2 !== _p$.t && setAttribute(_el$2, "aria-pressed", _p$.t = _v$2);
			_v$3 !== _p$.a && (_el$2.disabled = _p$.a = _v$3);
			_v$4 !== _p$.o && setAttribute(_el$3, "aria-pressed", _p$.o = _v$4);
			_v$5 !== _p$.i && (_el$3.disabled = _p$.i = _v$5);
			return _p$;
		}, {
			e: void 0,
			t: void 0,
			a: void 0,
			o: void 0,
			i: void 0
		});
		return _el$;
	})();
}
/**
* Name and Environments: the Application as its fact row with its Name under
* it, then each Environment as its fact row with its Name and, while it is
* kept, whether it is treated as production; then each Environment added by
* hand, and a field to add one. While the Application is dropped its
* Environments go with it and none of them is drawn. An Application added
* from the rail is drawn with its name and Remove instead of Keep and Drop, as
* it is the practitioner's own.
*/
function NameAndEnvironments(props) {
	const key = () => props.entry.entryKey;
	const own = () => applicationRowOf(props.draft, key());
	const called = () => applicationCalled(props.draft, key());
	const blockers = () => entryBlockers(props.draft, key());
	const blocker = (field) => blockers().find((found) => found.field === field);
	const folded = () => foldedRows(props.draft, key());
	const entryOfRow = (rowId) => folded().find((found) => found.row.rowId === rowId)?.row.entryKey ?? key();
	const acts = factActs(() => props.draft, key, props.onChange, entryOfRow);
	const environments = () => [...props.entry.steps.nameAndEnvironments.environments.map((environment) => rowOf(props.draft, key(), environment.rowId)).filter((row) => isShown(props.draft, row)), ...folded().map((found) => found.row).filter((row) => row.node?.kind === "environment")];
	const labels = /* @__PURE__ */ new Map();
	const appLine = () => factLine(props.draft, key(), own().rowId, {
		label: called(),
		depth: 0,
		mono: true
	}, labels);
	const appDropped = () => appLine().choice === "drop";
	const nameNeeded = () => blocker(`name:${own().rowId}`) !== void 0 || blocker(`placeholder:${own().rowId}`) !== void 0;
	const appFold = createRowFold(appDropped, nameNeeded);
	return [
		(() => {
			var _el$4 = _tmpl$2$2();
			insert(_el$4, (() => {
				var _c$ = memo(() => props.entry.placeholder === void 0);
				return () => _c$() ? `Shared by every repository in ${called()}. Confirmed here once, not on each repository.` : `Discovery could not find an Application that holds ${props.entry.placeholder.repoName}'s Environments. Choose one you have, or add one here.`;
			})());
			return _el$4;
		})(),
		createComponent(ValueTable, {
			get label() {
				return `The Application ${called()}`;
			},
			folding: true,
			get children() {
				return createComponent(Show, {
					get when() {
						return !isCreated(props.draft, key());
					},
					get fallback() {
						return [createComponent(Folding, {
							get label() {
								return called();
							},
							depth: 0,
							get fold() {
								return appFold.fold();
							},
							get onToggle() {
								return appFold.toggle;
							},
							get children() {
								return createComponent(ValueRow, {
									get key() {
										return own().rowId;
									},
									get label() {
										return called();
									},
									sub: "Added by you",
									mono: true,
									account: NO_SOURCES,
									get children() {
										var _el$6 = _tmpl$4$1();
										_el$6.firstChild;
										_el$6.$$click = () => {
											props.onChange(removeApplication(props.draft, key()));
										};
										insert(_el$6, called, null);
										return _el$6;
									}
								});
							}
						}), createComponent(Show, {
							get when() {
								return appFold.shown();
							},
							get children() {
								return createComponent(CreatedName, {
									get draft() {
										return props.draft;
									},
									get entryKey() {
										return key();
									},
									get rowId() {
										return own().rowId;
									},
									get called() {
										return called();
									},
									get onChange() {
										return props.onChange;
									}
								});
							}
						})];
					},
					get children() {
						return [createComponent(Folding, {
							get label() {
								return called();
							},
							depth: 0,
							get fold() {
								return appFold.fold();
							},
							get onToggle() {
								return appFold.toggle;
							},
							get children() {
								return createComponent(FactRow, {
									get line() {
										return appLine();
									},
									get columns() {
										return props.entry.columns;
									},
									acts
								});
							}
						}), createComponent(Show, {
							get when() {
								return appFold.shown();
							},
							get children() {
								return createComponent(Show, {
									get when() {
										return props.entry.placeholder;
									},
									get fallback() {
										return createComponent(ApplicationName, {
											get draft() {
												return props.draft;
											},
											get entryKey() {
												return key();
											},
											get rowId() {
												return own().rowId;
											},
											get called() {
												return called();
											},
											get problem() {
												return blocker(`name:${own().rowId}`)?.says;
											},
											get onChange() {
												return props.onChange;
											}
										});
									},
									children: (placeholder) => createComponent(ValueRow, {
										get key() {
											return `name:${own().rowId}`;
										},
										label: "Name",
										depth: 1,
										get needed() {
											return blocker(`placeholder:${own().rowId}`) !== void 0;
										},
										get note() {
											return blocker(`placeholder:${own().rowId}`) === void 0 ? void 0 : "Needs a name.";
										},
										account: NO_SOURCES,
										get children() {
											return createComponent(NameChoice, {
												label: "The Application's name",
												get options() {
													return placeholder().choices.map((choice) => ({ name: choice.name }));
												},
												initial: "",
												get selected() {
													return applicationNameChosen(props.draft, key());
												},
												get problem() {
													return blocker(`name:${own().rowId}`)?.says;
												},
												onChange: (name) => {
													props.onChange(namePlaceholder(props.draft, key(), name));
												}
											});
										}
									})
								});
							}
						})];
					}
				});
			}
		}),
		createComponent(Show, {
			get when() {
				return !applicationDropped(props.draft, key());
			},
			get children() {
				return [_tmpl$3$1(), createComponent(ValueTable, {
					get label() {
						return `${called()}'s Environments`;
					},
					folding: true,
					get children() {
						return [
							createComponent(For, {
								get each() {
									return environments();
								},
								children: (row) => createComponent(EnvironmentRows, {
									get draft() {
										return props.draft;
									},
									row,
									get from() {
										return memo(() => row.entryKey === key())() ? void 0 : foldedFrom(props.draft, row.entryKey);
									},
									labels,
									get problem() {
										return blocker(`name:${row.rowId}`)?.says;
									},
									acts,
									get onChange() {
										return props.onChange;
									}
								})
							}),
							createComponent(Index, {
								get each() {
									return addedEnvironmentsListed(props.draft, key());
								},
								children: (added) => createComponent(AddedEnvironmentRows, {
									get environment() {
										return added().environment;
									},
									get id() {
										return addedField(key(), added());
									},
									get from() {
										return memo(() => added().entryKey === key())() ? void 0 : foldedFrom(props.draft, added().entryKey);
									},
									get problem() {
										return blocker(addedField(key(), added()))?.says;
									},
									onChange: (change) => {
										props.onChange(changeAddedEnvironment(props.draft, added().entryKey, added().index, change));
									}
								})
							}),
							createComponent(AddEnvironmentRow, {
								get draft() {
									return props.draft;
								},
								get entryKey() {
									return key();
								},
								get onChange() {
									return props.onChange;
								}
							})
						];
					}
				})];
			}
		})
	];
}
/** An Application's Name: the name each source gives, then one of the practitioner's own. */
function ApplicationName(props) {
	const valueId = () => nameValueId(props.rowId);
	const value = () => nameReadingsOf(props.draft, props.entryKey, valueId());
	const chosen = () => nameChosen(props.draft, props.entryKey, valueId());
	return createComponent(ValueRow, {
		get key() {
			return `name:${props.rowId}`;
		},
		label: "Name",
		depth: 1,
		get account() {
			return nameAccount(value(), chosen());
		},
		get children() {
			return createComponent(NameChoice, {
				get label() {
					return `${props.called}'s name`;
				},
				get options() {
					return nameField(value()).options;
				},
				get initial() {
					return nameStart(props.draft, props.entryKey, valueId());
				},
				get selected() {
					return chosen();
				},
				get problem() {
					return props.problem;
				},
				onChange: (name) => {
					props.onChange(chooseName(props.draft, props.entryKey, valueId(), name));
				}
			});
		}
	});
}
/**
* The Name of an Application added from the rail, editable until an add
* writes it: judged as it is typed by `nameProblem`, as `renameCreated`
* refuses, and written when the field is left or Enter is pressed. A name it
* refuses is said, and the Application keeps the name it had.
*/
function CreatedName(props) {
	const [typed, setTyped] = createSignal(props.called);
	const problem = () => nameProblem(props.draft, {
		kind: "new_application",
		name: typed(),
		replacing: props.entryKey
	});
	return createComponent(ValueRow, {
		get key() {
			return `name:${props.rowId}`;
		},
		label: "Name",
		depth: 1,
		account: NO_SOURCES,
		get children() {
			var _el$8 = _tmpl$5$1(), _el$9 = _el$8.firstChild;
			_el$9.addEventListener("change", () => {
				props.onChange(renameCreated(props.draft, props.entryKey, typed()));
			});
			_el$9.$$input = (event) => {
				setTyped(event.currentTarget.value);
			};
			insert(_el$8, createComponent(Show, {
				get when() {
					return problem();
				},
				children: (found) => (() => {
					var _el$0 = _tmpl$6$1();
					insert(_el$0, () => found().says);
					return _el$0;
				})()
			}), null);
			createRenderEffect((_p$) => {
				var _v$6 = `${props.called}'s name`, _v$7 = problem() !== null;
				_v$6 !== _p$.e && setAttribute(_el$9, "aria-label", _p$.e = _v$6);
				_v$7 !== _p$.t && setAttribute(_el$9, "aria-invalid", _p$.t = _v$7);
				return _p$;
			}, {
				e: void 0,
				t: void 0
			});
			createRenderEffect(() => _el$9.value = typed());
			return _el$8;
		}
	});
}
/** An Environment: its fact row, Keep or Drop, then, while it is open and not dropped, its Name and whether it is treated as production. */
function EnvironmentRows(props) {
	const entryKey = () => props.row.entryKey;
	const rowId = () => props.row.rowId;
	const valueId = () => nameValueId(rowId());
	const chosen = () => nameChosen(props.draft, entryKey(), valueId());
	const line = () => factLine(props.draft, entryKey(), rowId(), {
		label: chosen(),
		sub: props.from === void 0 ? void 0 : `From ${props.from}`,
		depth: 0,
		mono: true
	}, props.labels);
	const names = () => nameReadingsOf(props.draft, entryKey(), valueId());
	const production = () => productionChosen(props.draft, entryKey(), rowId());
	const productionValue = () => productionValueOf(props.draft, entryKey(), rowId());
	const envFold = createRowFold(() => line().choice === "drop", () => props.problem !== void 0);
	return [createComponent(Folding, {
		get label() {
			return chosen();
		},
		depth: 0,
		get fold() {
			return envFold.fold();
		},
		get onToggle() {
			return envFold.toggle;
		},
		get children() {
			return createComponent(FactRow, {
				get line() {
					return line();
				},
				get columns() {
					return entryOf(props.draft, entryKey()).columns;
				},
				get acts() {
					return props.acts;
				}
			});
		}
	}), createComponent(Show, {
		get when() {
			return envFold.shown();
		},
		get children() {
			return [createComponent(ValueRow, {
				get key() {
					return `name:${rowId()}`;
				},
				label: "Name",
				depth: 1,
				get account() {
					return nameAccount(names(), chosen());
				},
				get children() {
					return createComponent(NameChoice, {
						get label() {
							return `${chosen()}'s name`;
						},
						get options() {
							return nameField(names()).options;
						},
						get initial() {
							return nameStart(props.draft, entryKey(), valueId());
						},
						get selected() {
							return chosen();
						},
						get problem() {
							return props.problem;
						},
						onChange: (name) => {
							props.onChange(chooseName(props.draft, entryKey(), valueId(), name));
						}
					});
				}
			}), createComponent(ValueRow, {
				get key() {
					return `production:${rowId()}`;
				},
				label: "Production?",
				depth: 1,
				get account() {
					return yesNoAccount(productionValue(), production());
				},
				get children() {
					return createComponent(YesNo, {
						get label() {
							return `Is ${chosen()} production?`;
						},
						get value() {
							return production();
						},
						get disabled() {
							return line().locked !== void 0;
						},
						onChoose: (value) => {
							props.onChange(chooseProduction(props.draft, entryKey(), rowId(), value));
						}
					});
				}
			})];
		}
	})];
}
/** An Environment added by hand: Keep or Drop, then, while it is open and kept, its name as typed and whether it is treated as production. */
function AddedEnvironmentRows(props) {
	const id = () => props.id;
	const kept = () => props.environment.choice === "keep";
	const sub = () => props.from === void 0 ? "Added by you. Nothing deploys here yet." : `Added by you on ${props.from}. Nothing deploys here yet.`;
	const addedFold = createRowFold(() => !kept(), () => props.problem !== void 0);
	return [createComponent(Folding, {
		get label() {
			return props.environment.name;
		},
		depth: 0,
		get fold() {
			return addedFold.fold();
		},
		get onToggle() {
			return addedFold.toggle;
		},
		get children() {
			return createComponent(ValueRow, {
				get key() {
					return id();
				},
				get label() {
					return props.environment.name;
				},
				get sub() {
					return sub();
				},
				mono: true,
				get dropped() {
					return !kept();
				},
				account: NO_SOURCES,
				get children() {
					var _el$1 = _tmpl$7$1(), _el$10 = _el$1.firstChild, _el$11 = _el$10.firstChild, _el$12 = _el$11.nextSibling;
					_el$11.$$click = () => {
						props.onChange({ choice: "keep" });
					};
					_el$12.$$click = () => {
						props.onChange({ choice: "drop" });
					};
					createRenderEffect((_p$) => {
						var _v$8 = `Confirm ${props.environment.name} as`, _v$9 = kept(), _v$0 = !kept();
						_v$8 !== _p$.e && setAttribute(_el$10, "aria-label", _p$.e = _v$8);
						_v$9 !== _p$.t && setAttribute(_el$11, "aria-pressed", _p$.t = _v$9);
						_v$0 !== _p$.a && setAttribute(_el$12, "aria-pressed", _p$.a = _v$0);
						return _p$;
					}, {
						e: void 0,
						t: void 0,
						a: void 0
					});
					return _el$1;
				}
			});
		}
	}), createComponent(Show, {
		get when() {
			return addedFold.shown();
		},
		get children() {
			return [createComponent(ValueRow, {
				get key() {
					return `name:${id()}`;
				},
				label: "Name",
				depth: 1,
				account: NO_SOURCES,
				get children() {
					var _el$13 = _tmpl$8$1(), _el$14 = _el$13.firstChild;
					_el$14.$$input = (event) => {
						props.onChange({ name: event.currentTarget.value });
					};
					insert(_el$13, createComponent(Show, {
						get when() {
							return props.problem;
						},
						children: (problem) => (() => {
							var _el$15 = _tmpl$6$1();
							insert(_el$15, problem);
							return _el$15;
						})()
					}), null);
					createRenderEffect(() => setAttribute(_el$14, "aria-invalid", props.problem !== void 0));
					createRenderEffect(() => _el$14.value = props.environment.name);
					return _el$13;
				}
			}), createComponent(ValueRow, {
				get key() {
					return `production:${id()}`;
				},
				label: "Production?",
				depth: 1,
				account: NO_SOURCES,
				get children() {
					return createComponent(YesNo, {
						get label() {
							return `Is ${props.environment.name} production?`;
						},
						get value() {
							return props.environment.production;
						},
						onChoose: (value) => {
							props.onChange({ production: value });
						}
					});
				}
			})];
		}
	})];
}
/**
* The table's foot: a new Environment's name and Add an Environment, which
* waits exactly while `nameProblem` names a problem, as `addEnvironment`
* refuses then, saying what once anything is typed.
*/
function AddEnvironmentRow(props) {
	const [typed, setTyped] = createSignal("");
	const problem = () => nameProblem(props.draft, {
		kind: "new_environment",
		entryKey: props.entryKey,
		name: typed()
	});
	const said = () => {
		const found = problem();
		return found === null || found.empty ? void 0 : found.says;
	};
	return (() => {
		var _el$16 = _tmpl$9$1(), _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$20 = _el$17.nextSibling.firstChild;
		_el$18.$$input = (event) => {
			setTyped(event.currentTarget.value);
		};
		_el$20.$$click = () => {
			props.onChange(addEnvironment(props.draft, props.entryKey, typed()));
			setTyped("");
		};
		insert(_el$16, createComponent(Show, {
			get when() {
				return said();
			},
			children: (text) => (() => {
				var _el$21 = _tmpl$0$1();
				insert(_el$21, text);
				return _el$21;
			})()
		}), null);
		createRenderEffect((_p$) => {
			var _v$1 = said() !== void 0, _v$10 = problem() !== null;
			_v$1 !== _p$.e && setAttribute(_el$18, "aria-invalid", _p$.e = _v$1);
			_v$10 !== _p$.t && (_el$20.disabled = _p$.t = _v$10);
			return _p$;
		}, {
			e: void 0,
			t: void 0
		});
		createRenderEffect(() => _el$18.value = typed());
		return _el$16;
	})();
}
/**
* Add an Application, under the rail's Applications: a name, judged as it is
* typed by `nameProblem`, which Add waits on exactly as `addApplication`
* refuses. Where something holds it, it says what and offers to open that
* Application's entry instead of adding.
*/
function AddApplication(props) {
	const [open, setOpen] = createSignal(false);
	const [typed, setTyped] = createSignal("");
	const problem = () => nameProblem(props.draft, {
		kind: "new_application",
		name: typed()
	});
	const said = () => {
		const found = problem();
		return found === null || found.empty ? void 0 : found;
	};
	const close = () => {
		setTyped("");
		setOpen(false);
	};
	return createComponent(Show, {
		get when() {
			return open();
		},
		get fallback() {
			return (() => {
				var _el$27 = _tmpl$10$1();
				_el$27.$$click = () => {
					setOpen(true);
				};
				return _el$27;
			})();
		},
		get children() {
			var _el$22 = _tmpl$1$1(), _el$23 = _el$22.firstChild, _el$24 = _el$23.nextSibling, _el$25 = _el$24.firstChild, _el$26 = _el$25.nextSibling;
			_el$23.$$input = (event) => {
				setTyped(event.currentTarget.value);
			};
			use((element) => {
				queueMicrotask(() => {
					element.focus();
				});
			}, _el$23);
			insert(_el$22, createComponent(Show, {
				get when() {
					return said();
				},
				children: (held) => (() => {
					var _el$28 = _tmpl$11$1(), _el$29 = _el$28.firstChild;
					insert(_el$29, () => held().says);
					return _el$28;
				})()
			}), _el$24);
			_el$25.$$click = close;
			_el$26.$$click = () => {
				props.onChange(addApplication(props.draft, typed()));
				close();
			};
			createRenderEffect((_p$) => {
				var _v$11 = said() !== void 0, _v$12 = problem() !== null;
				_v$11 !== _p$.e && setAttribute(_el$23, "aria-invalid", _p$.e = _v$11);
				_v$12 !== _p$.t && (_el$26.disabled = _p$.t = _v$12);
				return _p$;
			}, {
				e: void 0,
				t: void 0
			});
			createRenderEffect(() => _el$23.value = typed());
			return _el$22;
		}
	});
}
var _tmpl$$2, _tmpl$2$2, _tmpl$3$1, _tmpl$4$1, _tmpl$5$1, _tmpl$6$1, _tmpl$7$1, _tmpl$8$1, _tmpl$9$1, _tmpl$0$1, _tmpl$1$1, _tmpl$10$1, _tmpl$11$1;
function init_application_step() {
	return (init_application_step = __esmMin((() => {
		init_web();
		init_solid();
		init_entry_draft();
		init_question_shapes();
		init_question_shapes$1();
		init_step_lines();
		_tmpl$$2 = /*#__PURE__*/ template(`<span class=segmented role=group><button type=button>Yes</button><button type=button>No`);
		_tmpl$2$2 = /*#__PURE__*/ template(`<p class=entry-intro>`);
		_tmpl$3$1 = /*#__PURE__*/ template(`<h3 class=entry-subheading>Environments`);
		_tmpl$4$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle">Remove `);
		_tmpl$5$1 = /*#__PURE__*/ template(`<span class=choice><input class="is-mono entry-name-input">`);
		_tmpl$6$1 = /*#__PURE__*/ template(`<span class=choice-problem role=alert>`);
		_tmpl$7$1 = /*#__PURE__*/ template(`<span class=facts-answers><span class=segmented role=group><button type=button>Keep</button><button type=button>Drop`);
		_tmpl$8$1 = /*#__PURE__*/ template(`<span class=choice><input class="is-mono entry-name-input"aria-label="Environment name">`);
		_tmpl$9$1 = /*#__PURE__*/ template(`<div class="facts-row entry-add-row"role=row><span class=facts-what role=cell><input class="is-mono entry-name-input"aria-label="New Environment name"placeholder="A new Environment"></span><span class=facts-confirm role=cell><button type=button class="button button--subtle">Add an Environment`);
		_tmpl$0$1 = /*#__PURE__*/ template(`<p class="facts-note choice-problem"role=alert>`);
		_tmpl$1$1 = /*#__PURE__*/ template(`<div class=rail-new-application><input class="is-mono entry-name-input"aria-label="New Application name"placeholder="A new Application"><div class=rail-new-acts><button type=button class="button button--subtle">Cancel</button><button type=button class="button button--primary">Add`);
		_tmpl$10$1 = /*#__PURE__*/ template(`<button type=button class="button button--subtle rail-add-application">Add an Application`);
		_tmpl$11$1 = /*#__PURE__*/ template(`<div class=rail-new-problem role=alert><p class=choice-problem>`);
		delegateEvents(["click", "input"]);
	})))();
}
// src/topology/confirm-page.tsx
/**
* The review, with its rail. Either review path projects the rail's entries
* alike; the hierarchy one is read.
*/
async function loadProjection(sendRequest) {
	const answer = await sendRequest({
		method: "GET",
		path: TOPOLOGY_HIERARCHY_REVIEW_PATH,
		schema: topologyReviewResponseSchema,
		attempted: "read the topology review"
	});
	return answer.ok ? answer.value.value : `${answer.error.message} (while trying to ${answer.error.attempted})`;
}
function TopologyConfirmPage() {
	const workspace = useWorkspace();
	const sendRequest = workspace.send;
	const [load, setLoad] = createSignal({ kind: "loading" });
	const navigate = useNavigate();
	const setSubtitle = useShellSubtitle();
	setSubtitle(REVIEW_SUBTITLE);
	onCleanup(() => {
		setSubtitle(void 0);
	});
	const registered = useAccount().registered;
	const reviews = /* @__PURE__ */ new Set();
	onCleanup(useWorkspaceSelection().registerSwitchGuard(() => [...reviews].some((holds) => holds())));
	useShellActions(() => createComponent(Show, {
		get when() {
			return registered() === false;
		},
		get children() {
			return createComponent(RegistrationChip, {});
		}
	}));
	/**
	* Reads the review and opens the rail where any entry holds anything, and
	* the context graph where none does. After an add, the review reads itself
	* again and keeps the work on what the add did not write; only an add that
	* leaves nothing lands here (`landOnGraph`).
	*/
	const resolve = async () => {
		if (!workspace.current()) return;
		setLoad({ kind: "loading" });
		const projection = await loadProjection(sendRequest);
		if (!workspace.current()) return;
		if (typeof projection === "string") {
			setLoad({
				kind: "failed",
				message: projection
			});
			return;
		}
		if (projection.entries.length === 0) {
			landOnGraph(nothingWaitingNote(), false);
			return;
		}
		setLoad({
			kind: "ready",
			projection
		});
	};
	/** The context graph, saying why the practitioner is there. View by name: `/` is Teams for a signed-in account. */
	const landOnGraph = (note, offerPublish) => {
		navigate(workspace.href(TOPOLOGY_VIEW_ROUTE), { state: {
			committedNote: note,
			...offerPublish ? { offerPublish: true } : {}
		} });
	};
	onMount(() => {
		resolve();
	});
	return [createComponent(RemovedStrip, {}), createComponent(Show, {
		get when() {
			return memo(() => load().kind === "ready")() ? load() : void 0;
		},
		keyed: true,
		get fallback() {
			return createComponent(LoadNotice, { get load() {
				return load();
			} });
		},
		children: (state) => state.kind === "ready" ? createComponent(EntryReview, {
			get projection() {
				return state.projection;
			},
			get workspace() {
				return workspace.workspace;
			},
			send: sendRequest,
			reload: () => loadProjection(sendRequest),
			onPublish: () => {
				navigate(workspace.href(TEAMS_ROUTE), { state: PUBLISH_REVIEW_STATE });
			},
			onNothingLeft: (summary, offerPublish) => {
				landOnGraph(addedToContextGraph(summary), offerPublish);
			},
			trackWork: (holds) => {
				reviews.add(holds);
				return () => {
					reviews.delete(holds);
				};
			}
		}) : null
	})];
}
function LoadNotice(props) {
	return [createComponent(Show, {
		get when() {
			return props.load.kind === "loading";
		},
		get children() {
			return _tmpl$$1();
		}
	}), createComponent(Show, {
		get when() {
			return memo(() => props.load.kind === "failed")() ? props.load.message : void 0;
		},
		children: (message) => (() => {
			var _el$2 = _tmpl$2$1();
			insert(_el$2, message);
			return _el$2;
		})()
	})];
}
var _tmpl$$1, _tmpl$2$1, REVIEW_SUBTITLE;
function init_confirm_page$1() {
	return (init_confirm_page$1 = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_routing();
		init_workspace_context();
		init_shell_chrome();
		init_account_context();
		init_navigation_destinations();
		init_removed_page();
		init_entry_review();
		init_inline_registration();
		init_landing();
		_tmpl$$1 = /*#__PURE__*/ template(`<p>Loading the review.`);
		_tmpl$2$1 = /*#__PURE__*/ template(`<p role=alert>`);
		REVIEW_SUBTITLE = "Check each suggestion and make any updates for what your model reads.";
	})))();
}
// src/topology/add-to-topology-dialog.tsx
/**
* Adds one thing discovery missed. The practitioner names it and picks the
* committed parent it sits under from a list; no key is typed, because the
* daemon derives every key. A refusal is shown here, where the form still is.
*/
function AddToTopologyDialog(props) {
	const [form, setForm] = createSignal(emptyAddForm());
	const [problem, setProblem] = createSignal();
	const [pending, setPending] = createSignal(false);
	const change = (patch) => {
		setForm((current) => ({
			...current,
			...patch
		}));
	};
	const chooseKind = (kind) => {
		setForm((current) => ({
			...emptyAddForm(kind),
			name: current.name,
			source: current.source
		}));
		setProblem(void 0);
	};
	const submit = async (event) => {
		event.preventDefault();
		const request = buildAddRequest(form());
		if (request === null) return;
		setPending(true);
		setProblem(void 0);
		const answer = await addToTopology(props.send, request);
		setPending(false);
		if (!answer.ok) setProblem(answer.error.message);
		else if (answer.value.outcome === "refused") setProblem(answer.value.message);
		else props.onAdded({
			kind: answer.value.kind,
			key: answer.value.key,
			...answer.value.replacesDelete === void 0 ? {} : { replacesDelete: answer.value.replacesDelete },
			...answer.value.placementsNotMoved === void 0 ? {} : { placementsNotMoved: answer.value.placementsNotMoved }
		});
	};
	return createComponent(Dialog, {
		title: "Add to topology",
		get onClose() {
			return props.onClose;
		},
		busy: pending,
		get children() {
			return [_tmpl$(), (() => {
				var _el$2 = _tmpl$11(), _el$16 = _el$2.firstChild;
				_el$2.addEventListener("submit", (event) => {
					submit(event);
				});
				insert(_el$2, createComponent(Field, {
					label: "Kind",
					"for": "add-kind",
					get children() {
						var _el$3 = _tmpl$2();
						_el$3.addEventListener("change", (event) => {
							chooseKind(event.currentTarget.value);
						});
						insert(_el$3, createComponent(For, {
							each: ADD_KINDS,
							children: (entry) => (() => {
								var _el$17 = _tmpl$12();
								insert(_el$17, () => entry.label);
								createRenderEffect(() => _el$17.value = entry.kind);
								return _el$17;
							})()
						}));
						createRenderEffect(() => _el$3.value = form().kind);
						return _el$3;
					}
				}), _el$16);
				insert(_el$2, createComponent(Field, {
					label: "Name",
					"for": "add-name",
					get children() {
						var _el$4 = _tmpl$3();
						_el$4.$$input = (event) => {
							change({ name: event.currentTarget.value });
						};
						createRenderEffect(() => _el$4.value = form().name);
						return _el$4;
					}
				}), _el$16);
				insert(_el$2, createComponent(Show, {
					get when() {
						return parentNeeded(form().kind) === "application" || form().kind === "service";
					},
					get children() {
						return createComponent(Field, {
							label: "Application",
							"for": "add-application",
							get hint() {
								return form().kind === "service" ? "Optional. The Application it belongs to." : void 0;
							},
							get children() {
								var _el$5 = _tmpl$4(), _el$6 = _el$5.firstChild;
								_el$5.addEventListener("change", (event) => {
									change({ applicationKey: event.currentTarget.value });
								});
								insert(_el$6, () => form().kind === "service" ? "None" : "Choose an Application");
								insert(_el$5, createComponent(For, {
									get each() {
										return props.applications;
									},
									children: (choice) => (() => {
										var _el$18 = _tmpl$12();
										insert(_el$18, () => choice.label);
										createRenderEffect(() => _el$18.value = choice.key);
										return _el$18;
									})()
								}), null);
								createRenderEffect(() => _el$5.value = form().applicationKey);
								return _el$5;
							}
						});
					}
				}), _el$16);
				insert(_el$2, createComponent(Show, {
					get when() {
						return form().kind === "service";
					},
					get children() {
						return createComponent(Field, {
							label: "Repository",
							"for": "add-repository",
							hint: "Optional. A Service is known by its repository and name; without one it is known by its name across the estate. To add back a Service discovery found, choose its repository.",
							get children() {
								var _el$7 = _tmpl$5();
								_el$7.firstChild;
								_el$7.addEventListener("change", (event) => {
									change({ repoKey: event.currentTarget.value });
								});
								insert(_el$7, createComponent(For, {
									get each() {
										return props.repositories;
									},
									children: (choice) => (() => {
										var _el$19 = _tmpl$12();
										insert(_el$19, () => choice.label);
										createRenderEffect(() => _el$19.value = choice.key);
										return _el$19;
									})()
								}), null);
								createRenderEffect(() => _el$7.value = form().repoKey);
								return _el$7;
							}
						});
					}
				}), _el$16);
				insert(_el$2, createComponent(Show, {
					get when() {
						return form().kind === "service_instance";
					},
					get children() {
						return [createComponent(Field, {
							label: "Environment",
							"for": "add-environment",
							get children() {
								var _el$9 = _tmpl$6();
								_el$9.firstChild;
								_el$9.addEventListener("change", (event) => {
									change({ environmentKey: event.currentTarget.value });
								});
								insert(_el$9, createComponent(For, {
									get each() {
										return props.environments;
									},
									children: (choice) => (() => {
										var _el$20 = _tmpl$12();
										insert(_el$20, () => choice.label);
										createRenderEffect(() => _el$20.value = choice.key);
										return _el$20;
									})()
								}), null);
								createRenderEffect(() => _el$9.value = form().environmentKey);
								return _el$9;
							}
						}), createComponent(Field, {
							label: "Service it deploys",
							"for": "add-service-name",
							hint: "Pick a Service or type a name. A name matching one Service is linked to it; any other is recorded by name.",
							get children() {
								return [(() => {
									var _el$1 = _tmpl$7();
									_el$1.$$input = (event) => {
										change({ logicalServiceName: event.currentTarget.value });
									};
									createRenderEffect(() => _el$1.value = form().logicalServiceName);
									return _el$1;
								})(), (() => {
									var _el$10 = _tmpl$8();
									insert(_el$10, createComponent(For, {
										get each() {
											return [...new Set(props.services.map((choice) => choice.label))];
										},
										children: (name) => (() => {
											var _el$21 = _tmpl$12();
											_el$21.value = name;
											return _el$21;
										})()
									}));
									return _el$10;
								})()];
							}
						})];
					}
				}), _el$16);
				insert(_el$2, createComponent(Show, {
					get when() {
						return form().kind === "cloud_resource";
					},
					get children() {
						return [
							createComponent(Field, {
								label: "Type",
								"for": "add-surface-type",
								hint: "Only types that can run a Service Instance are offered.",
								get children() {
									var _el$11 = _tmpl$9();
									_el$11.firstChild;
									_el$11.addEventListener("change", (event) => {
										change({ surfaceType: event.currentTarget.value });
									});
									insert(_el$11, createComponent(For, {
										each: SURFACE_TYPES,
										children: (type) => (() => {
											var _el$22 = _tmpl$13(), _el$23 = _el$22.firstChild, _el$26 = _el$23.nextSibling, _el$27 = _el$26.nextSibling.nextSibling;
											_el$27.nextSibling;
											insert(_el$22, () => type.label, _el$23);
											insert(_el$22, () => type.provider, _el$26);
											insert(_el$22, () => type.resourceType, _el$27);
											createRenderEffect(() => _el$22.value = `${type.provider}::${type.resourceType}`);
											return _el$22;
										})()
									}), null);
									createRenderEffect(() => _el$11.value = form().surfaceType);
									return _el$11;
								}
							}),
							createComponent(Field, {
								label: "Account",
								"for": "add-account",
								hint: "Optional. The provider's own account id.",
								get children() {
									var _el$13 = _tmpl$0();
									_el$13.$$input = (event) => {
										change({ accountId: event.currentTarget.value });
									};
									createRenderEffect(() => _el$13.value = form().accountId);
									return _el$13;
								}
							}),
							createComponent(Field, {
								label: "Runs here",
								"for": "add-instances",
								hint: "Optional. Each Instance chosen is placed on it, replacing where it ran before.",
								get children() {
									var _el$14 = _tmpl$1();
									_el$14.addEventListener("change", (event) => {
										change({ instanceKeys: [...event.currentTarget.selectedOptions].map((option) => option.value) });
									});
									insert(_el$14, createComponent(For, {
										get each() {
											return props.instances;
										},
										children: (choice) => (() => {
											var _el$28 = _tmpl$12();
											insert(_el$28, () => choice.label);
											createRenderEffect(() => _el$28.selected = form().instanceKeys.includes(choice.key));
											createRenderEffect(() => _el$28.value = choice.key);
											return _el$28;
										})()
									}));
									return _el$14;
								}
							})
						];
					}
				}), _el$16);
				insert(_el$2, createComponent(Field, {
					label: "Source",
					"for": "add-source",
					hint: "Optional. Where you learned of it.",
					get children() {
						var _el$15 = _tmpl$10();
						_el$15.$$input = (event) => {
							change({ source: event.currentTarget.value });
						};
						createRenderEffect(() => _el$15.value = form().source);
						return _el$15;
					}
				}), _el$16);
				insert(_el$2, createComponent(Show, {
					get when() {
						return problem();
					},
					children: (message) => (() => {
						var _el$29 = _tmpl$14();
						insert(_el$29, message);
						return _el$29;
					})()
				}), _el$16);
				insert(_el$16, createComponent(Button, {
					type: "button",
					variant: "subtle",
					get disabled() {
						return pending();
					},
					get onClick() {
						return props.onClose;
					},
					children: "Cancel"
				}), null);
				insert(_el$16, createComponent(Button, {
					get disabled() {
						return addFormProblem(form()) !== null || pending();
					},
					children: "Add"
				}), null);
				return _el$2;
			})()];
		}
	});
}
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, _tmpl$1, _tmpl$10, _tmpl$11, _tmpl$12, _tmpl$13, _tmpl$14, SURFACE_TYPES;
function init_add_to_topology_dialog() {
	return (init_add_to_topology_dialog = __esmMin((() => {
		init_web();
		init_solid();
		init_src();
		init_components();
		init_dialog();
		init_hand_edit_client();
		init_hand_edit_form();
		_tmpl$ = /*#__PURE__*/ template(`<p class=dialog-lead>Add what discovery missed. It is recorded as added by you, and you can delete it later.`);
		_tmpl$2 = /*#__PURE__*/ template(`<select id=add-kind>`);
		_tmpl$3 = /*#__PURE__*/ template(`<input id=add-name type=text autocomplete=off>`);
		_tmpl$4 = /*#__PURE__*/ template(`<select id=add-application><option value>`);
		_tmpl$5 = /*#__PURE__*/ template(`<select id=add-repository><option value>None`);
		_tmpl$6 = /*#__PURE__*/ template(`<select id=add-environment><option value>Choose an Environment`);
		_tmpl$7 = /*#__PURE__*/ template(`<input id=add-service-name type=text autocomplete=off list=add-service-choices>`);
		_tmpl$8 = /*#__PURE__*/ template(`<datalist id=add-service-choices>`);
		_tmpl$9 = /*#__PURE__*/ template(`<select id=add-surface-type><option value>Choose a type`);
		_tmpl$0 = /*#__PURE__*/ template(`<input id=add-account type=text autocomplete=off>`);
		_tmpl$1 = /*#__PURE__*/ template(`<select id=add-instances multiple>`);
		_tmpl$10 = /*#__PURE__*/ template(`<input id=add-source type=text autocomplete=off>`);
		_tmpl$11 = /*#__PURE__*/ template(`<form><div class=dialog-actions>`);
		_tmpl$12 = /*#__PURE__*/ template(`<option>`);
		_tmpl$13 = /*#__PURE__*/ template(`<option> (<!>, <!>)`);
		_tmpl$14 = /*#__PURE__*/ template(`<p class=dialog-error role=alert>`);
		SURFACE_TYPES = handAddableSurfaceTypes();
		delegateEvents(["input"]);
	})))();
}
// src/topology/cloud-resource-icons.ts
function cloudResourceIconUrl(resourceType) {
	return AWS_RESOURCE_ICONS[resourceType];
}
var AWS_RESOURCE_ICONS;
function init_cloud_resource_icons() {
	return (init_cloud_resource_icons = __esmMin((() => {
		init_application_load_balancer();
		init_classic_load_balancer();
		init_cloudfront();
		init_cloudwatch_logs();
		init_dynamodb_table();
		init_ebs_volume();
		init_ec2_instance();
		init_ecs();
		init_ecs_service();
		init_eks();
		init_elastic_load_balancing();
		init_lambda_function();
		init_rds();
		init_s3();
		init_secrets_manager();
		AWS_RESOURCE_ICONS = {
			aws_alb: application_load_balancer_default,
			aws_alb_target_group: elastic_load_balancing_default,
			aws_cloudfront_distribution: cloudfront_default,
			aws_cloudwatch_log_group: cloudwatch_logs_default,
			aws_db_instance: rds_default,
			aws_dynamodb_table: dynamodb_table_default,
			aws_ebs_volume: ebs_volume_default,
			aws_ecs_cluster: ecs_default,
			aws_ecs_service: ecs_service_default,
			aws_eks_cluster: eks_default,
			aws_elb: classic_load_balancer_default,
			aws_instance: ec2_instance_default,
			aws_lambda_function: lambda_function_default,
			aws_lb: elastic_load_balancing_default,
			aws_lb_target_group: elastic_load_balancing_default,
			aws_rds_cluster: rds_default,
			aws_s3_bucket: s3_default,
			aws_secretsmanager_secret: secrets_manager_default
		};
	})))();
}
// src/topology/analyze-state.ts
function sourceLabel(fileName) {
	return fileName;
}
function preflightAnalyzeFiles(files) {
	if (files.length > 16) return `Choose at most ${String(16)} state files.`;
	const oversized = files.find((file) => file.size > ANALYZE_MAX_FILE_BYTES);
	if (oversized !== void 0) return `${oversized.name} exceeds the 8 MiB per-file limit.`;
	if (files.reduce((sum, file) => sum + file.size, 0) > 16777216) return "The selected files exceed the 16 MiB combined limit.";
}
function preflightDraftFiles(drafts) {
	return preflightAnalyzeFiles(drafts.map((draft) => draft.file));
}
async function draftChanges(drafts) {
	const problem = preflightDraftFiles(drafts);
	if (problem !== void 0) throw new TypeError(problem);
	const changes = [];
	for (const draft of drafts) changes.push({
		kind: "add_or_replace",
		bindingId: draft.bindingId,
		stateText: await draft.file.text(),
		resultingLabel: draft.label,
		resultingSubject: draft.subject
	});
	if (new TextEncoder().encode(JSON.stringify({ changes })).byteLength > 33554432) throw new TypeError("The encoded analysis request exceeds the 32 MiB limit.");
	return changes;
}
function init_analyze_state() {
	return (init_analyze_state = __esmMin((() => {
		init_src();
	})))();
}
// src/topology/analyze-client.ts
function pollAnalyzeOperation(send, id, onValue, intervalMs = 500) {
	let stopped = false;
	let timer;
	const controller = new AbortController();
	const tick = async () => {
		const result = await readAnalyzeOperation(send, id, controller.signal);
		if (stopped) return;
		onValue(result);
		if (!result.ok && result.error.code === "daemon_unreachable" || result.ok && result.value.value.state === "running") timer = setTimeout(() => void tick(), intervalMs);
	};
	tick();
	return () => {
		stopped = true;
		controller.abort();
		if (timer !== void 0) clearTimeout(timer);
	};
}
var submitAnalyze, readAnalyzeOperation;
function init_analyze_client() {
	return (init_analyze_client = __esmMin((() => {
		init_src();
		submitAnalyze = (send, body, signal) => send({
			method: "POST",
			path: TOPOLOGY_ANALYZE_PATH,
			schema: analyzeOperationAcceptedSchema,
			attempted: "start topology analysis",
			body,
			...signal === void 0 ? {} : { signal }
		});
		readAnalyzeOperation = (send, id, signal) => send({
			method: "GET",
			path: topologyAnalyzeOperationPath(id),
			schema: analyzeOperationResponseSchema,
			attempted: "read topology analysis progress",
			...signal === void 0 ? {} : { signal }
		});
	})))();
}
// src/topology/analyze-progress.ts
function analyzeProgressLabel(progress) {
	if (progress.state === "succeeded") return "Analysis complete";
	if (progress.state === "failed") return "Analysis failed";
	if (progress.phase === "extracting") return progress.filesTotal === 0 ? "Preparing saved state" : `Extracting state: ${String(progress.filesCompleted)} of ${String(progress.filesTotal)} files`;
	if (progress.phase === "validating") return "Validating state";
	if (progress.phase === "persisting") return "Saving state";
	if (progress.phase === "attributing") return "Attributing costs";
	return "Publishing analysis";
}
function init_analyze_progress() {
	return (init_analyze_progress = __esmMin((() => {})))();
}
// src/topology/attribution-failure.ts
function attributionFailureDetails(failure) {
	return `${"origin" in failure ? failure.origin === "automatic_refresh" ? "Automatic refresh" : failure.origin === "submission" ? "State analysis" : "Cost attribution" : "State analysis"}: ${messages[failure.code]}${failure.phase === null ? "" : ` Phase: ${failure.phase.replaceAll("_", " ")}.`}`;
}
var messages;
function init_attribution_failure() {
	return (init_attribution_failure = __esmMin((() => {
		messages = {
			blank_state: "The selected state file is empty. Export a complete Terraform or OpenTofu state file.",
			malformed_json: "The selected state file is not valid JSON. Export it again and retry.",
			invalid_state_shape: "The file is not a supported state snapshot. Select a Terraform or OpenTofu state file.",
			unsupported_state_version: "This state snapshot version is unsupported. Export a version 4 state file.",
			plan_or_show_json: "This is plan or show output, not a state snapshot. Select the state file.",
			malformed_managed_resource: "A managed resource in the state snapshot is malformed. Check the export and retry.",
			malformed_managed_instance: "A managed instance in the state snapshot is malformed. Check the export and retry.",
			state_read_failed: "The staged state file could not be read. Retry the upload; if it repeats, check daemon storage.",
			worker_unavailable: "The analysis worker could not start. Check the daemon installation or restart it, then retry.",
			worker_failed: "The analysis worker stopped unexpectedly. Retry once; if it repeats, check daemon diagnostics.",
			source_configuration_unavailable: "Cost source configuration could not be read. Check cost setup, then refresh from saved state.",
			unexpected_failure: "An unexpected analysis error occurred. Check daemon diagnostics before retrying.",
			deadline_exceeded: "Analysis exceeded its time limit. Retry when the daemon is less busy.",
			persistence_failed: "Saved observations could not be committed. Check daemon storage before retrying.",
			publication_failed: "Cost attribution could not be published. Check daemon storage before refreshing from saved state.",
			cost_store_unavailable: "The cost store could not be opened. Check its location and permissions, then retry.",
			operator_store_unavailable: "Saved topology inputs could not be opened. Check operator storage, then retry.",
			retained_delivery_unreadable: "A retained cost download could not be read. Download the affected period again, then retry.",
			resource_key_rebuild_failed: "Published resource keys could not be rebuilt. Check cost storage, then retry.",
			attribution_input_unavailable: "Saved attribution inputs could not be read. Check operator and cost storage, then retry.",
			automatic_refresh_failed: "Automatic refresh failed. Refresh from saved state; if it repeats, inspect daemon status.",
			result_unreadable: "The saved cost result could not be read. Refresh from saved state to rebuild it.",
			unknown_failure: "The saved failure has no trustworthy detail. Refresh from saved state to retry."
		};
	})))();
}
export { init_commit_preview as C, init_committed_signal as D, commitCount as E, markTopologyCommitted as O, entryChanges as S, staysLocal as T, init_confirm_page$1 as _, init_analyze_client as a, init_application_step as b, draftChanges as c, sourceLabel as d, cloudResourceIconUrl as f, TopologyConfirmPage as g, init_add_to_topology_dialog as h, init_analyze_progress as i, init_analyze_state as l, AddToTopologyDialog as m, init_attribution_failure as n, pollAnalyzeOperation as o, init_cloud_resource_icons as p, analyzeProgressLabel as r, submitAnalyze as s, attributionFailureDetails as t, preflightDraftFiles as u, AddApplication as v, sharedChanges as w, declaredRoots as x, NameAndEnvironments as y };
