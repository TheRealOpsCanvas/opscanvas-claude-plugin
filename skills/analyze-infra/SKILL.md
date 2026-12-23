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
3. Before any of them is prepared or handed to an agent, settle identities, here, in this
   session. The list reports, for each repository, the host its CI variables are read at,
   whether an approved identity covers it, and what that host's CLI says about its login from
   this session. For a repository named by path that the list does not show, take the host its
   `origin` remote names, check `list_identities` for one of that host, and run its CLI's
   status command yourself. First, where a host's CLI cannot use its API, approved or not, tell
   the practitioner what it says and offer to get it working before asking about any approval:
   work out why, walk them through the fix, such as signing in through a browser or running a
   command, and check again once they have. Run what you can yourself, including starting a
   browser sign-in when the CLI can do it without prompting in the terminal, and pass on any
   link or code it prints; ask them to run a command only when it needs their terminal. Prefer
   a browser sign-in to creating a token, whoever runs it: where the CLI offers one only at its
   own prompt, have them run the command and choose it there. Never ask for a secret in the
   conversation.
   Approving an identity for a CLI that cannot use the API reads nothing. Then settle approval
   once for each host none covers, the way the list's `approvalAsk` says for this harness. Where
   `add_identity` shows its own confirmation dialog, that dialog is the one question: tell the
   practitioner what approving gets them and what skipping leaves out, then call `add_identity`
   with the provider and selector the list names, without asking in the conversation first.
   Otherwise ask the practitioner once, in the conversation, whether to approve an identity for
   each host none covers, wording each choice as what they get or give up rather than as a tool
   call, and on yes call `add_identity` with the provider and selector the list names. On no,
   carry on and say what discovery will leave out. Approval is always the practitioner's
   answer, never yours, and never an agent's.
4. For each, call `topology_discover_prepare` with its `repoKey`, or with its `path` when the
   practitioner named it and the list does not show it, read the sections of the extraction
   guidance its result names, analyze the repository, and call `topology_discover_submit` once,
   as [`references/one-repository.md`](references/one-repository.md) describes. The result
   lists each section with its file in this skill's directory, such as
   `sections/environments.md`, in place of sending the guidance.
   Follow the list's report for running several repositories at once,
   including that each repository is prepared once, by whoever submits it.
5. Give each agent that runs a repository its `repoKey` and the full path of
   `references/one-repository.md` in this skill's directory, and tell it to follow that file
   and read the sections itself: an agent has not read what you or another agent read.
6. Report, for each repository, whether its suggestions were submitted or what stopped them,
   and any host an agent reported as lacking an approved identity. Ask about such a host only
   if step 3 did not already settle it, and say the repository can be prepared and submitted
   again once one is approved; a host the practitioner declined is reported, not asked again.
   Submitted suggestions are not topology yet: they wait for the practitioner to confirm them on
   the browser app's Confirm page, at the address `status` reports. Repositories you did not
   analyze stay awaiting analysis.
