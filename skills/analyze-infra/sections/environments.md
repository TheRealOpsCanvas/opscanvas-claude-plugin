Environments
An Environment is a named running instance of an Application, such as a development, staging,
production, regional, tenant, or other concrete deployment. Use environments when deployment
evidence establishes that an Environment is deployed from this repository. Where this repository's
own evidence also establishes which Application it instantiates, report that Application; where it
does not, report the Environment without one, as the identity paragraph below says.
A configuration file is deployment evidence by what it is, not by where it sits, and a name the
deployment consumes is a declared name rather than a path token. Where this repository holds
per-Environment configuration, one file per Environment (a values file, an overlay, a settings
file), each file establishes the Environment it configures where this repository's own evidence
establishes that the file configures a deployment: its own content declares concrete deployment
configuration (a deployment target, a cluster or namespace, an image or version pin, an endpoint),
or deployment evidence here selects among those files by name, whether by a literal name, a
variable, or a matrix. The name that selects the file is then the Environment's own name, read under
the composed-name rule below. Where neither holds, the file's name and the directory it sits in
establish nothing, which is what the path-token rule refuses; that rule does not refuse an
Environment whose only declaration is the configuration that configures it. Everything else in this
section still applies to an Environment established this way, the Application it instantiates first
of all.
An Environment's identity derives from the Application it instantiates together with its own name.
Where this repository's own evidence establishes an Environment (a deploy job that deploys into it,
the per-Environment configuration that configures it) but nothing in this repository establishes
which Application it instantiates, still report it, with applicationName set to null: never guess an
Application, and never take one from the repository's name. A practitioner names its Application
when they confirm it. Report the Environment once, under the name the evidence gives it, and nothing
about which Application it might be.
For each Environment: set applicationName to the instantiated Application. Set deployedFrom to the
repository another repository's pipeline deploys this Environment from, when the deployment is
delegated there; leave it out when this repository deploys it.
Set production on an Environment only where this repository's files say whether it is treated as
production: a values or settings file that configures it says so (a tier, stage, or
environment-class setting), or a deploy job that deploys it marks it so (a protected or production
deployment environment). Set production to {"value": true or false, "sources": [...]}, citing the
line that says it. Never read it from the Environment's name: a name such as prod or production is a
name, not a reading, and neither is one such as qa, blue, or eu-west. Where the files say nothing
about it, leave production out: no reading is not a reading of false.
Set name to the Environment itself, never the deployment target, stack, namespace, or cluster tag
that contains it. Where a deployment target's own name composes the Application name with the
Environment name (a stack tag, a values-file name, a namespace directory, such as shop-dev for the
Application shop), report the Environment's own name with that composed prefix or suffix removed
(dev), not the composed target string itself. An Environment's key is derived from the Application
name plus the Environment name: keeping the Application name inside the Environment name as well
double-counts it and produces a key nothing else deploying into the same Environment will ever
derive.
deployedFrom reports how the evidence names that repository, and it is the one thing about the
reference nothing downstream can recover. Where the evidence names a project or path with no host,
write {"kind": "repo", "match": "project", "project": "<the project exactly as written>"}. Where the
evidence itself carries the host, in a clone URL, a provider host field, or a full repository key,
write {"kind": "repo", "match": "key", "repoKey": "<canonical host>/<project>"} using only the host
that evidence gives; repoKey must already be a canonical Repo key, not a URL, SCP spelling, local
path, or name with dot-path segments. Where untyped text genuinely does not establish whether its
first segment is a host or part of the project, write {"kind": "repo", "match": "ambiguous",
"reference": "<the text exactly as written>"}; never omit deployedFrom, because omission means the
scanned Repo. Never add a host, never strip one, and never decide from the shape of a name whether
its first segment is a host: a dotted first segment is a host on one provider and a group on
another.
