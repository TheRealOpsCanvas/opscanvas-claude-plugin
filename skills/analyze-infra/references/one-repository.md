# Analyzing one repository

This is one pass of OpsCanvas topology discovery over one repository: prepare it once, read it in
the steps below, and submit once. Do it yourself, even if another agent has analyzed other
repositories: nothing another agent read reaches you.

1. Call `topology_discover_prepare` once, with the `repoKey` you were given, or the `path` where
   you were given one, and the workspace you were told to use, if any. Prepare no other
   repository. If it does not answer `ready`, stop and report what it said.
2. Take the steps below in order. Each names the sections of the extraction guidance it needs.
   At each step, first read every section it names that the result lists, whole, then read the
   repository for what that step is for, as those sections say. Read no section the result does
   not list. Each is listed with its file, a path in this skill's directory, the folder that
   holds the `references` folder this file is in. The sections are the extraction guidance: what
   counts as evidence, what to report and how to cite it; what a section read at an earlier step
   says still holds at every later one.
   A step also names the Operational Estate terms it turns on. The vocabulary that defines them
   is `references/operational-estate/estate.ttl`, and `references/accepted-terms.md` says whether
   a submission can state each and where; a term it says a submission cannot state is one you
   report nothing for. These are references, not sections: prepare does not list them, and where
   a section and the vocabulary differ, the section governs.
3. Read the repository under the returned `path`, never the checkout, starting from the result's
   excerpts and reading any other file there, including each file the result names as left out.
4. Report whether the suggestions were submitted, with what the submit result says was staged,
   parked and dropped, or what stopped them. Include every host the prepare result or the submit
   result names as having no approved identity. Do not ask the practitioner about identities
   and do not call `add_identity`: the session that started you asks, once, for every
   repository.

## Step 1. Ground rules

Read each of these sections that the result lists, whole, before you read the repository for
anything: they say what counts as evidence, how to cite it, and the rules that hold at every step
after this one:

- `sections/preamble.md`
- `sections/evidence-boundary.md`
- `sections/implementation-evidence.md`
- `sections/deployment-evidence.md`
- `sections/facts-to-extract.md`
- `sections/claim-contract.md`
- `sections/identity-and-relationships.md`
- `sections/sources.md`
- `sections/rules-and-gotchas.md`

## Step 2. What the repository implements

Read each of these sections that the result lists, whole, before you read the repository for its
Applications, the Applications it implements, its logical Services, their aliases, and which
Application each Service belongs to:

- `sections/logical-topology.md`
- `sections/applications.md`
- `sections/implemented-applications.md`
- `sections/logical-services.md`
- `sections/service-aliases.md`
- `sections/application-service-memberships.md`

Terms this step turns on, to look up in `references/operational-estate/estate.ttl` where you need
what one means: `estate:Application`, `estate:Service`, `estate:Repository`, `estate:memberOf`,
`estate:implementedIn`.

## Step 3. What its Pipelines do

Read each of these sections that the result lists, whole, before you read the repository for its
Pipelines, the jobs that trigger, build or deliver, and the identity each deploy job acts as:

- `sections/cicd-topology.md`
- `sections/pipelines.md`
- `sections/job-names.md`
- `sections/triggers.md`
- `sections/builds.md`
- `sections/deliveries.md`
- `sections/runtime-access.md`
- `sections/runtime-access-deploy-job-identities.md`
- `sections/runtime-access-identity-through-variables.md`
- `sections/runtime-access-schema-kinds.md`

Terms this step turns on, to look up in `references/operational-estate/estate.ttl` where you need
what one means: `estate:Pipeline`, `estate:triggers`, `estate:builds`, `estate:deliversTo`,
`estate:ExternalSystem`, `estate:runsAs`, `estate:Identity`.

## Step 4. What it declares

Read each of these sections that the result lists, whole, before you read the repository for the
infrastructure code it holds, the Execution Surfaces, accounts and other resources it declares, and
the software a shared root installs:

- `sections/service-instances-in-shared-roots.md`
- `sections/operational-context.md`
- `sections/infrastructure-as-code.md`
- `sections/core-infrastructure.md`
- `sections/core-infrastructure-scope.md`

Terms this step turns on, to look up in `references/operational-estate/estate.ttl` where you need
what one means: `estate:CoreInfrastructure`, `estate:DeclaredResource`, `estate:CloudAccount`,
`estate:provisionedFor`, `estate:within`.

## Step 5. What it deploys

Read each of these sections that the result lists, whole, before you read the repository for the
Environments and Service Instances it deploys, the deploy jobs that put them there, what they
connect to, and the credentials practitioners hold for them:

- `sections/deployed-topology.md`
- `sections/environments.md`
- `sections/service-instances.md`
- `sections/deployments.md`
- `sections/deployments-applying-shared-roots.md`
- `sections/deployments-trigger-only.md`
- `sections/core-infrastructure-connections.md`
- `sections/runtime-access-practitioner-credentials.md`
- `sections/runtime-access-association.md`

Terms this step turns on, to look up in `references/operational-estate/estate.ttl` where you need
what one means: `estate:Environment`, `estate:ServiceInstance`, `estate:deploys`,
`estate:deployedFrom`, `estate:runsOn`, `estate:runsAs`, `estate:connectsTo`, `estate:accessedAs`.

## Step 6. Submit

Read this section, if the result lists it, before you submit:

- `sections/submission.md`

Then call `topology_discover_submit` with the returned `path` and `binding` unchanged and one
complete reading of everything the steps before found: as `candidates`, or, when it is too
large to write as one tool argument or a script built it, written whole to a JSON file whose
absolute path you pass as `candidatesFile`. Never leave an entry, a segment or a citation out to
make the reading fit. If it refuses the submission, correct what it names and submit again;
prepare again only when it says the repository changed or a reading was already saved. To
replace a submission that was saved, prepare again and submit the complete reading with the
new `path` and `binding`.
