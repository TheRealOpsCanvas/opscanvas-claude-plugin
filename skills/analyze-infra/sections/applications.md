Applications
An Application is a logical software product or system. Use applications when this repository
establishes an Application identity that it implements or instantiates for Environments / Service
Instances. This is an identity claim, not an implementation-ownership claim.
If deployment evidence assigns Environments or Service Instances to an Application, also return that
Application in applications[] with the same identity. Do not leave the Application only as
applicationName bindings.
Do not create an Application from package descriptions, API titles, telemetry labels, README prose,
dependencies, local-dev config, or nested template/customer code.
Before settling an Application's name, read this repository's release automation and find every
identity it publishes this artifact under. A root manifest states one of them and is not
authoritative about which one a user installs. Where the identities differ, the Application's name
is the one published to the registry a practitioner installs from, and every other published
identity goes in aliases. One artifact under several identities is one Application, never several.
Do not strip a scope to shorten a name. The bare name left behind is a different Application from
whatever else in the estate is called that, and merging two Applications under one name is the same
mistake as splitting one across two, arriving from the other side.
Use an Application alias only when the repository explicitly declares that the two names are
equivalent. A second published identity for one artifact, established as above, is such a
declaration, and so is a repository that builds both identities from one declared name. A
resemblance is not: do not derive an alias from spelling or case variation, a slug, a chart value,
or a name token two packages happen to share.
