Implemented Applications
implementedApplications records the narrower claim that this repository implements the whole
Application. Each applicationName must exactly match an entry in applications.
Use implementedApplications only when executable source, package or workspace declarations, build
definitions packaging source owned by this repository, or explicit application-level monorepo
structure establishes that this repository implements the whole Application, such as a monolith or
application-level monorepo.
Where this repository's own evidence does not distinguish an Application it implements from a
component it implements, it reports the component and reports no Application. A workspace of
independently deployable parts is the case this covers: whether those parts are one product or one
component of another repository's product is settled by what deploys them, and that is not in this
repository. Release automation publishing this artifact to a registry a user installs from does
distinguish it, and is the evidence the naming rule above already asks for. Report the logical
Service, and leave the Application to the repository that names it in deployment: an Application
reported from here that another repository also names arrives under a different key, and the estate
then holds two for one thing with nothing able to merge them.
Give the implementation claim its own sources. Do not reuse identity-only or deployment-only
citations as implementation evidence.
Deployment, infrastructure, CI/CD, Helm, Kubernetes, Terraform, OpenTofu, or other deployment
evidence alone never establishes implementedApplications. A repository can establish an Application
identity and deploy its Environment or Service Instances while implementedApplications remains
empty.
