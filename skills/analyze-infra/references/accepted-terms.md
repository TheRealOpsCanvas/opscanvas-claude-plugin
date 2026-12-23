# Terms a discovery submission can state

Every class and relation Operational Estate's vocabulary defines, at commit 8dbc946
(`operational-estate/estate.ttl`, where each is `estate:<term>`), and whether a
discovery submission can state it, and in which collection of `topology_discover_submit`'s
candidates. A term a submission cannot state is one you report nothing for, whatever its
definition says: read its definition to understand the estate, not to report it. Where a section
of the extraction guidance and the vocabulary differ, the section governs.

## Classes

- `Scope` (Scope): a grouping of other classes. State the classes it groups, never it.
- `Entity` (Entity): a grouping of other classes. State the classes it groups, never it.
- `Software` (Software): a grouping of other classes. State the classes it groups, never it.
- `Runtime` (Runtime): a grouping of other classes. State the classes it groups, never it.
- `Application` (Application): stated in `applications`.
- `Service` (Service): stated in `logicalServices`.
- `Environment` (Environment): stated in `environments`.
- `ServiceInstance` (Service Instance): stated in `serviceInstances`.
- `CoreInfrastructure` (Core Infrastructure): stated in `coreInfraSignals`.
- `DeclaredResource` (Declared Resource): stated in `declaredResourceSignals`, `coreInfraSignals`.
- `DeployedResource` (Deployed Resource): a submission cannot state it. Report nothing for it.
- `Identity` (Identity): no entry of its own; named only as an end of `runsAs`, `accessedAs`.
- `WorkstationIdentity` (Workstation Identity): a submission cannot state it. Report nothing for it.
- `CloudAccount` (Cloud Account): stated in `coreInfraSignals`, `declaredResourceSignals`.
- `Repository` (Repository): no entry of its own; named only as an end of `implementedIn`, `deployedFrom`.
- `Pipeline` (Pipeline): stated in `pipelines`.
- `ExternalSystem` (External System): no entry of its own; named only as an end of `deliversTo`.
- `Team` (Team): a submission cannot state it. Report nothing for it.
- `Identifier` (Identifier): a submission cannot state it. Report nothing for it.
- `Assumption` (Assumption): the details of each `runsAs`, stated with it, in `serviceInstances[].runsAs`, `pipelineIdentities`.
- `Detail` (Detail): a grouping of other classes. State the classes it groups, never it.
- `Trigger` (Trigger): the details of each `triggers`, stated with it, in `triggers`.
- `Deployment` (Deployment): the details of each `deploys`, stated with it, in `deployments`.
- `Build` (Build): the details of each `builds`, stated with it, in `builds`.
- `Delivery` (Delivery): the details of each `deliversTo`, stated with it, in `deliveries`.
- `Pull` (Pull): a submission cannot state it. Report nothing for it.
- `SecretRead` (Secret Read): a submission cannot state it. Report nothing for it.
- `Observation` (Observation): a submission cannot state it. Report nothing for it.
- `Access` (Access): the details of each `accessedAs`, stated with it, in `runtimeAccessSignals`.
- `Copy` (Copy): a submission cannot state it. Report nothing for it.
- `Restore` (Restore): a submission cannot state it. Report nothing for it.

## Relations

- `memberOf` (member of): stated in `applicationServiceMemberships`.
- `hasMember` (has member): the inverse of `memberOf`; state `memberOf`, in `applicationServiceMemberships`.
- `implementedIn` (implemented in): stated in `implementedApplications`, `logicalServices`.
- `implements` (implements): the inverse of `implementedIn`; state `implementedIn`, in `implementedApplications`, `logicalServices`.
- `declaredIn` (declared in): stated by submitting: each entry of `logicalServices`, `pipelines`, `coreInfraSignals`, `declaredResourceSignals` is declared in the repository the submission is for.
- `declares` (declares): the inverse of `declaredIn`, which is stated by submitting: each entry of `logicalServices`, `pipelines`, `coreInfraSignals`, `declaredResourceSignals` is declared in the repository the submission is for.
- `inScope` (in scope): stated in a field of the entry it describes, `serviceInstances[].environmentName`, `serviceInstances[].coreInfrastructure`, and never as an entry of its own.
- `hasInstance` (has instance): the inverse of `inScope`, which is stated in a field of the entry it describes, `serviceInstances[].environmentName`, `serviceInstances[].coreInfrastructure`, and never as an entry of its own.
- `deployedFrom` (deployed from): stated in `environments[].deployedFrom`, `serviceInstances[].deployedFrom`.
- `deploymentSourceOf` (deployment source of): the inverse of `deployedFrom`; state `deployedFrom`, in `environments[].deployedFrom`, `serviceInstances[].deployedFrom`.
- `provisionedFor` (provisioned for): stated in `coreInfraSignals`.
- `hasProvisioned` (has provisioned): the inverse of `provisionedFor`; state `provisionedFor`, in `coreInfraSignals`.
- `resolvedFrom` (resolved from): stated in a field of the entry it describes, `declaredResourceSignals[].declaration`, and never as an entry of its own.
- `resolvesTo` (resolves to): the inverse of `resolvedFrom`, which is stated in a field of the entry it describes, `declaredResourceSignals[].declaration`, and never as an entry of its own.
- `runsOn` (runs on): stated in `serviceInstances[].runsOn`.
- `hosts` (hosts): the inverse of `runsOn`; state `runsOn`, in `serviceInstances[].runsOn`.
- `providedAs` (provided as): a submission cannot state it. Report nothing for it.
- `provides` (provides): a submission cannot state it. Report nothing for it.
- `declaredAs` (declared as): a submission cannot state it. Report nothing for it.
- `deployedAs` (deployed as): a submission cannot state it. Report nothing for it.
- `within` (within): stated in `declaredResourceSignals`, `coreInfraSignals`.
- `contains` (contains): the inverse of `within`; state `within`, in `declaredResourceSignals`, `coreInfraSignals`.
- `connectsTo` (connects to): stated in `connectsTo`.
- `connectedFrom` (connected from): the inverse of `connectsTo`; state `connectsTo`, in `connectsTo`.
- `runsAs` (runs as): stated in `serviceInstances[].runsAs`, `pipelineIdentities`.
- `actsFor` (acts for): the inverse of `runsAs`; state `runsAs`, in `serviceInstances[].runsAs`, `pipelineIdentities`.
- `assumes` (assumes): a submission cannot state it. Report nothing for it.
- `assumedBy` (assumed by): a submission cannot state it. Report nothing for it.
- `actsOn` (acts on): a submission cannot state it. Report nothing for it.
- `actedOnBy` (acted on by): a submission cannot state it. Report nothing for it.
- `trusts` (trusts): a submission cannot state it. Report nothing for it.
- `trustedBy` (trusted by): a submission cannot state it. Report nothing for it.
- `ownedBy` (owned by): a submission cannot state it. Report nothing for it.
- `owns` (owns): a submission cannot state it. Report nothing for it.
- `placedUnder` (placed under): stated in a field of the entry it describes, `environments[].applicationName`, and never as an entry of its own.
- `places` (places): the inverse of `placedUnder`, which is stated in a field of the entry it describes, `environments[].applicationName`, and never as an entry of its own.
- `instantiatedFrom` (instantiated from): stated in a field of the entry it describes, `serviceInstances[].logicalServiceName`, and never as an entry of its own.
- `instantiatedAs` (instantiated as): the inverse of `instantiatedFrom`, which is stated in a field of the entry it describes, `serviceInstances[].logicalServiceName`, and never as an entry of its own.
- `triggers` (triggers): stated in `triggers`.
- `triggeredBy` (triggered by): the inverse of `triggers`; state `triggers`, in `triggers`.
- `deploys` (deploys): stated in `deployments`.
- `deployedBy` (deployed by): the inverse of `deploys`; state `deploys`, in `deployments`.
- `builds` (builds): stated in `builds`.
- `builtBy` (built by): the inverse of `builds`; state `builds`, in `builds`.
- `deliversTo` (delivers to): stated in `deliveries`.
- `deliveredToBy` (delivered to by): the inverse of `deliversTo`; state `deliversTo`, in `deliveries`.
- `pullsFrom` (pulls from): a submission cannot state it. Report nothing for it.
- `pulledBy` (pulled by): a submission cannot state it. Report nothing for it.
- `readsSecretsFrom` (reads secrets from): a submission cannot state it. Report nothing for it.
- `secretsReadBy` (secrets read by): a submission cannot state it. Report nothing for it.
- `observedBy` (observed by): a submission cannot state it. Report nothing for it.
- `observes` (observes): a submission cannot state it. Report nothing for it.
- `accessedAs` (accessed as): stated in `runtimeAccessSignals`.
- `accesses` (accesses): the inverse of `accessedAs`; state `accessedAs`, in `runtimeAccessSignals`.
- `copiedTo` (copied to): a submission cannot state it. Report nothing for it.
- `holdsCopyOf` (holds copy of): a submission cannot state it. Report nothing for it.
- `restoresFrom` (restores from): a submission cannot state it. Report nothing for it.
- `restoredBy` (restored by): a submission cannot state it. Report nothing for it.
- `writesRepository` (writes repository): a submission cannot state it. Report nothing for it.
- `usedIn` (used in): stated in a field of the entry it describes, `runtimeAccessSignals[].account`, and never as an entry of its own.
- `restoresCopyOf` (restores copy of): a submission cannot state it. Report nothing for it.
- `configuredBy` (configured by): a submission cannot state it. Report nothing for it.
- `identifier` (identifier): a submission cannot state it. Report nothing for it.
