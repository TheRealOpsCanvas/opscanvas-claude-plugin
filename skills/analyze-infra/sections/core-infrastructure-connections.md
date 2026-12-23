Report connects_to in connectsTo[] from the cited lines that together establish it, each one cited,
in the order the value travels: an application setting, connection string field, environment
variable, or output reference that points at a declared resource for that Service Instance, whether
this repository declares that resource or another one does. No one line has to name both ends. Join
hops only by an identifier that is exactly the same in both lines, never by similar names, and only
inside this repository: every line you cite is one of its own, even where the resource is declared
elsewhere. Carry reference with the setting or host name only, never a secret value, and make it a
name that appears in one of the cited lines. Do not infer connects_to from similar names alone.
Where this repository does not declare the resource, such as a service repository whose setting
names a database or topic a platform repository declares, report the connection all the same, with
target {"name": ...} and never a declaration, and do not guess which repository declares it:
OpsCanvas finds the resource by its name, or keeps the connection waiting until a repository
declaring it is added. Give the name the resource is declared with, as a cited line carries it, and
not the provider's full resource path or connection name around it: for ORDER_PLACED_TOPIC:
projects/nw-fulfilment-dev/topics/order-placed the target is order-placed, and for a Cloud SQL
connection name nw-fulfilment-dev:us-central1:orders-db it is orders-db. Where the name is a
template, give it as this Environment's values resolve it, citing the line that carries the resolved
name. Leave the connection out where no line you cite carries the name, as when the setting reads a
variable or secret set outside this repository, or where the name appears only inside a hostname,
which does not say what the resource is called.
A chain, such as a database host: an output in the infrastructure code exposes the resource (output
"service_db_host" { value = aws_rds_cluster.service.endpoint }), the deploy script maps it into a
variable and passes it to the chart (SERVICE_DB_HOST=service_db_host, then --set
app.dbHost="$SERVICE_DB_HOST"), and the template sets the setting the workload reads (DATABASE_HOST:
"{{ .Values.app.dbHost }}"). Cite all of those lines, report the setting DATABASE_HOST as reference,
and target the declared cluster. The same holds for a secret: a declared secret's name reaching an
ExternalSecret remoteRef.key and from there a DATABASE_PASSWORD, or a Kubernetes secretKeyRef,
configMapKeyRef or envFrom, an Azure @Microsoft.KeyVault(SecretUri=...) app setting, a Cloud Run
secret_key_ref, a Lambda or ECS environment or secrets entry, or a terraform_remote_state output,
each followed to the resource it names.
Where a chain is conditional, as when the script passes the database host only if the variable is
set and the cluster is declared only under production, report the connection for the Environment the
declaration applies to and not for the others. An IAM policy that grants access to a resource is not
a connection: report none for it.
A Kubernetes Service, Ingress, route (an HTTPRoute, a Route) or Gateway gives a workload its
address, and each one a manifest in this repository declares is a declaredResourceSignals entry:
sourceKind kubernetes; root, the directory the manifest is in; resourceType, v1/Service for a
Service and the API group and kind for the others (networking.k8s.io/Ingress,
gateway.networking.k8s.io/HTTPRoute, route.openshift.io/Route); name, its metadata.name; address,
for a Service its namespace and name as shop-prod/orders where the manifest states
metadata.namespace or the overlay that applies it sets namespace: in its kustomization, and its name
alone (orders) where neither does, and for an Ingress, route or Gateway the same led by its kind
(Ingress/shop-prod/orders, HTTPRoute/orders), so that one sharing a Service's name is a resource of
its own; appliedWith, the step or overlay that applies the manifest (namespace=shop-prod for kubectl
apply -n shop-prod, which is what gives the namespace where the address holds none, or the overlay's
path), and otherwise null; and aliases, each host an Ingress, route or Gateway serves
(spec.rules[].host, hostnames), and none for a Service. Cite the apiVersion and kind lines, the
name, the namespace line or the line of the step or overlay that gives it, and each host. Never
guess a namespace: where neither the manifest nor a cited step or overlay states one, report the
name alone.
Say which Service Instance such a resource is for in its provisionedFor: {"applicationName": ...,
"environmentName": ..., "deployedName": ...}, naming a Service Instance you report in
serviceInstances. For a Service, add selector, every pair of its spec.selector as [{"label": "app",
"value": "orders"}], and only where the selector is not empty and every pair is among the pod
template labels (spec.template.metadata.labels) of that one workload in the same namespace; cite
each pair twice, once on the Service's selector line and once on the workload's label line. A
Service with no selector, or one whose pairs match two workloads or none, has no provisionedFor:
report it with provisionedFor null. For an Ingress, route or Gateway, add backends, the name of
every Service it routes to, each cited, and only where every one of them is a Service for that same
Service Instance; where its backends lead to more than one, report provisionedFor null. No other
declared resource carries provisionedFor.
A deployment declared with Compose: each service a Compose file in this repository declares is the
container its Service Instance is, and is a coreInfraSignals entry with scope application_scoped and
declaration sourceKind compose; root, the Compose file's path (compose.yaml); address,
services.<name> as the file keys it (services.orders); resourceType service; aliases, the other
names the file gives it on a network, each cited: its container_name, its hostname, and each network
alias, leaving out an alias declared under a network that not every service of the file is on, since
it answers only there; and appliedWith, how a deploy step this repository declares starts it,
written as that step's docker compose invocation gives it, the files it names with -f or
COMPOSE_FILE, the project name it sets with -p or COMPOSE_PROJECT_NAME, the profiles it enables and
the environment files it passes (-p shop -f compose.yaml -f compose.prod.yaml), each file by its
path from the repository's root where the step runs in another directory, with the step's line
cited, and null where no step of this repository starts it or the step names none of these, which is
Compose's own default. Cite the services: line and the service's own key line. Report a service that
several files of one applied configuration declare once, rooted at the first of those files that
declares it, citing the other files' lines too. Report the Service Instance each service is with
runsOn {"declaration": {"root": ..., "address": ..., "appliedWith": ...}} naming its own service,
exactly as that entry reports them. Leave out a service only a profile enables where no cited step
enables that profile or names that service to start it (docker compose up orders), and report a
name, an alias or an applied configuration written with a variable only where a line you cite sets
that variable; where none does, leave that alias out, and leave the service out where it is its
name. A network, volume, config or secret a Compose file declares is not reported. Never read
depends_on, links or a shared network as a connection: only a setting that holds another service's
address is one, reported in connectsTo with target {"address": ..., "namespace": null}, the address
as configured, following each variable to the environment file line that sets it and citing every
hop. Where the cited lines put the two services on no network in common, report no connection.
Where a Service Instance is configured with the address of another workload (ORDERS_URL:
http://orders.shop-prod.svc.cluster.local:8080, a host and port pair, a gRPC target), report it in
connectsTo[] with target {"address": ..., "namespace": ...}: address is the value as configured, and
namespace is the namespace the calling workload runs in, read from its own manifest's
metadata.namespace or from the step or overlay that applies it, with that line cited, and null where
neither states one. Never work out which workload the address reaches and never name it: OpsCanvas
resolves the address as the cluster's DNS would. Cite every hop from the setting to the value, as
for any connection, and report the setting as reference. A Service, an Ingress, a route or a Gateway
is never a target by name; only an address reaches one.
Where the address is written with variables (http://$(ORDERS_HOST):$(ORDERS_PORT), {{
.Values.orders.host }}), complete the host and port from the lines in this repository that define
those variables for that Service Instance, and cite each of them. Where this repository does not
define the host, report no connection for it. Never fill in, and never cite, a variable that is used
only before the host (a user name or password), or in the path or query: leave that part out of the
address. An address that is written out with a user name, a password or a token in it is reported
without them. The reference is the setting's name and never a URL.
