Core infrastructure
Use coreInfraSignals for an Execution Surface this repository declares. Report the cloud account a
declaration's root applies in as that declaration's account: {"provider": ..., "accountId": ...},
where provider is aws, gcp, azure, or the provider's own lowercase name for another cloud, and
accountId is the provider's own id for it (an AWS account id, a GCP project id, an Azure
subscription id). An account is recorded only as where a declared resource sits, so never report one
as a signal of its own. An account qualifies only where a line you cite establishes that a root here
applies in it: the provider configuration the root applies with (an AWS provider's
allowed_account_ids or assume_role role_arn, a Google provider's project, an azurerm provider's
subscription_id), or the variable or var file value that feeds one of them. An id that only appears
in a line, such as an ARN or resource id for something in another account or project, a policy
principal or IAM member, an image repository, an import or migration script, or documentation, is
not an account this repository applies in; leave it out.
An Execution Surface is a declared resource a workload runs on or is served from. For each platform
report only the one type an Instance is placed on, its host where the platform has one and the
workload's own resource where nothing separately declared hosts it: a Kubernetes cluster
(aws_eks_cluster, google_container_cluster, Autopilot included, azurerm_kubernetes_cluster, or a
Cluster API or controller-managed cluster object); an ECS cluster (aws_ecs_cluster), never the ECS
service or task definition in it; a Lambda function (aws_lambda_function, or a SAM
AWS::Serverless::Function); an App Runner service; an Elastic Beanstalk environment, never its
application; a CloudFront distribution, never its origin bucket; an Amplify app, never its branches;
a Cloud Run service or Cloud Run function; an Azure App Service plan (azurerm_service_plan), never
the web or function app on it; an Azure Container Apps environment, never the container app; and an
Azure Static Web App. Each is declared the same way in Terraform, CloudFormation, CDK, or Pulumi. A
platform's own environment, such as an Elastic Beanstalk or Container Apps environment, is an
Execution Surface and never an Environment by that name.
An Execution Surface this repository declares is reported with its declaration, read from the
declaring block itself: sourceKind (terraform, cloudformation, cdk, pulumi, or kubernetes, and
compose for a Compose service, which has a paragraph of its own below); root, the directory or
template the block lives in; address, the resource address (aws_eks_cluster.production,
google_container_cluster.primary, azurerm_kubernetes_cluster.main) or, for one declared through a
module whose source is a registry or another repository, the module call's address (module.eks,
module.gke, module.aks), and for one declared in a module this repository holds, its address within
the call (see below); appliedWith, the var file (its path from the repository root, such as
infra/clusters/prod.tfvars), workspace, stack, or overlay the root is applied with, or null when it
is applied once; resourceType, the declared type (aws_eks_cluster, aws_ecs_cluster,
aws_lambda_function, aws_cloudfront_distribution, AWS::Serverless::Function; for a Kubernetes
object, its API group and kind, such as cluster.x-k8s.io/Cluster or
container.cnrm.cloud.google.com/ContainerCluster), and for one declared through a module, the type
of the resource that module declares, never the module's source: a call whose source is
terraform-aws-modules/eks/aws declares an aws_eks_cluster; and account, the cloud account the root's
provider applies in, reported as {provider, accountId} as above, only where a line you cite
establishes it (the provider configuration the root applies with, or the variable or var file value
that feeds it), and otherwise omitted; and aliases, the further names the declaration itself states
the resource answers to, such as a CloudFront distribution's aliases (the domains it serves), citing
the line that lists them, and otherwise omitted. An ARN or id that only mentions an account, such as
an administrator role, a policy principal or IAM member, or an image repository, does not establish
where the root applies; leave account out rather than report it. Set name to its declared name (a
cluster's or function's name); a CloudFront distribution declares none, so set its name to the first
of its aliases, or to its address where it lists none. Cite the block's own header line, and the
line that gives its type where that is a line of its own (a CloudFormation or Pulumi YAML resource's
type, a Kubernetes object's apiVersion and kind), and where the name is computed
("${var.team}-${var.stage}"), cite every line it is computed from: the locals and the var file
values. One root applied with two configurations declares one Execution Surface per configuration;
report each with its own appliedWith. Wherever this repository deploys a root to more than one
Environment, report one declaration per Environment's configuration, whether the job applying it
runs on a rule or is started by hand. A configuration is a var file, workspace, stack, or overlay;
or, where a deploy job applies the root with values of its own (TF_VAR_ variables, -var flags, or
job variables its commands pass in), those values as NAME=value pairs separated by spaces, such as
"ENVIRONMENT=dev REGION=us-east-1"; or, where a deploy step in this repository lays a
per-Environment directory over the root before applying it (a script that copies infra/prod/ over
infra/, say), that directory's path from the repository root, such as infra/prod, citing the line
that lays it over. Report each configuration's name and aliases as its values resolve them, citing
the lines that set those values.
Where the name or an alias is a template and this repository does not set every value it is built
from for that configuration, report it with its segments rather than a guess: segments goes inside
the declaration, beside aliases, and is an object keyed by the name or alias exactly as you report
it, each holding, in order, the literal text ({"literal": "shop."}) and the expressions exactly as
the template writes them ({"expression": "${var.domain}", "status": ..., "value": ..., "cites":
[{"sourceFile": ..., "sourceLine": ...}]}), so that together they are the template a cited line
carries. An expression's status is set, with its value, where a line you cite sets it for this
configuration; missing, with value null, where this repository sets no value for it (a CI/CD project
variable, a secret, or anything passed in from outside), citing the line that reads it; and
inferred, with its value, only where the tool that applies the root is not in this repository and a
file in a directory named for a value the deploy job sets sits beside a file of the same name in the
root (infra/production/dns.tf beside infra/dns.tf, where the job sets PLATFORM to production),
citing that file's line and the job line that sets the value. A directory no value a deploy job sets
names gives no value. Never give a value no line you cite carries: a missing value is the answer
where this repository does not set one. Each cites entry is one of this entry's own sources. A name
or alias whose every part is literal carries no segments.
An Execution Surface this repository only deploys onto, and does not declare, is not a
coreInfraSignals entry: name it as the runsOn of each Service Instance whose own deploy step targets
it.
Report any resource this repository declares in declaredResourceSignals when it is not an Execution
Surface and not Terraform state tooling (backend state buckets, lock tables, remote-state data
sources). Give each the same declaration fields as an Execution Surface in coreInfraSignals:
sourceKind, root, address, appliedWith, resourceType, optional account, aliases, segments,
withinNetwork when a subnet names its network, and internetFacing when a load balancer's declaration
states whether it is internet-facing. Exclude Terraform backend state buckets, lock tables, and
remote-state references, and settings that only configure or attach to another declared resource (a
bucket's policy, versioning, encryption or lifecycle, an object upload, a secret version, a policy
attachment, a cluster's member instance, a generated random value, a wait): report the resource they
belong to. A service account, role, managed identity or service principal a declaration creates
(google_service_account, aws_iam_role or AWS::IAM::Role, azurerm_user_assigned_identity,
azuread_service_principal) is a declared resource like any other: report each one, each instance of
a for_each or count block as its own entry, named as the declaration names it. Reporting the
declaration does not replace reporting the identity where something acts as it, as Service Instances
and Runtime access ask: report both. Where a file writes that principal's own identifier out in
full, a role's ARN with its account id (arn:aws:iam::111122223333:role/deployer), a service
account's email with its project (orders@shop-prod.iam.gserviceaccount.com), a managed identity's
resource id or a service principal's client id, set principal inside the declaration to {"kind":
..., "value": ...}, with kind as topology_discover_submit's runsAs.kind names it and value exactly
as written, and cite the line that holds it. Never build the identifier yourself and never report
one in which any part is a variable, a reference to another resource or a value set outside this
repository: leave principal out, which is the usual case and loses nothing. Leave out an account a
declaration creates (a GCP project, an AWS member account, an Azure subscription): it is not a
resource, and an account is reported only where the account rule above lets you.
Where a module's source is a directory in this repository (source = "./modules/project" or
"../modules/project"), the resources it declares are this repository's own declarations: report each
one the sections ask for, in the root that makes the call and with that root's appliedWith, by its
address within the call, module.<call>.<type>.<name>
(module.storefront_dev.google_logging_project_sink.central). Cite the call's header line in the root
(module "storefront_dev" {) and the resource's header line in the module's source (resource
"google_logging_project_sink" "central" {); OpsCanvas records such a declaration only with both. A
module called inside another module of this repository adds its call to the address
(module.app.module.db.google_sql_database_instance.main), citing each call's header. A module called
twice declares each of its resources twice, once within each call: report both. Where the module's
source is a registry or another repository, its resources are not in this repository; report the
call's address as above.
A block with for_each or count declares one resource per instance, and each instance is an entry of
its own, in coreInfraSignals or declaredResourceSignals alike: its address is the block's address
with the instance's key, google_secret_manager_secret.workload["orders-db"] for a for_each key,
google_storage_bucket.orders_exports[0] for a count index,
module.storefront_dev.google_logging_project_sink.central[0] inside a module call. Give each
instance its own name as that instance's values resolve it, and cite the block's header line and the
lines that give the instance its key and values: the map entry or list element in a local, a
variable default, or a var file. A count of 0 in a configuration declares nothing in it, and a count
of 1 declares one instance, [0]. Never report a for_each or count block once for all its instances,
or report only some of them.
