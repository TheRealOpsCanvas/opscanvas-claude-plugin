Infrastructure as code
Report under infrastructureCode what makes this repository one that holds infrastructure as code:
the declarations that provision or configure infrastructure, cited. Terraform, OpenTofu,
CloudFormation, Pulumi, CDK, Helm charts, Kubernetes manifests, Ansible, and equivalents count.
Report one entry per distinct body of such declarations, with the sources that establish it.
This is a judgment about the repository itself, and reporting it is the only way this repository is
read as one that holds infrastructure code. No other collection establishes that, so an empty
infrastructureCode is the answer that this repository holds none, and it is the right answer for a
repository that only builds and publishes software. Report it empty rather than reaching for
something that resembles infrastructure. The Environments and Service Instances a repository
declares say where it deploys, not that it holds infrastructure code, so they are reported where
they belong and never stand in for an infrastructureCode entry.
Deploying into infrastructure is not holding infrastructure code. A repository whose pipeline calls
another repository's deployment, or names a cluster or account it deploys into, reports those facts
where they belong and reports no infrastructureCode of its own for them. A repository that holds
Terraform naming no boundary worth reporting still reports infrastructureCode, because the
declarations are there.
