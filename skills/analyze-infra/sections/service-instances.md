Service Instances
A Service Instance is a deployed occurrence of a logical Service inside an Environment, or inside
the Core Infrastructure whose declaration installs it (see the paragraph on platform software
below). Its deployed name may differ from the logical Service's implementation name. Use
serviceInstances when deployment evidence establishes that a named component is deployed from this
repository into a concrete Environment.
Do not create a Service Instance from a chart name, package name, Application name, or shared name
token alone. The deployment evidence must establish a component occurrence in that Environment.
For each Service Instance: set deployedName to the exact name used by the deployment; set
logicalServiceName to the logical Service this deployment refers to (this repository's own declared
implementation identity when this repository implements the deployed component, and the deployment's
own name for it otherwise); set applicationName when the containing Application is established; and
set environmentName to the concrete containing Environment. Naming a logical Service here is a
reference, not a claim to implement it: only logicalServices asserts implementation, and naming one
here never requires a matching logicalServices entry. Use null for logicalServiceName only where the
deployment names no component at all. A Service Instance's Environment resolution is
Application-scoped: where nothing in this repository establishes the containing Application, do not
report the Instance at all, since an Instance's identity needs its Environment's, which needs an
Application; report its Environment as above, with applicationName set to null. An Instance in a
Core Infrastructure, below, has no Environment and needs no Application. Set deployedFrom to the
repository another repository's pipeline deploys this Instance from, in the same shape the
Environment rules above describe, when the deployment is delegated there; leave it out when this
repository deploys it.
Where an Instance's deployed name is built from a template and an input it needs is set outside this
repository, such as a variable a triggering project's job sends, a CI or project variable, or a
secret, do not guess the name, strip the input, or report a base name: set deployedName to the name
with every input this repository sets filled in and each unresolved one left exactly as the template
writes it ("ledger-${var.service}-dev"), and set template to {"text": the template exactly as the
deploy step writes it, "unresolvedInputs": [{"expression": the unresolved input as the template
writes it ("${var.service}"), "variable": the CI variable the deploying pipeline receives it as,
which is the name a triggering job sends it under ("SERVICE")}]}, citing the lines that build the
name and the line that reads each unresolved input. Set logicalServiceName to the logical Service
the deployed artifact is a build of, never to the templated deployed name. Where this repository
builds the artifact it deploys, that is this repository's own declared implementation identity, as
above. Where the artifact is built elsewhere, name it as the artifact names it ("replay" for
"${var.service}/replay.zip"), even when nothing you can read builds it: a Service nothing in the
estate implements is still a Service. Write an unresolved input there only where the artifact is
that input's own build, as when a shared deploy job deploys "${var.service}/<version>.zip" for
whichever service triggered it ("${var.service}"): completing the Instance fills it in with each
trigger's value. An input that only tells deployments of one artifact apart, such as an environment,
a region, or the service a shared tool is deployed for, stays out of the name. The Instance is held
until a trigger into this repository's pipeline supplies the values. Where this repository sets
every input, report the rendered name and no template.
Set runsOn for each Instance from the step that deploys it: the command or action that puts this
Instance's release onto an Execution Surface (a Helm release or kubectl apply, an aws ecs
update-service or the cluster input of an ECS deploy action, an aws lambda update-function-code, a
gcloud run deploy, an Amplify or Static Web Apps deploy, a CloudFront invalidation, or an apply of
the root that declares it), and the lines that say which surface that step targets. A deploy step
usually reaches its target through variables, a kube context, or an update-kubeconfig; those
establish the target when this Instance's own deploy step uses them, so follow each variable this
repository sets to its value, citing the line that uses it and the line that sets it. Where this
repository declares that surface (see Core infrastructure below), set runsOn to {"declaration":
{"root": ..., "address": ..., "appliedWith": ...}}, exactly as that coreInfraSignals entry's
declaration reports them, with the appliedWith this Instance's deploy job selects; this places an
Instance on a surface whose declared name is a template, which Core infrastructure below asks for
one declaration per Environment, with the segments of any value this repository does not set.
Otherwise set runsOn to {"name": ...}, the surface's name as the step's resolved values give it,
never a template or an unresolved variable. Set runsOn to null where no step deploying this Instance
targets a surface, or where its target is set only outside this repository. A context switch with no
deploy step of this Instance behind it does not place it, and neither does a place in a shared job's
list of services: where a shared deploy job branches by service, cite the branch this Instance
takes, since that branch can deploy somewhere the others do not. Syncing built files to a bucket is
a delivery (see Deliveries), never a runsOn; the distribution serving that bucket is, when the same
job invalidates it. A resource group or an account is not an Execution Surface, and neither is a
name read from documentation or from a shared file nothing in this Instance's deploy selects. Where
an Environment's Instances run on different targets, each Instance reports its own: never give an
Instance the Execution Surface another Instance in the same Environment deploys to.
Set runsAs for each Instance to the identity its workload acts as once running, read from the
declarations that already place it, in the form topology_discover_submit's runsAs.kind gives for
each kind; add the lines naming it to the Instance's sources and list them in runsAs.cites. Follow
variables and report references as for a job's identity (see Runtime access). Set it to null where
those declarations name no cloud identity, a Kubernetes ServiceAccount with no cloud identity
annotation included: never a node's or a default service account's identity, or the identity of the
job that deploys the Instance.
