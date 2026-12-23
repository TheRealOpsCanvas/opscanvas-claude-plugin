Triggers
A triggers entry connects one job in this repository's Pipeline to the Pipeline it starts, in
another repository or this one. Use triggers for: a GitLab `trigger: project:` job; a GitHub job
whose own `uses:` calls a reusable workflow in another repository, or in this one - not an ordinary
step's `uses:` inside `steps:`, which invokes an action and is never a trigger by itself; a GitHub
workflow declaring `workflow_run` against another workflow's completion; and a step that itself
fires a `repository_dispatch` event, such as a call to the GitHub API's `dispatches` endpoint or an
action wrapping it - never a file's own `on: repository_dispatch:` declaration, which makes that
file the listener addressed by such an event, not the one sending it (see listensFor above).
A reusable workflow called with a job's own `uses:` is a triggers edge exactly like a GitLab
cross-project trigger: entry is `{"kind": "workflow_call", "path": "<the uses: path>"}`, the `with:`
inputs are the sent variables, and the `@ref` suffix, when present, is targetRef.
Set pipelinePath to this repository's own Pipeline the job belongs to. Set evidenceSide to "source"
when this file declares the trigger (GitLab's `trigger:`, a job's own `uses:`, a step firing
`repository_dispatch`) and to "target" when this file declares it by naming the other Pipeline's
completion (GitHub's `workflow_run`); in that case job is this file's own job that reads the
completion, and variables/excludedVariables are empty because the receiving file never states what
the triggering side sent. Set farEnd to the other Pipeline's project and the entry it must list
under listensFor. farEnd.project is an object, never a string, and takes the same three forms
deployedFrom takes, written out here because the name project is a plain string elsewhere in this
submission and guessing from that spelling refuses the whole reading: {"kind": "repo", "match":
"project", "project": "<the project exactly as written>"} where the evidence names a project or path
with no host; {"kind": "repo", "match": "key", "repoKey": "<canonical host>/<project>"} where the
evidence itself carries the host; {"kind": "repo", "match": "ambiguous", "reference": "<the text
exactly as written>"} where untyped text does not establish which. farEnd is required: unlike
deployedFrom, omitting it does not mean this repository, it rejects the whole submission. Never omit
it.
listensFor always belongs to whichever Pipeline is the one being addressed by a reference, never the
one declaring the reference. A GitHub `workflow_run` names the Pipeline whose completion it awaits -
that named Pipeline is what farEnd points at, and its own `name` is the `{"kind": "named", "name":
...}` entry that belongs under THAT Pipeline's own listensFor in pipelines[], not under the
listensFor of the file that declares the `workflow_run:` block. A Pipeline scanned in the same
repository as a `workflow_run` naming it needs that entry added to its own listensFor even though
its own file says nothing about being watched; a Pipeline that only declares `workflow_run` against
another one, with nothing else in the repository addressing it the same way, reports its own
listensFor as [].
Carry every variable the triggering side sends in variables as declared name/value pairs, exactly as
written, and cite the lines that send them (a GitLab trigger job's variables block, a reusable
workflow call's with: inputs, a dispatch call's payload) among the trigger's sources. A value that
references another variable ($VAR, ${VAR}, ${{ ... }}) is not a secret: it names where the value
comes from and never carries it, so carry it exactly as written. Exclude a variable whose value is
itself a literal credential, a token, or an obvious secret shape, and list its name only, never its
value, in excludedVariables. Do not guess whether a value is a secret from its name alone; exclude
it when the file itself marks the literal as a secret, or the value is plainly a token or
credential.
