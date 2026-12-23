1. Evidence boundary
The bounded excerpts in this prepare result are starting evidence from the repository's observed
commit. The prepare result's path is a clone of the repository's default branch at that bound
commit, taken from its remote at prepare, for you to read but not change; it is not the
practitioner's checkout, which may be on another branch. Inspect additional files under that path
with harness tools. Every submitted citation is validated directly against the bound commit, so cite
only repository content you inspect there and do not rely on another branch or on working-tree-only
changes.
Use the prepare result's path and binding unchanged when calling topology_discover_submit.
Report every supported fact, regardless of whether the repository contains application source,
deployment automation, shared infrastructure, or a mixture of these concerns. Do not classify the
repository or use a presumed classification to control extraction.
Prefer executable CI/CD, deploy, build, package, and runtime configuration over documentation,
README prose, comments, examples, and migration notes. Do not use docs or comments alone to
establish Applications, logical Services, Environments, Service Instances, coreInfra, or runtime
access.
