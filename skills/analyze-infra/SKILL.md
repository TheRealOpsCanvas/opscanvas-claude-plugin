---
name: analyze-infra
description: "Use when OpsCanvas says repositories are awaiting analysis, or the practitioner asks to analyze their infrastructure repositories: analyzes each one and submits its topology suggestions for review."
---

Analyze the repositories OpsCanvas knows of that are awaiting analysis, so that their topology
suggestions wait for the practitioner's review. The practitioner running this skill is their
agreement to the analysis.

1. Call `topology_discover_list`. If it lists nothing and the practitioner named no repository,
   say nothing is awaiting analysis and stop. An empty list is not nothing to do when the
   practitioner named repositories or paths: on a fresh store OpsCanvas has recorded none yet.
2. Analyze the repositories the practitioner named, or every one the list returns when they
   named none. Say which ones before you start.
3. For each, call `topology_discover_prepare` with its `repoKey`, or with its `path` when the
   practitioner named it and the list does not show it, analyze the evidence it returns, and call
   `topology_discover_submit`, as the list's report describes. Follow that report for running
   several repositories at once, including that each repository is prepared once, by whoever
   submits it.
4. Report, for each repository, whether its suggestions were submitted or what stopped them.
   Submitted suggestions are not topology yet: they wait for the practitioner to confirm them on
   the browser app's Confirm page, at the address `status` reports. Repositories you did not
   analyze stay awaiting analysis.
