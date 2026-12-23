import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { t as init_src } from "./app-D7jE5tcr.js";
import { G as executionSurfaceLabel, M as canonicalKeySegmentV1, N as handCloudResourceKeyV1, R as isTemplatedName, U as executionSurfaceHosts, W as executionSurfaceHostsOfLabel, j as applicationKeyV1, s as resolveSurfaceNames } from "./app-73oIsIiR.js";
import { n as pickStartChosen, r as repositoryStepsShown } from "./app-BugsvegW.js";
import { X as init_question_shapes, ct as holdsNothing, dt as startingAnswers, it as ANSWER_WORDS, lt as init_repo_answers, st as awaitedAnswers, tt as sameKeys, ut as sameAnswers } from "./app-CVEK5tGo.js";
import { x as surfaceTakenFor } from "./app-BhB0_Hnb.js";
import { B as listedNames } from "./app-CsUdoKWG.js";
// src/topology/entry-draft.ts
/**
* The one rule every value is written by: a value equal to where it starts is
* no change, and is forgotten.
*/
function recorded(map, key, value, start, same) {
	const next = new Map(map);
	if (same(value, start)) next.delete(key);
	else next.set(key, value);
	return next;
}
function holdersOf(projection) {
	return {
		applications: projection.committed.applications,
		environments: projection.committed.environments,
		serviceInstances: projection.committed.serviceInstances
	};
}
/**
* A draft over the projection's entries, open on the first. Nothing is stored
* about which entry a practitioner is in: every open resolves fresh.
*/
function createEntryDraft(projection) {
	const entries = projection.entries;
	const first = entries[0]?.entryKey ?? null;
	return {
		entries,
		work: /* @__PURE__ */ new Map(),
		current: first,
		steps: /* @__PURE__ */ new Map(),
		opened: new Set(first === null ? [] : [first]),
		confirmed: /* @__PURE__ */ new Map(),
		skipped: /* @__PURE__ */ new Set(),
		holders: holdersOf(projection),
		created: /* @__PURE__ */ new Map(),
		surfaces: projection.committed.cloudResources,
		repos: projection.committed.repos,
		namedSurfaces: /* @__PURE__ */ new Map(),
		addedSurfaces: /* @__PURE__ */ new Map()
	};
}
/**
* The draft against a projection read again: each entry whose projection
* token is unchanged keeps its work and its place, and one whose content
* moved starts again from the projection, as a stale commit reloads it.
*/
function reloadEntryDraft(draft, projection) {
	const projected = projection.entries;
	const created = new Map([...draft.created].filter(([key]) => !projected.some((entry) => entry.entryKey === key)));
	const entries = withCreated(projected, created);
	const before = new Map(draft.entries.map((entry) => [entry.entryKey, entry.projectionToken]));
	const kept = new Set(entries.filter((entry) => before.get(entry.entryKey) === entry.projectionToken).map((entry) => entry.entryKey));
	const keep = (map) => new Map([...map].filter(([key]) => kept.has(key)));
	const keepSet = (set) => new Set([...set].filter((key) => kept.has(key)));
	const present = new Set(entries.map((entry) => entry.entryKey));
	const current = draft.current !== null && present.has(draft.current) ? draft.current : entries[0]?.entryKey ?? null;
	const listing = (handles) => {
		const found = /* @__PURE__ */ new Map();
		for (const entry of entries) for (const placed of listedInstances(entry)) for (const handle of handles(placed)) found.set(handle, [...found.get(handle) ?? [], entry.entryKey]);
		return found;
	};
	const keepShared = (map, handles) => {
		const listed = listing(handles);
		return new Map([...map].filter(([handle]) => (listed.get(handle) ?? []).length > 0 && (listed.get(handle) ?? []).every((entryKey) => kept.has(entryKey))));
	};
	return {
		entries,
		work: keep(draft.work),
		current,
		steps: keep(draft.steps),
		opened: /* @__PURE__ */ new Set([...keepSet(draft.opened), ...current === null ? [] : [current]]),
		confirmed: keep(draft.confirmed),
		skipped: keepSet(draft.skipped),
		holders: holdersOf(projection),
		created,
		surfaces: projection.committed.cloudResources,
		repos: projection.committed.repos,
		namedSurfaces: keepShared(draft.namedSurfaces, (placed) => {
			const needsName = placed.instance.runsOn.needsName;
			return needsName === void 0 ? [] : [surfaceHandle(placed.namingKey, needsName.cloudResourceKey)];
		}),
		addedSurfaces: new Map([...draft.addedSurfaces].filter(([, added]) => !projection.committed.cloudResources.some((surface) => surface.cloudResourceKey === added.cloudResourceKey)))
	};
}
/**
* The draft after an add, against the projection read again: what the add
* wrote has left the rail, every other entry keeps its work unless its content
* changed, and the first entry not yet confirmed opens, as opening Confirm
* does. The entries the add carried (`added`) are no longer confirmed; one
* confirmed while the add was being written keeps its confirmation, which
* holds only while it still shows what it was confirmed with. Entries the add
* made reviewable are in their place like any other.
*/
function afterAdd(draft, projection, added) {
	const carried = new Set(added);
	const reloaded = reloadEntryDraft({
		...draft,
		created: new Map([...draft.created].filter(([key]) => !carried.has(key)))
	}, projection);
	const landed = {
		...reloaded,
		confirmed: new Map([...reloaded.confirmed].filter(([entryKey]) => !carried.has(entryKey)))
	};
	const first = landed.entries.find((entry) => !isConfirmed(landed, entry.entryKey));
	return first === void 0 ? landed : openEntry(landed, first.entryKey);
}
function entryOf(draft, entryKey) {
	const found = draft.entries.find((entry) => entry.entryKey === entryKey);
	if (found === void 0) throw new TypeError(`no entry ${entryKey} on the rail`);
	return found;
}
function workOf(draft, entryKey) {
	return draft.work.get(entryKey) ?? NO_WORK;
}
/** Changes one entry's work. */
function withWork(draft, entryKey, change) {
	const work = new Map(draft.work);
	work.set(entryKey, change(workOf(draft, entryKey)));
	return {
		...draft,
		work
	};
}
/** The value id of a row's name: an Application's or an Environment's. */
function nameValueId(rowId) {
	return `${rowId}:name`;
}
/** The value id of an Instance's Runs on pick. */
function runsOnValueId(rowId) {
	return `${rowId}:runsOn`;
}
/** The kind of node a row with other names is, by where it is drawn. */
function namedKind(entry, path) {
	const last = path[path.length - 1];
	if (entry.kind === "application") return last === "application" ? "application" : last === "environments" ? "environment" : null;
	if (last === "instances") return "service_instance";
	if (last === "surfaces" || last === "resources") return "cloud_resource";
	return null;
}
/**
* Which rows are nodes other rows name: an Application entry's Application and
* its Environments, and the Core Infrastructure and Execution Surfaces on an
* Infrastructure step, as the add reads them (`droppedNodes` in the daemon's
* `entries-commit.ts`).
*/
function nodeOf(entry, path, record) {
	const key = typeof record["key"] === "string" ? record["key"] : null;
	const last = path[path.length - 1];
	if (entry.kind === "application") {
		if (last === "application") return {
			kind: "application",
			key: entry.entryKey
		};
		if (last === "environments" && key !== null) return {
			kind: "environment",
			key
		};
		return null;
	}
	if (path[0] === "infrastructure" && last === "surfaces" && key !== null) return {
		kind: "execution_surface",
		key
	};
	if (path[0] === "infrastructure" && last === "coreInfrastructure" && key !== null) return {
		kind: "core_infrastructure",
		key
	};
	return null;
}
/** A line of a root's declared resources, as the projection carries it: its `lineId` and its resources. */
function isDeclaredLine(value) {
	return value !== null && typeof value === "object" && typeof value["lineId"] === "string" && Array.isArray(value["resources"]);
}
/**
* A line of declared resources as a row: its readings are those its
* resources agree on, a source they disagree on reading nothing; it starts at
* Drop only where every resource on it does, since dropping it drops them all,
* and where those starting as it does start; and it names what every one of
* them names, as its root's Core Infrastructure.
*/
function lineRow(entry, path, line) {
	const values = line.resources.map((resource) => resource.kept);
	const agreed = (source) => {
		const [first, ...rest] = values.map((value) => value[source]);
		return first === void 0 || rest.some((value) => value !== first) ? {} : { [source]: first };
	};
	const start = values.some((value) => value.start === "keep") ? "keep" : "drop";
	const starting = values.filter((value) => value.start === start);
	const startsAt = starting.every((value) => value.startsAt === starting[0]?.startsAt) ? starting[0]?.startsAt ?? "none" : "none";
	const [firstResource, ...others] = line.resources;
	const dependsOn = (firstResource?.dependsOn ?? []).filter((dependency) => others.every((resource) => resource.dependsOn.some((other) => other.kind === dependency.kind && other.key === dependency.key)));
	return {
		entryKey: entry.entryKey,
		rowId: line.lineId,
		step: stepOfPath(path),
		kept: {
			...agreed("team"),
			...agreed("local"),
			...agreed("discovered"),
			startsAt,
			start
		},
		committed: line.resources.every((resource) => resource.committed),
		candidateId: null,
		dependsOn,
		parentRowId: null,
		node: null,
		nodeName: null,
		label: null,
		named: null,
		discoveredAs: [],
		sameAs: null,
		line: line.agreement,
		aggregate: null
	};
}
/**
* Every fact row of every entry, walked as the daemon walks them
* (`entryRows`): any object with a `rowId`, its `committed` and its `kept`
* readings is a row, and a row drawn inside another goes with it.
*/
function indexRows(entries) {
	const byEntry = /* @__PURE__ */ new Map();
	const nodes = /* @__PURE__ */ new Map();
	const values = /* @__PURE__ */ new Map();
	const named = /* @__PURE__ */ new Map();
	const pairs = /* @__PURE__ */ new Map();
	for (const entry of entries) {
		const rows = /* @__PURE__ */ new Map();
		const entryValues = /* @__PURE__ */ new Map();
		const walk = (value, path, parentRowId) => {
			if (Array.isArray(value)) {
				for (const item of value) walk(item, path, parentRowId);
				return;
			}
			if (value === null || typeof value !== "object") return;
			const record = value;
			let parent = parentRowId;
			if (isDeclaredLine(value)) {
				const line = lineRow(entry, path, value);
				rows.set(line.rowId, line);
				parent = line.rowId;
			}
			if (typeof record["rowId"] === "string" && typeof record["committed"] === "boolean" && "kept" in record) {
				const node = nodeOf(entry, path, record);
				const kind = "discoveredAs" in record ? namedKind(entry, path) : null;
				const key = typeof record["key"] === "string" ? record["key"] : entry.entryKey;
				const namedKey = typeof record["handAddedKey"] === "string" ? record["handAddedKey"] : key;
				const label = nameIn(record) ?? (typeof record["deployedName"] === "string" ? record["deployedName"] : null);
				const row = {
					entryKey: entry.entryKey,
					rowId: record["rowId"],
					step: stepOfPath(path),
					kept: record["kept"],
					committed: record["committed"],
					candidateId: typeof record["candidateId"] === "string" ? record["candidateId"] : null,
					dependsOn: Array.isArray(record["dependsOn"]) ? record["dependsOn"] : [],
					parentRowId,
					node,
					nodeName: node === null ? null : nameIn(record) ?? node.key,
					label,
					named: kind === null ? null : {
						kind,
						key: namedKey
					},
					discoveredAs: Array.isArray(record["discoveredAs"]) ? record["discoveredAs"] : [],
					sameAs: record["sameAs"] ?? null,
					line: null,
					aggregate: null
				};
				rows.set(row.rowId, row);
				if (node !== null) nodes.set(nodeHandle(node), row);
				if (row.named !== null && row.committed) {
					const handle = namedHandle(row.named.kind, row.named.key);
					named.set(handle, [...named.get(handle) ?? [], row]);
				}
				if (sameAsAsked(row)) for (const option of row.sameAs?.options ?? []) {
					const handle = namedHandle(row.named.kind, option.key);
					pairs.set(handle, [...pairs.get(handle) ?? [], row]);
				}
				parent = row.rowId;
			}
			for (const [field, child] of Object.entries(record)) {
				if (field === "evidence" || field === "kept") continue;
				if (field === "name" && parent !== null && isValue(child)) entryValues.set(nameValueId(parent), {
					kind: "name",
					entryKey: entry.entryKey,
					valueId: nameValueId(parent),
					step: stepOfPath(path),
					value: child
				});
				if (field === "runsOn" && parent !== null && isValue(child) && showsRunsOn(child)) entryValues.set(runsOnValueId(parent), {
					kind: "pick",
					entryKey: entry.entryKey,
					valueId: runsOnValueId(parent),
					step: stepOfPath(path),
					value: child
				});
				if (field === "application" && path.length === 1 && path[0] === "whatItHolds" && isValue(child)) entryValues.set(APPLICATION_PICK, {
					kind: "pick",
					entryKey: entry.entryKey,
					valueId: APPLICATION_PICK,
					step: "whatItHolds",
					value: child
				});
				walk(child, [...path, field], parent);
			}
		};
		walk(entry.steps, [], null);
		if (entry.kind === "repository") addAggregates(entry, rows);
		byEntry.set(entry.entryKey, rows);
		values.set(entry.entryKey, entryValues);
	}
	return {
		byEntry,
		nodes,
		values,
		named,
		pairs,
		pipelines: pipelineEdges(entries),
		deployingJobs: deployingJobsOf(entries)
	};
}
/** Each Environment's or Instance's `deployed_from` its own repository's jobs decide, with those jobs' `deploys` rows. */
function deployingJobsOf(entries) {
	return new Map(entries.flatMap((entry) => entry.kind !== "repository" ? [] : (entry.steps.instances?.groups ?? []).flatMap((group) => [...group.scope === "environment" ? group.facts.flatMap((fact) => fact.kind === "deployed_from" ? [fact] : []) : [], ...group.instances.flatMap((instance) => instance.deployedFrom)].flatMap((from) => from.decidedBy === void 0 ? [] : [[rowHandle(entry.entryKey, from.rowId), from.decidedBy]]))));
}
/**
* Every edge touching each Pipeline, gathered across entries: the facts of
* its jobs, each trigger naming it as its far end on another entry, and each
* deploy of a Core Infrastructure naming it on an Infrastructure step.
*/
function pipelineEdges(entries) {
	const byKey = /* @__PURE__ */ new Map();
	const edge = (pipelineKey, entryKey, rowId) => {
		byKey.set(pipelineKey, [...byKey.get(pipelineKey) ?? [], {
			entryKey,
			rowId
		}]);
	};
	const repositories = entries.flatMap((entry) => entry.kind === "repository" ? [entry] : []);
	for (const entry of repositories) {
		for (const pipeline of entry.steps.pipelines?.pipelines ?? []) for (const fact of pipeline.jobs.flatMap((job) => job.facts)) {
			edge(pipeline.pipelineKey, entry.entryKey, fact.rowId);
			if (fact.kind === "triggers") edge(fact.farEnd.pipelineKey, entry.entryKey, fact.rowId);
		}
		for (const job of (entry.steps.infrastructure?.groups ?? []).flatMap((group) => group.deployingJobs)) edge(job.pipelineKey, entry.entryKey, job.rowId);
	}
	const pipelines = /* @__PURE__ */ new Map();
	for (const entry of repositories) for (const pipeline of entry.steps.pipelines?.pipelines ?? []) pipelines.set(rowHandle(entry.entryKey, pipeline.rowId), {
		pipelineKey: pipeline.pipelineKey,
		edges: byKey.get(pipeline.pipelineKey) ?? [],
		heldElsewhere: pipeline.heldElsewhere.filter((held) => !held.linking).length
	});
	return pipelines;
}
/** The row of a job of a Pipeline, the review's own: it decides the job's facts. */
function jobRowId(pipelineRowId, job) {
	return `${pipelineRowId}/job:${job}`;
}
/** The row of a root's Declared resources, the review's own: it decides every resource the root declares. */
function declaredRowId(group) {
	return `${group.coreInfrastructure?.rowId ?? `root:${group.root.path}\u0000${group.root.appliedWith ?? ""}`}/declared`;
}
/**
* A row standing for the rows under it, which the review draws and never
* sends: its readings are those its rows agree on, a source they disagree on
* reading nothing; and it starts at Drop only where every row under it does.
* It names nothing: each row under it follows what it names on its own, so a
* job is not dropped, nor its Pipeline with it, because one fact of it
* follows a node dropped elsewhere.
*/
function aggregateRow(entryKey, rowId, step, under, aggregate, label) {
	const agreed = (source) => {
		const [first, ...rest] = under.map((row) => row.kept[source]);
		return first === void 0 || rest.some((value) => value !== first) ? {} : { [source]: first };
	};
	const start = under.length > 0 && under.every((row) => row.kept.start === "drop") ? "drop" : "keep";
	return {
		entryKey,
		rowId,
		step,
		kept: {
			...agreed("team"),
			...agreed("local"),
			...agreed("discovered"),
			startsAt: "none",
			start
		},
		committed: under.length > 0 && under.every((row) => row.committed),
		candidateId: null,
		dependsOn: [],
		parentRowId: null,
		node: null,
		nodeName: null,
		label,
		named: null,
		discoveredAs: [],
		sameAs: null,
		line: null,
		aggregate
	};
}
/**
* The review's own rows on a Repository entry: a row per job of each
* Pipeline, which its facts are drawn under, with its deploys of a Core
* Infrastructure the Infrastructure step draws; and a Declared resources row
* per root, which its lines of resources are drawn under.
*/
function addAggregates(entry, rows) {
	const found = (rowId) => {
		const row = rows.get(rowId);
		return row === void 0 ? [] : [row];
	};
	for (const pipeline of entry.steps.pipelines?.pipelines ?? []) {
		for (const job of pipeline.jobs) {
			const rowId = jobRowId(pipeline.rowId, job.job);
			const facts = job.facts.flatMap((fact) => found(fact.rowId));
			rows.set(rowId, aggregateRow(entry.entryKey, rowId, "pipelines", facts, "job", job.job));
			for (const fact of facts) rows.set(fact.rowId, {
				...fact,
				parentRowId: rowId
			});
		}
		const boxed = new Map(pipeline.jobs.map((job) => [job.job, jobRowId(pipeline.rowId, job.job)]));
		for (const job of (entry.steps.infrastructure?.groups ?? []).flatMap((group) => group.deployingJobs.filter((deploying) => deploying.pipelineKey === pipeline.pipelineKey))) {
			const box = boxed.get(job.job);
			if (box !== void 0) for (const row of found(job.rowId)) rows.set(row.rowId, {
				...row,
				parentRowId: box
			});
		}
	}
	for (const group of entry.steps.infrastructure?.groups ?? []) {
		const lines = (group.declared ?? []).flatMap((line) => found(line.lineId));
		if (lines.length === 0) continue;
		const rowId = declaredRowId(group);
		const resources = (group.declared ?? []).flatMap((line) => line.resources.flatMap((resource) => found(resource.rowId)));
		rows.set(rowId, aggregateRow(entry.entryKey, rowId, "infrastructure", resources, "declared", "Declared resources"));
		for (const line of lines) rows.set(line.rowId, {
			...line,
			parentRowId: rowId
		});
	}
}
/** Whether a row asks Same as from its own side: a new Application, Environment or Instance the daemon lists committed nodes for. */
function sameAsAsked(row) {
	return row.named !== null && !row.committed && row.candidateId !== null && (row.sameAs?.options.length ?? 0) > 0;
}
/** A value the projection carries: an object with where it starts. */
function isValue(value) {
	return value !== null && typeof value === "object" && "startsAt" in value;
}
/** The name a row's record gives: a surface's own, or where a name value starts. */
function nameIn(record) {
	const name = record["name"];
	if (typeof name === "string") return name;
	if (name !== null && typeof name === "object" && typeof name["start"] === "string") return name["start"] ?? null;
	return null;
}
function stepOfPath(path) {
	const step = path[0];
	if (step === "whatItHolds" || step === "pipelines" || step === "infrastructure" || step === "instances" || step === "nameAndEnvironments") return step;
	throw new TypeError(`a row under ${path.join(".")} is on no step`);
}
function rowIndex(draft) {
	const found = indexes.get(draft.entries);
	if (found !== void 0) return found;
	const built = indexRows(draft.entries);
	indexes.set(draft.entries, built);
	return built;
}
/** Every fact row one entry draws. */
function rowsOf(draft, entryKey) {
	return [...rowIndex(draft).byEntry.get(entryKey)?.values() ?? []];
}
/**
* The rows on the steps an entry shows. A row on a step its answers leave out,
* as Pipelines answered no, or every step but What it holds while it is set
* aside, is not written and names nothing, so it counts neither toward what
* the entry was confirmed with nor toward what it waits for.
*/
function shownRows(draft, entryKey) {
	const shown = new Set(stepsOf(draft, entryKey));
	return rowsOf(draft, entryKey).filter((row) => shown.has(row.step));
}
function rowOf(draft, entryKey, rowId) {
	const found = rowIndex(draft).byEntry.get(entryKey)?.get(rowId);
	if (found === void 0) throw new TypeError(`no row ${rowId} on ${entryKey}`);
	return found;
}
/**
* The row's own Keep or Drop: the practitioner's where they chose, and
* otherwise where it starts (`rowStart`). A row drawn in a row that folded
* into the other of its Same as pair, such as a folded Instance's runs-as or
* deployed-from row, is not drawn, so stands where it starts: a choice made
* on it before the fold counts again once "Not the same" draws it.
*/
function rowChoice(draft, row) {
	const edges = pipelineEdgesOf(draft, row);
	if (edges !== null) return edges.heldElsewhere === 0 && edges.edges.every((edge) => edgeChoice(draft, edge) === "drop") ? "drop" : "keep";
	const jobs = deployingJobs(draft, row.entryKey, row.rowId);
	if (jobs !== null) return jobs.some((rowId) => edgeChoice(draft, {
		entryKey: row.entryKey,
		rowId
	}) === "keep") ? "keep" : "drop";
	if (row.parentRowId !== null && isFolded(draft, rowOf(draft, row.entryKey, row.parentRowId))) return rowStart(draft, row);
	return workOf(draft, row.entryKey).choices.get(row.rowId) ?? rowStart(draft, row);
}
/**
* The edges deciding a Pipeline's row, or null for any other row and for a
* Pipeline no edge touches, which is decided on its own.
*/
function pipelineEdgesOf(draft, row) {
	const edges = rowIndex(draft).pipelines.get(rowHandle(row.entryKey, row.rowId));
	return edges === void 0 || edges.edges.length + edges.heldElsewhere === 0 ? null : edges;
}
/**
* The `deploys` rows deciding an Environment's or Instance's `deployed_from`
* row: this repository's jobs deploying into it, while the entry shows its
* Pipelines step, where they are decided. Null for any other row, and where
* the step is left out, as answered no: nothing else decides it then, so it is
* drawn and decided on its own.
*/
function deployingJobs(draft, entryKey, rowId) {
	const jobs = rowIndex(draft).deployingJobs.get(rowHandle(entryKey, rowId));
	return jobs === void 0 || !stepsOf(draft, entryKey).includes("pipelines") ? null : jobs;
}
/**
* An edge's own decision, as the entry deciding it has it: its job's Drop, or
* its own choice. A lock from a node dropped elsewhere does not count, nor one
* from the Pipeline, which is decided by it. An edge on a step its entry's
* answers leave out, or of an entry set aside, is not written: dropped.
*/
function edgeChoice(draft, edge) {
	const row = rowOf(draft, edge.entryKey, edge.rowId);
	if (!stepsOf(draft, edge.entryKey).includes(row.step)) return "drop";
	const parent = row.parentRowId === null ? null : rowOf(draft, row.entryKey, row.parentRowId);
	if (parent?.aggregate === "job" && rowChoice(draft, parent) === "drop") return "drop";
	return rowChoice(draft, row);
}
/**
* Where a row stands before a choice of its own: as its line of declared
* resources is chosen, where that line was chosen, and otherwise where the row
* starts. A line's choice decides its resources both ways: at Drop they go
* with it (`rowLock`), and at Keep each stands kept until chosen on its own.
*/
function rowStart(draft, row) {
	if (row.parentRowId === null) return row.kept.start;
	const parent = rowOf(draft, row.entryKey, row.parentRowId);
	return parent.line === null ? row.kept.start : workOf(draft, row.entryKey).choices.get(parent.rowId) ?? row.kept.start;
}
/**
* What locks a row at Drop, or null. A row goes with the row it is drawn in
* while that is dropped, and follows a node it names while that is dropped,
* on any entry in `scope` (every entry, where none is given). An Environment
* goes with its Application dropped on its own entry, as a row drawn inside
* it would, its own and those folded in alike: dropping an Application drops
* every one of its Environments, and keeping it brings each back to its own
* choice.
*/
function rowLock(draft, row, scope) {
	if (row.parentRowId !== null) {
		const parent = rowOf(draft, row.entryKey, row.parentRowId);
		if (rowEffective(draft, parent, scope) === "drop") return {
			kind: "with_parent",
			parent
		};
	}
	const nodes = rowIndex(draft).nodes;
	for (const dependency of row.dependsOn) {
		const node = nodes.get(nodeHandle(dependency));
		if (node === void 0 || node === row) continue;
		if (scope !== void 0 && !scope.has(node.entryKey)) continue;
		if (rowEffective(draft, node, scope) !== "drop") continue;
		return node.node?.kind === "application" && node.entryKey === row.entryKey ? {
			kind: "with_parent",
			parent: node
		} : {
			kind: "follows_node",
			node
		};
	}
	if (!row.committed) {
		const pair = pairOf(draft, row);
		if (pair !== null && pair.shown === row && pair.committed !== null) return rowLock(draft, pair.committed, scope);
	}
	return null;
}
/**
* Where the row stands as the add would write it: at Drop while locked;
* otherwise, in a Same as pair, what the row the pair shows is chosen as,
* the new row withdrawn while that is kept; and otherwise its own choice.
*/
function rowEffective(draft, row, scope) {
	if (rowLock(draft, row, scope) !== null) return "drop";
	const node = mergedNode(draft, row);
	if (node.pair === null && node.shown !== row) return rowEffective(draft, node.shown, scope);
	const pair = sameAsPair(draft, row);
	if (pair === null) return rowChoice(draft, row);
	const shown = row !== pair.shown && rowLock(draft, pair.shown, scope) !== null ? "drop" : rowChoice(draft, pair.shown);
	return row === pair.candidate && shown === "keep" ? "withdrawn" : shown;
}
/**
* Whether the add would leave out an Execution Surface an Infrastructure step
* draws: its row at Drop, chosen so or held with its Core Infrastructure. A
* surface no entry draws is not this draft's to drop.
*/
function surfaceDropped(draft, cloudResourceKey) {
	const row = rowIndex(draft).nodes.get(nodeHandle({
		kind: "execution_surface",
		key: cloudResourceKey
	}));
	return row !== void 0 && rowEffective(draft, row) === "drop";
}
/**
* Where an Instance's placement waits on another entry's surface
* (`runsOn.waitsOn`), whether that entry is confirmed, shows its
* Infrastructure step and keeps the surface there: the add carrying it then
* writes the surface and the placement with it, so the placement reads as
* linked, as one on a surface committed in the same pass does, and the pick
* starts there where nothing else starts it (`pickStart`). Null while it
* still waits: that entry not confirmed, the surface or its Core
* Infrastructure dropped, or its Infrastructure answered no; for a Core
* Infrastructure's Instance, whose placement the hierarchy plan writes before
* the surface's write could fill a parked one; and where the
* scan staged a placement on another surface beside it, which the add leaves
* the waiting one staged for a look beside (`waitedOnFilled` in the daemon's
* add).
*/
function linkedPlacement(draft, entryKey, rowId) {
	const placed = draft.entries.some((entry) => entry.entryKey === entryKey) ? instancesOf(draft, entryKey).find((found) => found.instance.rowId === rowId) : void 0;
	if (placed === void 0 || placed.environmentKey === null) return null;
	const runsOn = placed.instance.runsOn;
	const waitsOn = runsOn.waitsOn;
	if (waitsOn === void 0 || (runsOn.discovered ?? []).some((key) => key !== waitsOn.cloudResourceKey)) return null;
	const entry = draft.entries.find((found) => found.entryKey === waitsOn.repoKey);
	if (entry?.kind !== "repository" || !declaringConfirmed(draft, entry.entryKey) || !stepsOf(draft, entry.entryKey).includes("infrastructure") || surfaceDropped(draft, waitsOn.cloudResourceKey)) return null;
	const surface = (entry.steps.infrastructure?.groups ?? []).flatMap((group) => group.surfaces).find((found) => found.key === waitsOn.cloudResourceKey);
	return {
		cloudResourceKey: waitsOn.cloudResourceKey,
		name: surface?.name ?? waitsOn.surfaceName,
		kind: surface?.typeName,
		startsHere: runsOn.start === null && (runsOn.startsAt === "discovered" || runsOn.parked !== void 0)
	};
}
/** Whether the entry declaring a waited-on surface is confirmed, guarded against two entries asking each other (`declaringAsked`). */
function declaringConfirmed(draft, entryKey) {
	if (declaringAsked.has(entryKey)) return false;
	declaringAsked.add(entryKey);
	try {
		return isConfirmed(draft, entryKey);
	} finally {
		declaringAsked.delete(entryKey);
	}
}
/**
* Chooses Keep or Drop on a row. On the row a Same as pair shows, it decides
* the pair. On a Pipeline an edge touches, it decides each edge its own entry
* decides. On a root's Declared resources, Drop takes every resource with it,
* and Keep keeps every one, whatever was chosen on each before. On a resource whose line is at
* Drop, which a line of resources a teammate removed starts at, the line is
* kept with every other resource on it standing as it did, so only this one
* changes.
*/
function chooseRow(draft, entryKey, rowId, choice) {
	const row = rowOf(draft, entryKey, rowId);
	const edges = pipelineEdgesOf(draft, row);
	if (edges !== null) {
		const own = edges.edges.filter((edge) => edge.entryKey === entryKey).map((edge) => {
			const found = rowOf(draft, entryKey, edge.rowId);
			return found.parentRowId !== null && rowOf(draft, entryKey, found.parentRowId).aggregate === "job" ? found.parentRowId : found.rowId;
		});
		return [...new Set(own)].reduce((next, id) => chooseRow(next, entryKey, id, choice), draft);
	}
	const parent = row.parentRowId === null ? null : rowOf(draft, entryKey, row.parentRowId);
	if (parent !== null && parent.line !== null && rowLock(draft, row) !== null && rowLock(draft, parent) === null) return setChoice(rowsOf(draft, entryKey).filter((other) => other.parentRowId === parent.rowId && other !== row).reduce((next, other) => setChoice(next, other, rowEffective(draft, other) === "drop" ? "drop" : "keep"), setChoice(draft, parent, "keep")), row, choice);
	if (rowLock(draft, row) !== null) return draft;
	if (row.aggregate === "declared" && choice === "keep") {
		const lines = rowsOf(draft, entryKey).filter((other) => other.parentRowId === rowId);
		const lineIds = new Set(lines.map((line) => line.rowId));
		const resources = rowsOf(draft, entryKey).filter((other) => other.parentRowId !== null && lineIds.has(other.parentRowId));
		return [...lines, ...resources].reduce((next, other) => setChoice(next, other, "keep"), setChoice(draft, row, "keep"));
	}
	return setChoice(draft, row, choice);
}
/** Records a row's own choice, as nothing where it is where the row starts. */
function setChoice(draft, row, choice) {
	return withWork(draft, row.entryKey, (work) => ({
		...work,
		choices: recorded(work.choices, row.rowId, choice, rowStart(draft, row), (left, right) => left === right)
	}));
}
/**
* The committed node's row a new row pairs with: the one on its own entry,
* where the node is drawn on several; otherwise its only one, or none.
*/
function committedRowFor(draft, candidate, key) {
	const kind = candidate.named?.kind;
	if (kind === void 0) return null;
	const rows = rowIndex(draft).named.get(namedHandle(kind, key)) ?? [];
	return rows.find((row) => row.entryKey === candidate.entryKey) ?? rows[0] ?? null;
}
function pairOf(draft, candidate) {
	const chosen = workOf(draft, candidate.entryKey).sameAs.get(candidate.rowId);
	const kind = candidate.named?.kind;
	if (chosen === void 0 || kind === void 0) return null;
	const committed = committedRowFor(draft, candidate, chosen.key);
	const shown = chosen.chosenOn === "new" && committed !== null ? committed : candidate;
	return {
		candidate,
		committed,
		key: chosen.key,
		chosenOn: chosen.chosenOn,
		shown
	};
}
/** The Same as pair a row is in, from either side, or null. */
function sameAsPair(draft, row) {
	if (!row.committed) return pairOf(draft, row);
	if (row.named === null) return null;
	for (const candidate of rowIndex(draft).pairs.get(namedHandle(row.named.kind, row.named.key)) ?? []) {
		const pair = pairOf(draft, candidate);
		if (pair !== null && pair.committed === row) return pair;
	}
	return null;
}
/** Whether a row folded into the other row of its Same as pair, which shows both: the container does not draw it. */
function isFolded(draft, row) {
	const pair = sameAsPair(draft, row);
	return pair !== null && pair.shown !== row;
}
/**
* What a row's Same as offers, likeliest first, as the daemon lists them: on a
* new row, the committed nodes of its kind in its scope; on a committed one,
* the new rows that list it. Empty where it has nothing to be the same as,
* and Same as is then not offered.
*/
function sameAsChoices(draft, row) {
	if (!row.committed) {
		if (!sameAsAsked(row)) return [];
		const kind = row.named.kind;
		return (row.sameAs?.options ?? []).filter((option) => {
			const rows = rowIndex(draft).named.get(namedHandle(kind, option.key)) ?? [];
			return rows.length === 0 || rows.some((committed) => onePairEntry(row, committed));
		}).map((option) => {
			const committed = committedRowFor(draft, row, option.key);
			return {
				key: option.key,
				label: option.name,
				detail: option.noLongerRead ? "Read here before and not found in this scan" : option.handAdded ? "Added by hand" : void 0,
				dropped: committed !== null && rowEffective(draft, committed) === "drop"
			};
		});
	}
	if (row.named === null) return [];
	return (rowIndex(draft).pairs.get(namedHandle(row.named.kind, row.named.key)) ?? []).filter((candidate) => onePairEntry(candidate, row)).map((candidate) => ({
		key: rowHandleKey(candidate),
		label: candidate.label ?? candidate.rowId,
		detail: "Found by the scan",
		dropped: rowEffective(draft, candidate) === "drop"
	}));
}
/**
* Whether a new row and a committed node can be a pair: an Application on
* any entry, since its entry folds into the other; anything else only on one
* entry, or where the committed node has no row, since each entry is added
* on its own and a pair split over two would need each to wait for the other.
*/
function onePairEntry(candidate, committed) {
	return committed === null || candidate.named?.kind === "application" || committed.entryKey === candidate.entryKey;
}
/** What the row's Same as is chosen as, by a `sameAsChoices` key, where it was chosen on this row. */
function sameAsChosen(draft, row) {
	const pair = sameAsPair(draft, row);
	if (pair === null) return null;
	if (pair.chosenOn === "new" && row === pair.candidate) return pair.key;
	if (pair.chosenOn === "committed" && row === pair.committed) return rowHandleKey(pair.candidate);
	return null;
}
/**
* Says a row is the same as one of its `sameAsChoices`, or, with null, that it
* is not the same as anything. Chosen on a new row, the new row folds into
* the committed node, which keeps its name; chosen on a committed row, the
* committed row folds into the new one, whose name the node takes. Either
* way it replaces any Same as either row was in.
*/
function chooseSameAs(draft, entryKey, rowId, choice) {
	return followFold(writeSameAs(draft, entryKey, rowId, choice));
}
/** Where the entry on screen folded into another, that entry is on screen instead, as it is where the folded entry's rows are now. */
function followFold(draft) {
	const host = draft.current === null ? null : entryFoldedInto(draft, draft.current);
	return host === null ? draft : openEntry(draft, host);
}
function writeSameAs(draft, entryKey, rowId, choice) {
	const row = rowOf(draft, entryKey, rowId);
	const existing = sameAsPair(draft, row);
	const cleared = existing === null ? draft : withWork(draft, existing.candidate.entryKey, (work) => {
		const sameAs = new Map(work.sameAs);
		sameAs.delete(existing.candidate.rowId);
		return {
			...work,
			sameAs
		};
	});
	if (choice === null) return cleared;
	if (!sameAsChoices(cleared, row).some((offered) => offered.key === choice && !offered.dropped)) throw new TypeError(`${choice} is not offered as the same as ${rowId}, or is dropped in this review`);
	const named = row.named;
	const candidate = row.committed ? rowOf(cleared, rowHandleOf(choice).entryKey, rowHandleOf(choice).rowId) : row;
	const key = row.committed ? named.key : choice;
	const taken = (rowIndex(cleared).pairs.get(namedHandle(named.kind, key)) ?? []).filter((other) => other !== candidate && pairOf(cleared, other)?.key === key);
	const freed = (candidate !== row && sameAsPair(cleared, candidate) !== null ? [candidate, ...taken] : taken).reduce((current, other) => writeSameAs(current, other.entryKey, other.rowId, null), cleared);
	const chosenOn = row.committed ? "committed" : "new";
	return withWork(freed, candidate.entryKey, (work) => ({
		...work,
		sameAs: new Map([...work.sameAs, [candidate.rowId, {
			key,
			chosenOn
		}]])
	}));
}
/**
* The entry an Application entry folds into: where its Application's own row
* folded into a Same as pair shown on another entry. The rail does not list
* it; it is carried, and confirmed, with that entry.
*/
function entryFoldedInto(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (entry.kind !== "application") return null;
	const row = rowIndex(draft).byEntry.get(entryKey)?.get(entry.steps.nameAndEnvironments.application.rowId);
	if (row === void 0 || !isFolded(draft, row)) return null;
	const shown = sameAsPair(draft, row)?.shown;
	return shown === void 0 || shown.entryKey === entryKey ? null : shown.entryKey;
}
/** The entries folded into an entry. */
function entriesFoldedInto(draft, entryKey) {
	return draft.entries.filter((entry) => entryFoldedInto(draft, entry.entryKey) === entryKey).map((entry) => entry.entryKey);
}
/**
* The rows an entry lists from the entries folded into it, as moved: every
* row they show for a node of its own (`mergedNode`), which leaves out the
* folded Application's row and each Environment one of the entry's own is.
*/
function foldedRows(draft, entryKey) {
	return entriesFoldedInto(draft, entryKey).flatMap((folded) => shownRows(draft, folded).filter((row) => isShown(draft, row)).map((row) => ({
		row,
		from: foldedFrom(draft, folded)
	})));
}
/**
* What a row listed from an entry folded into another says it is from: the
* folded entry's Application as read, since its Name is now the node's it
* folded into (`mergedNode`).
*/
function foldedFrom(draft, entryKey) {
	return entryName(entryOf(draft, entryKey));
}
function applicationMergeOf(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (entry.kind !== "application") return null;
	const row = rowIndex(draft).byEntry.get(entryKey)?.get(entry.steps.nameAndEnvironments.application.rowId);
	const pair = row === void 0 ? null : sameAsPair(draft, row);
	if (pair === null) return null;
	return {
		key: pair.key,
		candidate: pair.candidate.entryKey,
		committed: pair.committed?.entryKey ?? null,
		host: pair.shown.entryKey
	};
}
/**
* The committed Environments of an Application answering to a name, as the
* daemon finds them (`environmentsAssertedUnder` in its `name-holders.ts`):
* each whose own reading asserts the Application, by its name or another
* name no other Application answers to, and that answers to the name by its
* name, another name or its key's segment. A name an Environment gains from
* a Same as pair in this review counts as one of its other names, as the
* daemon counts it (`environmentsUnderResolved`), since an Environment's
* names are unique within its Application.
*/
function environmentsAssertedUnder(draft, applicationKey, name) {
	const application = draft.holders.applications.find((found) => found.applicationKey === applicationKey);
	if (application === void 0) return [];
	const answeredElsewhere = (alias) => draft.holders.applications.some((other) => other.applicationKey !== applicationKey && (other.name === alias || other.aliases.includes(alias)));
	const asserted = /* @__PURE__ */ new Set([application.name, ...application.aliases.filter((alias) => !answeredElsewhere(alias))]);
	return draft.holders.environments.filter((environment) => asserted.has(environment.applicationName) && answersTo({
		name: environment.name,
		others: [...environment.aliases, ...namesPairedOnto(draft, environment.environmentKey)],
		first: environmentSegment(environment.environmentKey)
	}, name) !== null);
}
/** The names discovery read for the new rows in a Same as pair with a committed Environment: each one the add records it also answers to (`planSameAs`). */
function namesPairedOnto(draft, environmentKey) {
	return (rowIndex(draft).pairs.get(namedHandle("environment", environmentKey)) ?? []).flatMap((candidate) => {
		if (pairOf(draft, candidate)?.key !== environmentKey) return [];
		const name = nameValueOf(draft, candidate.entryKey, nameValueId(candidate.rowId));
		return [name.discovered ?? name.start];
	});
}
/**
* The committed Environment a new row of an Application a Same as resolves
* onto a committed one answers to, by the name discovery read for it, as the
* daemon moves it (`environmentsUnderResolved`); null for any other row.
* Within one Application a name names one Environment, so the first is the
* one.
*/
function committedAnswering(draft, row) {
	if (row.committed || row.node?.kind !== "environment" || sameAsPair(draft, row) !== null) return null;
	const merge = applicationMergeOf(draft, row.entryKey);
	if (merge === null || row.entryKey !== merge.candidate) return null;
	const name = nameValueOf(draft, row.entryKey, nameValueId(row.rowId));
	return environmentsAssertedUnder(draft, merge.key, name.discovered ?? name.start)[0] ?? null;
}
/**
* A row's standing (`Standing`): a committed row or one in a Same as pair is
* the committed node; a new row of the new Application is the committed
* Environment it answers to (`committedAnswering`); any other is new by its
* name.
*/
function standingIn(draft, row) {
	const pair = sameAsPair(draft, row);
	if (pair !== null) return { key: pair.key };
	if (row.committed) return row.node === null ? null : { key: row.node.key };
	const holder = committedAnswering(draft, row);
	if (holder !== null) return { key: holder.environmentKey };
	const segment = canonicalKeySegmentV1(row.label ?? "");
	return segment === null ? null : { segment };
}
/**
* The rows an Environment of an Application's Same as is one node with, on
* either entry, those of the entry shown first, and the committed node they
* are by key. A row of the folded entry in a Same as pair of its own is that
* pair's. Null for a row no Application's Same as reaches, or with no
* standing there (`standingIn`). One row alone is merged only into
* a committed node the review draws no row of, as `mergedNode` says.
*/
function applicationGroup(draft, row) {
	if (row.node?.kind !== "environment") return null;
	const merge = applicationMergeOf(draft, row.entryKey);
	if (merge === null) return null;
	const folded = merge.host === merge.candidate ? merge.committed : merge.candidate;
	const eligible = (one) => one.node?.kind === "environment" && !(one.entryKey === folded && sameAsPair(draft, one) !== null);
	if (!eligible(row)) return null;
	const standing = standingIn(draft, row);
	if (standing === null) return null;
	return {
		rows: [merge.host, ...folded === null ? [] : [folded]].flatMap((entryKey) => shownRows(draft, entryKey).filter((one) => {
			if (!eligible(one)) return false;
			const other = one === row ? standing : standingIn(draft, one);
			return other !== null && other.key === standing.key && other.segment === standing.segment;
		})),
		key: standing.key ?? null
	};
}
/** The one resolver every read and write of a node's Name, Production and other names goes through. */
function mergedNode(draft, row) {
	const known = mergedNodes.get(draft) ?? /* @__PURE__ */ new Map();
	mergedNodes.set(draft, known);
	const found = known.get(row);
	if (found !== void 0) return found;
	const group = applicationGroup(draft, row);
	const members = group?.rows ?? [row];
	const pair = members.map((one) => sameAsPair(draft, one)).find((one) => one !== null) ?? null;
	const paired = pair === null ? [] : [pair.shown, ...[pair.candidate, pair.committed].filter((other) => other !== null && other !== pair.shown)];
	const rows = [...paired, ...members.filter((one) => !paired.includes(one))];
	const committed = pair === null ? rows.find((one) => one.committed) ?? null : pair.committed;
	const key = pair === null ? group?.key ?? committed?.named?.key ?? committed?.node?.key ?? null : pair.key;
	const shown = rows[0] ?? row;
	const node = {
		shown,
		rows,
		key,
		committed,
		pair,
		handle: pair !== null || rows.length > 1 || key !== null && committed === null ? [
			rowHandleKey(shown),
			...rows.slice(1).map(rowHandleKey).sort(),
			key ?? ""
		].join("") : null
	};
	known.set(row, node);
	return node;
}
/** Whether a row is the one shown for its node, where it is drawn and its values are given. */
function isShown(draft, row) {
	return mergedNode(draft, row).shown === row;
}
/**
* What was set on the nodes still merged on an entry. A value set on a merge
* that has since ended (Not the same, or a row no longer folded) is no one's:
* nothing shows or sends it, so nothing counts it either.
*/
function liveMergedWork(draft, entryKey) {
	return [...workOf(draft, entryKey).merged].filter(([handle, merged]) => mergedNode(draft, rowOf(draft, entryKey, merged.shown)).handle === handle);
}
function mergedWorkOf(draft, node) {
	return node.handle === null ? void 0 : workOf(draft, node.shown.entryKey).merged.get(node.handle);
}
/** The one way a merged node's values change; values all where the node starts are no change, and are forgotten. */
function withMergedWork(draft, node, change) {
	const handle = node.handle;
	if (handle === null) throw new TypeError(`${node.shown.rowId} stands alone, so nothing of it is kept as merged`);
	return withWork(draft, node.shown.entryKey, (work) => {
		const next = change(work.merged.get(handle) ?? {
			shown: node.shown.rowId,
			removedNames: /* @__PURE__ */ new Set()
		});
		const merged = new Map(work.merged);
		if (next.name === void 0 && next.production === void 0 && next.removedNames.size === 0) merged.delete(handle);
		else merged.set(handle, next);
		return {
			...work,
			merged
		};
	});
}
/**
* The committed node a merged node is where the review draws no row of it (a
* Same as pair chosen on the new row, or an Environment of an Application a
* Same as resolves), as the projection carries it; null where the node is
* new or the review draws its committed row.
*/
function unrowedCommitted(draft, node) {
	const { key, committed, shown } = node;
	if (key === null || committed !== null) return null;
	const kind = shown.named.kind;
	const found = committedNodeOf(draft, kind, key);
	if (found === void 0) throw new TypeError(`the projection carries no committed ${kind} ${key}, which ${shown.rowId} is`);
	return {
		kind,
		...found
	};
}
/**
* A committed node of a kind a Same as can name, as the projection carries
* it: an Application, an Environment or a Service Instance, the kinds whose
* rows offer Same as. The one lookup every read of a committed node's names
* goes through.
*/
function committedNodeOf(draft, kind, key) {
	switch (kind) {
		case "application": return draft.holders.applications.find((application) => application.applicationKey === key);
		case "environment": return draft.holders.environments.find((environment) => environment.environmentKey === key);
		case "service_instance": return draft.holders.serviceInstances.find((instance) => instance.serviceInstanceKey === key);
		case "service":
		case "cloud_resource": return;
	}
}
/**
* A node's names (`NodeNames`), the one place every read of its other names
* comes from. A committed node's are those it has, with each name its rows
* read that it does not, which the add keeps for it with no Remove
* (`planSameAs`, `environmentsUnderResolved`): where the review draws the
* committed node's row, that row's; where it draws none, the committed node
* as the projection carries it, listed as the daemon lists one
* (`discoveredAs` in its `review-names.ts`). A new node's are its row's.
*/
function nodeNames(draft, node) {
	const unrowed = unrowedCommitted(draft, node);
	if (unrowed === null && node.committed === null) {
		const source = node.shown;
		return {
			named: source.named,
			own: source.label ?? source.nodeName ?? source.rowId,
			discoveredAs: source.discoveredAs
		};
	}
	const read = new Set(node.rows.filter((one) => one !== node.committed).flatMap((one) => {
		const value = rowIndex(draft).values.get(one.entryKey)?.get(nameValueId(one.rowId));
		if (value?.kind === "name") return value.value.discovered !== void 0 ? [value.value.discovered] : [];
		return one.named?.kind === "service_instance" && one.label !== null ? [one.label] : [];
	}));
	if (unrowed === null) {
		const source = node.committed;
		const own = source.label ?? source.nodeName ?? source.rowId;
		const listed = new Set(source.discoveredAs.map((entry) => entry.name));
		const acquired = [...read].filter((name) => name !== own && !listed.has(name)).sort((left, right) => left.localeCompare(right));
		return {
			named: source.named,
			own,
			discoveredAs: [...source.discoveredAs, ...acquired.map((name) => ({
				name,
				read: true,
				removable: false
			}))]
		};
	}
	const others = [.../* @__PURE__ */ new Set([...unrowed.aliases, ...read])].filter((name) => name !== unrowed.name).sort((left, right) => left.localeCompare(right));
	return {
		named: {
			kind: unrowed.kind,
			key: node.key
		},
		own: unrowed.name,
		discoveredAs: [...read.has(unrowed.name) ? [{
			name: unrowed.name,
			read: true,
			removable: false
		}] : [], ...others.map((name) => ({
			name,
			read: read.has(name),
			removable: unrowed.aliases.includes(name)
		}))]
	};
}
/** A committed node's name, as the projection carries it. */
function committedNameOf(draft, kind, key) {
	return committedNodeOf(draft, kind, key)?.name;
}
/** A row's handle as Renamed to offers it. */
function rowHandleKey(handle) {
	return `${handle.entryKey}\u0000${handle.rowId}`;
}
/** The handle a Renamed to option names. */
function rowHandleOf(key) {
	const [entryKey, rowId] = key.split("\0");
	if (entryKey === void 0 || rowId === void 0) throw new TypeError(`${key} names no row`);
	return {
		entryKey,
		rowId
	};
}
/**
* The names the node a row stands for answers to beside its Name, which
* Discovered as lists with it: Other names. A merged node's are the committed
* node's (`mergedNode`). They follow the Name chosen as the add would leave
* them: the name chosen is the node's own and leaves them, and the name a
* rename gives up stays among them where the rename keeps it, as the daemon
* keeps it (`keepsFormerName` in its `discovered-names.ts`): an
* Application's always, any other node's only where discovery reads it.
*/
function otherNamesOf(draft, row) {
	const node = mergedNode(draft, row);
	const { named, own, discoveredAs } = nodeNames(draft, node);
	const valueId = nameValueId(node.shown.rowId);
	const chosen = rowIndex(draft).values.get(node.shown.entryKey)?.get(valueId)?.kind === "name" ? nameChosen(draft, node.shown.entryKey, valueId) : own;
	const listed = discoveredAs.filter((entry) => entry.name !== chosen && entry.name !== own);
	if (chosen === own) return listed;
	const former = discoveredAs.find((entry) => entry.name === own);
	return named?.kind === "application" || former?.read === true ? [former ?? {
		name: own,
		read: false,
		removable: false
	}, ...listed] : listed;
}
/** Whether a name was taken off the row's node under Discovered as: on a merged node, while merged. */
function nameRemoved(draft, row, name) {
	const node = mergedNode(draft, row);
	if (node.handle === null) return workOf(draft, row.entryKey).removedNames.has(removedHandle(row.rowId, name));
	return mergedWorkOf(draft, node)?.removedNames.has(name) ?? false;
}
/** The names taken off the row's node. */
function namesRemoved(draft, row) {
	return new Set(nodeNames(draft, mergedNode(draft, row)).discoveredAs.filter((entry) => nameRemoved(draft, row, entry.name)).map((entry) => entry.name));
}
/** Takes a name off the row's node when the entry is added, or keeps it again. Only a name Remove is offered on. */
function toggleNameRemoved(draft, entryKey, rowId, name) {
	const node = mergedNode(draft, rowOf(draft, entryKey, rowId));
	if (!nodeNames(draft, node).discoveredAs.some((entry) => entry.name === name && entry.removable)) throw new TypeError(`${name} cannot be removed from ${rowId}`);
	if (node.handle !== null) return withMergedWork(draft, node, (work) => {
		const removedNames = new Set(work.removedNames);
		if (removedNames.has(name)) removedNames.delete(name);
		else removedNames.add(name);
		return {
			...work,
			removedNames
		};
	});
	const handle = removedHandle(rowId, name);
	return withWork(draft, entryKey, (work) => {
		const removedNames = new Set(work.removedNames);
		if (removedNames.has(handle)) removedNames.delete(handle);
		else removedNames.add(handle);
		return {
			...work,
			removedNames
		};
	});
}
/** The name and pick values an entry draws. */
function valuesOf(draft, entryKey) {
	return [...rowIndex(draft).values.get(entryKey)?.values() ?? []];
}
/** Whether an entry holds a value: a row another entry shares by id need not carry it here. */
function holdsValue(draft, entryKey, valueId) {
	return rowIndex(draft).values.get(entryKey)?.has(valueId) === true;
}
function valueOf(draft, entryKey, valueId) {
	const found = rowIndex(draft).values.get(entryKey)?.get(valueId);
	if (found === void 0) throw new TypeError(`no value ${valueId} on ${entryKey}`);
	return found;
}
/** A name value, as the projection carries it. */
function nameValueOf(draft, entryKey, valueId) {
	const found = valueOf(draft, entryKey, valueId);
	if (found.kind !== "name") throw new TypeError(`${valueId} on ${entryKey} is not a name`);
	return found.value;
}
/**
* A pick value, as the projection carries it; an Instance's Runs on as its
* row shows it, which on the row shown for a Same as pair is the pair's one
* (`shownInstance`).
*/
function pickValueOf(draft, entryKey, valueId) {
	const placed = instanceOfValue(draft, entryKey, valueId);
	if (placed !== void 0) return placed.instance.runsOn;
	const found = valueOf(draft, entryKey, valueId);
	if (found.kind !== "pick") throw new TypeError(`${valueId} on ${entryKey} is not a pick`);
	return found.value;
}
/** The row a name value is the Name of. */
function rowOfName(draft, entryKey, valueId) {
	const suffix = nameValueId("");
	if (!valueId.endsWith(suffix)) throw new TypeError(`${valueId} on ${entryKey} is not a row's name`);
	return rowOf(draft, entryKey, valueId.slice(0, -suffix.length));
}
/**
* Where the Name of the node a row stands for starts: where the add leaves
* it with no name sent (`resolveNames`). A Same as pair takes the name of the
* row shown, which is the committed node's where it was chosen on the new row
* and the new row's where it was chosen on the committed one (`takesName`).
* Any other node is its committed row's, where it has one, whichever row is
* shown: an Environment of an Application a Same as resolves keeps the name
* the committed Environment's row starts at, whichever way the Application's
* Same as was chosen. Where the review draws no row of the committed node, it
* keeps the name it has; a new node starts at its row shown.
*/
function nameStart(draft, entryKey, valueId) {
	return nameReadingsOf(draft, entryKey, valueId).start;
}
/**
* The name each source gives the node a row stands for, which its Name offers
* and is said against: each one any of its rows gives (`mergedNode`), so a
* committed node's Team and Local names stay offered and said as theirs
* whichever row is shown, the row the Name starts from (`nameStart`) first
* where two rows give one source different names; and where it starts.
*/
function nameReadingsOf(draft, entryKey, valueId) {
	const node = mergedNode(draft, rowOfName(draft, entryKey, valueId));
	const source = node.pair === null ? node.committed ?? node.shown : node.shown;
	const rows = [source, ...node.rows.filter((one) => one !== source)].flatMap((one) => {
		const found = rowIndex(draft).values.get(one.entryKey)?.get(nameValueId(one.rowId));
		return found?.kind === "name" ? [found.value] : [];
	});
	const unrowed = unrowedCommitted(draft, node);
	const values = unrowed === null ? rows : [{
		local: unrowed.name,
		startsAt: "local",
		start: unrowed.name
	}, ...rows];
	const from = values[0];
	if (from === void 0) throw new TypeError(`${valueId} on ${entryKey} reads no name`);
	const reading = (of) => {
		const found = values.find((value) => value[of] !== void 0)?.[of];
		return found === void 0 ? {} : { [of]: found };
	};
	return {
		...reading("team"),
		...reading("local"),
		...reading("discovered"),
		startsAt: from.startsAt,
		start: from.start
	};
}
/** The Name of the node a row stands for: the practitioner's where changed, otherwise where it starts (`nameStart`). */
function nameChosen(draft, entryKey, valueId) {
	const node = mergedNode(draft, rowOfName(draft, entryKey, valueId));
	return (node.handle === null ? workOf(draft, entryKey).names.get(valueId) : mergedWorkOf(draft, node)?.name) ?? nameStart(draft, entryKey, valueId);
}
/** Chooses the Name of the node a row stands for, one offered or one's own. */
function chooseName(draft, entryKey, valueId, name) {
	const node = mergedNode(draft, rowOfName(draft, entryKey, valueId));
	const start = nameStart(draft, entryKey, valueId);
	if (node.handle !== null) return withMergedWork(draft, node, (work) => ({
		...work,
		name: name === start ? void 0 : name
	}));
	return withWork(draft, entryKey, (work) => ({
		...work,
		names: recorded(work.names, valueId, name, start, (left, right) => left === right)
	}));
}
/** Whether the add writes a Name for a row's node other than the one it has: one chosen, or, committed, one it does not have. */
function renamesNode(draft, row) {
	const node = mergedNode(draft, row);
	const valueId = nameValueId(row.rowId);
	if (node.handle === null ? workOf(draft, row.entryKey).names.has(valueId) : mergedWorkOf(draft, node)?.name !== void 0) return true;
	const kind = row.named?.kind;
	const committed = node.key === null || kind === void 0 ? void 0 : committedNameOf(draft, kind, node.key);
	return committed !== void 0 && nameChosen(draft, row.entryKey, valueId) !== committed;
}
function applicationOf(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (entry.kind !== "application") throw new TypeError(`${entryKey} is not an Application entry`);
	return entry;
}
/** The Application's own row on its entry. */
function applicationRowOf(draft, entryKey) {
	return rowOf(draft, entryKey, applicationOf(draft, entryKey).steps.nameAndEnvironments.application.rowId);
}
/** Whether an entry is an Application added from the rail, which only the draft holds. */
function isCreated(draft, entryKey) {
	return draft.created.has(entryKey);
}
/**
* The entry the draft lists for an Application added from the rail: its name
* as given, kept, with no Environment until one is added by hand. No source
* has anything for it, and the add sends only its key and name of it
* (`createdApplications`), never the entry.
*/
function createdEntry(key, name) {
	return {
		kind: "application",
		entryKey: key,
		projectionToken: `created:${key}`,
		columns: [],
		steps: { nameAndEnvironments: {
			toDecide: 0,
			application: {
				rowId: key,
				candidateId: null,
				committed: false,
				evidence: [],
				kept: {
					startsAt: "none",
					start: "keep"
				},
				dependsOn: [],
				name: {
					startsAt: "none",
					start: name
				},
				discoveredAs: [],
				sameAs: null
			},
			environments: []
		} }
	};
}
/** The projection's entries with each Application added from the rail after its Applications, as the rail lists them. */
function withCreated(entries, created) {
	if (created.size === 0) return entries;
	let at = 0;
	entries.forEach((entry, index) => {
		if (entry.kind === "application") at = index + 1;
	});
	return [
		...entries.slice(0, at),
		...[...created].map(([key, name]) => createdEntry(key, name)),
		...entries.slice(at)
	];
}
/**
* Adds an Application from the rail under the name given, keyed as the daemon
* keys it (`applicationKeyV1`), as an entry of its own, and opens it. Refused,
* leaving the draft as it is, exactly where `nameProblem` names a problem,
* which the control says as it is typed and waits on.
*/
function addApplication(draft, name) {
	const given = name.trim();
	const key = applicationKeyV1(given);
	if (key === null || nameProblem(draft, {
		kind: "new_application",
		name: given
	}) !== null) return draft;
	const created = new Map([...draft.created, [key, given]]);
	const projected = draft.entries.filter((entry) => !draft.created.has(entry.entryKey));
	return openEntry({
		...draft,
		created,
		entries: withCreated(projected, created)
	}, key);
}
/**
* Takes an Application added from the rail off again, before an add carries
* it: its entry and its work go, and a Repository's Application pick that
* chose it is back where it started.
*/
function removeApplication(draft, entryKey) {
	if (!draft.created.has(entryKey)) throw new TypeError(`${entryKey} was not added from the rail`);
	const created = new Map([...draft.created].filter(([key]) => key !== entryKey));
	const without = (map) => new Map([...map].filter(([key]) => key !== entryKey));
	const withoutSet = (set) => new Set([...set].filter((key) => key !== entryKey));
	const work = new Map([...without(draft.work)].map(([key, entryWork]) => [key, {
		...entryWork,
		picks: new Map([...entryWork.picks].filter(([valueId, keys]) => valueId !== "whatItHolds:application" || !keys.includes(entryKey)))
	}]));
	const entries = draft.entries.filter((entry) => entry.entryKey !== entryKey);
	const left = {
		...draft,
		entries,
		created,
		work,
		steps: without(draft.steps),
		confirmed: without(draft.confirmed),
		opened: withoutSet(draft.opened),
		skipped: withoutSet(draft.skipped)
	};
	if (draft.current !== entryKey) return left;
	const first = railEntries(left)[0];
	return first === void 0 ? {
		...left,
		current: null
	} : openEntry(left, first.entryKey);
}
/**
* Renames an Application added from the rail, before an add writes it.
* Refused, leaving the draft as it is, exactly where `nameProblem` names a
* problem, which its field says and waits on. Otherwise its entry is keyed as
* the new name derives (`applicationKeyV1`), in its place on the rail, with
* its work (its Environments added by hand, each kept or dropped), where it
* was left, and its confirmation, which holds only while it shows what it
* was confirmed with; and every repository's Application pick that chose it
* chooses it under its new key. A name keying as before changes only the name.
*/
function renameCreated(draft, entryKey, name) {
	if (!draft.created.has(entryKey)) throw new TypeError(`${entryKey} was not added from the rail`);
	const given = name.trim();
	const key = applicationKeyV1(given);
	if (key === null || nameProblem(draft, {
		kind: "new_application",
		name: given,
		replacing: entryKey
	}) !== null) return draft;
	const created = new Map([...draft.created].map(([at, called]) => at === entryKey ? [key, given] : [at, called]));
	const projected = draft.entries.filter((entry) => !draft.created.has(entry.entryKey));
	const moved = (map) => new Map([...map].map(([at, value]) => [at === entryKey ? key : at, value]));
	const movedSet = (set) => new Set([...set].map((at) => at === entryKey ? key : at));
	const work = new Map([...moved(draft.work)].map(([at, entryWork]) => [at, {
		...entryWork,
		choices: at === key ? moved(entryWork.choices) : entryWork.choices,
		picks: new Map([...entryWork.picks].map(([valueId, keys]) => [valueId, valueId === "whatItHolds:application" ? keys.map((chosen) => chosen === entryKey ? key : chosen) : keys]))
	}]));
	return {
		...draft,
		created,
		entries: withCreated(projected, created),
		work,
		current: draft.current === entryKey ? key : draft.current,
		steps: moved(draft.steps),
		opened: movedSet(draft.opened),
		confirmed: moved(draft.confirmed),
		skipped: movedSet(draft.skipped)
	};
}
/** The Application's name as its entry would add it: a placeholder's as given, empty until it is; any other's as chosen. */
function applicationNameChosen(draft, entryKey) {
	const entry = applicationOf(draft, entryKey);
	const rowId = entry.steps.nameAndEnvironments.application.rowId;
	if (entry.placeholder !== void 0) return workOf(draft, entryKey).placeholderNames.get(rowId) ?? "";
	return nameChosen(draft, entryKey, nameValueId(rowId));
}
/**
* A placeholder's name as the add sends it: as given, while its Application
* row is kept. Dropped, it names nothing and its name is not sent, so the add
* writes nothing of it; null then, and while no name is given.
*/
function placeholderNameSent(draft, entryKey) {
	const name = applicationNameChosen(draft, entryKey).trim();
	return name === "" || rowEffective(draft, applicationRowOf(draft, entryKey)) !== "keep" ? null : name;
}
/** Names a placeholder Application, after one offered or a name of one's own; emptied, it has no name again, as it started. */
function namePlaceholder(draft, entryKey, name) {
	const entry = applicationOf(draft, entryKey);
	if (entry.placeholder === void 0) throw new TypeError(`${entryKey} is not a placeholder Application`);
	const rowId = entry.steps.nameAndEnvironments.application.rowId;
	return withWork(draft, entryKey, (work) => ({
		...work,
		placeholderNames: recorded(work.placeholderNames, rowId, name.trim() === "" ? "" : name, "", (left, right) => left === right)
	}));
}
/** An Environment row as the projection carries it, with its name and production values. */
function environmentRowOf(draft, entryKey, rowId) {
	const found = applicationOf(draft, entryKey).steps.nameAndEnvironments.environments.find((environment) => environment.rowId === rowId);
	if (found === void 0) throw new TypeError(`no Environment row ${rowId} on ${entryKey}`);
	return found;
}
/**
* An Environment's production value, as the projection carries it on the row
* the node it stands for starts from: merged, the committed node's, which the
* add settles from (`settleApplications`), whichever row is shown. Where the
* review draws no row of the committed node's, it starts as the node's tier
* records, which the add leaves unless answered otherwise, beside what the
* row shown read.
*/
function productionValueOf(draft, entryKey, rowId) {
	const node = mergedNode(draft, rowOf(draft, entryKey, rowId));
	const source = node.committed ?? node.shown;
	const own = environmentRowOf(draft, source.entryKey, source.rowId).production;
	const unrowed = unrowedCommitted(draft, node);
	if (unrowed === null) return own;
	const local = unrowed.production;
	const { discovered } = own;
	return {
		...discovered === void 0 ? {} : { discovered },
		...local === void 0 ? {} : { local },
		startsAt: local === void 0 ? "none" : "local",
		start: local ?? false
	};
}
/** Whether the node a row stands for is treated as production: the practitioner's answer where changed, otherwise where it starts (`productionValueOf`). */
function productionChosen(draft, entryKey, rowId) {
	const node = mergedNode(draft, rowOf(draft, entryKey, rowId));
	return (node.handle === null ? workOf(draft, entryKey).production.get(rowId) : mergedWorkOf(draft, node)?.production) ?? productionValueOf(draft, entryKey, rowId).start;
}
/** Answers whether the node a row stands for is treated as production. */
function chooseProduction(draft, entryKey, rowId, production) {
	const node = mergedNode(draft, rowOf(draft, entryKey, rowId));
	const start = productionValueOf(draft, entryKey, rowId).start;
	if (node.handle !== null) return withMergedWork(draft, node, (work) => ({
		...work,
		production: production === start ? void 0 : production
	}));
	return withWork(draft, entryKey, (work) => ({
		...work,
		production: recorded(work.production, rowId, production, start, (left, right) => left === right)
	}));
}
/** The Environments added by hand on an entry, in the order they were added; each is addressed by its place. */
function addedEnvironmentsOf(draft, entryKey) {
	return workOf(draft, entryKey).addedEnvironments;
}
/**
* The Environments added by hand an entry lists: its own, then those of each
* entry folded into it, as `foldedRows` lists their rows. Each is judged and
* sent once, from the entry it was added on.
*/
function addedEnvironmentsListed(draft, entryKey) {
	return [entryKey, ...entriesFoldedInto(draft, entryKey)].flatMap((on) => addedEnvironmentsOf(draft, on).map((environment, index) => ({
		entryKey: on,
		index,
		environment
	})));
}
/** The field an Environment added by hand is marked by on the entry listing it: by its place, and the entry it was added on where that was folded in. */
function addedField(listedOn, added) {
	return added.entryKey === listedOn ? `added:${String(added.index)}` : `added:${added.entryKey}:${String(added.index)}`;
}
/**
* Adds an Environment by hand under the entry's Application, kept and not
* treated as production until answered. Refused, leaving the draft as it is,
* exactly where `nameProblem` names a problem, which the control says as it
* is typed and waits on.
*/
function addEnvironment(draft, entryKey, name) {
	const given = name.trim();
	if (nameProblem(draft, {
		kind: "new_environment",
		entryKey,
		name: given
	}) !== null) return draft;
	return withWork(draft, entryKey, (work) => ({
		...work,
		addedEnvironments: [...work.addedEnvironments, {
			name: given,
			production: false,
			choice: "keep"
		}]
	}));
}
/** The one way an Environment added by hand changes: its name, its production answer, or Keep and Drop. */
function changeAddedEnvironment(draft, entryKey, index, change) {
	if (addedEnvironmentsOf(draft, entryKey)[index] === void 0) throw new TypeError(`no Environment added at ${String(index)} on ${entryKey}`);
	return withWork(draft, entryKey, (work) => ({
		...work,
		addedEnvironments: work.addedEnvironments.map((environment, at) => at === index ? {
			...environment,
			...change
		} : environment)
	}));
}
/**
* The Application the Environments of this entry land under, as the daemon
* resolves an entry's key (`writtenUnder`), where they are judged
* (`environmentHolders`) and joined (`joinedWith`): the committed Application
* the entry's Application row stands for (`mergedNode`), a Same as target with
* no entry here included; otherwise the entry's own; for a placeholder, the
* committed Application its name answers to, otherwise the one its name adds;
* null while a placeholder sends no name (`placeholderNameSent`). An
* Environment added by hand is sent under the entry it was added on, never
* under this: the daemon resolves it the same way, and the entry owns it.
*/
function addedUnder(draft, entryKey) {
	if (applicationOf(draft, entryKey).placeholder === void 0) return mergedNode(draft, applicationRowOf(draft, entryKey)).key ?? entryKey;
	const name = placeholderNameSent(draft, entryKey);
	if (name === null) return null;
	return committedApplicationNamed(draft, name)?.applicationKey ?? applicationKeyV1(name);
}
/**
* The other entries on the rail whose Environments land under the same
* Application as this entry's in the add, as the daemon resolves a
* placeholder's name (`prepareApplications`): a placeholder joins the
* Application its name answers to, whether committed (and then that
* Application's own entry, where the review shows it) or added in this
* review (from the rail, or as another placeholder's new name). A committed
* Application is joined on every entry standing for it (`mergedNode`): its
* own, and a new Application's a Same as resolves onto it. Only a placeholder
* joins another entry: two other entries never share a key, and a new
* Application discovery proposes holds its name instead (`nameProblem`).
*/
function joinedWith(draft, entryKey) {
	const entry = applicationOf(draft, entryKey);
	const under = addedUnder(draft, entryKey);
	if (under === null) return [];
	const joins = (key) => applicationOf(draft, key).placeholder !== void 0 || draft.created.has(key) || mergedNode(draft, applicationRowOf(draft, key)).key !== null;
	if (!joins(entryKey)) return [];
	return railEntries(draft).filter((other) => other.kind === "application" && other.entryKey !== entryKey && (entry.placeholder !== void 0 || other.placeholder !== void 0) && joins(other.entryKey) && addedUnder(draft, other.entryKey) === under).map((other) => other.entryKey);
}
/**
* Two names as one, as their keys derive: case, accents and punctuation
* aside. The daemon compares them the same way where it refuses a name
* (`sameName` in its `name-holders.ts`).
*/
function sameName(left, right) {
	if (left === right) return true;
	const canonical = canonicalKeySegmentV1(left.trim());
	return canonical !== null && canonical === canonicalKeySegmentV1(right.trim());
}
function answersTo(holder, name) {
	if (sameName(holder.name, name)) return { by: "name" };
	const other = holder.others.find((alias) => sameName(alias, name));
	if (other !== void 0) return {
		by: "other",
		name: other
	};
	if (holder.first !== null && sameName(holder.first, name)) return {
		by: "first",
		name: holder.first
	};
	return null;
}
/** The committed Application a name answers to, by its name, another name or its key, as the daemon finds it (`applicationNameHolder`). */
function committedApplicationNamed(draft, name) {
	return draft.holders.applications.find((application) => answersTo({
		name: application.name,
		others: application.aliases,
		first: application.applicationKey
	}, name) !== null) ?? null;
}
/** An Environment's key is its Application's key and its own segment; the segment is what a name holds. */
function environmentSegment(key) {
	return key.slice(key.lastIndexOf("/") + 1);
}
/** The name asked about, as given. */
function nameAsked(draft, ask) {
	switch (ask.kind) {
		case "application": return applicationNameChosen(draft, ask.entryKey);
		case "environment": return nameChosen(draft, ask.row.entryKey, nameValueId(ask.row.rowId));
		case "added_environment": {
			const added = addedEnvironmentsOf(draft, ask.entryKey)[ask.index];
			if (added === void 0) throw new TypeError(`no Environment added at ${String(ask.index)} on ${ask.entryKey}`);
			return added.name;
		}
		case "new_application":
		case "new_environment": return ask.name;
	}
}
/**
* What is wrong with a name given on an Application entry, or null where
* nothing is: the one rule every such name is judged by. The entry's blockers
* are built from it, every control's problem and enabled state come from it,
* and the writers that add (`addApplication`, `addEnvironment`) refuse exactly
* where it names a problem. A name is wrong where none is given; where it
* derives no key, as the daemon derives one (`applicationKeyV1`, and an
* Environment's own segment of `environmentKeyV1`), so the add would be
* refused whole; and where something already holds it, as this review leaves
* what holds names (`applicationHolders`, `environmentHolders`), said by which
* of the holder's names it is. A placeholder named after an Application lists
* its Environments under it, which is no problem: a committed one, or one this
* review adds (from the rail, or as another placeholder's new name), which it
* joins as the daemon does (`prepareApplications`), and which is no more held
* by its name than it holds theirs. Its Environments are then judged with
* every Environment landing under that Application (`environmentHolders`).
* Add an Application, and a rename there to another key, is still refused a
* placeholder's name, as a second entry for one Application, a key another
* entry of this review already has, dropped or folded in included, since the
* add would key both alike. Every Application name is also refused any name
* a committed Application answers to as committed (`applicationHolders`).
*/
function nameProblem(draft, ask) {
	const given = nameAsked(draft, ask).trim();
	const ofApplication = ask.kind === "application" || ask.kind === "new_application";
	const placeholder = ask.kind === "application" && applicationOf(draft, ask.entryKey).placeholder !== void 0;
	if (given === "") {
		if (placeholder) return {
			empty: true,
			needs: "Needs a name",
			says: PLACEHOLDER_NAME_SAYS
		};
		if (ask.kind === "added_environment") return {
			empty: true,
			needs: "An added Environment needs a name",
			says: ADDED_NAME_SAYS
		};
		return {
			empty: true,
			needs: "Needs a name",
			says: NO_KEY_SAYS
		};
	}
	const key = ofApplication ? applicationKeyV1(given) : canonicalKeySegmentV1(given);
	if (key === null) return {
		empty: false,
		needs: ofApplication ? "Its name has no letter or digit" : `${given} has no letter or digit`,
		says: NO_KEY_SAYS
	};
	if (ofApplication) {
		if (placeholder && committedApplicationNamed(draft, given) !== null) return null;
		const asking = ask.kind === "application" ? ask.entryKey : ask.replacing ?? null;
		const joined = ask.kind === "application" ? joinedWith(draft, ask.entryKey) : key === ask.replacing ? joinedWith(draft, key) : [];
		const held = heldBy(applicationHolders(draft, asking, new Set(joined)), given, (holder, as) => as.by === "name" ? `${holder.name} is already an Application.` : as.by === "other" ? `${holder.name} is also named ${as.name}.` : `${holder.name} was first named ${as.name}.`);
		const typedTaken = {
			empty: false,
			needs: "Its name is taken",
			says: `There is already an Application named ${JSON.stringify(given)}.`
		};
		if (held !== null) return ask.kind === "new_application" ? typedTaken : {
			empty: false,
			needs: "Its name is taken",
			...held
		};
		if (ask.kind !== "new_application") return null;
		return draft.entries.find((entry) => entry.kind === "application" && entry.entryKey === key && entry.entryKey !== ask.replacing) === void 0 ? null : typedTaken;
	}
	const owner = applicationCalled(draft, listedOn(draft, ask.entryKey));
	const held = heldBy(environmentHolders(draft, ask), given, (holder, as) => {
		const under = holder.application ?? owner;
		return as.by === "name" ? `${under} already has an Environment named ${holder.name}.` : as.by === "other" ? `${under}/${holder.name} is also named ${as.name}.` : `${under}/${holder.name} was first named ${as.name}.`;
	});
	return held === null ? null : {
		empty: false,
		needs: `${given} is taken`,
		...held
	};
}
/** The first holder a name answers to, said by which of its names. */
function heldBy(holders, name, say) {
	for (const holder of holders) {
		const as = answersTo(holder, name);
		if (as !== null) return {
			says: say(holder, as),
			opens: holder.opens
		};
	}
	return null;
}
/** A committed node's other names as this review leaves them: those it is committed with and those Discovered as lists, less each taken off here and the name it is given. */
function othersLeft(draft, row, committedOthers, chosen) {
	const removed = namesRemoved(draft, row);
	return [.../* @__PURE__ */ new Set([...committedOthers, ...nodeNames(draft, mergedNode(draft, row)).discoveredAs.map((entry) => entry.name)])].filter((name) => !removed.has(name) && name !== chosen);
}
/**
* The Applications that hold names as this review leaves them, other than the
* entry asking (`except`). An Application entry of this review holds, for the
* node its row stands for (`mergedNode`), by the name it is given, its other
* names not taken off here, the name it gives up where it is renamed (the
* daemon keeps it), and its key; not at all while it is dropped or folded
* into another, nor a placeholder with no name yet or named after a committed
* Application, which adds none. Every committed Application also holds by
* what the projection carries, its name, other names and key as committed,
* whatever this review does to it (dropped, renamed, a name taken off), since
* the daemon judges every Application name against the Applications as
* committed, before the removals and renames the same add writes
* (`prepareApplications`, `claimedNames`); an entry standing for it holds
* first, so a name both hold is said by the entry. Nor does an entry joined
* with the asking one (`joined`), nor the committed Application the asking
* entry, or one joined with it, stands for.
*/
function applicationHolders(draft, except, joined) {
	const own = new Set([...except === null ? [] : [except], ...joined].flatMap((entryKey) => {
		const key = draft.entries.find((candidate) => candidate.entryKey === entryKey)?.kind === "application" ? mergedNode(draft, applicationRowOf(draft, entryKey)).key : null;
		return key === null ? [] : [key];
	}));
	const review = draft.entries.flatMap((entry) => {
		if (entry.kind !== "application" || entry.entryKey === except || entryFoldedInto(draft, entry.entryKey) !== null) return [];
		if (joined.has(entry.entryKey)) return [];
		const row = applicationRowOf(draft, entry.entryKey);
		if (rowEffective(draft, row) === "drop") return [];
		const given = applicationNameChosen(draft, entry.entryKey).trim();
		if (given === "") return [];
		if (entry.placeholder !== void 0) return committedApplicationNamed(draft, given) === null ? [{
			name: given,
			others: [],
			first: null,
			opens: entry.entryKey
		}] : [];
		const key = mergedNode(draft, row).key;
		if (key === null) {
			const discovered = draft.created.has(entry.entryKey) ? void 0 : nameValueOf(draft, entry.entryKey, nameValueId(row.rowId)).discovered;
			return [{
				name: given,
				others: discovered !== void 0 && discovered !== given ? [discovered] : [],
				first: null,
				opens: entry.entryKey
			}];
		}
		const committed = draft.holders.applications.find((application) => application.applicationKey === key);
		const former = committed !== void 0 && committed.name !== given ? [committed.name] : [];
		return [{
			name: given,
			others: othersLeft(draft, row, [...committed?.aliases ?? [], ...former], given),
			first: key,
			opens: entry.entryKey
		}];
	});
	const committed = draft.holders.applications.filter((application) => !own.has(application.applicationKey)).map((application) => ({
		name: application.name,
		others: application.aliases,
		first: application.applicationKey
	}));
	return [...review, ...committed];
}
/**
* The entry an entry's rows are listed, and decided, on: for an Application
* entry, the one it folded into by a Same as, where its Environments land, and
* otherwise its own.
*/
function listedOn(draft, entryKey) {
	return entryFoldedInto(draft, entryKey) ?? entryKey;
}
/**
* Whether an Environment is dropped on the entry it is decided on, one other
* than `entryKey`, on its own or with its Application. Every row another entry
* draws under it is then left out with it and cannot be chosen, so that entry
* need not show them.
*/
function environmentDroppedElsewhere(draft, entryKey, environmentKey) {
	const row = rowIndex(draft).nodes.get(nodeHandle({
		kind: "environment",
		key: environmentKey
	}));
	return row !== void 0 && listedOn(draft, row.entryKey) !== listedOn(draft, entryKey) && rowEffective(draft, row) === "drop";
}
/** The Environment rows an Application entry lists, one for each node (`mergedNode`): its own, and those folded in from another entry. */
function environmentRowsOn(draft, entryKey) {
	return [...shownRows(draft, entryKey).filter((row) => isShown(draft, row)), ...foldedRows(draft, entryKey).map((folded) => folded.row)].filter((row) => row.node?.kind === "environment");
}
/**
* The Environments that hold names under an entry's Application as this
* review leaves them, other than the one asking: one holder for each node the
* entry lists (`mergedNode`), its own rows and those folded in from another
* entry, while it is kept, as the add would leave it. A committed one holds
* by the name chosen for it, by its other names not taken off here, and by
* its key's segment while it keeps its name; a new one by the name chosen
* for it and, renamed before its first commit, by the name discovery read,
* against an Environment added by hand only, since against another row the
* daemon's add proceeds without keeping it. A committed Environment renamed
* here gives up its former name and its key's segment, as the daemon's add
* does, keeping the former name only where discovery reads it, which
* Discovered as lists; so two committed Environments whose former names
* nothing reads may swap names, and one may take the name of one dropped
* here. Each Environment added by hand and kept holds its name. So does every
* Environment landing under the same Application in this add from an entry
* joined with this one (`joinedWith`): each node it lists and keeps, and each
* Environment added on it by hand and kept, said under this entry's name for
* the Application. A committed Environment under the same Application holds
* by what the projection carries only where no row here, or on a joined
* entry, stands for it.
*
* An Environment added by hand, or about to be, is checked as the daemon
* checks it (`planAddedEnvironments`): against the Environments as they were
* committed, before the renames the same add writes, so against a renamed
* committed Environment's former name and its key's segment too.
*/
function environmentHolders(draft, ask) {
	const asking = ask.kind === "environment" ? mergedNode(draft, rowOf(draft, ask.row.entryKey, ask.row.rowId)).shown : null;
	const on = listedOn(draft, ask.entryKey);
	const joined = joinedWith(draft, on);
	const rows = [on, ...joined].flatMap((entryKey) => environmentRowsOn(draft, entryKey));
	const asCommitted = ask.kind !== "environment";
	const listed = rows.filter((row) => row !== asking && rowEffective(draft, row) !== "drop").map((row) => {
		const valueId = nameValueId(row.rowId);
		const chosen = nameChosen(draft, row.entryKey, valueId);
		const key = mergedNode(draft, row).key;
		if (key === null) {
			const discovered = nameValueOf(draft, row.entryKey, valueId).discovered;
			return {
				name: chosen,
				others: renamesNode(draft, row) && discovered !== void 0 && asCommitted ? [discovered] : [],
				first: null
			};
		}
		const committed = draft.holders.environments.find((environment) => environment.environmentKey === key);
		const renamed = committed !== void 0 && chosen !== committed.name;
		const former = asCommitted && renamed ? [committed.name] : [];
		return {
			name: chosen,
			others: othersLeft(draft, row, [...committed?.aliases ?? [], ...former], chosen),
			first: renamed && !asCommitted ? null : environmentSegment(key)
		};
	});
	const added = [on, ...joined].flatMap((entryKey) => addedEnvironmentsListed(draft, entryKey).filter(({ entryKey: addedOn, index, environment }) => !(addedOn === ask.entryKey && ask.kind === "added_environment" && index === ask.index) && environment.choice === "keep" && environment.name.trim() !== "").map(({ environment }) => ({
		name: environment.name.trim(),
		others: [],
		first: null
	})));
	const under = addedUnder(draft, on);
	const shown = new Set(rows.flatMap((row) => {
		const node = mergedNode(draft, row);
		return [...node.rows.flatMap((one) => one.node === null ? [] : [one.node.key]), ...node.key === null ? [] : [node.key]];
	}));
	const committed = under === null ? [] : draft.holders.environments.filter((environment) => environment.applicationKey === under && !shown.has(environment.environmentKey)).map((environment) => ({
		name: environment.name,
		others: environment.aliases,
		first: environmentSegment(environment.environmentKey),
		application: environment.applicationName
	}));
	return [
		...listed,
		...added,
		...committed
	];
}
/**
* Whether an entry's Application is dropped as the add would write it, on any
* entry in `scope`, as `rowEffective` reads it. Its Environments go with it:
* each Environment row is held at Drop (`rowLock`), and no Environment added
* by hand on the entry is sent or asks anything, while each keeps its own
* choice for when the Application is kept again.
*/
function applicationDropped(draft, entryKey, scope) {
	return rowEffective(draft, applicationRowOf(draft, entryKey), scope) === "drop";
}
/**
* What an Application entry asks of itself: each name it gives judged by
* `nameProblem` (its Application's while it is not dropped, where it is a
* placeholder, added from the rail or renamed; each Environment row's kept and
* renamed, or listed on a placeholder, whose rows are all keyed anew under the
* Application its name lands them under, its own and those folded in; each
* Environment added by hand and kept). A dropped Application asks nothing of
* its Environments, which go with it (`applicationDropped`).
*/
function applicationBlockers(draft, entryKey) {
	const entry = applicationOf(draft, entryKey);
	const own = applicationRowOf(draft, entryKey);
	const step = "nameAndEnvironments";
	const blockers = [];
	const dropped = applicationDropped(draft, entryKey);
	if (entry.placeholder !== void 0 || draft.created.has(entryKey) || renamesNode(draft, own)) {
		const problem = nameProblem(draft, {
			kind: "application",
			entryKey
		});
		if (problem !== null && !dropped) blockers.push({
			step,
			field: `${problem.empty ? "placeholder" : "name"}:${own.rowId}`,
			needs: problem.needs,
			says: problem.says
		});
	}
	const environments = environmentRowsOn(draft, entryKey);
	for (const row of environments) {
		const listedOn = entryOf(draft, row.entryKey);
		if (!(renamesNode(draft, row) || listedOn.kind === "application" && listedOn.placeholder !== void 0) || rowEffective(draft, row) === "drop") continue;
		const problem = nameProblem(draft, {
			kind: "environment",
			entryKey,
			row: {
				entryKey: row.entryKey,
				rowId: row.rowId
			}
		});
		if (problem !== null) blockers.push({
			step,
			field: `name:${row.rowId}`,
			needs: problem.needs,
			says: problem.says
		});
	}
	for (const added of addedEnvironmentsListed(draft, entryKey)) {
		if (applicationDropped(draft, added.entryKey) || added.environment.choice !== "keep") continue;
		const problem = nameProblem(draft, {
			kind: "added_environment",
			entryKey: added.entryKey,
			index: added.index
		});
		if (problem !== null) blockers.push({
			step,
			field: addedField(entryKey, added),
			needs: problem.needs,
			says: problem.says
		});
	}
	return blockers;
}
function repositoryOf(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (entry.kind !== "repository") throw new TypeError(`${entryKey} is not a Repository entry`);
	return entry;
}
/** The Repository's three answers as it is confirmed: the practitioner's where changed, otherwise where each starts. */
function entryAnswers(draft, entryKey) {
	return workOf(draft, entryKey).answers ?? startingAnswers(repositoryOf(draft, entryKey).repo);
}
/** The one way a Repository's answers change, whichever control changes them; answers where they start are no change. */
function withAnswers(draft, entryKey, answers) {
	const start = startingAnswers(repositoryOf(draft, entryKey).repo);
	return withWork(draft, entryKey, (work) => ({
		...work,
		answers: sameAnswers(answers, start) ? void 0 : answers
	}));
}
function setAnswer(draft, entryKey, answer, value) {
	return withAnswers(draft, entryKey, {
		...entryAnswers(draft, entryKey),
		[answer]: value
	});
}
/** Whether the Repository is set aside: every answer confirmed as no. */
function isSetAside(draft, entryKey) {
	return entryOf(draft, entryKey).kind === "repository" && holdsNothing(entryAnswers(draft, entryKey));
}
/**
* Sets the Repository aside in one act: every answer no, as answering each
* would, shown on What it holds, which says so.
*/
function setAside(draft, entryKey) {
	return goToStep(withAnswers(draft, entryKey, {
		code: false,
		iac: false,
		pipelines: false
	}), "whatItHolds");
}
/** Takes setting aside back, however it was set: the answers return to where they started. */
function cancelSetAside(draft, entryKey) {
	return withAnswers(draft, entryKey, startingAnswers(repositoryOf(draft, entryKey).repo));
}
/**
* The act in the set-aside place, named for what it does: setting the
* Repository aside, or, while it is set aside, taking that back. On a
* committed one, setting aside removes its facts with it, so it says so.
*/
function setAsideLabel(draft, entry) {
	const aside = isSetAside(draft, entry.entryKey);
	if (entry.repo.committed) return aside ? "Don't remove this repository" : "Remove this repository from your topology";
	return aside ? "Don't set this repository aside" : "Set this repository aside";
}
/** The act in the set-aside place, as `setAsideLabel` names it. */
function toggleSetAside(draft, entryKey) {
	return isSetAside(draft, entryKey) ? cancelSetAside(draft, entryKey) : setAside(draft, entryKey);
}
/** The Application pick's value, null while code is confirmed no, where it would write nothing. */
function applicationPickOf(draft, entryKey) {
	if (entryAnswers(draft, entryKey).code === false) return null;
	const value = repositoryOf(draft, entryKey).steps.whatItHolds.application;
	if (value === null) return null;
	const created = [...draft.created].filter(([key]) => !value.choices.some((choice) => choice.key === key));
	return created.length === 0 ? value : {
		...value,
		choices: [...value.choices, ...created.map(([key, name]) => ({
			key,
			name,
			detail: null
		}))]
	};
}
/**
* The keys a pick has chosen: the practitioner's where changed, otherwise
* where it starts; null for nothing chosen. The Application pick chooses
* nothing while code is confirmed no, where it would write nothing.
*/
function pickChosen(draft, entryKey, valueId) {
	if (valueId === "whatItHolds:application" && applicationPickOf(draft, entryKey) === null) return null;
	return workOf(draft, entryKey).picks.get(valueId) ?? pickStart(draft, entryKey, valueId);
}
/**
* Where a pick starts as chosen: as the projection starts it, but for a Runs
* on pick whose placement needs a name, which starts at that surface once the
* surface is named for its Environment, unless the placement is set aside;
* and for one whose placement waits on another entry with nothing starting
* it, which starts at that surface once the placement is linked
* (`linkedPlacement`), as it would were the surface committed, and with
* nothing chosen until then, not at Nowhere, though discovery staged it
* (`startsAt` stays "discovered"), so Nowhere chosen there is sent. Linked,
* the start changes with another entry's confirmation, so an entry confirmed
* before that one is confirmed is taken back, since it now shows another
* answer.
*/
function pickStart(draft, entryKey, valueId) {
	const placed = instanceOfValue(draft, entryKey, valueId);
	if (placed !== void 0 && placed.instance.runsOn.waitsOn !== void 0 && placed.instance.runsOn.start === null) {
		const linked = linkedPlacement(draft, entryKey, placed.instance.rowId);
		return linked?.startsHere === true ? [linked.cloudResourceKey] : null;
	}
	const needsName = placed?.instance.runsOn.needsName;
	if (placed !== void 0 && needsName !== void 0 && !placementAside(draft, entryKey, needsName.candidateId) && draft.namedSurfaces.has(surfaceHandle(placed.namingKey, needsName.cloudResourceKey))) return [needsName.cloudResourceKey];
	return pickStartChosen(pickValueOf(draft, entryKey, valueId));
}
/**
* Chooses a pick's keys: one choice, a set a source names, or none. On a Runs
* on pick, a choice is the placement's answer, which takes back setting it
* aside.
*/
function choosePick(draft, entryKey, valueId, keys) {
	if (valueId === "whatItHolds:application" && applicationPickOf(draft, entryKey) === null) return draft;
	const aside = instanceOfValue(draft, entryKey, valueId)?.instance.runsOn.needsName?.candidateId;
	return withPick(aside === void 0 ? draft : withAside(draft, entryKey, aside, false), entryKey, valueId, keys);
}
/**
* The one writer of a pick, on its own entry, whichever control chooses it:
* forgotten where it equals where the pick starts, or for null, and
* otherwise held. A start of nothing chosen is never equal to a choice, so
* any choice is recorded. An Instance's Runs on is its entry's own: another
* entry listing the Instance keeps its own pick.
*/
function withPick(draft, entryKey, valueId, keys) {
	const start = pickStart(draft, entryKey, valueId);
	return withWork(draft, entryKey, (work) => {
		if (keys !== null) return {
			...work,
			picks: recorded(work.picks, valueId, [...keys], start ?? null, (left, right) => sameKeys(left, right))
		};
		const picks = new Map(work.picks);
		picks.delete(valueId);
		return {
			...work,
			picks
		};
	});
}
/**
* Every Instance an entry's Instances step shows, as it shows it: one of a
* Same as pair of two Instances once, on the row shown for both
* (`shownInstance`).
*/
function instancesOf(draft, entryKey) {
	return listedInstances(entryOf(draft, entryKey)).flatMap((placed) => {
		const instance = shownInstance(draft, entryKey, placed.instance);
		return instance === null ? [] : [instance === placed.instance ? placed : {
			...placed,
			instance
		}];
	});
}
/**
* An Instance as its entry shows it: not at all where its row folded into
* the other row of its Same as pair, with its runs-as and deployed-from rows;
* on the row shown for both, with the pair's one Runs on, which the daemon
* reads as one Instance rescanned (`sameAsRunsOn` on the new row): Local the
* committed Instance's placements, Discovered the new row's staged ones,
* starting by the same rule. Every other Instance as it is listed.
*/
function shownInstance(draft, entryKey, instance) {
	const row = rowOf(draft, entryKey, instance.rowId);
	const pair = sameAsPair(draft, row);
	if (pair === null) return instance;
	if (pair.shown !== row) return null;
	const runsOn = listedInstances(entryOf(draft, pair.candidate.entryKey)).find((placed) => placed.instance.rowId === pair.candidate.rowId)?.instance.sameAsRunsOn?.[pair.key];
	return runsOn === void 0 ? instance : {
		...instance,
		runsOn
	};
}
/** Every Instance an entry's Instances step lists, read from the entry alone. */
function listedInstances(entry) {
	const found = instanceLists.get(entry);
	if (found !== void 0) return found;
	const listed = entry.kind !== "repository" ? [] : (entry.steps.instances?.groups ?? []).flatMap((group) => group.instances.map((instance) => ({
		entryKey: entry.entryKey,
		instance,
		environmentKey: group.scope === "environment" ? group.environment.key : null,
		coreInfrastructureKey: group.scope === "core_infrastructure" ? group.coreInfrastructureKey : null,
		namingKey: group.scope === "environment" ? group.environment.key : group.coreInfrastructureKey
	})));
	instanceLists.set(entry, listed);
	return listed;
}
/**
* Whether an Instance's Runs on is a pick on its entry: not where another
* repository read its placement and this one read none (`readElsewhere`),
* where where it runs is that repository's to confirm. The one rule for
* which Instances show a pick: the row index registers a pick value only for
* these, the Instances step draws a pick only for these, and every reader of
* a Runs on walks `instancesWithPick`.
*/
function showsRunsOn(runsOn) {
	return runsOn.readElsewhere !== true;
}
/**
* The Instances an entry shows that carry a Runs on pick of its own: every
* reader of an Instance's Runs on walks these, so which Instances show a
* pick, and what it holds, is decided in one place. A Same as pair of two
* Instances has one, on the row shown for both; the folded row has none.
*/
function instancesWithPick(draft, entryKey) {
	return instancesOf(draft, entryKey).filter((placed) => showsRunsOn(placed.instance.runsOn));
}
/**
* The Instances with a pick that the add writes from an entry: on its
* Instances step while that step is shown, and not dropped. Which Instances a
* review keeps, and so where a surface is taken, what an add sends and which
* entries it names, is read from this alone.
*/
function keptInstances(draft, entryKey, scope) {
	const shown = new Set(shownRows(draft, entryKey).filter((row) => row.step === "instances").map((row) => row.rowId));
	return instancesWithPick(draft, entryKey).filter((placed) => shown.has(placed.instance.rowId) && rowEffective(draft, rowOf(draft, entryKey, placed.instance.rowId), scope) !== "drop");
}
function instanceOf(draft, entryKey, rowId) {
	const found = instancesWithPick(draft, entryKey).find((placed) => placed.instance.rowId === rowId);
	if (found === void 0) throw new TypeError(`no Instance ${rowId} on ${entryKey}`);
	return found;
}
function instanceOfValue(draft, entryKey, valueId) {
	return instancesWithPick(draft, entryKey).find((placed) => runsOnValueId(placed.instance.rowId) === valueId);
}
function placementAside(draft, entryKey, candidateId) {
	return workOf(draft, entryKey).placementsAside.get(candidateId) ?? false;
}
function withAside(draft, entryKey, candidateId, aside) {
	return withWork(draft, entryKey, (work) => ({
		...work,
		placementsAside: recorded(work.placementsAside, candidateId, aside, false, (left, right) => left === right)
	}));
}
/** The values given a surface for an Environment or a Core Infrastructure in this review, on whichever entry, or null where none were. */
function surfaceValues(draft, namingKey, cloudResourceKey) {
	const values = draft.namedSurfaces.get(surfaceHandle(namingKey, cloudResourceKey));
	return values === void 0 ? null : new Map(values.map((value) => [value.expression, value.value]));
}
/** The Instance's placement on a surface that needs a name, or null where its placement needs none. */
function placementNaming(draft, entryKey, rowId) {
	const placed = instanceOf(draft, entryKey, rowId);
	const needsName = placed.instance.runsOn.needsName;
	if (needsName === void 0) return null;
	const values = surfaceValues(draft, placed.namingKey, needsName.cloudResourceKey);
	const resolved = values === null ? null : resolveSurfaceNames(needsName.surface, values);
	const named = resolved?.ok === true ? resolved.name : null;
	const chosen = pickChosen(draft, entryKey, runsOnValueId(rowId));
	const answered = chosen !== null && (named !== null || !sameKeys(chosen, [needsName.cloudResourceKey]));
	return {
		needsName,
		environmentKey: placed.environmentKey,
		named,
		answered,
		setAside: placementAside(draft, entryKey, needsName.candidateId)
	};
}
/** The surfaces whose name is still a template an Instance's Runs on can name (`TemplatedSurface`), its own first. */
function templatedSurfacesFor(draft, entryKey, rowId) {
	const placed = instanceOf(draft, entryKey, rowId);
	const own = placed.instance.runsOn.needsName;
	const others = new Map(draft.entries.flatMap((entry) => instancesWithPick(draft, entry.entryKey)).flatMap((other) => {
		const needsName = other.instance.runsOn.needsName;
		if (needsName === void 0 || other.namingKey !== placed.namingKey || needsName.cloudResourceKey === own?.cloudResourceKey) return [];
		return executionSurfaceHosts(needsName.surface.sourceKind, needsName.surface.resourceType) === "many" ? [[needsName.cloudResourceKey, needsName.surface]] : [];
	}));
	return [...own === void 0 ? [] : [{
		cloudResourceKey: own.cloudResourceKey,
		surface: own.surface,
		own: true
	}], ...[...others].map(([cloudResourceKey, surface]) => ({
		cloudResourceKey,
		surface,
		own: false
	}))];
}
/**
* A surface whose name is still a template, named from an Instance's Runs on:
* its own placement's surface where no other is given, or another this review
* stages for its Environment (`templatedSurfacesFor`); a second naming edits
* the values. The values are one answer across the review, for its
* Environment, on whichever entry lists an Instance placed there. The name is
* this Instance's Runs on, taking back any other choice made for it on this
* entry, and every other Instance of the Environment discovery placed there
* starts at it too, whichever entry lists it, unless its pick was already
* answered or its placement set aside, which stand. Naming takes back setting
* aside this entry's placements on that surface; another entry's stand.
* Refused, leaving the draft as it was, unless the values build a name the
* surface can carry; the dialog confirms only then.
*/
function nameSurface(draft, entryKey, rowId, values, cloudResourceKey) {
	const namingKey = instanceOf(draft, entryKey, rowId).namingKey;
	const templated = templatedSurfacesFor(draft, entryKey, rowId);
	const target = cloudResourceKey === void 0 ? templated.find((surface) => surface.own) : templated.find((surface) => surface.cloudResourceKey === cloudResourceKey);
	if (target === void 0) throw new TypeError(`${rowId} on ${entryKey} has no surface ${cloudResourceKey ?? "of its own"} to name`);
	if (!resolveSurfaceNames(target.surface, values).ok) return draft;
	const given = [...values].map(([expression, value]) => ({
		expression,
		value
	}));
	return withPick(instancesWithPick(draft, entryKey).filter((other) => other.namingKey === namingKey && other.instance.runsOn.needsName?.cloudResourceKey === target.cloudResourceKey).reduce((next, other) => other.instance.runsOn.needsName === void 0 ? next : withAside(next, entryKey, other.instance.runsOn.needsName.candidateId, false), {
		...draft,
		namedSurfaces: recorded(draft.namedSurfaces, surfaceHandle(namingKey, target.cloudResourceKey), given, null, () => false)
	}), entryKey, runsOnValueId(rowId), [target.cloudResourceKey]);
}
/**
* Ignore placement in the name dialog: the placement is set aside until its
* template changes, and the pick shows it needs a name again, with no choice
* of its own.
*/
function setPlacementAside(draft, entryKey, rowId) {
	const needsName = instanceOf(draft, entryKey, rowId).instance.runsOn.needsName;
	if (needsName === void 0) throw new TypeError(`${rowId} on ${entryKey} has no placement that needs a name`);
	return withPick(withAside(draft, entryKey, needsName.candidateId, true), entryKey, runsOnValueId(rowId), null);
}
/**
* The Instances of an entry whose Runs on still shows "Needs a name": a
* placement on a surface that needs a name, neither named, set aside, nor
* answered with another choice, on an Instance the entry shows and keeps. It
* counts as a row to decide and does not stop the entry being confirmed;
* Confirm names each.
*/
function unresolvedPlacements(draft, entryKey) {
	return keptInstances(draft, entryKey).flatMap((placed) => {
		const { instance } = placed;
		const needsName = instance.runsOn.needsName;
		if (needsName === void 0) return [];
		const naming = placementNaming(draft, entryKey, instance.rowId);
		return naming === null || naming.setAside || naming.answered ? [] : [{
			rowId: instance.rowId,
			deployedName: instance.deployedName,
			environmentKey: placed.environmentKey,
			cloudResourceKey: needsName.cloudResourceKey
		}];
	});
}
/**
* What a Runs on pick offers under "Other Execution Surfaces", beside what
* its sources name: each committed surface it can take, leaving out one that
* hosts one Instance and is taken for another (`surfaceTakenFor`); a surface
* not committed only where the Instance's own staged placement names it, as
* the add can write only that (`placementsRequest`); and each surface named
* for its Environment in this review, of a kind that hosts many, by the name
* its values build. The surface the Instance's own placement needs named is
* offered only once named, by the name its values build: until then the add
* has no name to write it by (`nameSurface` is its one way in).
*/
function runsOnChoices(draft, entryKey, rowId) {
	const placed = instanceOf(draft, entryKey, rowId);
	const value = placed.instance.runsOn;
	const needsName = value.needsName;
	const chosen = pickChosen(draft, entryKey, runsOnValueId(rowId)) ?? [];
	const named = needsName === void 0 ? null : namedSurfaceChoice(draft, placed.namingKey, needsName.cloudResourceKey, needsName.surface);
	const writable = value.choices.flatMap((choice) => {
		if (choice.key === needsName?.cloudResourceKey) return named === null ? [] : [named];
		const surface = draft.surfaces.find((found) => found.cloudResourceKey === choice.key);
		if (surface === void 0) return (value.discovered ?? []).includes(choice.key) ? [choice] : [];
		return surfaceTakenFor(surface, placed.instance.key, chosen.includes(choice.key), () => placedElsewhere(draft, placed, choice.key)) ? [] : [choice];
	});
	const own = named === null || writable.some((choice) => choice.key === named.key) ? [] : [named];
	const offered = new Set([...writable, ...own].map((choice) => choice.key));
	const shared = sharedSurfacesNamed(draft, placed.namingKey).filter((surface) => !offered.has(surface.key));
	const added = addedSurfaceChoices(draft, placed.namingKey).filter((surface) => !offered.has(surface.key) && !shared.some((other) => other.key === surface.key) && !addedSurfaceTaken(draft, placed, surface.key, chosen.includes(surface.key)));
	const confirmed = confirmedSurfaceChoices(draft, placed, chosen).filter((surface) => !offered.has(surface.key) && !shared.some((other) => other.key === surface.key) && !added.some((other) => other.key === surface.key));
	return [
		...writable,
		...own,
		...shared,
		...added,
		...confirmed
	];
}
/**
* The surfaces another entry stages, not yet committed, that an
* Environment's Instance can be placed on: each Execution Surface an entry's
* Infrastructure step keeps, while that entry is confirmed, or once this pick
* chose it, by the name and kind that step draws, never a name that is still
* a template. The add carrying that entry commits the surface before the
* Environment's plan places the Instance, so the choice is sent as one of a
* committed surface (`placementsRequest`), and the Instance's entry waits on
* that entry (`entriesNamed`). A Core Infrastructure's Instance is placed by
* the plan that writes the surface, so it is offered none.
*/
function confirmedSurfaceChoices(draft, placed, chosen) {
	if (placed.environmentKey === null) return [];
	const taken = (key, typeName) => !chosen.includes(key) && executionSurfaceHostsOfLabel(typeName) !== "many" && placedElsewhere(draft, placed, key);
	const committed = new Set(draft.surfaces.map((surface) => surface.cloudResourceKey));
	return draft.entries.flatMap((entry) => {
		if (entry.kind !== "repository" || !stepsOf(draft, entry.entryKey).includes("infrastructure")) return [];
		const confirmed = isConfirmed(draft, entry.entryKey);
		return (entry.steps.infrastructure?.groups ?? []).flatMap((group) => group.surfaces).flatMap((surface) => surface.committed || committed.has(surface.key) || surface.handAddedKey !== null || isTemplatedName(surface.name) || surfaceDropped(draft, surface.key) || !confirmed && !chosen.includes(surface.key) || taken(surface.key, surface.typeName) ? [] : [{
			key: surface.key,
			name: surface.name,
			detail: `${surface.typeName}, confirmed on ${entryTitle(draft, entry)}`
		}]);
	});
}
/**
* Everything an Instance's Runs on pick offers: the surfaces its sources name
* that it can show, and every one `runsOnChoices` gives, once each. A surface
* that needs a name is offered only by the name its values build, once named,
* which `runsOnChoices` alone gives; a source naming it before then is not.
* The pick draws these, and the line under the Instance asks which of them a
* parked name could be.
*/
function runsOnPickChoices(draft, entryKey, rowId) {
	const value = pickValueOf(draft, entryKey, runsOnValueId(rowId));
	const needsName = placementNaming(draft, entryKey, rowId)?.needsName.cloudResourceKey;
	const read = /* @__PURE__ */ new Set([
		...value.team ?? [],
		...value.local ?? [],
		...value.discovered ?? []
	]);
	return [...value.choices.filter((choice) => read.has(choice.key) && choice.key !== needsName), ...runsOnChoices(draft, entryKey, rowId)].filter((choice, index, all) => all.findIndex((other) => other.key === choice.key) === index);
}
/** A surface named for an Environment in this review, offered by the name its values build; null until its values build one. */
function namedSurfaceChoice(draft, namingKey, cloudResourceKey, surface) {
	const values = surfaceValues(draft, namingKey, cloudResourceKey);
	const resolved = values === null ? null : resolveSurfaceNames(surface, values);
	if (resolved?.ok !== true) return null;
	return {
		key: cloudResourceKey,
		name: resolved.name,
		detail: `${executionSurfaceLabel(surface.sourceKind, surface.resourceType) ?? surface.resourceType}, named in this review`
	};
}
/** Whether another Instance this review keeps runs on a surface, as its pick is chosen. */
function placedElsewhere(draft, placed, cloudResourceKey) {
	return draft.entries.some((entry) => keptInstances(draft, entry.entryKey).some((other) => other.instance.key !== placed.instance.key && (pickChosen(draft, entry.entryKey, runsOnValueId(other.instance.rowId)) ?? []).includes(cloudResourceKey)));
}
/**
* The surfaces named for an Environment in this review, on any entry, that
* can take another Instance: of a kind that hosts many, with values that
* build a name, offered by that name.
*/
function sharedSurfacesNamed(draft, namingKey) {
	return [...new Map(draft.entries.flatMap((entry) => instancesWithPick(draft, entry.entryKey)).flatMap((placed) => {
		const needsName = placed.instance.runsOn.needsName;
		return needsName === void 0 || placed.namingKey !== namingKey ? [] : [[needsName.cloudResourceKey, needsName.surface]];
	}))].flatMap(([cloudResourceKey, surface]) => {
		if (executionSurfaceHosts(surface.sourceKind, surface.resourceType) !== "many") return [];
		const named = namedSurfaceChoice(draft, namingKey, cloudResourceKey, surface);
		return named === null ? [] : [named];
	}).sort((left, right) => left.name.localeCompare(right.name));
}
/** What the add is sent of a surface added by hand, without what it is for. */
function addedSurfaceSent(added) {
	if (added === void 0) throw new TypeError("a surface added by hand is held under its handle");
	return {
		name: added.name,
		provider: added.type.provider,
		resourceType: added.type.resourceType
	};
}
/** The surfaces added by hand in this review for an Environment or a Core Infrastructure, offered by their names. */
/** Whether a surface added by hand hosts one Instance and another Instance runs on it, where this one does not. */
function addedSurfaceTaken(draft, placed, cloudResourceKey, chosenHere) {
	const added = [...draft.addedSurfaces.values()].find((found) => found.cloudResourceKey === cloudResourceKey);
	if (added === void 0 || chosenHere || executionSurfaceHosts("terraform", added.type.resourceType) !== "one") return false;
	return placedElsewhere(draft, placed, cloudResourceKey);
}
function addedSurfaceChoices(draft, namingKey) {
	return [...draft.addedSurfaces].flatMap(([handle, added]) => handle === surfaceHandle(namingKey, added.cloudResourceKey) ? [{
		key: added.cloudResourceKey,
		name: added.name,
		detail: `${added.type.label}, added in this review`
	}] : []);
}
/**
* Why a surface added by hand under this name and type cannot be: a name
* nothing can key, or one already in the topology, as the add would refuse
* it; null where it can.
*/
function addedSurfaceProblem(draft, name, type) {
	if (isTemplatedName(name)) return "That name is still a template; give the name it resolves to";
	const key = handCloudResourceKeyV1({
		provider: type.provider,
		resourceType: type.resourceType,
		name
	});
	if (key === null) return "That name has nothing to key a surface by";
	if (draft.surfaces.some((surface) => surface.cloudResourceKey === key)) return `A ${type.label} named ${name} is already in your topology`;
	const alike = [...draft.addedSurfaces.values()].find((added) => added.cloudResourceKey === key && added.name !== name);
	if (alike !== void 0) return `${alike.name}, added in this review, is the same ${type.label} to your topology; choose it, or give a name that differs by more than case or punctuation`;
	return null;
}
/**
* Something new, from an Instance's Runs on dialog: a surface added by hand,
* for the Instance's Environment or Core Infrastructure, which the add writes
* with operator provenance and places the Instance on; nothing is written
* before the add. It is this Instance's Runs on, and offered to every other
* Instance there. Refused, leaving the draft as it was, where the add would
* refuse it (`addedSurfaceProblem`).
*/
function addSurface(draft, entryKey, rowId, name, type) {
	const placed = instanceOf(draft, entryKey, rowId);
	const key = handCloudResourceKeyV1({
		provider: type.provider,
		resourceType: type.resourceType,
		name
	});
	if (key === null || addedSurfaceProblem(draft, name, type) !== null) return draft;
	const addedSurfaces = new Map(draft.addedSurfaces);
	addedSurfaces.set(surfaceHandle(placed.namingKey, key), {
		cloudResourceKey: key,
		name,
		type
	});
	return choosePick({
		...draft,
		addedSurfaces
	}, entryKey, runsOnValueId(rowId), [key]);
}
/**
* The steps an entry shows, in order. A Repository shows no Pipelines step
* while Pipelines is confirmed no, no Infrastructure step unless
* infrastructure as code is confirmed yes, and nothing but What it holds and
* Confirm while set aside; a step with nothing in it is null in the
* projection and not shown.
*/
function stepsOf(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (entry.kind === "application") return ["nameAndEnvironments", "confirm"];
	return repositoryStepsShown(entry, entryAnswers(draft, entryKey));
}
/** The step an entry is on: where it was left, or its first, or its first where that step is no longer shown. */
function stepOf(draft, entryKey) {
	const steps = stepsOf(draft, entryKey);
	const left = draft.steps.get(entryKey);
	return left !== void 0 && steps.includes(left) ? left : steps[0] ?? "confirm";
}
/** How many rows on a step are rows to decide, as the daemon counts them; Confirm has none. */
function stepToDecide(draft, entryKey, step) {
	const entry = entryOf(draft, entryKey);
	if (step === "confirm") return 0;
	if (entry.kind === "application") return step === "nameAndEnvironments" ? entry.steps.nameAndEnvironments.toDecide : 0;
	if (step === "nameAndEnvironments") return 0;
	const byJobs = step === "instances" && !stepsOf(draft, entryKey).includes("pipelines") ? entry.steps.instances?.toDecideByJobs ?? 0 : 0;
	return (entry.steps[step]?.toDecide ?? 0) + byJobs;
}
/** Rows to decide over the steps the entry shows. */
function entryToDecide(draft, entryKey) {
	return stepsOf(draft, entryKey).reduce((total, step) => total + stepToDecide(draft, entryKey, step), 0);
}
/** Whether anything on a step was changed from where it started: a row, a name, a pick, a rename, a name removed, a surface named or a placement set aside. */
function stepChanged(draft, entryKey, step) {
	const work = workOf(draft, entryKey);
	if (step === "whatItHolds" && work.answers !== void 0) return true;
	if (step === "nameAndEnvironments" && (work.production.size > 0 || work.placeholderNames.size > 0 || work.addedEnvironments.length > 0)) return true;
	if (liveMergedWork(draft, entryKey).some(([, merged]) => rowOf(draft, entryKey, merged.shown).step === step)) return true;
	if (step === "instances" && placementsShown(draft, entryKey).some(([, shown]) => shown.changed)) return true;
	if (valuesOf(draft, entryKey).some((value) => value.step === step && (work.names.has(value.valueId) || work.picks.has(value.valueId)))) return true;
	return rowsOf(draft, entryKey).some((row) => row.step === step && (work.choices.has(row.rowId) || work.sameAs.has(row.rowId) || sameAsPair(draft, row) !== null || namesRemoved(draft, row).size > 0));
}
/**
* A count of rows to decide in words. They are rows where the sources
* disagree, worth a look rather than each needing an act (Confirm takes what
* is selected), so they read as rows to check.
*/
function toDecideWords(count) {
	return count === 0 ? "All agree" : `${String(count)} to check`;
}
/**
* A step's badge on the rail: "Set aside" on What it holds while set aside,
* "Changed" on a step where something was changed from where it started, and
* otherwise its rows to decide. Confirm's is the count of what confirming
* records, which only the preview knows.
*/
function stepBadge(draft, entryKey, step) {
	if (step === "confirm") return void 0;
	if (step === "whatItHolds" && isSetAside(draft, entryKey)) return "Set aside";
	if (stepChanged(draft, entryKey, step)) return "Changed";
	return toDecideWords(stepToDecide(draft, entryKey, step));
}
/**
* What stops an entry being confirmed: each answer still awaited; an
* Application pick that offers no None (the repository holds a logical
* Service, which the daemon would refuse under no Application) with none
* chosen, or with every Application it names dropped on its own entry; and
* each entry it names that is not confirmed, whose writes its own
* need. So the add only ever carries entries it can write, in whatever order
* they were confirmed.
*/
function entryBlockers(draft, entryKey) {
	return blockersWithin(draft, entryKey, /* @__PURE__ */ new Set());
}
/**
* `entryBlockers`, passing over the entries already being asked about, so
* entries naming each other end rather than recur. Entries naming each other,
* as placeholders joined by one new name do, are confirmed together: one not
* yet confirmed passes over waiting for the others, so it can be confirmed
* first, and once it is it waits for each of them, as the rail then says,
* until the last is confirmed and all of them are, and the add carries them
* all.
*/
function blockersWithin(draft, entryKey, asking) {
	const entry = entryOf(draft, entryKey);
	const within = /* @__PURE__ */ new Set([...asking, entryKey]);
	let recorded;
	const confirming = () => !(recorded ??= draft.confirmed.get(entryKey) === entryShown(draft, entryKey));
	const needs = entriesNamed(draft, entryKey).filter((named) => !within.has(named) && !confirmedWithin(draft, named, within) && !(confirming() && withEntriesNamed(draft, [named]).includes(entryKey))).map((named) => entryFoldedInto(draft, named) ?? named).filter((waited, index, all) => all.indexOf(waited) === index).map((waited) => {
		const phrase = entryPhrase(draft, entryOf(draft, waited));
		return {
			step: "confirm",
			field: `needs:${waited}`,
			needs: `Needs ${phrase} confirmed`,
			says: `${phrase.charAt(0).toUpperCase()}${phrase.slice(1)} needs to be confirmed in order to save ${entryPhrase(draft, entry)}.`,
			opens: waited
		};
	});
	if (entry.kind === "application") return [...applicationBlockers(draft, entryKey), ...needs];
	const answers = awaitedAnswers(entry.repo, entryAnswers(draft, entryKey)).map((answer) => ({
		step: "whatItHolds",
		field: `answer:${answer}`,
		needs: `${ANSWER_WORDS[answer]} needs an answer`,
		says: `${ANSWER_WORDS[answer]} needs an answer.`
	}));
	const pick = applicationPickOf(draft, entryKey);
	const chosen = pickChosen(draft, entryKey, "whatItHolds:application") ?? [];
	const pickNeeded = pick !== null && !pick.offersNone && chosen.length === 0;
	const dropped = pick === null || pick.offersNone ? [] : chosen.flatMap((key) => {
		const name = droppedApplication(draft, key);
		return name === null ? [] : [name];
	});
	const pickDropped = dropped.length > 0 && dropped.length === chosen.length ? dropped : [];
	return [
		...answers,
		...pickNeeded ? [{
			step: "whatItHolds",
			field: "pick",
			needs: "Application needs a pick",
			says: PICK_NEEDED_SAYS
		}] : [],
		...pickDropped.length > 0 ? [{
			step: "whatItHolds",
			field: "pick",
			needs: "Application needs a pick",
			says: pickDroppedSays(pickDropped)
		}] : [],
		...needs
	];
}
/** The name of an Application dropped on its own entry, as the add would write it; null where it is kept or has no row here. */
function droppedApplication(draft, applicationKey) {
	const row = rowIndex(draft).nodes.get(nodeHandle({
		kind: "application",
		key: applicationKey
	}));
	if (row === void 0 || rowEffective(draft, row) !== "drop") return null;
	const own = draft.entries.find((entry) => entry.kind === "application" && entry.entryKey === row.entryKey);
	return own === void 0 ? row.nodeName ?? applicationKey : applicationCalled(draft, own.entryKey);
}
/** Said beside a pick whose every Application is dropped on its own entry, where the repository's Services need one. */
function pickDroppedSays(names) {
	return `${names.length === 1 ? `The ${listedNames(names)} Application is dropped on its own entry` : `The ${listedNames(names)} Applications are dropped on their own entries`}, and this repository's Services need an Application. Pick another to save this repository to your topology, or choose “Skip for now” and come back to it.`;
}
/** An entry's name as the projection, or an Application added from the rail, gives it, before anything chosen here. */
function entryName(entry) {
	if (entry.kind === "repository") return entry.name;
	const name = entry.steps.nameAndEnvironments.application.name;
	if (name !== null) return name.start;
	return `Unnamed, from ${entry.placeholder?.repoName ?? entry.entryKey}`;
}
/**
* The name the rail, the entry's header and every sentence naming an entry
* give it: an Application's as chosen on its entry (renamed, or a
* placeholder's once given), and a Repository's as listed.
*/
function entryTitle(draft, entry) {
	return entry.kind === "application" ? applicationCalled(draft, entry.entryKey) : entryName(entry);
}
/** An Application as its entry calls it now: the name chosen for it, or, while a placeholder has none, the name the rail lists it under. */
function applicationCalled(draft, entryKey) {
	const named = applicationNameChosen(draft, entryKey).trim();
	return named === "" ? entryName(entryOf(draft, entryKey)) : named;
}
/**
* What the rail says stops an entry: what it asks of the entry itself, and
* what it waits for of another entry only once it was confirmed, still
* showing what it was confirmed with. Before then, waiting is said on its
* Confirm step, and every entry naming an Application nobody has confirmed
* yet saying so would hide what each still has to decide.
*/
function railBlockers(draft, entryKey) {
	const confirmedAsShown = draft.confirmed.get(entryKey) === entryShown(draft, entryKey);
	return entryBlockers(draft, entryKey).filter((blocker) => blocker.opens === void 0 || confirmedAsShown);
}
/** What an entry still needs, in a few words: what stops it, else that it is set aside, else its rows to decide. */
function entryNeeds(draft, entryKey) {
	const blockers = railBlockers(draft, entryKey);
	if (blockers.length > 0) return blockers.map((blocker) => blocker.needs).join(", ");
	if (isSetAside(draft, entryKey)) return "Set aside";
	const entry = entryOf(draft, entryKey);
	const words = toDecideWords(entryToDecide(draft, entryKey));
	return entry.kind === "repository" && !entry.repo.committed ? `First discovery: ${words}` : words;
}
function entryState(draft, entryKey) {
	if (isConfirmed(draft, entryKey)) return {
		state: "confirmed",
		detail: isSetAside(draft, entryKey) ? "Confirmed: set aside" : "Confirmed"
	};
	const needs = entryNeeds(draft, entryKey);
	if (draft.current === entryKey) return {
		state: "reviewing",
		detail: `Reviewing: ${needs}`
	};
	if (draft.skipped.has(entryKey)) return {
		state: "skipped",
		detail: `Skipped, still staged: ${needs}`
	};
	if (railBlockers(draft, entryKey).length > 0) return {
		state: "needs_input",
		detail: needs
	};
	if (draft.opened.has(entryKey)) return {
		state: "opened",
		detail: needs
	};
	return {
		state: "not_opened",
		detail: needs
	};
}
/**
* What an entry shows, as the add would write it: each row kept or dropped,
* locked rows included, and a Repository's answers and pick. However it
* changes, on its own entry or by following a node dropped on another, an
* entry shows something else than it was confirmed with.
*/
function entryShown(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	const shown = new Set(stepsOf(draft, entryKey));
	return JSON.stringify({
		rows: [...shownRows(draft, entryKey), ...foldedRows(draft, entryKey).map((folded) => folded.row)].map((row) => {
			const pair = sameAsPair(draft, row);
			return [
				row.entryKey,
				row.rowId,
				rowEffective(draft, row),
				pair === null ? null : [pair.key, pair.chosenOn],
				[...namesRemoved(draft, row)]
			];
		}),
		values: [...valuesOf(draft, entryKey).filter((value) => shown.has(value.step)), ...entriesFoldedInto(draft, entryKey).flatMap((folded) => valuesOf(draft, folded))].map((value) => [
			value.entryKey,
			value.valueId,
			value.kind === "name" ? nameChosen(draft, value.entryKey, value.valueId) : pickChosen(draft, value.entryKey, value.valueId)
		]),
		...entry.kind === "repository" ? { answers: entryAnswers(draft, entryKey) } : {},
		...entry.kind === "application" ? { application: [entryKey, ...entriesFoldedInto(draft, entryKey)].map((carried) => {
			const work = workOf(draft, carried);
			return [
				carried,
				[...work.production],
				[...work.placeholderNames],
				work.addedEnvironments
			];
		}) } : {},
		merged: liveMergedWork(draft, entryKey).map(([handle, work]) => [
			handle,
			work.name ?? null,
			work.production ?? null,
			[...work.removedNames]
		]),
		...shown.has("instances") ? { placements: placementsShown(draft, entryKey).map(([rowId, placement]) => [
			rowId,
			placement.named,
			placement.aside
		]) } : {}
	});
}
/**
* What each Instance an entry shows a pick for shows of its Runs on: the
* values given each surface its pick names or its placement needs named,
* held across entries, whether its placement is set aside, and whether any
* of them, or its Runs on, was changed from where it starts.
*/
function placementsShown(draft, entryKey) {
	return instancesWithPick(draft, entryKey).map(({ instance, namingKey }) => {
		const needsName = instance.runsOn.needsName;
		const named = [.../* @__PURE__ */ new Set([...pickChosen(draft, entryKey, runsOnValueId(instance.rowId)) ?? [], ...needsName === void 0 ? [] : [needsName.cloudResourceKey]])].sort().map((key) => [key, draft.namedSurfaces.get(surfaceHandle(namingKey, key)) ?? null]);
		const aside = needsName !== void 0 && placementAside(draft, entryKey, needsName.candidateId);
		const changed = workOf(draft, entryKey).picks.has(runsOnValueId(instance.rowId)) || aside || named.some(([, values]) => values !== null);
		return [instance.rowId, {
			named,
			aside,
			changed
		}];
	});
}
/**
* Whether an entry is confirmed: it was, it still shows what it showed then,
* and nothing stops it now. An entry confirmed before one it names had its
* own confirmation taken back waits for it again, and is not added meanwhile.
*/
function isConfirmed(draft, entryKey) {
	return confirmedWithin(draft, entryKey, /* @__PURE__ */ new Set());
}
function confirmedWithin(draft, entryKey, asking) {
	const host = entryFoldedInto(draft, entryKey);
	if (host !== null) return confirmedWithin(draft, host, asking);
	const confirmed = draft.confirmed.get(entryKey);
	return confirmed !== void 0 && confirmed === entryShown(draft, entryKey) && blockersWithin(draft, entryKey, asking).length === 0;
}
/** An entry named in a sentence: "the analytics-worker repository", "the Internal Tools Application". */
function entryPhrase(draft, entry) {
	return entry.kind === "repository" ? `the ${entryTitle(draft, entry)} repository` : `the ${entryTitle(draft, entry)} Application`;
}
/**
* Whether an entry written only by its own entry is not confirmed: an
* Application discovery proposed, or one added on the rail, that the add
* would not yet write. A committed one is written already.
*/
function awaitsConfirmation(draft, entryKey) {
	const entry = draft.entries.find((candidate) => candidate.entryKey === entryKey);
	if (entry === void 0 || isConfirmed(draft, entryKey)) return false;
	return entry.kind === "application" ? !entry.steps.nameAndEnvironments.application.committed : !entry.repo.committed;
}
/** Opens an entry, on the step it was left on, or a given one. A skipped entry opened again resumes. */
function openEntry(draft, entryKey, step) {
	entryOf(draft, entryKey);
	const skipped = new Set(draft.skipped);
	skipped.delete(entryKey);
	const steps = new Map(draft.steps);
	if (step !== void 0) steps.set(entryKey, step);
	return {
		...draft,
		current: entryKey,
		opened: /* @__PURE__ */ new Set([...draft.opened, entryKey]),
		skipped,
		steps
	};
}
/** Goes to a step of the entry on screen. Opening a step confirms nothing. */
function goToStep(draft, step) {
	if (draft.current === null) return draft;
	const steps = new Map(draft.steps);
	steps.set(draft.current, step);
	return {
		...draft,
		steps
	};
}
/** The step after or before the one on screen, or undefined at either end. */
function adjacentStep(draft, by) {
	if (draft.current === null) return void 0;
	const steps = stepsOf(draft, draft.current);
	return steps[steps.indexOf(stepOf(draft, draft.current)) + by];
}
/** The entries the rail lists: every entry but one folded into another by a Same as. */
function railEntries(draft) {
	return draft.entries.filter((entry) => entryFoldedInto(draft, entry.entryKey) === null);
}
/** The rail's entries in order, starting after the one on screen and wrapping to the top. */
function fromCurrent(draft) {
	const listed = railEntries(draft);
	const at = listed.findIndex((entry) => entry.entryKey === draft.current);
	return [...listed.slice(at + 1), ...listed.slice(0, Math.max(at, 0))];
}
/**
* Where "Skip for now" goes: the next entry in rail order, wrapping to the
* top, that is not confirmed, so it can reach one skipped earlier. Undefined
* where there is none, and Skip for now is then not offered.
*/
function skipTarget(draft) {
	return fromCurrent(draft).find((entry) => !isConfirmed(draft, entry.entryKey))?.entryKey;
}
/** Leaves the entry on screen for later, recording nothing about it. */
function skipEntry(draft) {
	const target = skipTarget(draft);
	if (draft.current === null || target === void 0) return draft;
	return openEntry({
		...draft,
		skipped: /* @__PURE__ */ new Set([...draft.skipped, draft.current])
	}, target);
}
/**
* Where confirming goes, and where Next goes from a confirmed entry: the next
* entry on the rail after the one on screen, wrapping to the top, that is
* neither confirmed nor skipped. Whether an entry was opened plays no part,
* since the rail does not show it as a reason to pass one over. Undefined
* where none is left, and confirming then offers the add.
*/
function confirmTarget(draft) {
	return fromCurrent(draft).find((entry) => !isConfirmed(draft, entry.entryKey) && !draft.skipped.has(entry.entryKey))?.entryKey;
}
/**
* Confirms the entry on screen, and opens where confirming goes, if anywhere.
* Refused while anything stops it. Where it stays, the add is offered only if
* the entry is now confirmed: one waiting for an entry it is confirmed with
* is not yet.
*/
function confirmEntry(draft) {
	const current = draft.current;
	if (current === null || entryBlockers(draft, current).length > 0) return draft;
	const confirmed = {
		...draft,
		confirmed: new Map([...draft.confirmed, [current, entryShown(draft, current)]])
	};
	const target = confirmTarget(confirmed);
	return target === void 0 ? confirmed : openEntry(confirmed, target);
}
/**
* The Confirm step's acts for an entry on screen. Not confirmed: Skip for now,
* where it goes anywhere, and Confirm naming it. Confirmed: Undo confirm, and
* Next naming where confirming would have gone, or the add where every entry
* is confirmed or skipped.
*/
function confirmActs(draft, entryKey) {
	const entry = entryOf(draft, entryKey);
	if (!isConfirmed(draft, entryKey)) return {
		confirmed: false,
		secondary: skipTarget(draft) === void 0 ? void 0 : "Skip for now",
		primary: {
			kind: "confirm",
			label: `Confirm ${entryTitle(draft, entry)}`
		}
	};
	const target = confirmTarget(draft);
	return {
		confirmed: true,
		secondary: "Undo confirm",
		primary: target === void 0 ? {
			kind: "add",
			label: ADD_CONFIRMED_LABEL
		} : {
			kind: "next",
			label: `Next: ${entryTitle(draft, entryOf(draft, target))}`,
			entryKey: target
		}
	};
}
/**
* Takes back the confirmation of the entry on screen, and nothing else: it
* stays open, on the same step, with every decision on it as it was.
*/
function undoConfirm(draft) {
	const current = draft.current;
	if (current === null || !draft.confirmed.has(current)) return draft;
	const confirmed = new Map(draft.confirmed);
	confirmed.delete(current);
	return {
		...draft,
		confirmed
	};
}
/**
* The entries an entry's own writes need in the same add: the one writing an
* Application its pick chooses, or a node a row it keeps depends on, where
* that is not committed and so is written only by its own entry; and the one
* whose drop locks a row of it, since that drop decides the row only where
* its entry is added too. Only rows on the steps the entry shows count, so a
* row its answers leave out names nothing. A placeholder also names each entry
* of the Application it joins (`joinedWith`): one added from the rail, or
* another placeholder of that name, so one Application is added once, with
* every Environment landing under it; and a committed one's own entry, whose
* rows decide which names are free under it, as a drop there frees one. An
* add carrying the entry without
* them would write something else than it shows, so its preview carries them
* and it waits for them to be confirmed (`entryBlockers`).
*/
function entriesNamed(draft, entryKey) {
	const nodes = rowIndex(draft).nodes;
	const named = /* @__PURE__ */ new Set();
	const uncommitted = (node) => {
		const row = nodes.get(nodeHandle(node));
		if (row !== void 0 && !row.committed && row.entryKey !== entryKey) named.add(row.entryKey);
	};
	const entry = entryOf(draft, entryKey);
	if (entry.kind === "repository") for (const key of pickChosen(draft, entryKey, "whatItHolds:application") ?? []) uncommitted({
		kind: "application",
		key
	});
	if (entry.kind === "application" && entry.placeholder !== void 0) for (const joined of joinedWith(draft, entryKey)) named.add(joined);
	for (const row of shownRows(draft, entryKey)) {
		const lock = rowLock(draft, row);
		if (lock?.kind === "follows_node" && lock.node.entryKey !== entryKey) named.add(lock.node.entryKey);
		if (rowEffective(draft, row) === "keep") for (const dependency of row.dependsOn) uncommitted(dependency);
	}
	for (const { instance, namingKey } of keptInstances(draft, entryKey)) for (const key of pickChosen(draft, entryKey, runsOnValueId(instance.rowId)) ?? []) if (!draft.namedSurfaces.has(surfaceHandle(namingKey, key))) uncommitted({
		kind: "execution_surface",
		key
	});
	return draft.entries.filter((candidate) => named.has(candidate.entryKey)).map((candidate) => candidate.entryKey);
}
/** An entry with what it names and every entry they name in turn, in rail order. */
function withEntriesNamed(draft, entryKeys) {
	const carried = /* @__PURE__ */ new Set();
	const visit = (key) => {
		if (carried.has(key)) return;
		carried.add(key);
		for (const named of [...entriesNamed(draft, key), ...entriesFoldedInto(draft, key)]) visit(named);
	};
	for (const key of entryKeys) visit(key);
	return draft.entries.filter((entry) => carried.has(entry.entryKey)).map((entry) => entry.entryKey);
}
/**
* What the add, or one entry's preview, sends: each entry in `entryKeys`
* with its token and what was changed on it. A row is dropped where it is
* dropped as the add would write it, which counts a node dropped on another
* entry only where that entry is in the same add, as the add does; a row
* that starts at Drop and is kept is sent as kept.
*/
function entriesRequest(draft, entryKeys) {
	const scope = new Set(entryKeys);
	const carried = draft.entries.filter((entry) => scope.has(entry.entryKey));
	const projected = carried.filter((entry) => !draft.created.has(entry.entryKey));
	const rows = projected.flatMap((entry) => rowsOf(draft, entry.entryKey));
	const handle = (row) => ({
		entryKey: row.entryKey,
		rowId: row.rowId
	});
	const applications = carried.filter((entry) => entry.kind === "application");
	return {
		entries: projected.map((entry) => ({
			kind: entry.kind,
			entryKey: entry.entryKey,
			projectionToken: entry.projectionToken
		})),
		drops: rows.filter((row) => row.aggregate === null && rowEffective(draft, row, scope) === "drop").map(handle),
		keeps: rows.filter((row) => {
			if (row.kept.start !== "drop" || row.line !== null || row.aggregate !== null) return false;
			const effective = rowEffective(draft, row, scope);
			return effective === "keep" || effective === "withdrawn" && shownRows(draft, row.entryKey).includes(row);
		}).map(handle),
		repoDecisions: carried.flatMap((entry) => {
			if (entry.kind !== "repository") return [];
			const answers = entryAnswers(draft, entry.entryKey);
			const holds = Object.fromEntries(Object.entries(answers).filter((pair) => pair[1] !== null));
			return [{
				unitKey: entry.entryKey,
				holds
			}];
		}),
		applicationPicks: carried.flatMap((entry) => {
			const changed = entry.kind === "repository" ? workOf(draft, entry.entryKey).picks.get(APPLICATION_PICK) : void 0;
			return changed === void 0 || applicationPickOf(draft, entry.entryKey) === null ? [] : [{
				repoKey: entry.entryKey,
				applicationKeys: [...changed]
			}];
		}),
		placeholderNames: applications.flatMap((entry) => {
			const name = entry.placeholder === void 0 ? null : placeholderNameSent(draft, entry.entryKey);
			return entry.placeholder === void 0 || name === null ? [] : [{
				repoKey: entry.placeholder.repoKey,
				name
			}];
		}),
		names: applications.filter((entry) => !draft.created.has(entry.entryKey)).flatMap((entry) => shownRows(draft, entry.entryKey).flatMap((row) => {
			if (row.node === null || entry.placeholder !== void 0 && row.node.kind === "application") return [];
			const node = mergedNode(draft, row);
			if (node.shown !== row || rowEffective(draft, row, scope) === "drop") return [];
			const chosen = node.handle === null ? workOf(draft, entry.entryKey).names.get(nameValueId(row.rowId)) : mergedWorkOf(draft, node)?.name;
			return chosen === void 0 ? [] : [{
				entryKey: entry.entryKey,
				rowId: row.rowId,
				name: chosen
			}];
		})),
		production: applications.flatMap((entry) => shownRows(draft, entry.entryKey).flatMap((row) => {
			if (row.node?.kind !== "environment") return [];
			const node = mergedNode(draft, row);
			if (node.shown !== row || rowEffective(draft, row, scope) === "drop") return [];
			if (node.handle === null) {
				const answer = workOf(draft, entry.entryKey).production.get(row.rowId);
				return answer === void 0 ? [] : [{
					environmentKey: row.node.key,
					production: answer
				}];
			}
			const production = productionChosen(draft, entry.entryKey, row.rowId);
			return [...new Set(node.rows.flatMap((one) => one.node === null ? [] : [one.node.key]))].map((environmentKey) => ({
				environmentKey,
				production
			}));
		})),
		addedEnvironments: applications.flatMap((entry) => {
			if (addedUnder(draft, entry.entryKey) === null || applicationDropped(draft, entry.entryKey, scope)) return [];
			return addedEnvironmentsOf(draft, entry.entryKey).filter((environment) => environment.choice === "keep" && environment.name.trim() !== "").map((environment) => ({
				applicationKey: entry.entryKey,
				name: environment.name.trim(),
				production: environment.production
			}));
		}),
		createdApplications: applications.flatMap((entry) => {
			const name = draft.created.get(entry.entryKey);
			return name === void 0 ? [] : [{
				applicationKey: entry.entryKey,
				name
			}];
		}),
		edits: [],
		...placementsRequest(draft, carried, scope),
		sameAs: carried.flatMap((entry) => [...workOf(draft, entry.entryKey).sameAs].flatMap(([rowId, chosen]) => {
			const row = rowOf(draft, entry.entryKey, rowId);
			if (row.candidateId === null || !shownRows(draft, entry.entryKey).includes(row) || rowEffective(draft, row, scope) !== "withdrawn") return [];
			return [{
				candidateId: row.candidateId,
				key: chosen.key,
				...chosen.chosenOn === "committed" ? { takesName: true } : {}
			}];
		})),
		removedAliases: [...new Map(carried.flatMap((entry) => shownRows(draft, entry.entryKey).flatMap((row) => {
			const merged = row.named === null ? null : mergedNode(draft, row);
			const node = merged === null ? null : nodeNames(draft, merged).named;
			if (merged === null || node === null || merged.shown !== row || rowEffective(draft, row, scope) === "drop") return [];
			const repository = entry.kind === "repository" && (node.kind === "service_instance" || node.kind === "cloud_resource") ? entry.entryKey : null;
			return [...namesRemoved(draft, row)].map((alias) => [[
				node.kind,
				node.key,
				alias,
				repository ?? ""
			].join("\0"), {
				kind: node.kind,
				key: node.key,
				alias,
				...repository === null ? {} : { repository }
			}]);
		}))).values()]
	};
}
/**
* What the add sends of each carried entry's Runs on picks, for the Instances
* it shows a pick for and keeps: a pick changed from where it starts to a
* committed surface, to one named for its Environment in this review, or to
* one not committed, which only the entry's own staged placement can name
* (`runsOnChoices`), as a chosen surface; changed to Nowhere, as an Instance
* that runs nowhere, which dismisses what discovery placed it on; each
* surface named that a kept Instance runs on, with its values; and each of
* its placements set aside. Each entry's pick is its own; two entries
* choosing the same for one Instance send it once, as the add takes one
* choice per Instance, with each entry it was chosen on (`chosenOn`), whose
* repository's placement it becomes. A pick left as it starts sends nothing,
* and the daemon confirms it as it starts (`runsOnAsStarted`): a name alone
* places every Instance of its Environment discovery put on that surface.
*/
function placementsRequest(draft, carried, scope) {
	const chosenSurfaces = /* @__PURE__ */ new Map();
	const chosenOn = [];
	const namedSurfaces = /* @__PURE__ */ new Map();
	const setAsidePlacements = /* @__PURE__ */ new Set();
	const runsNowhere = /* @__PURE__ */ new Map();
	const committed = new Set(draft.surfaces.map((surface) => surface.cloudResourceKey));
	for (const entry of carried) {
		const work = workOf(draft, entry.entryKey);
		for (const { instance, environmentKey, coreInfrastructureKey, namingKey } of keptInstances(draft, entry.entryKey, scope)) {
			const namedFor = coreInfrastructureKey !== null ? { coreInfrastructureKey } : { environmentKey: environmentKey ?? namingKey };
			const needsName = instance.runsOn.needsName;
			if (needsName !== void 0 && placementAside(draft, entry.entryKey, needsName.candidateId)) setAsidePlacements.add(needsName.candidateId);
			const chosen = pickChosen(draft, entry.entryKey, runsOnValueId(instance.rowId)) ?? [];
			for (const key of chosen) {
				const values = draft.namedSurfaces.get(surfaceHandle(namingKey, key));
				if (values !== void 0) namedSurfaces.set(surfaceHandle(namingKey, key), {
					...namedFor,
					cloudResourceKey: key,
					values: [...values]
				});
			}
			const changed = work.picks.get(runsOnValueId(instance.rowId));
			if (changed === void 0) continue;
			const [key] = changed;
			const serviceInstanceKey = instance.key;
			const stagedHere = (instance.runsOn.discovered ?? []).includes(key ?? "") || carried.some((other) => keptInstances(draft, other.entryKey, scope).some((found) => found.instance.key === instance.key && (found.instance.runsOn.discovered ?? []).includes(key ?? "")));
			const line = key === void 0 ? null : draft.namedSurfaces.has(surfaceHandle(namingKey, key)) ? {
				serviceInstanceKey,
				namedSurface: {
					...namedFor,
					cloudResourceKey: key
				}
			} : draft.addedSurfaces.has(surfaceHandle(namingKey, key)) ? {
				serviceInstanceKey,
				addedSurface: {
					...addedSurfaceSent(draft.addedSurfaces.get(surfaceHandle(namingKey, key))),
					...namedFor
				}
			} : committed.has(key) ? {
				serviceInstanceKey,
				cloudResourceKey: key
			} : stagedHere ? {
				serviceInstanceKey,
				stagedSurface: { cloudResourceKey: key }
			} : {
				serviceInstanceKey,
				cloudResourceKey: key
			};
			if (line === null) runsNowhere.set(serviceInstanceKey, { serviceInstanceKey });
			else {
				chosenSurfaces.set(JSON.stringify(line), line);
				chosenOn.push({
					serviceInstanceKey,
					entryKey: entry.entryKey
				});
			}
		}
	}
	return {
		chosenSurfaces: [...chosenSurfaces.values()],
		namedSurfaces: [...namedSurfaces.values()],
		setAsidePlacements: [...setAsidePlacements].map((candidateId) => ({ candidateId })),
		runsNowhere: [...runsNowhere.values()],
		chosenOn
	};
}
/** The entries the add carries, in rail order. */
function confirmedKeys(draft) {
	return draft.entries.filter((entry) => isConfirmed(draft, entry.entryKey)).map((entry) => entry.entryKey);
}
/** Whether anything here would be lost by leaving: a change, or a confirmation not yet added. */
function holdsWork(draft) {
	return confirmedKeys(draft).length > 0 || draft.created.size > 0 || draft.namedSurfaces.size > 0 || draft.addedSurfaces.size > 0 || [...draft.work].some(([entryKey, work]) => work.choices.size > 0 || work.answers !== void 0 || work.names.size > 0 || work.picks.size > 0 || work.placementsAside.size > 0 || work.sameAs.size > 0 || work.removedNames.size > 0 || work.production.size > 0 || work.placeholderNames.size > 0 || work.addedEnvironments.length > 0 || liveMergedWork(draft, entryKey).length > 0);
}
var NO_WORK, removedHandle, rowHandle, APPLICATION_PICK, namedHandle, nodeHandle, indexes, declaringAsked, mergedNodes, NO_KEY_SAYS, PLACEHOLDER_NAME_SAYS, ADDED_NAME_SAYS, instanceLists, surfaceHandle, STEP_TITLES, PICK_NEEDED_SAYS, ENTRY_KIND_WORDS, ADD_CONFIRMED_LABEL;
function init_entry_draft() {
	return (init_entry_draft = __esmMin((() => {
		init_src();
		init_repo_answers();
		init_question_shapes();
		NO_WORK = {
			choices: /* @__PURE__ */ new Map(),
			names: /* @__PURE__ */ new Map(),
			picks: /* @__PURE__ */ new Map(),
			placementsAside: /* @__PURE__ */ new Map(),
			sameAs: /* @__PURE__ */ new Map(),
			removedNames: /* @__PURE__ */ new Set(),
			production: /* @__PURE__ */ new Map(),
			placeholderNames: /* @__PURE__ */ new Map(),
			addedEnvironments: [],
			merged: /* @__PURE__ */ new Map()
		};
		removedHandle = (rowId, name) => `${rowId}\u0000${name}`;
		rowHandle = (entryKey, rowId) => `${entryKey}\u0000${rowId}`;
		APPLICATION_PICK = "whatItHolds:application";
		namedHandle = (kind, key) => `${kind}\u0000${key}`;
		nodeHandle = (node) => `${node.kind}\u0000${node.key}`;
		indexes = /* @__PURE__ */ new WeakMap();
		declaringAsked = /* @__PURE__ */ new Set();
		mergedNodes = /* @__PURE__ */ new WeakMap();
		NO_KEY_SAYS = "A name needs at least one letter from a to z or a digit 0 to 9, since its key is made from those.";
		PLACEHOLDER_NAME_SAYS = "Name this Application: pick one you have, or name it yourself.";
		ADDED_NAME_SAYS = "Name the Environment you added, or drop it.";
		instanceLists = /* @__PURE__ */ new WeakMap();
		surfaceHandle = (namingKey, cloudResourceKey) => `${namingKey}\u0000${cloudResourceKey}`;
		STEP_TITLES = {
			whatItHolds: "What it holds",
			pipelines: "Pipelines",
			infrastructure: "Infrastructure",
			instances: "Instances",
			nameAndEnvironments: "Name and Environments",
			confirm: "Confirm"
		};
		PICK_NEEDED_SAYS = "Repositories must belong to an Application. Pick one to save this repository to your topology, or choose “Skip for now” and come back to it.";
		ENTRY_KIND_WORDS = {
			application: "Application",
			repository: "Repository"
		};
		ADD_CONFIRMED_LABEL = "Add confirmed items to your topology";
	})))();
}
export { linkedPlacement as $, deployingJobs as A, sameAsChosen as At, environmentDroppedElsewhere as B, stepOf as Bt, chooseRow as C, rowHandleOf as Ct, confirmedKeys as D, runsOnPickChoices as Dt, confirmEntry as E, rowsOf as Et, entryBlockers as F, shownInstance as Ft, holdsWork as G, toggleNameRemoved as Gt, foldedRows as H, surfaceDropped as Ht, entryFoldedInto as I, showsRunsOn as It, isConfirmed as J, unresolvedPlacements as Jt, init_entry_draft as K, toggleSetAside as Kt, entryOf as L, skipEntry as Lt, entriesFoldedInto as M, setAnswer as Mt, entriesRequest as N, setAsideLabel as Nt, createEntryDraft as O, runsOnValueId as Ot, entryAnswers as P, setPlacementAside as Pt, jobRowId as Q, entryState as R, skipTarget as Rt, chooseProduction as S, rowEffective as St, confirmActs as T, rowOf as Tt, goToStep as U, surfaceValues as Ut, foldedFrom as V, stepsOf as Vt, holdsValue as W, templatedSurfacesFor as Wt, isSetAside as X, isCreated as Y, withEntriesNamed as Yt, isShown as Z, applicationRowOf as _, railEntries as _t, addApplication as a, nameStart as at, chooseName as b, renameCreated as bt, addedEnvironmentsListed as c, namesRemoved as ct, adjacentStep as d, pickChosen as dt, listedOn as et, afterAdd as f, pickValueOf as ft, applicationPickOf as g, productionValueOf as gt, applicationNameChosen as h, productionChosen as ht, STEP_TITLES as i, nameReadingsOf as it, edgeChoice as j, sameAsPair as jt, declaredRowId as k, sameAsChoices as kt, addedField as l, openEntry as lt, applicationDropped as m, placementNaming as mt, APPLICATION_PICK as n, namePlaceholder as nt, addEnvironment as o, nameSurface as ot, applicationCalled as p, pipelineEdgesOf as pt, instancesOf as q, undoConfirm as qt, ENTRY_KIND_WORDS as r, nameProblem as rt, addSurface as s, nameValueId as st, ADD_CONFIRMED_LABEL as t, nameChosen as tt, addedSurfaceProblem as u, otherNamesOf as ut, awaitsConfirmation as v, reloadEntryDraft as vt, chooseSameAs as w, rowLock as wt, choosePick as x, rowChoice as xt, changeAddedEnvironment as y, removeApplication as yt, entryTitle as z, stepBadge as zt };
