A job that applies a shared infrastructure root this repository declares an Execution Surface in (a
terraform apply in that root with one var file or one set of job variables, a CloudFormation or
Pulumi stack, a Kubernetes overlay) is a deployments entry with target {"kind":
"core_infrastructure", "root": ..., "appliedWith": ...}, naming the root and the configuration
exactly as that declaration in coreInfraSignals names them. A job that applies an Application's own
root (a declaration whose scope is application_scoped), alone or before it publishes the
Application, is a deployments entry for the Service Instance it deploys, never a core_infrastructure
one.
Where a deploy job targeting an Environment or a Service Instance applies a root this repository
declares resources in (a terraform apply in that root with one var file or one set of job variables,
a CloudFormation or Pulumi stack, a Kubernetes overlay), set applies on its target to a list with
one {"root": ..., "appliedWith": ...} per root the job applies, naming the root and the
configuration exactly as that root's declarations in coreInfraSignals or declaredResourceSignals
name them, and cite the line that applies it. This is how a resource declared once per configuration
is offered with the Environment that applies it: fleet-deploy's deploy-service-dev deploying
shop/dev with terraform apply -var-file=infra/env/dev.tfvars in root infra sets applies to [{"root":
"infra", "appliedWith": "infra/env/dev.tfvars"}]. Leave applies out where the job applies no root.
