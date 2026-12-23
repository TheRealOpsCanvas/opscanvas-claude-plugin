Pipelines
A Pipeline is one CI/CD definition file: a GitHub Actions workflow file, a GitLab `.gitlab-ci.yml`,
or equivalent. Use pipelines for every CI/CD definition file this repository contains, whether or
not any of its jobs trigger, deploy, build, or deliver anything: a repository whose CI does none of
these is still known to have that CI. Set path to the definition file's repository-relative path
exactly, name to a declared pipeline name when the file states one and null otherwise, and
listensFor to the entries this Pipeline can be triggered by, or [] when none apply.
A GitHub Actions Pipeline has no unconditional listen entry: report `{"kind": "named", ...}`,
`{"kind": "dispatch", ...}`, or `{"kind": "workflow_call", ...}` only when this repository's own
evidence establishes one - a `workflow_run` elsewhere in the same repository naming this Pipeline
(see Triggers below), a `repository_dispatch` type this file itself reads, or an `on:
workflow_call:` this file itself declares.
Only a job that triggers another Pipeline, deploys, builds, or delivers produces an edge below; a
lint, test, or format job is not topology and produces no entry anywhere.
