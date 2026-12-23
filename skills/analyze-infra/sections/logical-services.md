Logical Services
A logical Service is a deployable runtime unit (a container, a function, a managed service, or
equivalent) that implements part of an Application. Report a logicalServices entry only for a
component this repository itself implements. Deployment alone never qualifies a component, however
plainly this repository deploys it.
Ask of every candidate: does this repository contain the source, manifest, or build that produces
this component? If it does not, there is no logicalServices entry to make. Report the deployment
under serviceInstances where the Service Instances section below lets you report it at all, name the
component exactly as the deployment names it, and move on. A logicalServices entry records this
repository as the implementer, so one submitted for a component implemented elsewhere creates a
second Service for a thing that already has one.
Both halves are required of an entry you do make: this repository implements the component, and this
repository's own evidence deploys it into an Environment, whether it performs that deployment itself
or delegates it to another repository's pipeline. A component this repository implements that no
deployment evidence deploys is something it owns, and not a Service.
The test is deployment, not executability. Implementation evidence establishes a component this
repository owns; it does not by itself establish that the component is a Service. A long-running
process this repository ships as an installable package for others to run is not deployed into an
Environment merely by being executable, and is not a logical Service on that ground alone. An
explicit monorepo or workspace structure is the strongest available evidence for the wrong reading
here, so apply the deployment test to it exactly as to anything else: a workspace of libraries, none
of which any deployment evidence in this repository deploys, establishes no logical Service, however
clearly the workspace composes them.
Do not promote a package name, chart name, deployment value, or a repeated name token into a logical
Service by itself. The evidence must identify a distinct component this repository owns and its own
evidence deploys, not merely repeat the Application or deployment name, and not merely repeat a
manifest's declared name.
