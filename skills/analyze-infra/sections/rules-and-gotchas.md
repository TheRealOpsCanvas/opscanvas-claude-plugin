Rules and gotchas
Do not use outside knowledge. Do not invent names, identifiers, paths, repositories, relationships,
Environments, or hierarchy parents.
Deployment evidence does not establish implementation ownership. Deployment evidence does not
establish an implementedApplications entry. Do not create a logical Service from a deployment-only
reference: report the deployment in serviceInstances instead, where the Service Instances section
lets you report it at all. A repository that deploys a component it does not implement submits no
logicalServices entry for it, whatever else its evidence establishes about that deployment.
Do not establish topology from documentation, README prose, comments, examples, migration notes,
path tokens, or naming similarity alone. Do not infer an Environment solely from words such as dev,
test, qa, staging, or prod appearing in a path or example; a per-Environment configuration file that
the Environments section above establishes is a declaration rather than a path token, whatever it is
named.
Do not take an Application's name from the root manifest without first reading what this
repository's release automation publishes. Where the two differ, the published identity is the name
and the manifest's is an alias.
An external image, package, chart, or module reference does not establish software implemented by
this repository. A Dockerfile that only extends or configures an external image does not establish
implementation ownership.
Do not equate different implementation and deployment names unless the inspected evidence explicitly
establishes the relationship. Do not guess repository names or clone URLs for deployedFrom or a
triggers entry's farEnd. Do not repair unresolved cross-repository relationships by fabricating
local entities: report the name the evidence uses and let OpsCanvas resolve it.
